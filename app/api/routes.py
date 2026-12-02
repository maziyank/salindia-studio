"""HTTP + WebSocket routes.

Endpoints:
  GET  /health                  -> service health (no auth)
  POST /jobs                    -> create job (multipart: files + JSON spec)
  GET  /jobs                    -> list jobs
  GET  /jobs/{id}               -> job status + history
  POST /jobs/{id}/cancel        -> request cancellation
  POST /jobs/{id}/retry         -> re-run a failed/cancelled job (retry or continue)
  GET  /jobs/{id}/events        -> SSE stream of events (REST-friendly)
  WS   /jobs/{id}/stream        -> live event stream (JSON frames)
  GET  /jobs/{id}/download      -> download the produced .pptx
  GET  /files/{path:path}       -> read a stored file (for S3 backend fallback)
  GET  /jobs/{id}/export        -> download the staged .pptx from exports/ (no auth, browser-friendly)
  GET  /                        -> built-in web UI
"""
from __future__ import annotations

import asyncio
import json
import os
from pathlib import Path
from typing import List, Optional

from fastapi import (
    APIRouter,
    Depends,
    File,
    Form,
    HTTPException,
    Request,
    Response,
    UploadFile,
    WebSocket,
    WebSocketDisconnect,
    status,
)
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse, StreamingResponse
from pydantic import BaseModel, Field

import httpx

from app.api.auth import AuthIdentity, require_auth, require_auth_sse, require_auth_ws
from app.config import get_settings
from app.events import EventBus, EventType, bus
from app.jobs.manager import JobManager, JobSpec, current_month_start, get_job_manager
from app.llm.factory import get_llm, list_available_providers, list_provider_catalog
from app.model_config import active_entry, list_model_entries
from app.pptmaster.runtime import get_runtime
from app.preview.manager import get_preview_manager
from app.storage.factory import get_storage

router = APIRouter()


def _active_llm() -> dict:
    """The active model from the admin registry, or {} when env applies."""
    return active_entry("llm") or {}

_WEB_INDEX = Path(__file__).resolve().parents[2] / "web" / "index.html"

_REASONING_EFFORTS = ("minimal", "low", "medium", "high")


def _validate_reasoning_effort(value: Optional[str]) -> Optional[str]:
    """Normalize a per-request reasoning-effort override. Empty/'default' means
    "use the server default" and yields None."""
    if not value:
        return None
    v = value.strip().lower()
    if v in ("", "default"):
        return None
    if v not in _REASONING_EFFORTS:
        raise HTTPException(
            400, "reasoning_effort must be one of " + "|".join(_REASONING_EFFORTS)
        )
    return v


# ---------------------------------------------------------------------------
# Web UI
# ---------------------------------------------------------------------------

@router.get("/", include_in_schema=False)
async def ui_index() -> HTMLResponse:
    """Serve the web UI shell (styles/scripts load from /static)."""
    if not _WEB_INDEX.exists():
        raise HTTPException(404, "UI not found")
    return HTMLResponse(_WEB_INDEX.read_text(encoding="utf-8"))


# ---------------------------------------------------------------------------
# Health
# ---------------------------------------------------------------------------

@router.get("/health", tags=["meta"])
async def health() -> dict:
    s = get_settings()
    rt = get_runtime()
    return {
        "status": "ok" if rt.is_ready else "degraded",
        "ppt_master_ready": rt.is_ready,
        "ppt_master_error": rt.last_error,
        "storage_backend": s.storage_backend,
        "llm_provider": _active_llm().get("provider") or s.llm_provider,
        "llm_model": _active_llm().get("model") or "",
        "llm_reasoning_effort": s.llm_reasoning_effort,
        "reasoning_effort_options": list(_REASONING_EFFORTS),
        "available_providers": list_available_providers(),
        "providers": list_provider_catalog(),
        # Registered LLM models from Models management, so the header selector
        # offers exactly those models (per-job override).
        "llm_models": [
            {
                "id": e["id"],
                "provider": e["provider"],
                "model": e["model"],
                "is_active": e["is_active"],
            }
            for e in list_model_entries("llm")
        ],
        "allowed_routes": s.allowed_routes,
        "max_concurrent_jobs": s.max_concurrent_jobs,
        "mcp": {"enabled": s.mcp_enabled, "path": s.mcp_path},
    }


# ---------------------------------------------------------------------------
# Job creation
# ---------------------------------------------------------------------------

