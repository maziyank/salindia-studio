"""Google Gemini / Imagen image generation via the google-genai SDK.

Config: GEMINI_API_KEY + IMAGE_MODEL_GEMINI (e.g. imagen-3.0-generate-002).
Imagen controls output shape with an aspect ratio rather than pixel size, so
the `size` argument is accepted for interface parity but not used here.
"""
from __future__ import annotations

from typing import Any, Optional

from app.config import get_settings
from app.model_config import get_model_setting
from app.images.base import ImageProvider


class GeminiImageProvider(ImageProvider):
    name = "gemini"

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
        self.api_key = api_key_override or s.gemini_api_key
        # Gemini has no endpoint setting; an override is accepted for a
        # uniform factory signature but not used.
        self.model = model_override or get_model_setting(
            "image_model_gemini", s.image_model_gemini
        )
        self._client: Optional[Any] = None

    def _ensure_client(self) -> Any:
        if self._client is None:
            from google import genai
            self._client = genai.Client(api_key=self.api_key)
        return self._client

    def available(self) -> bool:
        return bool(self.api_key and self.model)

    async def generate(self, prompt: str, *, size: str = "1024x1024") -> bytes:
        from google.genai import types as gtypes

        client = self._ensure_client()
        resp = await client.aio.models.generate_images(
            model=self.model,
            prompt=prompt,
            config=gtypes.GenerateImagesConfig(number_of_images=1),
        )
        images = getattr(resp, "generated_images", None) or []
        if not images:
            raise RuntimeError("gemini returned no images")
        data = getattr(images[0].image, "image_bytes", None)
        if not data:
            raise RuntimeError("gemini image had no bytes")
        return data
