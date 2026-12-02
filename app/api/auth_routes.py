"""Login / logout endpoints and admin user management."""
from __future__ import annotations

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Request, Response, status
from pydantic import BaseModel, Field

from app.api.auth import AuthIdentity, require_admin, require_auth
from app.auth.sessions import get_session_store
from app.auth.users import get_user_store
from app.config import get_settings
from app.images.factory import list_image_catalog
from app.jobs.manager import current_month_start, get_job_manager
from app.llm.base import LLMMessage
from app.llm.factory import _build, list_provider_catalog
from app.model_config import (
    _find_entry,
    active_entry,
    add_model_entry,
    delete_model_entry,
    get_model_setting,
    list_model_entries,
    update_model_entry,
)

router = APIRouter()


class LoginRequest(BaseModel):
    username: str
    password: str


class UserCreateRequest(BaseModel):
    username: str
    password: str
    role: str = Field("user", description="'admin' or 'user'")
    quota_jobs: Optional[int] = Field(None, description="Monthly job limit; null = unlimited")
    quota_tokens: Optional[int] = Field(None, description="Monthly token limit; null = unlimited")


class UserUpdateRequest(BaseModel):
    password: Optional[str] = None
    role: Optional[str] = None
    quota_jobs: Optional[int] = None
    quota_tokens: Optional[int] = None


class ModelEntryCreateRequest(BaseModel):
    kind: str = Field(..., description="'llm' or 'image'")
    provider: str = Field(..., description="e.g. 'azure', 'openai', 'gemini'")
    model: str = Field(..., description="Model or Azure deployment name")
    endpoint: str = Field("", description="Optional base URL / Azure endpoint")
    api_version: str = Field("", description="Azure only, e.g. 2024-02-15-preview")
    api_key: str = Field(..., min_length=1, description="API key for this model")


class ModelEntryUpdateRequest(BaseModel):
    provider: Optional[str] = None
    model: Optional[str] = None
    endpoint: Optional[str] = None
    api_version: Optional[str] = None
    api_key: Optional[str] = Field(None, min_length=1, description="Omit to keep the saved key")
    active: Optional[bool] = None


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
    mgr = get_job_manager()
    month_since = current_month_start()
    users = []
    for u in get_user_store().list():
        pub = u.to_public()
        pub["usage"] = mgr.usage_summary(user_id=u.id)
        pub["month_usage"] = mgr.usage_summary(user_id=u.id, since=month_since)
        users.append(pub)
    return {"users": users, "period": "month"}


@router.post("/users", tags=["users"])
async def create_user(req: UserCreateRequest, _: AuthIdentity = Depends(require_admin)) -> dict:
    try:
        user = get_user_store().create(
            req.username, req.password, req.role,
            quota_jobs=req.quota_jobs, quota_tokens=req.quota_tokens,
        )
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    return {"user": user.to_public()}


@router.patch("/users/{user_id}", tags=["users"])
async def update_user(user_id: str, req: UserUpdateRequest,
                      _: AuthIdentity = Depends(require_admin)) -> dict:
    provided = req.model_fields_set
    if not provided:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="nothing to update")
    fields: dict = {}
    if "password" in provided:
        fields["password"] = req.password
    if "role" in provided:
        fields["role"] = req.role
    if "quota_jobs" in provided:
        fields["quota_jobs"] = req.quota_jobs
    if "quota_tokens" in provided:
        fields["quota_tokens"] = req.quota_tokens
    try:
        user = get_user_store().update(user_id, **fields)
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


def _model_payload() -> dict:
    """The model registry plus env fallbacks and the provider/backend
    catalogs (labels and credential hints) for the admin UI."""
    s = get_settings()

    def public(entry: Optional[dict]) -> Optional[dict]:
        if not entry:
            return None
        out = dict(entry)
        out["has_api_key"] = bool(out.pop("api_key", ""))
        return out

    return {
        "entries": list_model_entries(),
        "active": {
            "llm": public(active_entry("llm")),
            "image": public(active_entry("image")),
        },
        "env": {
            "llm_provider": s.llm_provider,
            "llm_model": {
                "openai": s.llm_model_openai,
                "anthropic": s.llm_model_anthropic,
                "gemini": s.llm_model_gemini,
                "kimi": s.llm_model_kimi,
                "azure": s.llm_model_azure,
                "custom": s.llm_model_custom,
            },
            "llm_api_version": s.azure_api_version,
            "image_backend": s.image_backend,
            "image_model": {
                "openai": s.image_model_openai,
                "azure": s.image_model_azure,
                "gemini": s.image_model_gemini,
                "qwen": s.image_model_qwen,
            },
        },
        "providers": list_provider_catalog(),
        "image_backends": list_image_catalog(),
    }


