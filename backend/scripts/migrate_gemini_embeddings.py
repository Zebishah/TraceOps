"""Copy existing Qdrant payloads into separate Gemini collections.

Stop all document/memory/knowledge writes and drain workers before running.
Never deletes source collections. Resume interrupted copies using the same
point IDs, only while sources are unchanged. Otherwise use fresh targets.
"""

import argparse
import asyncio
from typing import Any

from qdrant_client import models

from ops_pilot.ai.embeddings import close_gemini_embedding_client, embed_texts
from ops_pilot.core.config import get_settings
from ops_pilot.vectorstore.qdrant import (
    close_qdrant_client,
    ensure_document_collection,
    ensure_memory_collection,
    ensure_project_knowledge_collection,
    get_qdrant_client,
)


def source_text(payload: dict[str, Any], kind: str) -> str:
    if kind == "memory":
        fields = ("category", "summary", "resolution")
        if not all(isinstance(payload.get(field), str) for field in fields):
            raise RuntimeError("Memory payload is missing required text")
        return (
            f"Category: {payload['category']}\n"
            f"Incident summary: {payload['summary']}\n"
            f"Resolution: {payload['resolution']}"
        )
    text = payload.get("text")
    if not isinstance(text, str) or not text.strip():
        raise RuntimeError("Source payload is missing text")
    return text


async def copy_collection(source: str, target: str, kind: str, allow_missing: bool) -> None:
    client = get_qdrant_client()
    settings = get_settings()
    if source == target:
        raise RuntimeError("Source and target must be different collections")
    if not await client.collection_exists(collection_name=source):
        if allow_missing and (await client.count(collection_name=target, exact=True)).count == 0:
            print(f"Skipping missing source: {source}")
            return
        raise RuntimeError(f"Source collection not found: {source}")
    expected = (await client.count(collection_name=source, exact=True)).count
    copied = 0
    offset = None
    while True:
        records, next_offset = await client.scroll(
            collection_name=source,
            offset=offset,
            limit=16,
            with_payload=True,
            with_vectors=False,
        )
        if records:
            payloads = [dict(record.payload or {}) for record in records]
            texts = [source_text(payload, kind) for payload in payloads]
            vectors = await embed_texts(texts)
            for payload in payloads:
                payload["embedding_model"] = settings.embedding_model
            await client.upsert(
                collection_name=target,
                points=[
                    models.PointStruct(id=record.id, vector=vector, payload=payload)
                    for record, vector, payload in zip(records, vectors, payloads, strict=True)
                ],
                wait=True,
            )
            copied += len(records)
            print(f"{kind}: {copied}/{expected}")
        if next_offset is None:
            break
        offset = next_offset
    source_count = (await client.count(collection_name=source, exact=True)).count
    target_count = (await client.count(collection_name=target, exact=True)).count
    if source_count != expected or copied != expected or target_count != expected:
        raise RuntimeError(f"Count verification failed for {kind}; do not cut over")
    print(f"Verified {kind}: {target_count} points")


async def run(args: argparse.Namespace) -> None:
    settings = get_settings()
    client = get_qdrant_client()
    aliases = await client.get_aliases()
    alias = f"{args.old_knowledge}__active"
    knowledge_source = next(
        (item.collection_name for item in aliases.aliases if item.alias_name == alias),
        args.old_knowledge,
    )
    pairs = (
        (args.old_documents, settings.qdrant_collection_name, "documents"),
        (args.old_memory, settings.qdrant_memory_collection_name, "memory"),
        (knowledge_source, settings.qdrant_project_knowledge_collection_name, "knowledge"),
    )
    alias_map = {item.alias_name: item.collection_name for item in aliases.aliases}
    sources = {alias_map.get(source, source) for source, _, _ in pairs}
    targets = {target for _, target, _ in pairs}
    if sources & targets or targets & alias_map.keys():
        raise RuntimeError("Target overlaps a source or is an existing alias")
    if f"{settings.qdrant_project_knowledge_collection_name}__active" in alias_map:
        raise RuntimeError("Target knowledge alias already exists; choose a fresh target")
    await ensure_document_collection()
    await ensure_memory_collection()
    await ensure_project_knowledge_collection()
    for source, target, kind in pairs:
        await copy_collection(source, target, kind, args.allow_missing_source)


async def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--old-documents", default="ops_pilot_document_chunks_v2")
    parser.add_argument("--old-memory", default="ops_pilot_incident_memories_v1")
    parser.add_argument("--old-knowledge", default="ops_pilot_project_knowledge_v1")
    parser.add_argument("--allow-missing-source", action="store_true")
    parser.add_argument("--confirm-writes-paused", action="store_true", required=True)
    args = parser.parse_args()
    try:
        await run(args)
    finally:
        await close_gemini_embedding_client()
        await close_qdrant_client()


if __name__ == "__main__":
    asyncio.run(main())
