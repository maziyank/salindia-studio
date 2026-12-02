"""SQLite database shared by the user store and the job history.

One file (`<STORAGE_LOCAL_ROOT>/studio.db` unless `DATABASE_PATH` is set)
holds both tables. The stdlib `sqlite3` module is used, so there is no extra
dependency. Every operation opens a short-lived connection; the connection
context manager serializes access with a lock, which makes the database safe
to use from the event loop and from worker threads alike.
"""
from __future__ import annotations

import sqlite3
import threading
from contextlib import contextmanager
from pathlib import Path
from typing import Iterator, Optional

_SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
    id            TEXT PRIMARY KEY,
    username      TEXT NOT NULL,
    username_lc   TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role          TEXT NOT NULL DEFAULT 'user',
    quota_jobs    INTEGER,
    quota_tokens  INTEGER,
    created_at    TEXT NOT NULL,
    updated_at    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS jobs (
    job_id     TEXT PRIMARY KEY,
    status     TEXT NOT NULL,
    created_at TEXT NOT NULL,
    is_outline INTEGER NOT NULL DEFAULT 0,
    user_id    TEXT,
    record     TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_jobs_created ON jobs (created_at DESC, is_outline);

CREATE TABLE IF NOT EXISTS model_catalog (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    kind        TEXT NOT NULL,
    provider    TEXT NOT NULL,
    model       TEXT NOT NULL,
    endpoint    TEXT NOT NULL DEFAULT '',
    api_version TEXT NOT NULL DEFAULT '',
    api_key     TEXT NOT NULL DEFAULT '',
    is_active   INTEGER NOT NULL DEFAULT 0,
    created_at  TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_model_catalog_kind ON model_catalog (kind);
"""


class Database:
    def __init__(self, path: Path) -> None:
        self.path = Path(path)
        self._lock = threading.Lock()
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with self.connection() as conn:
            conn.executescript(_SCHEMA)
            self._migrate(conn)

    @staticmethod
    def _migrate(conn: sqlite3.Connection) -> None:
        """Add columns introduced after the first release (existing DBs)."""
        columns = {row["name"] for row in conn.execute("PRAGMA table_info(jobs)")}
        if "user_id" not in columns:
            conn.execute("ALTER TABLE jobs ADD COLUMN user_id TEXT")
        conn.execute(
            "CREATE INDEX IF NOT EXISTS idx_jobs_user_created "
            "ON jobs (user_id, created_at DESC, is_outline)"
        )
        user_columns = {row["name"] for row in conn.execute("PRAGMA table_info(users)")}
        if "quota_jobs" not in user_columns:
            conn.execute("ALTER TABLE users ADD COLUMN quota_jobs INTEGER")
        if "quota_tokens" not in user_columns:
            conn.execute("ALTER TABLE users ADD COLUMN quota_tokens INTEGER")

        # Model registry: `endpoint` replaced the earlier `label` column, and
        # models may now carry their own API key.
        model_columns = {
            row["name"] for row in conn.execute("PRAGMA table_info(model_catalog)")
        }
        if model_columns and "endpoint" not in model_columns:
            conn.execute(
                "ALTER TABLE model_catalog ADD COLUMN endpoint TEXT NOT NULL DEFAULT ''"
            )
        if model_columns and "api_version" not in model_columns:
            conn.execute(
                "ALTER TABLE model_catalog ADD COLUMN api_version TEXT NOT NULL DEFAULT ''"
            )
        if model_columns and "api_key" not in model_columns:
            conn.execute(
                "ALTER TABLE model_catalog ADD COLUMN api_key TEXT NOT NULL DEFAULT ''"
            )

    @contextmanager
    def connection(self) -> Iterator[sqlite3.Connection]:
        conn = sqlite3.connect(self.path, timeout=15)
        conn.row_factory = sqlite3.Row
        try:
            with self._lock:
                yield conn
            conn.commit()
        except Exception:
            conn.rollback()
            raise
        finally:
            conn.close()


_db: Optional[Database] = None


def get_db() -> Database:
    global _db
    if _db is None:
        from app.config import get_settings

        _db = Database(Path(get_settings().database_file))
    return _db