class JobCreateRequest(BaseModel):
    """JSON-body variant of POST /jobs (used when no file upload)."""
    prompt: str = Field(..., description="Instruction for the agent, e.g. 'Create a PPT from sources/report.pdf'")
    route: str = "create"
    sources: List[str] = Field(default_factory=list, description="Logical paths to files already in storage")
    provider_override: Optional[str] = None
    llm_model_id: Optional[int] = None
    reasoning_effort: Optional[str] = None
    webhook_url: Optional[str] = None
    webhook_secret: Optional[str] = None
    no_confirm: bool = True
    outline_only: bool = False
    options: dict = Field(default_factory=dict)


class OutlineRefineRequest(BaseModel):
    """Body for AI-assisted outline refinement (no job is created)."""
    action: str = Field("slide", description="'slide' to refine one item, 'all' for the whole outline")
    outline: dict = Field(default_factory=dict, description="The current outline {title, slides:[...]}")
    index: Optional[int] = Field(None, description="0-based slide index (required when action='slide')")
    instruction: Optional[str] = Field(None, description="Optional extra guidance for the model")
    provider_override: Optional[str] = None
    llm_model_id: Optional[int] = None
    reasoning_effort: Optional[str] = None


async def _save_uploads(job_id_prefix: str, files: List[UploadFile]) -> List[str]:
    """Save uploaded files into storage under <job_id_prefix>/sources/ and
    return their logical paths.
    """
    storage = get_storage()
    out: List[str] = []
    for f in files:
        if not f.filename:
            continue
        logical = f"{job_id_prefix}/sources/{f.filename}"
        data = await f.read()
        await storage.put(logical, data, content_type=f.content_type or "application/octet-stream")
        out.append(logical)
    return out


def _enforce_quota(identity: AuthIdentity) -> None:
    """Reject job creation when the caller's monthly quota is exhausted.

    Quotas are per user and apply to the current calendar month (UTC). A
    ``None`` quota means unlimited. API-key callers (no user id) are not
    quota-limited.
    """
    if not identity.user_id:
        return
    from app.auth.users import get_user_store

    user = get_user_store().get(identity.user_id)
    if not user or (user.quota_jobs is None and user.quota_tokens is None):
        return
    summary = get_job_manager().usage_summary(
        user_id=user.id, since=current_month_start()
    )
    if user.quota_jobs is not None and summary["jobs"] >= user.quota_jobs:
        raise HTTPException(
            status.HTTP_429_TOO_MANY_REQUESTS,
            f"Monthly job quota reached ({summary['jobs']}/{user.quota_jobs}).",
        )
    if user.quota_tokens is not None:
        used = summary["input_tokens"] + summary["output_tokens"]
        if used >= user.quota_tokens:
            raise HTTPException(
                status.HTTP_429_TOO_MANY_REQUESTS,
                f"Monthly token quota reached ({used}/{user.quota_tokens}).",
            )


@router.post("/jobs", tags=["jobs"])
async def create_job(
    request: Request,
    prompt: str = Form(...),
    route: str = Form("create"),
    provider_override: Optional[str] = Form(None),
    llm_model_id: Optional[int] = Form(None),
    reasoning_effort: Optional[str] = Form(None),
    webhook_url: Optional[str] = Form(None),
    webhook_secret: Optional[str] = Form(None),
    no_confirm: bool = Form(True),
    outline_only: bool = Form(False),
    options: Optional[str] = Form(None),
    files: List[UploadFile] = File(default=[]),
    identity: AuthIdentity = Depends(require_auth),
) -> dict:
    """Create a job. Use multipart/form-data when uploading files; the prompt
    is a form field. Uploaded files are stored at `<random>/sources/<name>`
    and their logical paths are passed to the agent as the source list.
    `options` may carry a JSON object of structured job options (e.g. a design spec).
    """
    _enforce_quota(identity)
    mgr = get_job_manager()
    parsed_options: dict = {}
    if options:
        try:
            parsed_options = json.loads(options)
        except json.JSONDecodeError:
            raise HTTPException(400, "options must be a JSON object")
    # Pre-generate job_id so we can stash uploads under it
    import uuid
    job_id = uuid.uuid4().hex
    sources = await _save_uploads(job_id, files)
    # Compose prompt: append source list so the agent knows what to read
    full_prompt = prompt
    if sources:
        names = ", ".join(Path(s).name for s in sources)
        full_prompt = f"{prompt}\n\nSource files (under projects/{job_id}/sources/): {names}"
    spec = JobSpec(
        prompt=full_prompt,
        route=route,
        sources=sources,
        provider_override=provider_override,
        llm_model_id=llm_model_id,
        reasoning_effort=_validate_reasoning_effort(reasoning_effort),
        webhook_url=webhook_url,
        webhook_secret=webhook_secret,
        no_confirm=no_confirm,
        outline_only=outline_only,
        options=parsed_options if isinstance(parsed_options, dict) else {},
    )
    # The manager will mint its own job_id; to keep uploads aligned we pass
    # the pre-staged paths and create the job under our pre-generated id.
    rec = await mgr.create_job_with_id(job_id, spec, user_id=identity.user_id)
    return {"job_id": rec.job_id, "status": rec.status, "sources": sources}


