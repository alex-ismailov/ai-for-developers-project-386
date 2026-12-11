from fastapi.testclient import TestClient

from app.seed import EVENT_TYPES


def test_list_event_types_returns_seeded_types_ordered_by_created_at_desc(
    client: TestClient,
) -> None:
    r = client.get("/api/v1/event-types")

    assert r.status_code == 200
    body = r.json()
    assert [item["id"] for item in body] == [
        str(event_type.id) for event_type in reversed(EVENT_TYPES)
    ]
    first = body[0]
    newest = EVENT_TYPES[-1]
    assert first["title"] == newest.title
    assert first["description"] == newest.description
    assert first["durationMinutes"] == newest.duration_minutes
    assert "createdAt" in first
