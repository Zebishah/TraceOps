import asyncio
import math
from types import SimpleNamespace
from unittest.mock import AsyncMock

import httpx
import pytest

import ops_pilot.ai.embeddings as embeddings_module


def test_embedding_batches_preserve_order_and_task_type(monkeypatch):
    requests = []

    async def post(url, *, json):
        assert url == "/v1beta/models/gemini-embedding-001:batchEmbedContents"
        requests.extend(json["requests"])
        return httpx.Response(
            200,
            request=httpx.Request("POST", f"https://generativelanguage.googleapis.com{url}"),
            json={
                "embeddings": [
                    {"values": [float(item["content"]["parts"][0]["text"]), 1.0]}
                    for item in json["requests"]
                ]
            },
        )

    monkeypatch.setattr(
        embeddings_module,
        "get_settings",
        lambda: SimpleNamespace(embedding_model="gemini-embedding-001", embedding_dimension=2),
    )
    monkeypatch.setattr(
        embeddings_module,
        "get_gemini_embedding_client",
        lambda: SimpleNamespace(post=AsyncMock(side_effect=post)),
    )
    monkeypatch.setattr(embeddings_module, "EMBEDDING_BATCH_SIZE", 2)
    vectors = asyncio.run(embeddings_module.embed_texts(["1", "2", "3"]))
    assert len(vectors) == 3
    assert [v[0] for v in vectors] == pytest.approx(
        [i / math.hypot(i, 1) for i in range(1, 4)]
    )
    assert all(r["taskType"] == "RETRIEVAL_DOCUMENT" for r in requests)
    assert all(r["outputDimensionality"] == 2 for r in requests)
    query = asyncio.run(embeddings_module.embed_query("4"))
    assert math.hypot(*query) == pytest.approx(1.0)
    assert requests[-1]["taskType"] == "RETRIEVAL_QUERY"


def test_empty_embeddings_do_not_call_provider(monkeypatch):
    client = AsyncMock()
    monkeypatch.setattr(embeddings_module, "get_gemini_embedding_client", lambda: client)
    assert asyncio.run(embeddings_module.embed_texts([])) == []
    client.post.assert_not_called()
