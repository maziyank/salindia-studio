"""In-process asyncio job manager.

State machine:
  QUEUED -> RUNNING -> (COMPLETED | FAILED | CANCELLED)
  (FAILED | CANCELLED) -> QUEUED   # via retry() / continue()

A bounded semaphore enforces MAX_CONCURRENT_JOBS. Each job runs in its own
asyncio Task; the agent loop runs inside that task. Job records are persisted
to the `jobs` table of the service SQLite database so a server restart can
show historical jobs (restoration of running jobs is NOT supported in this
single-process design - they are marked FAILED on restart).

A failed or cancelled job can be re-run under the same job_id via retry().
Two modes: "retry" starts over from the original prompt (clearing generated
artifacts but keeping the uploaded sources), while "continue" resumes from the
partial workdir (design_spec.md, spec_lock.md, svg_output/, ...) left behind
by the interrupted run.
"""
from __future__ import annotations

import asyncio
import json
import logging
import time
import uuid
from dataclasses import asdict, dataclass, field
from datetime import datetime, timezone
from enum import Enum
from pathlib import Path
from typing import Any, Dict, List, Optional

from app.agent.loop import AgentLoop
from app.agent.outline import get_outline_tools
from app.config import get_settings
from app.db import Database, get_db
from app.events import Event, EventType, JobStatus, bus
from app.preview.manager import get_preview_manager
from app.storage.factory import get_storage
from app.storage.base import StorageBackend
from app.webhooks import dispatch_event

log = logging.getLogger("jobs.manager")


def current_month_start() -> str:
    """UTC timestamp (matching job `created_at`) for the first instant of the
    current month. Used to scope quota usage to a monthly window."""
    now = datetime.now(timezone.utc)
    start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    return start.strftime("%Y-%m-%dT%H:%M:%SZ")


# ---------------------------------------------------------------------------
# Job spec / record
# ---------------------------------------------------------------------------

@dataclass
class JobSpec:
    """Request payload accepted by POST /jobs."""
    prompt: str
    route: str = "create"            # create | edit | template | postprocess
    sources: List[str] = field(default_factory=list)  # logical paths in storage
    provider_override: Optional[str] = None
    llm_model_id: Optional[int] = None   # per-job model from the admin registry
    reasoning_effort: Optional[str] = None  # minimal|low|medium|high (per-job override)
    webhook_url: Optional[str] = None
    webhook_secret: Optional[str] = None
    no_confirm: bool = True          # service mode: never asks for confirmation
    outline_only: bool = False       # stop after producing a content outline
    options: Dict[str, Any] = field(default_factory=dict)


@dataclass
class JobRecord:
    job_id: str
    status: str               # JobStatus value
    spec: Dict[str, Any]
    created_at: str
    user_id: Optional[str] = None   # owner; None for API-key / legacy jobs
    started_at: Optional[str] = None
    finished_at: Optional[str] = None
    export_path: Optional[str] = None
    export_name: Optional[str] = None
    error: Optional[str] = None
    usage: Dict[str, int] = field(default_factory=dict)
    duration_seconds: Optional[float] = None
    source_files: List[str] = field(default_factory=list)
    outline: Optional[Dict[str, Any]] = None   # set by outline_only jobs
    preview_path: Optional[str] = None         # live-preview proxy path (build jobs)

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)


# ---------------------------------------------------------------------------
# Manager
# ---------------------------------------------------------------------------

