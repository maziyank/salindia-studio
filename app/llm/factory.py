"""LLM factory. Resolves the active provider from settings, with a thin
runtime override so a per-job request can ask for a specific provider
(used by tests and future per-tenant routing).

Provider SDK imports are deferred so the service can boot even if some SDKs
aren't installed (only the active provider needs to be importable).
"""
from __future__ import annotations

from functools import lru_cache
from typing import Optional

from app.config import get_settings
from app.llm.base import LLMProvider
from app.model_config import active_entry, get_model_entry, list_model_entries


def _build(
    provider: str,
    model: Optional[str] = None,
    endpoint: Optional[str] = None,
    api_version: Optional[str] = None,
    api_key: Optional[str] = None,
) -> LLMProvider:
    """Build a provider. `model`/`endpoint`/`api_version`/`api_key` override the
    env-derived values (they come from the active entry in the admin model
    registry). Only Azure uses `api_version`."""
    extra = {
        "model_override": model,
        "endpoint_override": endpoint,
        "api_version_override": api_version,
        "api_key_override": api_key,
    }
    p = provider.lower()
    if p == "openai":
        from app.llm.openai_provider import OpenAIProvider
        prov = OpenAIProvider(kimi=False, **extra)
    elif p == "kimi":
        from app.llm.openai_provider import OpenAIProvider
        prov = OpenAIProvider(kimi=True, **extra)
    elif p == "anthropic":
        from app.llm.anthropic_provider import AnthropicProvider
        prov = AnthropicProvider(**extra)
    elif p == "gemini":
        from app.llm.gemini_provider import GeminiProvider
        prov = GeminiProvider(**extra)
    elif p == "azure":
        from app.llm.azure_provider import AzureOpenAIProvider
        prov = AzureOpenAIProvider(**extra)
    elif p == "custom":
        from app.llm.custom_provider import CustomOpenAICompatibleProvider
        prov = CustomOpenAICompatibleProvider(**extra)
    else:
        raise ValueError(f"unknown LLM provider: {provider}")
    if not prov.available():
        raise RuntimeError(
            f"LLM provider '{p}' is not configured. Set the corresponding API key in .env."
        )
    return prov


_cached: dict = {}


def get_llm(
    override: Optional[str] = None, entry_id: Optional[int] = None
) -> LLMProvider:
    """Return the LLM provider.

    `entry_id` selects a specific model registered in the admin model
    registry (per-job/session override) and uses its provider, model name,
    endpoint and key. `override` is a bare provider id. With neither, return
    the cached default, which follows the active entry in the admin model
    registry (or the env values when no model is active)."""
    if entry_id is not None:
        entry = get_model_entry(entry_id)
        if not entry or entry["kind"] != "llm":
            raise ValueError(f"LLM model {entry_id} not found")
        return _build(
            entry["provider"],
            model=entry["model"],
            endpoint=entry["endpoint"],
            api_version=entry["api_version"],
            api_key=entry["api_key"],
        )
    if override:
        return _build(override)
    if "default" not in _cached:
        entry = active_entry("llm")
        if entry:
            _cached["default"] = _build(
                entry["provider"],
                model=entry["model"],
                endpoint=entry["endpoint"],
                api_version=entry["api_version"],
                api_key=entry["api_key"],
            )
        else:
            s = get_settings()
            _cached["default"] = _build(
                get_model_setting("llm_provider", s.llm_provider)
            )
    return _cached["default"]


def reset_cache() -> None:
    """Forget the cached default provider (after an admin model change)."""
    _cached.clear()


# Static catalog of every provider the factory can build, in display order,
# with human labels and the env vars needed to enable each. The web UI uses
# this to render all providers and show hints for the ones not yet configured.
PROVIDER_CATALOG: list[dict] = [
    {"id": "openai", "label": "OpenAI", "env": "OPENAI_API_KEY"},
    {"id": "anthropic", "label": "Anthropic / Claude", "env": "ANTHROPIC_API_KEY"},
    {"id": "gemini", "label": "Google Gemini", "env": "GEMINI_API_KEY"},
    {"id": "kimi", "label": "Kimi / Moonshot", "env": "KIMI_API_KEY"},
    {"id": "azure", "label": "Azure [OI]", "env": "AZURE_API_KEY + AZURE_ENDPOINT"},
    {"id": "custom", "label": "Custom ([OI]-compatible)",
     "env": "CUSTOM_BASE_URL (+ CUSTOM_API_KEY)"},
]


def list_available_providers() -> list[str]:
    """Which providers have credentials configured. Used by the /health endpoint.
    Does NOT verify the SDK is installed or that a model name is set - just
    checks configuration."""
    s = get_settings()
    out = []
    if s.openai_api_key:
        out.append("openai")
    if s.kimi_api_key:
        out.append("kimi")
    if s.anthropic_api_key:
        out.append("anthropic")
    if s.gemini_api_key:
        out.append("gemini")
    if s.azure_api_key and s.azure_endpoint:
        out.append("azure")
    if s.custom_base_url:
        out.append("custom")
    # A registered model that supplies its own key is usable without env keys.
    for entry in list_model_entries():
        if entry["kind"] == "llm" and entry["has_api_key"]:
            if entry["provider"] not in out:
                out.append(entry["provider"])
    return out


def list_provider_catalog() -> list[dict]:
    """Full provider catalog with a `configured` flag for each entry, so the UI
    can show every option while disabling the ones missing credentials."""
    configured = set(list_available_providers())
    s = get_settings()
    out = []
    for p in PROVIDER_CATALOG:
        entry = {**p, "configured": p["id"] in configured}
        # Let the operator rename the generic provider for a clearer dropdown.
        custom_label = s.custom_label
        if p["id"] == "custom" and custom_label:
            entry["label"] = custom_label
        out.append(entry)
    return out
