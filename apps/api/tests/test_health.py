from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlmodel import Session

from app.database import get_session
from app.main import app

engine = create_engine("sqlite://")


def _session():
    with Session(engine) as session:
        yield session


app.dependency_overrides[get_session] = _session
client = TestClient(app)


def test_health_ok():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json() == {"status": "ok"}
