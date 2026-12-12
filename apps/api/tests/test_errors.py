import logging

from fastapi import FastAPI
from fastapi.testclient import TestClient

from app.errors import register_exception_handlers


def test_unhandled_exception_returns_internal_error_shape(caplog) -> None:
    app = FastAPI()
    register_exception_handlers(app)

    @app.get("/boom")
    def boom() -> None:
        raise RuntimeError("boom")

    # `raise_server_exceptions=False` lets the TestClient read the 500 response
    # the handler produced instead of re-raising the exception (Starlette's
    # ServerErrorMiddleware always re-raises after the response is sent).
    client = TestClient(app, raise_server_exceptions=False)

    with caplog.at_level(logging.ERROR):
        response = client.get("/boom")

    assert response.status_code == 500
    body = response.json()
    assert set(body) == {"code", "message"}
    assert body["code"] == "INTERNAL_ERROR"
    # The traceback is logged, not swallowed (the 500 isn't silent).
    assert any(record.exc_info for record in caplog.records)
