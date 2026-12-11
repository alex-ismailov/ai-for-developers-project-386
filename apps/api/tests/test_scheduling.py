from datetime import UTC, datetime, timedelta

from app.scheduling import (
    compute_availability,
    generate_slot_starts,
    intervals_overlap,
    is_start_on_step,
)


def T(s: str) -> datetime:
    return datetime.fromisoformat(s).replace(tzinfo=UTC)


def test_intervals_overlap_detects_partial_overlap() -> None:
    assert intervals_overlap(
        T("2026-03-31T09:00"),
        T("2026-03-31T09:30"),
        T("2026-03-31T09:15"),
        T("2026-03-31T09:45"),
    )


def test_intervals_overlap_allows_adjacency() -> None:
    # Half-open [start, end): back-to-back bookings (end == start) don't overlap.
    assert not intervals_overlap(
        T("2026-03-31T09:00"),
        T("2026-03-31T09:30"),
        T("2026-03-31T09:30"),
        T("2026-03-31T10:00"),
    )


def test_intervals_overlap_detects_containment() -> None:
    assert intervals_overlap(
        T("2026-03-31T09:00"),
        T("2026-03-31T10:00"),
        T("2026-03-31T09:15"),
        T("2026-03-31T09:30"),
    )


def test_intervals_overlap_false_when_disjoint() -> None:
    assert not intervals_overlap(
        T("2026-03-31T09:00"),
        T("2026-03-31T09:30"),
        T("2026-03-31T10:00"),
        T("2026-03-31T10:30"),
    )


# Grid examples from spec #12 / #7 ("Testing Decisions").
NOW = T(
    "2026-03-31T00:00"
)  # well before the day under test, so "future" never excludes a slot here.


def test_generate_slot_starts_empty_day_steps_by_duration_from_09_00() -> None:
    starts = generate_slot_starts(
        T("2026-03-31T00:00"), T("2026-04-01T00:00"), duration_minutes=30, now=NOW
    )

    assert starts[:3] == [
        T("2026-03-31T09:00"),
        T("2026-03-31T09:30"),
        T("2026-03-31T10:00"),
    ]
    assert starts[-1] == T(
        "2026-03-31T17:30"
    )  # last start fitting a 30-min slot before 18:00.


def test_generate_slot_starts_after_a_15_min_booking_next_free_start_for_a_30_min_type_is_09_15() -> (
    None
):
    booked = [(T("2026-03-31T09:00"), T("2026-03-31T09:15"))]

    starts = generate_slot_starts(
        T("2026-03-31T00:00"),
        T("2026-04-01T00:00"),
        duration_minutes=30,
        now=NOW,
        booked=booked,
    )

    assert starts[0] == T("2026-03-31T09:15")
    assert T("2026-03-31T09:00") not in starts


def test_generate_slot_starts_short_gap_between_bookings_is_not_offered() -> None:
    # 09:00-09:30 and 09:45-10:00 booked, 30-min type: the 09:30-09:45 gap is too short to fit a slot.
    booked = [
        (T("2026-03-31T09:00"), T("2026-03-31T09:30")),
        (T("2026-03-31T09:45"), T("2026-03-31T10:00")),
    ]

    starts = generate_slot_starts(
        T("2026-03-31T00:00"),
        T("2026-04-01T00:00"),
        duration_minutes=30,
        now=NOW,
        booked=booked,
    )

    assert T("2026-03-31T09:30") not in starts


def test_generate_slot_starts_excludes_past_starts() -> None:
    now = T("2026-03-31T09:10")

    starts = generate_slot_starts(
        T("2026-03-31T00:00"), T("2026-04-01T00:00"), duration_minutes=15, now=now
    )

    assert T("2026-03-31T09:00") not in starts
    assert starts[0] == T("2026-03-31T09:15")


def test_generate_slot_starts_outside_booking_window_is_empty() -> None:
    now = T("2026-03-31T00:00")
    far_future = T("2026-05-01T00:00")

    starts = generate_slot_starts(
        far_future, far_future + timedelta(days=1), duration_minutes=30, now=now
    )

    assert starts == []


def test_compute_availability_clips_occupied_to_the_booking_window() -> None:
    now = T("2026-04-05T00:00")
    booked = [(T("2026-03-31T09:00"), T("2026-03-31T09:30"))]

    starts, occupied = compute_availability(
        T("2026-03-31T00:00"),
        T("2026-04-01T00:00"),
        duration_minutes=30,
        now=now,
        booked=booked,
    )

    assert starts == []
    assert occupied == []


def test_compute_availability_future_out_of_window_occupied_is_empty() -> None:
    now = T("2026-03-31T00:00")
    booked = [(T("2026-05-01T09:00"), T("2026-05-01T09:30"))]

    starts, occupied = compute_availability(
        T("2026-05-01T00:00"),
        T("2026-05-02T00:00"),
        duration_minutes=30,
        now=now,
        booked=booked,
    )

    assert starts == []
    assert occupied == []


def test_compute_availability_does_not_show_a_booking_that_started_in_the_past() -> (
    None
):
    now = T("2026-03-31T09:10")
    booked = [(T("2026-03-31T09:00"), T("2026-03-31T09:30"))]

    starts, occupied = compute_availability(
        T("2026-03-31T00:00"),
        T("2026-04-01T00:00"),
        duration_minutes=30,
        now=now,
        booked=booked,
    )

    assert T("2026-03-31T09:00") not in starts
    assert occupied == []


def test_compute_availability_returns_flat_sorted_starts_and_occupied() -> None:
    booked = [(T("2026-03-31T09:00"), T("2026-03-31T09:30"))]

    starts, occupied = compute_availability(
        T("2026-03-31T00:00"),
        T("2026-03-31T12:00"),
        duration_minutes=30,
        now=NOW,
        booked=booked,
    )

    assert occupied == [(T("2026-03-31T09:00"), T("2026-03-31T09:30"))]
    assert starts == sorted(starts)
    assert T("2026-03-31T09:00") not in starts


# Off-step grid check (spec #12, "старт не на нарезке выбранного типа").


def test_is_start_on_step_empty_day_steps_from_09_00() -> None:
    assert is_start_on_step(T("2026-03-31T09:00"), 30, [])
    assert is_start_on_step(T("2026-03-31T09:30"), 30, [])
    assert not is_start_on_step(T("2026-03-31T09:15"), 30, [])


def test_is_start_on_step_booking_shifts_the_grid_forward() -> None:
    # After a 09:00-09:15 booking, a 30-min type offers 09:15, 09:45, …
    # (spec: "09:30 → START_OFF_STEP").
    booked = [(T("2026-03-31T09:00"), T("2026-03-31T09:15"))]

    assert is_start_on_step(T("2026-03-31T09:15"), 30, booked)
    assert is_start_on_step(T("2026-03-31T09:45"), 30, booked)
    assert not is_start_on_step(T("2026-03-31T09:30"), 30, booked)


def test_is_start_on_step_short_gap_between_bookings_is_off_grid() -> None:
    # Between 09:00-09:30 and 09:45-10:00, the 09:30-09:45 gap is shorter than
    # a 30-min step, so 09:30 is not offered (spec grid example).
    booked = [
        (T("2026-03-31T09:00"), T("2026-03-31T09:30")),
        (T("2026-03-31T09:45"), T("2026-03-31T10:00")),
    ]

    assert not is_start_on_step(T("2026-03-31T09:30"), 30, booked)
    assert is_start_on_step(T("2026-03-31T10:00"), 30, booked)
