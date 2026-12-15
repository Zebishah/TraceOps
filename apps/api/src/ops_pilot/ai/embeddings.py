"""Gemini text embeddings with bounded retries and strict validation."""

import asyncio
import logging
import math
from functools import lru_cache
from typing import Any, Literal

import httpx

from ops_pilot.core.config import get_settings
from ops_pilot.integrations.observability import observe_external_call
from ops_pilot.integrations.retry import request_with_retry

logger = logging.getLogger(__name__)

MAX_CONCURRENT_EMBEDDING_REQUESTS = 3
MAX_EMBEDDING_ATTEMPTS = 3
EMBEDDING_BATCH_SIZE = 16

_embedding_semaphore: asyncio.Semaphore | None = None


def get_embedding_semaphore() -> asyncio.Semaphore:
    global _embedding_semaphore
    if _embedding_semaphore is None:
        _embedding_semaphore = asyncio.Semaphore(MAX_CONCURRENT_EMBEDDING_REQUESTS)
    return _embedding_semaphore


@lru_cache
def get_gemini_embedding_client() -> httpx.AsyncClient:
    settings = get_settings()
    return httpx.AsyncClient(
        base_url="https://generativelanguage.googleapis.com",
        headers={
            "x-goog-api-key": settings.gemini_api_key,
            "Content-Type": "application/json",
        },
        timeout=settings.gemini_timeout_seconds,
    )


async def close_gemini_embedding_client() -> None:
    if get_gemini_embedding_client.cache_info().currsize:
        await get_gemini_embedding_client().aclose()
        get_gemini_embedding_client.cache_clear()


def validate_embedding_response(
    *,
    payload: Any,
    expected_count: int,
    expected_dimension: int,
) -> list[list[float]]:
    """Gemini returns vectors in request order. Validate and normalize each."""
    data = payload.get("embeddings") if isinstance(payload, dict) else None
    if not isinstance(data, list) or len(data) != expected_count:
        raise RuntimeError("Gemini embedding count does not match input count")

    vectors: list[list[float]] = []
    for item in data:
        raw = item.get("values") if isinstance(item, dict) else None
        if not isinstance(raw, list) or len(raw) != expected_dimension:
            raise RuntimeError("Gemini embedding dimension does not match configuration")
        vector: list[float] = []
        for value in raw:
            if isinstance(value, bool) or not isinstance(value, (int, float)):
                raise RuntimeError("Gemini returned a nonnumeric embedding value")
            number = float(value)
            if not math.isfinite(number):
                raise RuntimeError("Gemini returned a nonfinite embedding value")
            vector.append(number)
        norm = math.hypot(*vector)
        if not math.isfinite(norm) or norm == 0:
            raise RuntimeError("Gemini returned an invalid embedding norm")
        vectors.append([value / norm for value in vector])
    return vectors


async def _embed(
    texts: list[str],
    *,
    task_type: Literal["RETRIEVAL_DOCUMENT", "RETRIEVAL_QUERY"],
) -> list[list[float]]:
    if not texts:
        return []

    settings = get_settings()
    client = get_gemini_embedding_client()
    model = f"models/{settings.embedding_model}"
    vectors: list[list[float]] = []

    async def embed_batch(batch: list[str]) -> list[list[float]]:
        requests = [
            {
                "model": model,
                "content": {"parts": [{"text": text}]},
                "taskType": task_type,
                "outputDimensionality": settings.embedding_dimension,
            }
            for text in batch
        ]

        async def send_request(attempt: int) -> httpx.Response:
            async def call() -> httpx.Response:
                async with get_embedding_semaphore():
                    return await client.post(
                        f"/v1beta/{model}:batchEmbedContents",
                        json={"requests": requests},
                    )

            return await observe_external_call(
                provider="gemini",
                operation="embeddings",
                metadata={"model": settings.embedding_model, "attempt": attempt + 1},
                call=call,
            )

        response = await request_with_retry(
            send=send_request,
            max_attempts=MAX_EMBEDDING_ATTEMPTS,
        )
        logger.info(
            "external_http_response",
            extra={
                "provider": "gemini",
                "operation": "embeddings",
                "model": settings.embedding_model,
                "status_code": response.status_code,
            },
        )
        response.raise_for_status()
        return validate_embedding_response(
            payload=response.json(),
            expected_count=len(batch),
            expected_dimension=settings.embedding_dimension,
        )

    for start in range(0, len(texts), EMBEDDING_BATCH_SIZE):
        vectors.extend(await embed_batch(texts[start : start + EMBEDDING_BATCH_SIZE]))
    return vectors


async def embed_texts(texts: list[str]) -> list[list[float]]:
    return await _embed(texts, task_type="RETRIEVAL_DOCUMENT")


async def embed_query(query: str) -> list[float]:
    return (await _embed([query], task_type="RETRIEVAL_QUERY"))[0]