@router.post("/jobs/json", tags=["jobs"])
async def create_job_json(req: JobCreateRequest,
                          identity: AuthIdentity = Depends(require_auth)) -> dict:
    """JSON-only job creation (no file upload). Use this when sources are
    already in storage and you have their logical paths."""
    _enforce_quota(identity)
    mgr = get_job_manager()
    rec = await mgr.create_job(JobSpec(
        prompt=req.prompt, route=req.route, sources=req.sources,
        provider_override=req.provider_override, llm_model_id=req.llm_model_id,
        webhook_url=req.webhook_url,
        reasoning_effort=_validate_reasoning_effort(req.reasoning_effort),
        webhook_secret=req.webhook_secret, no_confirm=req.no_confirm,
        outline_only=req.outline_only, options=req.options,
    ), user_id=identity.user_id)
    return {"job_id": rec.job_id, "status": rec.status, "sources": rec.source_files}


# ---------------------------------------------------------------------------
# Outline refinement (AI-assisted; no job is created)
# ---------------------------------------------------------------------------

@router.post("/outline/refine", tags=["outline"], dependencies=[Depends(require_auth)])
async def refine_outline_endpoint(req: OutlineRefineRequest) -> dict:
    """Refine an outline - a single slide (action='slide') or the whole deck
    (action='all') - using the LLM. Returns the improved item(s) as JSON."""
    from app.agent.outline import refine_outline, refine_slide
    try:
        llm = get_llm(req.provider_override, entry_id=req.llm_model_id)
    except Exception as e:  # noqa: BLE001
        raise HTTPException(400, f"LLM unavailable: {e}")
    try:
        effort = _validate_reasoning_effort(req.reasoning_effort)
        if req.action == "all":
            return {"outline": await refine_outline(
                llm, req.outline, req.instruction, reasoning_effort=effort
            )}
        if req.index is None:
            raise HTTPException(400, "index is required when action='slide'")
        slide = await refine_slide(
            llm, req.outline, req.index, req.instruction, reasoning_effort=effort
        )
        return {"index": req.index, "slide": slide}
    except HTTPException:
        raise
    except Exception as e:  # noqa: BLE001
        raise HTTPException(500, f"refine failed: {e}")


# ---------------------------------------------------------------------------
# Job status / list / cancel
# ---------------------------------------------------------------------------

@router.get("/jobs", tags=["jobs"])
async def list_jobs(limit: int = 100, offset: int = 0,
                    identity: AuthIdentity = Depends(require_auth)) -> dict:
    """List the caller's jobs, newest-first. Supports pagination via
    `limit`/`offset`; the response includes `total` so clients can compute
    page counts. API-key callers (no user id) see all jobs."""
    mgr = get_job_manager()
    jobs = mgr.list_jobs(limit=limit, offset=offset, user_id=identity.user_id)
    return {
        "jobs": [r.to_dict() for r in jobs],
        "total": mgr.count_jobs(user_id=identity.user_id),
        "limit": limit,
        "offset": offset,
        "usage": mgr.usage_summary(user_id=identity.user_id),
        "month_usage": mgr.usage_summary(
            user_id=identity.user_id, since=current_month_start()
        ),
    }


@router.get("/jobs/{job_id}", tags=["jobs"], dependencies=[Depends(require_auth)])
async def get_job(job_id: str) -> dict:
    mgr = get_job_manager()
    rec = mgr.get(job_id)
    if not rec:
        raise HTTPException(404, "job not found")
    events = [e.to_dict() for e in bus.get_log(job_id)]
    return {**rec.to_dict(), "events": events}


