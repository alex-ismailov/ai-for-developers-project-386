"""Unified `{code, message}` error shape (spec #12, "Ошибки"). Minimal and
obviously replaceable: if ticket #15 ("owner creates an event type") lands its
own version of this helper, a merge step reconciles the two.
"""

from fastapi import HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse


class ApiError(HTTPException):
    """An HTTP error whose JSON body is exactly `{code, message}`."""

    def __init__(self, status_code: int, code: str, message: str) -> None:
        super().__init__(
            status_code=status_code, detail={"code": code, "message": message}
        )


async def api_error_handler(request: Request, exc: Exception) -> JSONResponse:
    # Registered only for `ApiError` (see `app.main`); Starlette's handler
    # signature is typed by exception class, not by the concrete subclass.
    assert isinstance(exc, ApiError)
    return JSONResponse(status_code=exc.status_code, content=exc.detail)


async def request_validation_error_handler(
    request: Request, exc: Exception
) -> JSONResponse:
    """FastAPI's own request parsing (missing/malformed query params, bad
    JSON body) raises before route code runs; fold it into the same
    `{code, message}` shape instead of FastAPI's default `{"detail": [...]}`.
    """
    assert isinstance(exc, RequestValidationError)
    return JSONResponse(
        status_code=422, content={"code": "INVALID_FIELD", "message": str(exc)}
    )
