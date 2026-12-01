"""Login / logout endpoints and admin user management."""
from __future__ import annotations

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from pydantic import BaseModel, Field

from app.api.auth import AuthIdentity, require_admin, require_auth
from app.auth.sessions import get_session_store
from app.auth.users import get_user_store
from app.config import get_settings

router = APIRouter()


class LoginRequest(BaseModel):
    username: str
    password: str


class UserCreateRequest(BaseModel):
    username: str
    password: str
    role: str = Field("user", description="'admin' or 'user'")


class UserUpdateRequest(BaseModel):
    password: Optional[str] = None
    role: Optional[str] = None


def _set_session_cookie(response: Response, token: str) -> None:
    s = get_settings()
    response.set_cookie(
        key=s.session_cookie_name,
        value=token,
        max_age=s.session_ttl_hours * 3600,
        httponly=True,
        samesite="lax",
        secure=s.session_cookie_secure,
        path="/",
    )


def _clear_session_cookie(response: Response) -> None:
    response.delete_cookie(get_settings().session_cookie_name, path="/")


@router.post("/auth/login", tags=["auth"])
async def login(req: LoginRequest, response: Response) -> dict:
    user = get_user_store().authenticate(req.username, req.password)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                            detail="invalid username or password")
    session = get_session_store().create(user.id)
    _set_session_cookie(response, session.token)
    return {"user": user.to_public()}


@router.post("/auth/logout", tags=["auth"])
async def logout(request: Request, response: Response) -> dict:
    token = request.cookies.get(get_settings().session_cookie_name)
    get_session_store().delete(token)
    _clear_session_cookie(response)
    return {"ok": True}


@router.get("/auth/me", tags=["auth"])
async def me(identity: AuthIdentity = Depends(require_auth)) -> dict:
    if identity.kind == "api_key":
        return {"user": {"id": None, "username": identity.username, "role": identity.role}}
    user = get_user_store().get(identity.user_id or "")
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="user not found")
    return {"user": user.to_public()}


@router.get("/users", tags=["users"])
async def list_users(_: AuthIdentity = Depends(require_admin)) -> dict:
    return {"users": [u.to_public() for u in get_user_store().list()]}


@router.post("/users", tags=["users"])
async def create_user(req: UserCreateRequest, _: AuthIdentity = Depends(require_admin)) -> dict:
    try:
        user = get_user_store().create(req.username, req.password, req.role)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    return {"user": user.to_public()}


@router.patch("/users/{user_id}", tags=["users"])
async def update_user(user_id: str, req: UserUpdateRequest,
                      _: AuthIdentity = Depends(require_admin)) -> dict:
    if req.password is None and req.role is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="nothing to update")
    try:
        user = get_user_store().update(user_id, password=req.password, role=req.role)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    if req.password is not None:
        # Force the affected user to sign in again with the new password.
        get_session_store().delete_for_user(user_id)
    return {"user": user.to_public()}


@router.delete("/users/{user_id}", tags=["users"])
async def delete_user(user_id: str, identity: AuthIdentity = Depends(require_admin)) -> dict:
    if identity.user_id and identity.user_id == user_id:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="you cannot delete your own account")
    try:
        ok = get_user_store().delete(user_id)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    if not ok:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="user not found")
    get_session_store().delete_for_user(user_id)
    return {"ok": True}
