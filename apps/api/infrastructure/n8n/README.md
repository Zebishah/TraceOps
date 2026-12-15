# n8n workflow assets

The numbered JSON files here are the importable workflow definitions for TraceOps. Number prefixes preserve the workflow catalog order; filenames use lowercase kebab-case. The original workflow names and IDs inside the exports are preserved so existing n8n deployments remain compatible.

Matching packaged copies are in `../../src/ops_pilot/integrations/n8n_assets/workflows/`. Keep their contents synchronized when editing a workflow; the two copies are retained until all packaging and deployment consumers can be verified. The Dockerfile in this directory and the repository-root `infrastructure/n8n/Dockerfile` are retained as deployment entry points.

The notification-failure test workflow is for controlled testing only. Configure credentials and webhook secrets in n8n, never in committed exports. See [automation architecture](../../../../docs/project-knowledge/n8n-automation.md).

The backend test suite checks that the deployable and packaged exports have identical filenames and contents. Run `uv run pytest -q tests/test_n8n_workflow_assets.py` from `apps/api/` after changes.
