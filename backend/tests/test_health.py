"""
Health Check Tests.

Business context: Verifies the API is reachable and returns correct version.
"""

from fastapi.testclient import TestClient

from app.main import app


def test_health_check() -> None:
    """Health endpoint returns 200 with version info."""
    client = TestClient(app)
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "version" in data
