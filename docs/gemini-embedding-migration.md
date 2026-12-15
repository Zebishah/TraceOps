# Gemini embedding migration

The backend uses gemini-embedding-001 with 1024-dimensional normalized vectors.
The regular synchronous embedding endpoint is free within Google API quotas;
the asynchronous Batch API is not required. Free-tier data may be used to
improve Google's products. Use only synthetic or approved nonconfidential data.

## Backend configuration

Set the following in the local backend .env used for migration and in the
Render backend web service (and any separate backend worker using these settings).
Do not put the API key in the frontend or commit it.

```dotenv
GEMINI_API_KEY=<your Google AI Studio key>
GEMINI_TIMEOUT_SECONDS=30
EMBEDDING_MODEL=gemini-embedding-001
EMBEDDING_DIMENSION=1024
QDRANT_COLLECTION_NAME=ops_pilot_document_chunks_gemini_v1
QDRANT_MEMORY_COLLECTION_NAME=ops_pilot_incident_memories_gemini_v1
QDRANT_PROJECT_KNOWLEDGE_COLLECTION_NAME=ops_pilot_project_knowledge_gemini_v1
```

Remove MISTRAL_API_KEY and MISTRAL_TIMEOUT_SECONDS. Keep QDRANT_URL,
QDRANT_API_KEY and all other existing settings unchanged. If your old
collection names differ, record them before changing any environment settings.

## Safe cutover

1. Review CI on the migration PR. Disable automatic deployment of main until
   migration is ready. Pause user writes and drain/pause all indexing jobs.
   Keep the old collections intact.
2. Check out the migration branch locally. Copy your existing backend .env
   securely and update the values above. Use your live Qdrant URL/key.
3. Run a live embedding smoke check on synthetic text, then migrate:

```sh
cd apps/api
uv sync
uv run python -c 'import asyncio; from ops_pilot.ai.embeddings import embed_query; print(len(asyncio.run(embed_query("synthetic test"))))'
uv run python scripts/migrate_gemini_embeddings.py --confirm-writes-paused
```

Expected smoke check: 1024. The script creates fresh collections, copies
existing point IDs and payloads (including tenant IDs and index generation
IDs), rebuilds their vectors, and checks exact source/destination counts.
The project knowledge source resolves the old active alias. If your old
names differ, pass --old-documents, --old-memory, and --old-knowledge.
Only use --allow-missing-source after confirming the missing collections
really never existed. Do not cut over on any error. Resume against the same
targets only while the original sources remain unchanged; otherwise choose
fresh destination names.

4. Once migration and CI pass, merge and update all backend service variables
   before deploying the new commit. Deploy/restart, test document retrieval,
   project knowledge and incident memory retrieval and new indexing. Resume
   jobs and user writes only after the checks pass.
5. For updated project knowledge from this repository, optionally run
   `uv run python scripts/index_project_knowledge.py` from backend after
   deployment. It publishes the new model's active alias.

Do not reuse the old Mistral collections, even though both models produce
1024 dimensions. No PostgreSQL schema changes are required. If a rollback
is necessary, pause writes again and restore the old release and its old
collection settings; the old provider still requires a working key. New
writes after cutover will need reconciliation. Do not delete old collections
until the new deployment has been verified.

Quota failures (429) can still occur. Check AI Studio quota and retry later
if the bounded retry budget is exhausted. Never send confidential production
incident data to the free tier without appropriate authorization.
