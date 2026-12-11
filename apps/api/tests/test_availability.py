from fastapi.testclient import TestClient

from app.seed import EVENT_TYPES

PROJECT_REVIEW_ID = str(EVENT_TYPES[1].id)  # 30-minute type
UNKNOWN_EVENT_TYPE_ID = "99999999-9999-9999-9999-999999999999"


def test_returns_flat_starts_and_occupied_sorted_for_one_day(
    client: TestClient, monkeypatch
) -> None:
    monkeypatch.setenv("NOW_OVERRIDE", "2026-03-31T00:00:00Z")

    r = client.get(
        "/api/v1/availability",
        params={
            "eventTypeId": PROJECT_REVIEW_ID,
            "from": "2026-03-31T00:00:00Z",
            "to": "2026-04-01T00:00:00Z",
        },
    )

    assert r.status_code == 200
    body = r.json()
    assert body["occupied"] == []
    assert body["starts"][:3] == [
        "2026-03-31T09:00:00Z",
        "2026-03-31T09:30:00Z",
        "2026-03-31T10:00:00Z",
    ]
    assert body["starts"][-1] == "2026-03-31T17:30:00Z"
    assert body["starts"] == sorted(body["starts"])


def test_missing_from_or_to_is_invalid_field(client: TestClient) -> None:
    r = client.get(
        "/api/v1/availability",
        params={"eventTypeId": PROJECT_REVIEW_ID, "from": "2026-03-31T00:00:00Z"},
    )

    assert r.status_code == 422
    assert r.json()["code"] == "INVALID_FIELD"


def test_from_not_before_to_is_invalid_field(client: TestClient) -> None:
    r = client.get(
        "/api/v1/availability",
        params={
            "eventTypeId": PROJECT_REVIEW_ID,
            "from": "2026-03-31T12:00:00Z",
            "to": "2026-03-31T12:00:00Z",
        },
    )

    assert r.status_code == 422
    assert r.json()["code"] == "INVALID_FIELD"


def test_non_utc_offset_is_invalid_field(client: TestClient) -> None:
    r = client.get(
        "/api/v1/availability",
        params={
            "eventTypeId": PROJECT_REVIEW_ID,
            "from": "2026-03-31T00:00:00+03:00",
            "to": "2026-04-01T00:00:00Z",
        },
    )

    assert r.status_code == 422
    assert r.json()["code"] == "INVALID_FIELD"


def test_range_outside_the_booking_window_is_empty(
    client: TestClient, monkeypatch
) -> None:
    monkeypatch.setenv("NOW_OVERRIDE", "2026-03-31T00:00:00Z")

    r = client.get(
        "/api/v1/availability",
        params={
            "eventTypeId": PROJECT_REVIEW_ID,
            "from": "2026-06-01T00:00:00Z",
            "to": "2026-06-02T00:00:00Z",
        },
    )

    assert r.status_code == 200
    assert r.json() == {"starts": [], "occupied": []}


def test_unknown_event_type_is_404(client: TestClient) -> None:
    r = client.get(
        "/api/v1/availability",
        params={
            "eventTypeId": UNKNOWN_EVENT_TYPE_ID,
            "from": "2026-03-31T00:00:00Z",
            "to": "2026-04-01T00:00:00Z",
        },
    )

    assert r.status_code == 404
    assert r.json()["code"] == "EVENT_TYPE_NOT_FOUND"
