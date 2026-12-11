from fastapi import FastAPI

from app.routers.event_types import router as event_types_router
from app.routers.health import router as health_router

app = FastAPI()
app.include_router(health_router)
app.include_router(event_types_router)