class JobManager:
    def __init__(self, storage: Optional[StorageBackend] = None, db: Optional[Database] = None) -> None:
        self.settings = get_settings()
        self.storage = storage or get_storage()
        self.db = db or get_db()
        self._semaphore = asyncio.Semaphore(self.settings.max_concurrent_jobs)
        self._tasks: Dict[str, asyncio.Task] = {}
        self._loops: Dict[str, AgentLoop] = {}
        self._records: Dict[str, JobRecord] = {}

    # ----- persistence -----
    async def load_persisted(self) -> None:
        """Restore job history from SQLite (after importing any legacy file)."""
        await asyncio.to_thread(self._migrate_legacy_json)
        try:
            payloads = await asyncio.to_thread(self._select_all_payloads)
        except Exception as e:  # noqa: BLE001
            log.warning("could not load persisted jobs: %r", e)
            return
        for payload in payloads:
            try:
                rec = JobRecord(**json.loads(payload))
            except (TypeError, ValueError):
                continue
            # Mark any running jobs as failed (process died).
            if rec.status == JobStatus.RUNNING.value:
                rec.status = JobStatus.FAILED.value
                rec.error = "process restarted while running"
                rec.finished_at = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
                await self._persist(rec)
            self._records[rec.job_id] = rec

    async def _persist(self, rec: JobRecord) -> None:
        try:
            await asyncio.to_thread(self._save_record, rec)
        except Exception as e:  # noqa: BLE001
            log.warning("could not persist job %s: %r", rec.job_id, e)

    def _save_record(self, rec: JobRecord) -> None:
        with self.db.connection() as conn:
            conn.execute(
                "INSERT INTO jobs (job_id, status, created_at, is_outline, user_id, record) "
                "VALUES (?, ?, ?, ?, ?, ?) "
                "ON CONFLICT(job_id) DO UPDATE SET status = excluded.status, record = excluded.record",
                (
                    rec.job_id,
                    rec.status,
                    rec.created_at,
                    1 if self._is_outline_job(rec) else 0,
                    rec.user_id,
                    json.dumps(rec.to_dict(), default=str),
                ),
            )

    def _select_all_payloads(self) -> List[str]:
        with self.db.connection() as conn:
            rows = conn.execute(
                "SELECT record FROM jobs ORDER BY created_at, rowid"
            ).fetchall()
        return [r["record"] for r in rows]

    def _migrate_legacy_json(self) -> None:
        """Import jobs from the old jobs.json file once, then retire it."""
        path = Path(self.settings.storage_local_root) / "jobs.json"
        if not path.exists():
            return
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            log.warning("could not migrate legacy job store %s: %r", path, exc)
            return
        imported = 0
        with self.db.connection() as conn:
            for jid, item in data.items():
                try:
                    rec = JobRecord(**item)
                except TypeError:
                    continue
                cur = conn.execute(
                    "INSERT OR IGNORE INTO jobs (job_id, status, created_at, is_outline, record) "
                    "VALUES (?, ?, ?, ?, ?)",
                    (
                        jid,
                        rec.status,
                        rec.created_at,
                        1 if self._is_outline_job(rec) else 0,
                        json.dumps(rec.to_dict(), default=str),
                    ),
                )
                imported += cur.rowcount
        path.replace(path.with_name(path.name + ".migrated"))
        if imported:
            log.info("migrated %d job(s) from %s into SQLite", imported, path)

    # ----- public API -----
    async def create_job(self, spec: JobSpec, user_id: Optional[str] = None) -> JobRecord:
        return await self.create_job_with_id(uuid.uuid4().hex, spec, user_id=user_id)

    async def create_job_with_id(self, job_id: str, spec: JobSpec, user_id: Optional[str] = None) -> JobRecord:
        """Create a job under a caller-supplied id. Used when uploads were
        already staged under that id (multipart REST upload, MCP upload)."""
        if spec.route.lower() not in self.settings.allowed_routes:
            raise ValueError(f"route '{spec.route}' not allowed (allowed: {self.settings.allowed_routes})")
        now = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
        rec = JobRecord(
            job_id=job_id,
            status=JobStatus.QUEUED.value,
            spec=asdict(spec),
            created_at=now,
            user_id=user_id,
            source_files=list(spec.sources),
        )
        self._records[job_id] = rec
        await self._persist(rec)
        await bus.publish(Event(job_id=job_id, type=EventType.JOB_CREATED, data={"spec": asdict(spec)}))
        # Subscribe a webhook dispatcher for this job if URL configured
        wh_url = spec.webhook_url or self.settings.webhook_default_url
        if wh_url:
            asyncio.create_task(self._webhook_dispatcher(job_id, wh_url, spec.webhook_secret or self.settings.webhook_secret))
        # Launch the runner
        self._tasks[job_id] = asyncio.create_task(self._run_job(job_id, spec))
        return rec

    async def _run_job(self, job_id: str, spec: JobSpec, resume: bool = False) -> None:
        async with self._semaphore:
            rec = self._records.get(job_id)
            if not rec:
                return
            rec.status = JobStatus.RUNNING.value
            rec.started_at = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
            await self._persist(rec)
            # A "continue" run resumes from the partial workdir, so its prompt
            # tells the agent to inspect and build on what is already there.
            user_prompt = self._resume_prompt(spec.prompt) if resume else spec.prompt
            try:
                if spec.outline_only:
                    # Standalone planning phase: engine-agnostic. The outline is
                    # produced straight from the uploaded sources in storage, so
                    # we do NOT stage into (or touch) the PPT Master repo here.
                    loop = AgentLoop(
                        job_id=job_id,
                        user_prompt=user_prompt,
                        provider_override=spec.provider_override,
                        llm_model_id=spec.llm_model_id,
                        tools=get_outline_tools(self.storage, spec.sources),
                        outline_only=True,
                        reasoning_effort=spec.reasoning_effort,
                    )
                else:
                    # Build phase: bring up the live preview first so slides
                    # appear to the client as the agent writes them, then stage
                    # sources into the engine's workdir and drive the renderer.
                    await self._start_preview(job_id)
                    # Idempotent: already-staged files are skipped, so this is
                    # safe for a "continue" run whose sources are in place.
                    await self._stage_sources(job_id, spec.sources)
                    loop = AgentLoop(
                        job_id=job_id,
                        user_prompt=user_prompt,
                        provider_override=spec.provider_override,
                        llm_model_id=spec.llm_model_id,
                        reasoning_effort=spec.reasoning_effort,
                    )
                self._loops[job_id] = loop
                result = await asyncio.wait_for(loop.run(), timeout=self.settings.max_job_timeout_seconds)
                rec.usage = loop.usage
                if result.get("status") == "completed":
                    rec.status = JobStatus.COMPLETED.value
                    rec.export_path = result.get("export_path")
                    rec.export_name = Path(rec.export_path).name if rec.export_path else None
                    rec.duration_seconds = result.get("duration_seconds")
                    if result.get("outline"):
                        rec.outline = result.get("outline")
                elif result.get("status") == "cancelled":
                    rec.status = JobStatus.CANCELLED.value
                    rec.error = "cancelled"
                else:
                    rec.status = JobStatus.FAILED.value
                    rec.error = result.get("reason") or "agent failed"
            except asyncio.TimeoutError:
                rec.status = JobStatus.FAILED.value
                rec.error = f"timeout after {self.settings.max_job_timeout_seconds}s"
                await bus.publish(Event(job_id=job_id, type=EventType.JOB_FAILED, data={"error": rec.error}))
            except Exception as e:  # noqa: BLE001
                log.exception("job %s failed", job_id)
                rec.status = JobStatus.FAILED.value
                rec.error = f"{e!r}"
                await bus.publish(Event(job_id=job_id, type=EventType.JOB_FAILED, data={"error": str(e)}))
            finally:
                rec.finished_at = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
                self._loops.pop(job_id, None)
                self._tasks.pop(job_id, None)
                await self._persist(rec)

    async def _start_preview(self, job_id: str) -> None:
        """Launch the live-preview editor for this job and announce its proxy
        path. Best-effort: a preview failure never blocks the build."""
        try:
            path = await self._start_preview_or_none(job_id)
        except Exception as e:  # noqa: BLE001
            log.warning("live preview unavailable for %s: %r", job_id, e)
            return
        if not path:
            return
        rec = self._records.get(job_id)
        if rec:
            rec.preview_path = path
            await self._persist(rec)
        await bus.publish(Event(job_id=job_id, type=EventType.JOB_PREVIEW, data={"path": path}))

    async def _start_preview_or_none(self, job_id: str) -> Optional[str]:
        mgr = get_preview_manager()
        port = await mgr.start(job_id)
        if not port:
            return None
        return mgr.proxy_prefix(job_id) + "/"

    async def _stage_sources(self, job_id: str, sources: List[str]) -> None:
        """Copy uploaded source files from storage into the agent's workdir
        so the LLM can read them.

        Best-effort and idempotent: already-staged files are skipped, and a
        source that is no longer present in storage (for example because a
        previous run already staged it) does not abort the job.
        """
        if not sources:
            return
        from app.pptmaster.runtime import get_runtime
        rt = get_runtime()
        workdir = rt.projects_dir / job_id / "sources"
        workdir.mkdir(parents=True, exist_ok=True)
        for src in sources:
            dest = workdir / Path(src).name
            if dest.exists():
                continue
            try:
                local = await self.storage.make_local_path(src)
            except FileNotFoundError:
                log.warning("source %r not found in storage; skipping", src)
                continue
            src_path = Path(local)
            if not src_path.exists():
                log.warning("source %r not found at %r; skipping", src, local)
                continue
            if src_path.resolve() != dest.resolve():
                dest.write_bytes(src_path.read_bytes())

    @staticmethod
    def _resume_prompt(original: str) -> str:
        """Prompt for a 'continue' run: keep the original instruction but tell
        the agent to build on the partial workdir instead of restarting."""
        return (
            original
            + "\n\n--- RESUME (this job was interrupted before completion) ---\n"
            "Your workdir projects/<job_id>/ already contains partial progress "
            "from the previous attempt: inspect it with `list_dir` and `read_file` "
            "(design_spec.md, spec_lock.md, svg_output/, images/). Do NOT start "
            "over from scratch. Continue from the existing artifacts: produce only "
            "the missing or incomplete slides, then run the SVG quality checker, "
            "export the .pptx, and call `finalize_deck`. If a finished .pptx is "
            "already present, just call `finalize_deck` with it."
        )

    def _clean_generated(self, job_id: str) -> None:
        """Remove artifacts from a previous attempt so a 'retry' starts clean.
        Uploaded sources (sources/) are preserved."""
        from app.pptmaster.runtime import get_runtime
        import shutil

        wd = get_runtime().projects_dir / job_id
        if not wd.exists():
            return
        for rel in ("svg_output", "images", "design_spec.md", "spec_lock.md"):
            target = wd / rel
            try:
                if target.is_dir():
                    shutil.rmtree(target, ignore_errors=True)
                elif target.exists():
                    target.unlink()
            except OSError as e:  # noqa: BLE001
                log.warning("could not clean %s for %s: %r", rel, job_id, e)
        for pptx in wd.glob("*.pptx"):
            try:
                pptx.unlink()
            except OSError:
                pass

    async def retry(self, job_id: str, mode: str = "retry") -> JobRecord:
        """Re-run a failed or cancelled job under the same job_id.

        mode="retry"    -> start over from the original prompt
        mode="continue" -> resume from the partial workdir left by the last run

        Raises KeyError if the job does not exist and ValueError if it is not
        in a terminal (failed/cancelled) state or the mode is invalid.
        """
        mode = (mode or "retry").strip().lower()
        if mode not in ("retry", "continue"):
            raise ValueError("mode must be 'retry' or 'continue'")
        rec = self._records.get(job_id)
        if not rec:
            raise KeyError(job_id)
        if rec.status not in (JobStatus.FAILED.value, JobStatus.CANCELLED.value):
            raise ValueError(
                f"job {job_id} is {rec.status}; only failed or cancelled jobs can be retried"
            )
        existing = self._tasks.get(job_id)
        if existing and not existing.done():
            raise ValueError(f"job {job_id} is already running")

        try:
            spec = JobSpec(**rec.spec)
        except TypeError as e:
            raise ValueError(f"job {job_id} has an incompatible spec: {e}")

        resume = mode == "continue" and not spec.outline_only
        if mode == "retry" and not spec.outline_only:
            self._clean_generated(job_id)

        # Reset the record for the new run, keeping identity/creation metadata.
        rec.status = JobStatus.QUEUED.value
        rec.started_at = None
        rec.finished_at = None
        rec.export_path = None
        rec.export_name = None
        rec.error = None
        rec.duration_seconds = None
        rec.usage = {}
        rec.preview_path = None
        rec.outline = None
        # Drop the previous run's event history so reconnecting clients replay
        # only this run (a stale terminal event would otherwise close streams).
        await bus.reset(job_id)
        await self._persist(rec)
        await bus.publish(Event(job_id=job_id, type=EventType.JOB_RETRIED,
                                data={"mode": mode}))

        wh_url = spec.webhook_url or self.settings.webhook_default_url
        if wh_url:
            asyncio.create_task(self._webhook_dispatcher(
                job_id, wh_url, spec.webhook_secret or self.settings.webhook_secret))
        self._tasks[job_id] = asyncio.create_task(
            self._run_job(job_id, spec, resume=resume))
        return rec

    async def cancel(self, job_id: str) -> bool:
        loop = self._loops.get(job_id)
        if loop:
            loop.request_stop()
            return True
        return False

    def get(self, job_id: str) -> Optional[JobRecord]:
        return self._records.get(job_id)

    def list_jobs(self, limit: int = 100, offset: int = 0,
                  user_id: Optional[str] = None) -> List[JobRecord]:
        """Return job records newest-first, with optional pagination.

        Outline-only jobs are internal planning steps of a build, not
        standalone history entries, so they are excluded from the listing.
        When `user_id` is given, only that user's jobs are returned.
        """
        sql = "SELECT record FROM jobs WHERE is_outline = 0"
        params: List[Any] = []
        if user_id is not None:
            sql += " AND user_id = ?"
            params.append(user_id)
        sql += " ORDER BY created_at DESC, rowid DESC LIMIT ? OFFSET ?"
        params.extend([limit, offset])
        with self.db.connection() as conn:
            rows = conn.execute(sql, tuple(params)).fetchall()
        records: List[JobRecord] = []
        for row in rows:
            try:
                records.append(JobRecord(**json.loads(row["record"])))
            except (TypeError, ValueError):
                continue
        return records

    def count_jobs(self, user_id: Optional[str] = None) -> int:
        sql = "SELECT COUNT(*) FROM jobs WHERE is_outline = 0"
        params: List[Any] = []
        if user_id is not None:
            sql += " AND user_id = ?"
            params.append(user_id)
        with self.db.connection() as conn:
            row = conn.execute(sql, tuple(params)).fetchone()
        return int(row[0])

    def usage_summary(self, user_id: Optional[str] = None,
                      since: Optional[str] = None) -> Dict[str, Any]:
        """Aggregate usage across job records, optionally scoped to one user
        and/or jobs created at or after `since` (an ISO timestamp).

        Sums job counts by status plus token/tool/iteration totals and the
        cumulative duration, so the UI can show per-user statistics without a
        dedicated statistics endpoint.
        """
        sql = "SELECT status, record FROM jobs WHERE is_outline = 0"
        params: List[Any] = []
        if user_id is not None:
            sql += " AND user_id = ?"
            params.append(user_id)
        if since is not None:
            sql += " AND created_at >= ?"
            params.append(since)
        with self.db.connection() as conn:
            rows = conn.execute(sql, tuple(params)).fetchall()

        summary: Dict[str, Any] = {
            "jobs": 0, "completed": 0, "failed": 0, "cancelled": 0,
            "running": 0, "queued": 0,
            "input_tokens": 0, "output_tokens": 0,
            "tool_calls": 0, "iterations": 0, "duration_seconds": 0.0,
        }
        for row in rows:
            summary["jobs"] += 1
            status = row["status"]
            if status in summary:
                summary[status] += 1
            try:
                rec = json.loads(row["record"])
            except (TypeError, ValueError):
                continue
            usage = rec.get("usage") or {}
            for key in ("input_tokens", "output_tokens", "tool_calls", "iterations"):
                try:
                    summary[key] += int(usage.get(key) or 0)
                except (TypeError, ValueError):
                    pass
            duration = rec.get("duration_seconds")
            if duration:
                try:
                    summary["duration_seconds"] += float(duration)
                except (TypeError, ValueError):
                    pass
        summary["duration_seconds"] = round(summary["duration_seconds"], 1)
        return summary

    @staticmethod
    def _is_outline_job(rec: JobRecord) -> bool:
        return bool(rec.spec.get("outline_only"))

    async def _webhook_dispatcher(self, job_id: str, url: str, secret: Optional[str]) -> None:
        """Subscribe to the bus for this job and POST each event to the webhook."""
        q = await bus.subscribe(job_id)
        try:
            while True:
                try:
                    ev = await asyncio.wait_for(q.get(), timeout=self.settings.max_job_timeout_seconds + 60)
                except asyncio.TimeoutError:
                    return
                await dispatch_event(url, ev.to_dict(), secret=secret)
                if ev.type in (EventType.JOB_COMPLETED, EventType.JOB_FAILED, EventType.JOB_CANCELLED):
                    return
        finally:
            await bus.unsubscribe(job_id, q)


# ---------------------------------------------------------------------------
# Singleton
# ---------------------------------------------------------------------------

_manager: Optional[JobManager] = None


def get_job_manager() -> JobManager:
    global _manager
    if _manager is None:
        _manager = JobManager()
    return _manager
