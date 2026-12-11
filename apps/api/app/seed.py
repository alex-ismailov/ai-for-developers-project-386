"""Deterministic seed data: the one source of truth for both the running app
and the test/e2e fixtures (spec #12, "единый детерминированный seed-модуль").
"""

import uuid
from datetime import UTC, datetime

from sqlmodel import Session, delete

from app.models.booking import Booking
from app.models.event_type import EventType

# Fixed ids/timestamps so `ORDER BY created_at DESC` is deterministic across
# runs and environments, instead of depending on insertion order or `NOW()`.
EVENT_TYPES: list[EventType] = [
    EventType(
        id=uuid.UUID("11111111-1111-1111-1111-111111111111"),
        title="Intro call",
        description="A short introductory call to get to know each other.",
        duration_minutes=15,
        created_at=datetime(2026, 1, 1, 9, 0, tzinfo=UTC),
    ),
    EventType(
        id=uuid.UUID("22222222-2222-2222-2222-222222222222"),
        title="Project review",
        description="A deep dive into your project's current state and next steps.",
        duration_minutes=30,
        created_at=datetime(2026, 1, 2, 9, 0, tzinfo=UTC),
    ),
    EventType(
        id=uuid.UUID("33333333-3333-3333-3333-333333333333"),
        title="Strategy session",
        description="An extended working session covering roadmap and planning.",
        duration_minutes=60,
        created_at=datetime(2026, 1, 3, 9, 0, tzinfo=UTC),
    ),
]


def seed(session: Session) -> None:
    """Reset bookings and event types to the deterministic fixture set.

    Idempotent: safe to call repeatedly (e.g. once per test) because it
    truncates first. Bookings are deleted before event types to satisfy the
    `booking.event_type_id → event_type.id` foreign key.
    """
    session.exec(delete(Booking))
    session.exec(delete(EventType))
    for event_type in EVENT_TYPES:
        session.add(EventType(**event_type.model_dump()))
    session.commit()
