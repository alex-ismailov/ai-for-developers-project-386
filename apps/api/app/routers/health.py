from fastapi import APIRouter
from sqlalchemy import text

from app.database import SessionDep

router = APIRouter()


@router.get("/health")
def health(session: SessionDep) -> dict[str, str]:
    session.scalar(text("SELECT 1"))
    return {"status": "ok"}
