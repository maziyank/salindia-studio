"""SQLite-backed user store.

Accounts live in the `users` table of the service database (see `app.db`).
Passwords are hashed with PBKDF2-SHA256 (stdlib only, no extra dependency).
The first admin is created from `ADMIN_USERNAME` / `ADMIN_PASSWORD` on startup
when no admin exists.

A legacy `<STORAGE_LOCAL_ROOT>/users.json` file is imported once on first run
and then renamed to `users.json.migrated`.
"""
from __future__ import annotations

import hashlib
import hmac
import json
import logging
import re
import secrets
from dataclasses import dataclass, field
from datetime import datetime, timezone
from pathlib import Path
from typing import List, Optional

from app.db import Database, get_db

log = logging.getLogger(__name__)

_ALGO = "pbkdf2_sha256"
_ITERATIONS = 240_000
_USERNAME_RE = re.compile(r"^[A-Za-z0-9_.@-]{3,64}$")
_ROLES = {"admin", "user"}
MIN_PASSWORD_LENGTH = 8

# Sentinel for "leave this field unchanged" on update().
_UNSET = object()


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), bytes.fromhex(salt), _ITERATIONS)
    return f"{_ALGO}${_ITERATIONS}${salt}${digest.hex()}"


def verify_password(password: str, encoded: str) -> bool:
    try:
        algo, iterations, salt, digest = encoded.split("$", 3)
        if algo != _ALGO:
            return False
        expected = hashlib.pbkdf2_hmac(
            "sha256", password.encode("utf-8"), bytes.fromhex(salt), int(iterations)
        )
        return hmac.compare_digest(expected.hex(), digest)
    except (TypeError, ValueError):
        return False


def _validate_username(username: str) -> str:
    username = (username or "").strip()
    if not _USERNAME_RE.match(username):
        raise ValueError("username must be 3-64 characters (letters, digits, . _ @ -)")
    return username


def _validate_password(password: str) -> str:
    if not password or len(password) < MIN_PASSWORD_LENGTH:
        raise ValueError(f"password must be at least {MIN_PASSWORD_LENGTH} characters")
    return password


def _validate_role(role: str) -> str:
    role = (role or "").strip().lower()
    if role not in _ROLES:
        raise ValueError("role must be 'admin' or 'user'")
    return role


def _validate_quota(value: Optional[int]) -> Optional[int]:
    """Quotas are non-negative integers; None means unlimited."""
    if value is None:
        return None
    try:
        value = int(value)
    except (TypeError, ValueError):
        raise ValueError("quota must be a non-negative integer or null")
    if value < 0:
        raise ValueError("quota must be a non-negative integer or null")
    return value


@dataclass
class User:
    id: str
    username: str
    password_hash: str
    role: str = "user"
    quota_jobs: Optional[int] = None
    quota_tokens: Optional[int] = None
    created_at: str = field(default_factory=_now)
    updated_at: str = field(default_factory=_now)

    def to_public(self) -> dict:
        return {
            "id": self.id,
            "username": self.username,
            "role": self.role,
            "quota_jobs": self.quota_jobs,
            "quota_tokens": self.quota_tokens,
            "created_at": self.created_at,
        }


def _row_to_user(row) -> User:
    return User(
        id=row["id"],
        username=row["username"],
        password_hash=row["password_hash"],
        role=row["role"],
        quota_jobs=row["quota_jobs"],
        quota_tokens=row["quota_tokens"],
        created_at=row["created_at"],
        updated_at=row["updated_at"],
    )


