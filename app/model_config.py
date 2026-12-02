"""Database-backed model configuration.

`model_catalog` is a registry of models the operator has added. Each row is
one model: its category (llm / image), provider, model name, an optional
endpoint URL and Azure version, and an active flag.

Exactly one model is active per category, and that is what the services use:

* LLM calls go to the active `llm` model's provider, model name and (optional)
  endpoint override;
* image generation goes to the active `image` model's backend, model name and
  (optional) endpoint override.

Any provider id is accepted, so new OpenAI-compatible providers need no code
change — just credentials in the environment. When no model is active the
environment values (`LLM_PROVIDER`/`LLM_MODEL_*`, `IMAGE_BACKEND`/`IMAGE_MODEL_*`)
are used as a fallback.
"""
from __future__ import annotations

import threading
from datetime import datetime, timezone
from typing import List, Optional

from app.config import get_settings
from app.db import get_db

MODEL_KINDS = ("llm", "image")

_catalog_cache: Optional[List[dict]] = None
_catalog_lock = threading.Lock()


def reset_cache() -> None:
    """Drop the in-process catalog cache (call after writes)."""
    global _catalog_cache
    with _catalog_lock:
        _catalog_cache = None


def _load_catalog() -> List[dict]:
    global _catalog_cache
    with _catalog_lock:
        if _catalog_cache is not None:
            return _catalog_cache
        with get_db().connection() as conn:
            rows = conn.execute(
                "SELECT id, kind, provider, model, endpoint, api_version, api_key, "
                "is_active, created_at FROM model_catalog ORDER BY kind, id"
            ).fetchall()
        _catalog_cache = [
            {
                "id": row["id"],
                "kind": row["kind"],
                "provider": row["provider"],
                "model": row["model"],
                "endpoint": row["endpoint"] or "",
                "api_version": row["api_version"] or "",
                "api_key": row["api_key"] or "",
                "is_active": bool(row["is_active"]),
                "created_at": row["created_at"],
            }
            for row in rows
        ]
        return _catalog_cache


def _public(entry: dict) -> dict:
    """A copy safe to send to the UI: the API key is replaced by a flag."""
    out = dict(entry)
    out["has_api_key"] = bool(out.pop("api_key", ""))
    return out


def list_model_entries(kind: Optional[str] = None) -> List[dict]:
    """Every registered model (optionally filtered to one category).
    API keys are never included; use `has_api_key` instead."""
    entries = _load_catalog()
    if kind is not None:
        entries = [e for e in entries if e["kind"] == kind]
    return [_public(e) for e in entries]


def active_entry(kind: str) -> Optional[dict]:
    """The active model for `kind`, or None when the env defaults apply.
    Includes the API key — for internal use, never serialized directly."""
    for entry in _load_catalog():
        if entry["kind"] == kind and entry["is_active"]:
            return dict(entry)
    return None


def resolve_api_key(kind: str, provider: str, entry_key: Optional[str]) -> str:
    """The key a provider should use: the model's own key when set, else the
    provider's key from the environment."""
    if entry_key:
        return entry_key
    s = get_settings()
    provider = (provider or "").lower()
    table = {
        "llm": {
            "openai": s.openai_api_key,
            "anthropic": s.anthropic_api_key,
            "gemini": s.gemini_api_key,
            "kimi": s.kimi_api_key,
            "azure": s.azure_api_key,
            "custom": s.custom_api_key,
        },
        "image": {
            "openai": s.openai_api_key,
            "azure": s.azure_api_key,
            "gemini": s.gemini_api_key,
            "qwen": s.qwen_api_key,
        },
    }
    return table.get(kind, {}).get(provider, "")


def get_model_setting(key: str, default: str = "") -> str:
    """Resolve a legacy `llm_model_*` / `image_model_*` key.

    The services now read the active entry directly; this helper remains for
    callers that only know the key, so a provider's model name resolves to the
    active model of that provider (if it is the active one), else `default`
    (normally the environment value).
    """
    for (kind, prefix) in (("llm", "llm_model_"), ("image", "image_model_")):
        if key.startswith(prefix):
            entry = active_entry(kind)
            if entry and entry["provider"] == key[len(prefix):]:
                return entry["model"]
    return default


def get_model_entry(entry_id: int) -> Optional[dict]:
    """One registered model by id, including its API key (internal use)."""
    for entry in _load_catalog():
        if entry["id"] == entry_id:
            return dict(entry)
    return None


def _find_entry(entry_id: int) -> dict:
    entry = get_model_entry(entry_id)
    if entry is None:
        raise ValueError("model not found")
    return entry


def _validate(kind: str, provider: str, model: str, api_key: str) -> None:
    if kind not in MODEL_KINDS:
        raise ValueError("category must be one of " + "|".join(MODEL_KINDS))
    if not provider:
        raise ValueError("provider is required")
    if not model:
        raise ValueError("model name is required")
    if not api_key:
        raise ValueError("api key is required")