@router.post("/jobs/{job_id}/cancel", tags=["jobs"], dependencies=[Depends(require_auth)])
async def cancel_job(job_id: str) -> dict:
    mgr = get_job_manager()
    ok = await mgr.cancel(job_id)
    return {"cancelled": ok}


class JobRetryRequest(BaseModel):
    """Body for POST /jobs/{id}/retry."""
    mode: str = Field("retry", description="'retry' to start over, 'continue' to resume from the partial workdir")


@router.post("/jobs/{job_id}/retry", tags=["jobs"], dependencies=[Depends(require_auth)])
async def retry_job(job_id: str, body: Optional[JobRetryRequest] = None) -> dict:
    """Re-run a failed or cancelled job under the same job_id.

    mode="retry"    -> start over from the original prompt
    mode="continue" -> resume from the partial workdir left by the last run
    """
    mgr = get_job_manager()
    mode = (body.mode if body else "retry")
    try:
        rec = await mgr.retry(job_id, mode=mode)
    except KeyError:
        raise HTTPException(404, "job not found")
    except ValueError as e:
        raise HTTPException(400, str(e))
    return {"job_id": rec.job_id, "status": rec.status, "mode": mode}


# ---------------------------------------------------------------------------
# Live event streams
# ---------------------------------------------------------------------------

@router.get("/jobs/{job_id}/events", tags=["jobs"], dependencies=[Depends(require_auth_sse)])
async def job_events_sse(job_id: str, request: Request) -> StreamingResponse:
    """Server-Sent Events stream of job events. Replays history on connect."""
    mgr = get_job_manager()
    if not mgr.get(job_id):
        raise HTTPException(404, "job not found")

    async def gen():
        q = await bus.subscribe(job_id)
        try:
            while True:
                if await request.is_disconnected():
                    break
                try:
                    ev = await asyncio.wait_for(q.get(), timeout=15.0)
                    yield f"data: {json.dumps(ev.to_dict())}\n\n"
                except asyncio.TimeoutError:
                    yield ": keepalive\n\n"
        finally:
            await bus.unsubscribe(job_id, q)

    return StreamingResponse(gen(), media_type="text/event-stream")


@router.websocket("/jobs/{job_id}/stream")
async def job_events_ws(websocket: WebSocket, job_id: str) -> None:
    """WebSocket stream. Auth via session cookie (or ?api_key= for scripts)."""
    try:
        await require_auth_ws(websocket)
    except HTTPException:
        await websocket.close(code=4401)
        return
    mgr = get_job_manager()
    if not mgr.get(job_id):
        await websocket.close(code=4404)
        return
    await websocket.accept()
    q = await bus.subscribe(job_id)
    try:
        while True:
            try:
                ev = await asyncio.wait_for(q.get(), timeout=30.0)
                await websocket.send_json(ev.to_dict())
                if ev.type in (EventType.JOB_COMPLETED, EventType.JOB_FAILED, EventType.JOB_CANCELLED):
                    await asyncio.sleep(0.5)
                    await websocket.close()
                    return
            except asyncio.TimeoutError:
                # keepalive ping
                await websocket.send_json({"type": "ping"})
    except WebSocketDisconnect:
        pass
    finally:
        await bus.unsubscribe(job_id, q)


# ---------------------------------------------------------------------------
# Download
# ---------------------------------------------------------------------------

@router.get("/jobs/{job_id}/download", tags=["jobs"], dependencies=[Depends(require_auth)])
async def download_job(job_id: str) -> StreamingResponse:
    mgr = get_job_manager()
    rec = mgr.get(job_id)
    if not rec:
        raise HTTPException(404, "job not found")
    if not rec.export_path or not Path(rec.export_path).exists():
        raise HTTPException(404, "export not ready")
    return FileResponse(rec.export_path, media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
                        filename=rec.export_name or f"{job_id}.pptx")


@router.get("/jobs/{job_id}/export", tags=["jobs"])
async def download_export(job_id: str) -> FileResponse:
    """Download the produced .pptx straight from exports/ without an API key.

    Used by the built-in browser UI (which cannot set the X-API-Key header on
    a plain download link). Serves only *.pptx files under the exports dir.
    """
    rt = get_runtime()
    exports = rt.exports_dir.resolve()
    target: Optional[Path] = None
    for p in sorted(exports.glob(f"{job_id}*.pptx"), key=lambda x: x.stat().st_mtime, reverse=True):
        if p.is_file() and p.resolve().parent == exports:
            target = p
            break
    if not target:
        raise HTTPException(404, "export not ready")
    return FileResponse(target, media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
                        filename=target.name)