@router.get("/admin/models", tags=["admin"])
async def get_model_settings(_: AuthIdentity = Depends(require_admin)) -> dict:
    return _model_payload()


@router.post("/admin/models/entries", tags=["admin"])
async def create_model_entry(
    req: ModelEntryCreateRequest,
    _: AuthIdentity = Depends(require_admin),
) -> dict:
    try:
        add_model_entry(
            req.kind, req.provider, req.model,
            endpoint=req.endpoint, api_version=req.api_version,
            api_key=req.api_key,
        )
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))
    return _model_payload()


@router.patch("/admin/models/entries/{entry_id}", tags=["admin"])
async def patch_model_entry(
    entry_id: int,
    req: ModelEntryUpdateRequest,
    _: AuthIdentity = Depends(require_admin),
) -> dict:
    if not req.model_fields_set:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="nothing to update")
    fields = req.model_fields_set
    try:
        update_model_entry(
            entry_id,
            provider=req.provider if "provider" in fields else None,
            model=req.model if "model" in fields else None,
            endpoint=req.endpoint if "endpoint" in fields else None,
            api_version=req.api_version if "api_version" in fields else None,
            api_key=req.api_key if "api_key" in fields else None,
            active=req.active if "active" in fields else None,
        )
    except ValueError as e:
        code = (status.HTTP_404_NOT_FOUND if str(e) == "model not found"
                else status.HTTP_400_BAD_REQUEST)
        raise HTTPException(status_code=code, detail=str(e))
    return _model_payload()


@router.post("/admin/models/entries/{entry_id}/test", tags=["admin"])
async def test_model_entry(
    entry_id: int,
    _: AuthIdentity = Depends(require_admin),
) -> dict:
    """Send a tiny prompt through a registered model to verify the connection.

    Any provider/SDK/network failure is reported as `ok: false` with the
    error message so the UI can show it inline.
    """
    import asyncio
    import time

    try:
        entry = _find_entry(entry_id)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))
    if entry["kind"] != "llm":
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="only LLM models can be tested")

    try:
        provider = _build(
            entry["provider"],
            model=entry["model"],
            endpoint=entry["endpoint"],
            api_version=entry["api_version"],
            api_key=entry["api_key"],
        )
    except Exception as e:  # noqa: BLE001 - surfaced to the admin as text
        return {"ok": False, "error": str(e), "model": entry["model"]}

    started = time.perf_counter()
    try:
        resp = await asyncio.wait_for(
            provider.chat(
                [
                    LLMMessage(
                        role="user",
                        content="Reply with the single word: pong",
                    )
                ],
                system="You are a connection test. Be brief.",
                max_tokens=16,
            ),
            timeout=30,
        )
    except asyncio.TimeoutError:
        return {"ok": False, "error": "the model did not respond within 30s",
                "model": entry["model"]}
    except Exception as e:  # noqa: BLE001
        return {"ok": False, "error": f"{type(e).__name__}: {e}",
                "model": entry["model"]}

    latency = int((time.perf_counter() - started) * 1000)
    text = (resp.text if hasattr(resp, "text") else "") or ""
    return {
        "ok": True,
        "model": entry["model"],
        "provider": entry["provider"],
        "latency_ms": latency,
        "reply": text.strip()[:120],
    }


@router.delete("/admin/models/entries/{entry_id}", tags=["admin"])
async def remove_model_entry(
    entry_id: int,
    _: AuthIdentity = Depends(require_admin),
) -> dict:
    try:
        delete_model_entry(entry_id)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail=str(e))
    return _model_payload()
