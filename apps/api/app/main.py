from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware

from app.errors import ApiError, api_error_handler, request_validation_error_handler
from app.routers.availability import router as availability_router
from app.routers.event_types import router as event_types_router
from app.routers.health import router as health_router

app = FastAPI()
app.add_exception_handler(ApiError, api_error_handler)
app.add_exception_handler(RequestValidationError, request_validation_error_handler)
# Public, unauthenticated booking API read from the browser (the availability
# page fetches it client-side, since only the browser knows the guest's local
# time zone): no cookies/credentials are involved, so a permissive origin
# policy doesn't widen the app's actual attack surface.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)
app.include_router(health_router)
app.include_router(event_types_router)
app.include_router(availability_router)
