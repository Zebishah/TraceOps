"""Verify that deployable and packaged n8n workflow exports remain synchronized."""

import json
from pathlib import Path


BACKEND_ROOT = Path(__file__).resolve().parents[1]
DEPLOYMENT_WORKFLOWS = BACKEND_ROOT / "infrastructure" / "n8n"
PACKAGED_WORKFLOWS = (
    BACKEND_ROOT / "src" / "ops_pilot" / "integrations" / "n8n_assets" / "workflows"
)


def test_workflow_exports_match() -> None:
    deployment = {path.name: path for path in DEPLOYMENT_WORKFLOWS.glob("*.json")}
    packaged = {path.name: path for path in PACKAGED_WORKFLOWS.glob("*.json")}

    assert deployment, "No deployment workflow exports found"
    assert deployment.keys() == packaged.keys()

    for name, path in deployment.items():
        assert path.read_bytes() == packaged[name].read_bytes(), name
        assert isinstance(json.loads(path.read_text(encoding="utf-8")), dict), name
