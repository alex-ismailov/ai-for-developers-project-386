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


def test_create_event_type_returns_201_with_the_created_resource(
    client: TestClient,
) -> None:
    r = client.post(
        "/api/v1/event-types",
        json={"title": "Pair programming", "description": "", "durationMinutes": 45},
    )

    assert r.status_code == 201
    body = r.json()
    assert body["title"] == "Pair programming"
    assert body["description"] == ""
    assert body["durationMinutes"] == 45
    assert "id" in body
    assert "createdAt" in body


def test_create_event_type_appears_first_in_the_catalog(client: TestClient) -> None:
    created = client.post(
        "/api/v1/event-types",
        json={
            "title": "Office hours",
            "description": "Drop-in Q&A.",
            "durationMinutes": 30,
        },
    ).json()

    r = client.get("/api/v1/event-types")

    assert r.status_code == 200
    assert r.json()[0]["id"] == created["id"]


def test_create_event_type_rejects_duration_not_a_multiple_of_15(
    client: TestClient,
) -> None:
    r = client.post(
        "/api/v1/event-types",
        json={"title": "Odd duration", "description": "", "durationMinutes": 20},
    )

    assert r.status_code == 422
    assert r.json()["code"] == "INVALID_FIELD"


def test_create_event_type_rejects_duration_longer_than_a_working_day(
    client: TestClient,
) -> None:
    r = client.post(
        "/api/v1/event-types",
        json={"title": "Too long", "description": "", "durationMinutes": 555},
    )

    assert r.status_code == 422
    assert r.json()["code"] == "INVALID_FIELD"


def test_create_event_type_rejects_blank_title(client: TestClient) -> None:
    r = client.post(
        "/api/v1/event-types",
        json={"title": "   ", "description": "", "durationMinutes": 30},
    )

    assert r.status_code == 422
    assert r.json()["code"] == "INVALID_FIELD"


def test_create_event_type_rejects_unparseable_json(client: TestClient) -> None:
    r = client.post(
        "/api/v1/event-types",
        content="not json",
        headers={"content-type": "application/json"},
    )

    assert r.status_code == 400
    assert r.json()["code"] == "INVALID_JSON"
