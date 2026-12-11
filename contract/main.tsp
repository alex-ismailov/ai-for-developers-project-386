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
