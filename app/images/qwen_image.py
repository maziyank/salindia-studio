"""Qwen-Image generation via Alibaba DashScope.

DashScope exposes an OpenAI-compatible `/images/generations` endpoint in its
"compatible-mode", so we reuse the OpenAI client pointed at the DashScope base
URL. Model and base URL are configurable so any DashScope image model works
(qwen-image, wanx2.1-t2i-*, ...).

Config: QWEN_API_KEY + IMAGE_MODEL_QWEN + QWEN_BASE_URL.
"""
from __future__ import annotations

from typing import Optional

from openai import AsyncOpenAI

from app.config import get_settings
from app.model_config import get_model_setting
from app.images.base import ImageProvider, image_bytes_from_item


class QwenImageProvider(ImageProvider):
    name = "qwen"

    def __init__(
        self,
        *,
        model_override: Optional[str] = None,
        endpoint_override: Optional[str] = None,
        api_version_override: Optional[str] = None,
        api_key_override: Optional[str] = None,
    ) -> None:
        s = get_settings()
        del api_version_override  # Azure-only; accepted for a uniform signature
        self.api_key = api_key_override or s.qwen_api_key
        self.base_url = (
            endpoint_override or s.qwen_base_url
            or "https://dashscope.aliyuncs.com/compatible-mode/v1"
        )
        self.model = model_override or get_model_setting(
            "image_model_qwen", s.image_model_qwen
        )
        self._client: Optional[AsyncOpenAI] = None

    def _ensure_client(self) -> AsyncOpenAI:
        if self._client is None:
            self._client = AsyncOpenAI(api_key=self.api_key, base_url=self.base_url)
        return self._client

    def available(self) -> bool:
        return bool(self.api_key and self.model and self.base_url)

    async def generate(self, prompt: str, *, size: str = "1024x1024") -> bytes:
        client = self._ensure_client()
        resp = await client.images.generate(
            model=self.model, prompt=prompt, size=size, n=1
        )
        return await image_bytes_from_item(resp.data[0])
