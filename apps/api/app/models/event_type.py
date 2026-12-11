import uuid
from datetime import datetime

from pydantic import ConfigDict
from pydantic.alias_generators import to_camel
from sqlalchemy import func
from sqlmodel import Field, SQLModel


class EventType(SQLModel, table=True):
    """A meeting type the owner offers for booking.

    Field names/types mirror `contract/main.tsp`'s `EventType` model.
    """

    __tablename__ = "event_type"

    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True)  # ty: ignore[invalid-assignment]

    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    title: str
    description: str
    duration_minutes: int
    created_at: datetime | None = Field(
        default=None,
        sa_column_kwargs={"server_default": func.now()},
    )
