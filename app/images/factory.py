"""Image provider factory. Resolves the active backend from IMAGE_BACKEND.

SDK imports are deferred so the service boots even when a given backend's SDK
isn't installed (only the active backend needs to be importable).
"""
from __future__ import annotations

from functools import lru_cache
from typing import Optional

from app.config import get_settings
from app.images.base import ImageProvider
from app.model_config import active_entry, list_model_entries


def _build(
    backend: str,
    model: Optional[str] = None,
    endpoint: Optional[str] = None,
    api_version: Optional[str] = None,
    api_key: Optional[str] = None,
) -> ImageProvider:
    extra = {
        "model_override": model,
        "endpoint_override": endpoint,
        "api_version_override": api_version,
        "api_key_override": api_key,
    }
    b = backend.lower()
    if b == "openai":
        from app.images.openai_image import OpenAIImageProvider
        return OpenAIImageProvider(**extra)
    if b == "azure":
        from app.images.openai_image import OpenAIImageProvider
        return OpenAIImageProvider(azure=True, **extra)
    if b == "gemini":
        from app.images.gemini_image import GeminiImageProvider
        return GeminiImageProvider(**extra)
    if b == "qwen":
        from app.images.qwen_image import QwenImageProvider
        return QwenImageProvider(**extra)
    raise ValueError(f"unknown image backend: {backend}")


@lru_cache
def get_image_provider() -> ImageProvider:
    """Return the image backend. The active entry in the admin model registry
    wins (backend + model + optional endpoint); otherwise IMAGE_BACKEND and its
    per-backend model env value are used."""
    entry = active_entry("image")
    if entry:
        return _build(
            entry["provider"],
            model=entry["model"],
            endpoint=entry["endpoint"],
            api_version=entry["api_version"],
            api_key=entry["api_key"],
        )
    s = get_settings()
    return _build(s.image_backend)


def reset_cache() -> None:
    """Forget the cached provider (after an admin model change)."""
    get_image_provider.cache_clear()


CATALOG: list[dict] = [
    {"id": "openai", "label": "[OI]", "env": "OPENAI_API_KEY"},
    {"id": "azure", "label": "Azure [OI]", "env": "AZURE_API_KEY + AZURE_ENDPOINT"},
    {"id": "gemini", "label": "Google Gemini / Imagen", "env": "GEMINI_API_KEY"},
    {"id": "qwen", "label": "Qwen / DashScope", "env": "QWEN_API_KEY"},
]


def list_image_catalog() -> list[dict]:
    """Image backends with a `configured` flag for the admin UI."""
    s = get_settings()
    configured = {
        "openai": bool(
            s.openai_api_key or (s.custom_base_url and s.custom_api_key)
        ),
        "azure": bool(s.azure_api_key and s.azure_endpoint),
        "gemini": bool(s.gemini_api_key),
        "qwen": bool(s.qwen_api_key),
    }
    # A registered model that supplies its own key is usable without env keys.
    for entry in list_model_entries():
        if entry["kind"] == "image" and entry["has_api_key"]:
            configured[entry["provider"]] = True
    return [{**p, "configured": configured.get(p["id"], False)} for p in CATALOG]
