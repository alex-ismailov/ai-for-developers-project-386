import uuid
from datetime import datetime
from typing import Annotated

from fastapi import APIRouter, Query

from app.clock import get_now, parse_strict_utc
from app.database import SessionDep
from app.errors import ApiError
from app.models.availability import Availability, OccupiedInterval
from app.models.event_type import EventType
from app.scheduling import compute_availability

router = APIRouter(prefix="/api/v1", tags=["Availability"])


def _parse_range_bound(value: str) -> datetime:
    try:
        return parse_strict_utc(value)
    except ValueError as exc:
        raise ApiError(
            422,
            "INVALID_FIELD",
            f"'from'/'to' must be a strict UTC instant (…Z): {value!r}",
        ) from exc


@router.get("/availability")
def get_availability(
    session: SessionDep,
    event_type_id: Annotated[str, Query(alias="eventTypeId")],
    range_from: Annotated[str, Query(alias="from")],
    range_to: Annotated[str, Query(alias="to")],
) -> Availability:
    try:
        event_type_uuid = uuid.UUID(event_type_id)
    except ValueError as exc:
        raise ApiError(
            422, "INVALID_FIELD", f"'eventTypeId' must be a UUID: {event_type_id!r}"
        ) from exc

    from_dt = _parse_range_bound(range_from)
    to_dt = _parse_range_bound(range_to)
    if not from_dt < to_dt:
        raise ApiError(422, "INVALID_FIELD", "'from' must be strictly before 'to'")

    event_type = session.get(EventType, event_type_uuid)
    if event_type is None:
        raise ApiError(
            404, "EVENT_TYPE_NOT_FOUND", f"No event type with id {event_type_id!r}"
        )

    # No `Booking` table yet (that's ticket #17): availability is computed
    # against an empty list of booked intervals until bookings exist.
    starts, occupied = compute_availability(
        from_dt, to_dt, event_type.duration_minutes, get_now(), booked=[]
    )

    return Availability(
        starts=starts,
        occupied=[OccupiedInterval(start=start, end=end) for start, end in occupied],
    )