# ---------------------------------------------------------------------------
# Live preview (reverse proxy to ppt-master's svg_editor)
# ---------------------------------------------------------------------------
#
# ppt-master's SVG editor only listens on 127.0.0.1 and rejects non-loopback
# Host/Origin headers, so a remote browser cannot reach it directly. We launch
# it per build job and reverse-proxy it here. The editor is served from the
# origin root (`/static/...`, `/api/...`), so those URLs are rewritten to the
# per-job prefix. Like /jobs/{id}/export these routes are unauthenticated so
# the browser can load them inside an iframe.

def _rewrite_preview_paths(content: bytes, content_type: str, prefix: str) -> bytes:
    """Prefix the editor's root-absolute asset/API URLs for proxied serving."""
    if "text/html" in content_type:
        text = content.decode("utf-8", "replace")
        for q in ('"', "'"):
            text = text.replace(f"{q}/static/", f"{q}{prefix}/static/")
        return text.encode("utf-8")
    if "javascript" in content_type:
        text = content.decode("utf-8", "replace")
        for q in ('"', "'"):
            text = text.replace(f"{q}/api/", f"{q}{prefix}/api/")
        return text.encode("utf-8")
    return content


async def _proxy_preview(job_id: str, path: str, request: Request) -> Response:
    mgr = get_preview_manager()
    port = mgr.port(job_id)
    if not port:
        port = await mgr.start(job_id)
    if not port:
        raise HTTPException(503, "live preview not available")

    prefix = mgr.proxy_prefix(job_id)
    target = f"http://127.0.0.1:{port}/{path}" if path else f"http://127.0.0.1:{port}/"
    if request.url.query:
        target += "?" + request.url.query

    body = await request.body()
    headers = {}
    content_type = request.headers.get("content-type")
    if content_type:
        headers["content-type"] = content_type
    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            upstream = await client.request(request.method, target, content=body or None, headers=headers)
    except httpx.HTTPError as e:  # noqa: BLE001
        raise HTTPException(502, f"preview upstream error: {e}")

    upstream_type = upstream.headers.get("content-type", "")
    content = _rewrite_preview_paths(upstream.content, upstream_type, prefix)
    out_headers = {"content-type": upstream_type} if upstream_type else None
    return Response(content=content, status_code=upstream.status_code, headers=out_headers)


@router.post("/jobs/{job_id}/preview/start", tags=["preview"])
async def start_preview(job_id: str) -> dict:
    """Ensure the live-preview editor is running for this job, and return the
    proxy path the client should embed."""
    if not get_job_manager().get(job_id):
        raise HTTPException(404, "job not found")
    pm = get_preview_manager()
    port = await pm.start(job_id)
    if not port:
        raise HTTPException(503, "live preview not available")
    return {"ok": True, "path": pm.proxy_prefix(job_id) + "/"}


@router.post("/jobs/{job_id}/preview/stop", tags=["preview"])
async def stop_preview(job_id: str) -> dict:
    return {"ok": await get_preview_manager().stop(job_id)}


@router.get("/jobs/{job_id}/preview", tags=["preview"])
@router.get("/jobs/{job_id}/preview/", tags=["preview"])
async def preview_index(job_id: str, request: Request) -> Response:
    return await _proxy_preview(job_id, "", request)


@router.api_route(
    "/jobs/{job_id}/preview/{path:path}",
    methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    tags=["preview"],
)
async def preview_proxy(job_id: str, path: str, request: Request) -> Response:
    return await _proxy_preview(job_id, path, request)


@router.get("/jobs/{job_id}/images/{path:path}", tags=["preview"])
async def preview_image(job_id: str, path: str, request: Request) -> Response:
    """SVGs reference images as `../images/<file>`; when the editor is embedded
    at /jobs/<id>/preview/ those resolve to this sibling path."""
    return await _proxy_preview(job_id, f"images/{path}", request)


# ---------------------------------------------------------------------------
# Raw file access (for S3 backend where local paths don't exist)
# ---------------------------------------------------------------------------

@router.get("/files/{path:path}", tags=["files"], dependencies=[Depends(require_auth)])
async def get_file(path: str) -> StreamingResponse:
    storage = get_storage()
    if not await storage.exists(path):
        raise HTTPException(404, "not found")
    data = await storage.get(path)
    return StreamingResponse(iter([data]))
