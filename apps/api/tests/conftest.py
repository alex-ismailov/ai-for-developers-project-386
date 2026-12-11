import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session

from app.database import engine
from app.main import app
from app.seed import seed


@pytest.fixture
def client() -> TestClient:
    """TestClient against `calendar_test`, reset to the deterministic seed
    fixture before every test (spec #12: "truncate + reseed").

    Schema is applied once via `mise run api:test` (which runs
    `alembic upgrade head` against `calendar_test` first); this fixture only
    resets data, not schema.
    """
    with Session(engine) as session:
        seed(session)
    return TestClient(app)