def _normalize_endpoint(endpoint: Optional[str]) -> str:
    value = str(endpoint or "").strip()
    if value and not value.lower().startswith(("http://", "https://")):
        raise ValueError("endpoint must start with http:// or https://")
    return value


def _normalize_api_version(provider: str, api_version: Optional[str]) -> str:
    """Azure needs an API version; other providers don't use one, so it is
    dropped rather than stored."""
    if provider != "azure":
        return ""
    return str(api_version or "").strip()


def _set_active(conn, kind: str, entry_id: Optional[int]) -> None:
    """Make `entry_id` the only active model of its category (None clears)."""
    conn.execute("UPDATE model_catalog SET is_active = 0 WHERE kind = ?", (kind,))
    if entry_id is not None:
        conn.execute(
            "UPDATE model_catalog SET is_active = 1 WHERE id = ?", (entry_id,)
        )


def add_model_entry(
    kind: str,
    provider: str,
    model: str,
    endpoint: str = "",
    api_version: str = "",
    api_key: str = "",
) -> dict:
    """Register a model. The first model of a category becomes active.
    An API key is required. `api_version` only applies to Azure."""
    provider = str(provider or "").strip().lower()
    model = str(model or "").strip()
    endpoint = _normalize_endpoint(endpoint)
    api_version = _normalize_api_version(provider, api_version)
    api_key = str(api_key or "").strip()
    _validate(kind, provider, model, api_key)

    for entry in _load_catalog():
        if (entry["kind"] == kind and entry["provider"] == provider
                and entry["model"] == model and entry["endpoint"] == endpoint
                and entry["api_version"] == api_version):
            raise ValueError("that model is already registered")
    has_active = any(e["kind"] == kind and e["is_active"] for e in _load_catalog())

    now = datetime.now(timezone.utc).isoformat()
    with get_db().connection() as conn:
        cur = conn.execute(
            "INSERT INTO model_catalog "
            "(kind, provider, model, endpoint, api_version, api_key, is_active, created_at) "
            "VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            (kind, provider, model, endpoint, api_version, api_key,
             0 if has_active else 1, now),
        )
        entry_id = cur.lastrowid

    reset_cache()
    _invalidate_provider_caches()
    return _public(_find_entry(entry_id))


def update_model_entry(
    entry_id: int,
    model: Optional[str] = None,
    provider: Optional[str] = None,
    endpoint: Optional[str] = None,
    api_version: Optional[str] = None,
    api_key: Optional[str] = None,
    active: Optional[bool] = None,
) -> dict:
    """Edit a model's fields and/or switch it on or off."""
    entry = _find_entry(entry_id)

    sets: List[str] = []
    params: List[object] = []
    if provider is not None:
        value = str(provider).strip().lower()
        if not value:
            raise ValueError("provider is required")
        sets.append("provider = ?")
        params.append(value)
    if model is not None:
        value = str(model).strip()
        if not value:
            raise ValueError("model name is required")
        sets.append("model = ?")
        params.append(value)
    if endpoint is not None:
        sets.append("endpoint = ?")
        params.append(_normalize_endpoint(endpoint))
    if api_version is not None or provider is not None:
        # Re-derive with the (possibly new) provider so switching away from
        # Azure clears a stale version.
        effective_provider = (provider or entry["provider"]).strip().lower()
        raw_version = api_version if api_version is not None else entry["api_version"]
        sets.append("api_version = ?")
        params.append(_normalize_api_version(effective_provider, raw_version))
    if api_key is not None:
        value = str(api_key).strip()
        if not value:
            raise ValueError("api key is required")
        sets.append("api_key = ?")
        params.append(value)

    with get_db().connection() as conn:
        if active is True:
            _set_active(conn, entry["kind"], entry_id)
        elif active is False and entry["is_active"]:
            _set_active(conn, entry["kind"], None)
        if sets:
            conn.execute(
                f"UPDATE model_catalog SET {', '.join(sets)} WHERE id = ?",
                (*params, entry_id),
            )

    reset_cache()
    _invalidate_provider_caches()
    return _public(_find_entry(entry_id))


def delete_model_entry(entry_id: int) -> None:
    """Remove a model. If it was active, the category falls back to env."""
    entry = _find_entry(entry_id)
    with get_db().connection() as conn:
        if entry["is_active"]:
            _set_active(conn, entry["kind"], None)
        conn.execute("DELETE FROM model_catalog WHERE id = ?", (entry_id,))

    reset_cache()
    _invalidate_provider_caches()


def _invalidate_provider_caches() -> None:
    """Clear the factory caches so new jobs pick up the changed settings.
    Imported lazily to avoid a circular import at module load."""
    from app.images import factory as image_factory
    from app.llm import factory as llm_factory

    llm_factory.reset_cache()
    image_factory.reset_cache()
