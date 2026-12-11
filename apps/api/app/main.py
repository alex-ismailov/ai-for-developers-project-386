from fastapi import FastAPI

from app.errors import register_exception_handlers
from app.routers.event_types import router as event_types_router
from app.routers.health import router as health_router

app = FastAPI()
register_exception_handlers(app)
app.include_router(health_router)
app.include_router(event_types_router)
