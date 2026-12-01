"""In-memory session store for cookie-based browser logins.

Sessions are process-local: restarting the service signs everyone out, which
is acceptable for a single-process app. Tokens are random 256-bit strings and
travel in an HttpOnly cookie.
"""
from __future__ import annotations

import secrets
import threading
import time
from dataclasses import dataclass
from typing import Dict, Optional


@dataclass
class Session:
    token: str
    user_id: str
    created_at: float
    expires_at: float


class SessionStore:
    def __init__(self, ttl_seconds: int) -> None:
        self.ttl_seconds = ttl_seconds
        self._lock = threading.Lock()
        self._sessions: Dict[str, Session] = {}

    def create(self, user_id: str) -> Session:
        now = time.time()
        session = Session(
            token=secrets.token_urlsafe(32),
            user_id=user_id,
            created_at=now,
            expires_at=now + self.ttl_seconds,
        )
        with self._lock:
            self._sessions[session.token] = session
        return session

    def get(self, token: Optional[str]) -> Optional[Session]:
        if not token:
            return None
        with self._lock:
            session = self._sessions.get(token)
            if not session:
                return None
            if session.expires_at <= time.time():
                self._sessions.pop(token, None)
                return None
            return session

    def delete(self, token: Optional[str]) -> None:
        if not token:
            return
        with self._lock:
            self._sessions.pop(token, None)

    def delete_for_user(self, user_id: str) -> None:
        with self._lock:
            for token, session in list(self._sessions.items()):
                if session.user_id == user_id:
                    self._sessions.pop(token, None)


_store: Optional[SessionStore] = None


def get_session_store() -> SessionStore:
    global _store
    if _store is None:
        from app.config import get_settings

        _store = SessionStore(get_settings().session_ttl_hours * 3600)
    return _store
