import "@typespec/http";
import "@typespec/openapi";
import "@typespec/openapi3";

using TypeSpec.Http;
using TypeSpec.OpenAPI;

@service(#{ title: "Calendar API" })
namespace Calendar;

/** A meeting type the owner offers for booking. */
model EventType {
  @visibility(Lifecycle.Read)
  @format("uuid")
  id: string;

  title: string;
  description: string;
  durationMinutes: int32;

  @visibility(Lifecycle.Read)
  createdAt: utcDateTime;
}

@route("/api/v1/event-types")
@tag("EventTypes")
interface EventTypes {
  @get
  @summary("List event types")
  @operationId("listEventTypes")
  list(): EventType[];

  @post
  @summary("Create an event type")
  @operationId("createEventType")
  create(@body body: EventType): CreatedResponse & EventType;
}

/** One booked interval, returned as-is (own length), clipped to the queried range. */
model OccupiedInterval {
  start: utcDateTime;
  end: utcDateTime;
}

/** Free slot starts and occupied intervals for a queried UTC range, both sorted by `start`. */
model Availability {
  starts: utcDateTime[];
  occupied: OccupiedInterval[];
}

@route("/api/v1/availability")
@tag("Availability")
interface AvailabilityOps {
  @get
  @summary("Get free slot starts and occupied intervals for an event type over a UTC range")
  @operationId("getAvailability")
  get(
    @query eventTypeId: string,
    @query from: utcDateTime,
    @query to: utcDateTime
  ): Availability;
}

/** A booked slot: the guest's chosen event type, start time, and contact details. */
model Booking {
  @visibility(Lifecycle.Read)
  @format("uuid")
  id: string;

  eventTypeId: string;
  start: utcDateTime;
  name: string;
  email: string;
}

/** The event-type slice nested in an owner's upcoming booking. */
model BookingEventTypeSummary {
  @format("uuid")
  id: string;

  title: string;
  durationMinutes: int32;
}

/** A future booking as the owner sees it, with the guest and event type summary. */
model BookingWithEventType {
  @visibility(Lifecycle.Read)
  @format("uuid")
  id: string;

  eventTypeId: string;
  start: utcDateTime;
  name: string;
  email: string;
  eventType: BookingEventTypeSummary;
}

@route("/api/v1/bookings")
@tag("Bookings")
interface Bookings {
  @get
  @summary("List upcoming bookings")
  @operationId("listBookings")
  list(): BookingWithEventType[];

  @post
  @summary("Create a booking for an event type slot")
  @operationId("createBooking")
  create(@body body: Booking): CreatedResponse & Booking;
}