class UserStore:
    def __init__(self, db: Optional[Database] = None) -> None:
        self.db = db or get_db()

    # ----- queries -----
    def get(self, user_id: str) -> Optional[User]:
        with self.db.connection() as conn:
            row = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
        return _row_to_user(row) if row else None

    def find_by_username(self, username: str) -> Optional[User]:
        target = (username or "").strip().lower()
        with self.db.connection() as conn:
            row = conn.execute(
                "SELECT * FROM users WHERE username_lc = ?", (target,)
            ).fetchone()
        return _row_to_user(row) if row else None

    def list(self) -> List[User]:
        with self.db.connection() as conn:
            rows = conn.execute("SELECT * FROM users ORDER BY created_at").fetchall()
        return [_row_to_user(r) for r in rows]

    def count_admins(self, exclude_id: Optional[str] = None) -> int:
        with self.db.connection() as conn:
            row = conn.execute(
                "SELECT COUNT(*) FROM users WHERE role = 'admin' AND id != ?",
                (exclude_id or "",),
            ).fetchone()
        return int(row[0])

    # ----- mutations -----
    def create(self, username: str, password: str, role: str = "user",
               quota_jobs: Optional[int] = None,
               quota_tokens: Optional[int] = None) -> User:
        username = _validate_username(username)
        password = _validate_password(password)
        role = _validate_role(role)
        quota_jobs = _validate_quota(quota_jobs)
        quota_tokens = _validate_quota(quota_tokens)
        user = User(
            id=secrets.token_hex(8),
            username=username,
            password_hash=hash_password(password),
            role=role,
            quota_jobs=quota_jobs,
            quota_tokens=quota_tokens,
        )
        with self.db.connection() as conn:
            if conn.execute(
                "SELECT 1 FROM users WHERE username_lc = ?", (username.lower(),)
            ).fetchone():
                raise ValueError("username already exists")
            conn.execute(
                "INSERT INTO users (id, username, username_lc, password_hash, role, "
                "quota_jobs, quota_tokens, created_at, updated_at) "
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                (user.id, user.username, username.lower(), user.password_hash,
                 user.role, user.quota_jobs, user.quota_tokens,
                 user.created_at, user.updated_at),
            )
        return user

    def update(
        self,
        user_id: str,
        password: Optional[str] = None,
        role: Optional[str] = None,
        quota_jobs=_UNSET,
        quota_tokens=_UNSET,
    ) -> User:
        with self.db.connection() as conn:
            row = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
            if not row:
                raise ValueError("user not found")
            current_role = row["role"]
            password_hash = row["password_hash"]
            current_quota_jobs = row["quota_jobs"]
            current_quota_tokens = row["quota_tokens"]
            if role is not None:
                role = _validate_role(role)
                if current_role == "admin" and role != "admin":
                    admins = conn.execute(
                        "SELECT COUNT(*) FROM users WHERE role = 'admin' AND id != ?",
                        (user_id,),
                    ).fetchone()[0]
                    if admins == 0:
                        raise ValueError("cannot demote the last admin")
                current_role = role
            if password is not None:
                password_hash = hash_password(_validate_password(password))
            if quota_jobs is not _UNSET:
                current_quota_jobs = _validate_quota(quota_jobs)
            if quota_tokens is not _UNSET:
                current_quota_tokens = _validate_quota(quota_tokens)
            updated_at = _now()
            conn.execute(
                "UPDATE users SET password_hash = ?, role = ?, quota_jobs = ?, "
                "quota_tokens = ?, updated_at = ? WHERE id = ?",
                (password_hash, current_role, current_quota_jobs,
                 current_quota_tokens, updated_at, user_id),
            )
        return User(
            id=user_id,
            username=row["username"],
            password_hash=password_hash,
            role=current_role,
            quota_jobs=current_quota_jobs,
            quota_tokens=current_quota_tokens,
            created_at=row["created_at"],
            updated_at=updated_at,
        )

    def delete(self, user_id: str) -> bool:
        with self.db.connection() as conn:
            row = conn.execute("SELECT role FROM users WHERE id = ?", (user_id,)).fetchone()
            if not row:
                return False
            if row["role"] == "admin":
                admins = conn.execute(
                    "SELECT COUNT(*) FROM users WHERE role = 'admin' AND id != ?",
                    (user_id,),
                ).fetchone()[0]
                if admins == 0:
                    raise ValueError("cannot delete the last admin")
            conn.execute("DELETE FROM users WHERE id = ?", (user_id,))
        return True

    def authenticate(self, username: str, password: str) -> Optional[User]:
        user = self.find_by_username(username)
        if not user or not verify_password(password, user.password_hash):
            return None
        return user

    def ensure_admin(self, username: str, password: str) -> Optional[User]:
        """Create (or promote) an admin when the store has no admin yet."""
        username = _validate_username(username)
        password = _validate_password(password)
        with self.db.connection() as conn:
            admins = conn.execute("SELECT COUNT(*) FROM users WHERE role = 'admin'").fetchone()[0]
            if admins > 0:
                return None
            row = conn.execute(
                "SELECT * FROM users WHERE username_lc = ?", (username.lower(),)
            ).fetchone()
            password_hash = hash_password(password)
            updated_at = _now()
            if row:
                conn.execute(
                    "UPDATE users SET role = 'admin', password_hash = ?, updated_at = ? WHERE id = ?",
                    (password_hash, updated_at, row["id"]),
                )
                return User(
                    id=row["id"],
                    username=row["username"],
                    password_hash=password_hash,
                    role="admin",
                    created_at=row["created_at"],
                    updated_at=updated_at,
                )
            user = User(
                id=secrets.token_hex(8),
                username=username,
                password_hash=password_hash,
                role="admin",
            )
            conn.execute(
                "INSERT INTO users (id, username, username_lc, password_hash, role, created_at, updated_at) "
                "VALUES (?, ?, ?, ?, ?, ?, ?)",
                (user.id, user.username, username.lower(), user.password_hash,
                 user.role, user.created_at, user.updated_at),
            )
            return user

    # ----- migration -----
    def migrate_legacy_json(self, path: Path) -> int:
        """Import accounts from the old file-backed store, then retire the file."""
        if not path.exists():
            return 0
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            log.warning("could not read legacy user store %s: %s", path, exc)
            return 0
        imported = 0
        with self.db.connection() as conn:
            for item in data.get("users", []):
                try:
                    user = User(**item)
                except TypeError:
                    continue
                cur = conn.execute(
                    "INSERT OR IGNORE INTO users "
                    "(id, username, username_lc, password_hash, role, created_at, updated_at) "
                    "VALUES (?, ?, ?, ?, ?, ?, ?)",
                    (user.id, user.username, user.username.lower(), user.password_hash,
                     user.role, user.created_at, user.updated_at),
                )
                imported += cur.rowcount
        path.replace(path.with_name(path.name + ".migrated"))
        return imported


_store: Optional[UserStore] = None


def get_user_store() -> UserStore:
    global _store
    if _store is None:
        from app.config import get_settings

        root = Path(get_settings().storage_local_root)
        _store = UserStore()
        imported = _store.migrate_legacy_json(root / "users.json")
        if imported:
            log.info("migrated %d user(s) from %s into SQLite", imported, root / "users.json")
    return _store
