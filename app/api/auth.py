"""Authentication for the REST API, SSE/WS streams, and the MCP mount.

The web UI signs in with a username + password and carries an HttpOnly
session cookie. Programmatic clients may instead send one of the keys from
`API_KEYS` as `X-API-Key` or `Authorization: Bearer <key>`.

WebSocket auth reads the session cookie from the handshake (browsers send it
automatically); a `?api_key=` query param is still accepted for scripts.
MCP auth is handled by `MCPAuthMiddleware` with the same `API_KEYS`.
"""
from __future__ import annotations

import json
from dataclasses import dataclass
from typing import List, Optional

from fastapi import Depends, Header, HTTPException, Query, Request, WebSocket, status

from app.auth.sessions import get_session_store
from app.auth.users import get_user_store
from app.config import get_settings


@dataclass
class AuthIdentity:
    kind: str  # "user" | "api_key"
    username: str
    role: str = "user"
    user_id: Optional[str] = None

    @property
    def is_admin(self) -> bool:
        return self.role == "admin"


def _unauthorized(detail: str = "authentication required") -> HTTPException:
    return HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=detail)


def _bearer(header: Optional[str]) -> Optional[str]:
    if header and header.lower().startswith("bearer "):
        return header[7:].strip()
    return None


def _api_key_identity(key: Optional[str]) -> Optional[AuthIdentity]:
    """A valid service key acts as an admin (full programmatic access)."""
    if key and key in get_settings().api_keys:
        return AuthIdentity(kind="api_key", username="api-key", role="admin")
    return None


def _session_identity(token: Optional[str]) -> Optional[AuthIdentity]:
    session = get_session_store().get(token)
    if not session:
        return None
    user = get_user_store().get(session.user_id)
    if not user:
        return None
    return AuthIdentity(kind="user", username=user.username, role=user.role, user_id=user.id)


async def require_auth(
    request: Request,
    x_api_key: Optional[str] = Header(default=None, alias="X-API-Key"),
    authorization: Optional[str] = Header(default=None),
) -> AuthIdentity:
    identity = _api_key_identity(x_api_key) or _api_key_identity(_bearer(authorization))
    if identity:
        return identity
    identity = _session_identity(request.cookies.get(get_settings().session_cookie_name))
    if identity:
        return identity
    raise _unauthorized()


async def require_admin(identity: AuthIdentity = Depends(require_auth)) -> AuthIdentity:
    if not identity.is_admin:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN,
                            detail="admin privileges required")
    return identity


async def require_auth_sse(
    request: Request,
    x_api_key: Optional[str] = Header(default=None, alias="X-API-Key"),
    api_key: Optional[str] = Query(default=None),
) -> AuthIdentity:
    """Auth for the SSE stream. Browser `EventSource` sends the session cookie
    automatically; scripts may pass `X-API-Key` or `?api_key=`."""
    identity = _api_key_identity(x_api_key) or _api_key_identity(api_key)
    if identity:
        return identity
    identity = _session_identity(request.cookies.get(get_settings().session_cookie_name))
    if identity:
        return identity
    raise _unauthorized()


async def require_auth_ws(websocket: WebSocket) -> AuthIdentity:
    """Auth for the WebSocket stream (cookie from the handshake, or `?api_key=`)."""
    identity = _api_key_identity(websocket.query_params.get("api_key"))
    if identity:
        return identity
    identity = _session_identity(websocket.cookies.get(get_settings().session_cookie_name))
    if identity:
        return identity
    raise _unauthorized("invalid or missing credentials")


class MCPAuthMiddleware:
    """Pure-ASGI middleware guarding the mounted MCP app.

    Requests whose path is under `path_prefix` must present one of `api_keys`
    either as `X-API-Key` or as `Authorization: Bearer <key>`. Everything else
    is passed through untouched.
    """

    def __init__(self, app, path_prefix: str = "/mcp", api_keys: Optional[List[str]] = None) -> None:
        self.app = app
        self.path_prefix = "/" + path_prefix.strip("/")
        self.api_keys = api_keys or []

    def _guards(self, path: str) -> bool:
        return path == self.path_prefix or path.startswith(self.path_prefix + "/")

    def _presented_key(self, scope) -> str:
        headers = {k.decode("latin-1").lower(): v.decode("latin-1") for k, v in scope.get("headers", [])}
        key = headers.get("x-api-key", "")
        if not key:
            auth = headers.get("authorization", "")
            if auth.lower().startswith("bearer "):
                key = auth[7:].strip()
        return key

    async def __call__(self, scope, receive, send) -> None:
        if scope["type"] != "http" or not self._guards(scope.get("path", "")):
            await self.app(scope, receive, send)
            return
        if self.api_keys and self._presented_key(scope) in self.api_keys:
            await self.app(scope, receive, send)
            return
        body = json.dumps({"error": "unauthorized", "detail": "invalid or missing API key"}).encode()
        await send({
            "type": "http.response.start",
            "status": status.HTTP_401_UNAUTHORIZED,
            "headers": [(b"content-type", b"application/json"),
                        (b"content-length", str(len(body)).encode())],
        })
        await send({"type": "http.response.body", "body": body})
