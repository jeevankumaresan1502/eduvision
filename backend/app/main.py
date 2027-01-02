from fastapi import Depends, FastAPI
from sqlalchemy import select
from sqlalchemy.orm import Session

from .database import Base, engine, get_db
from .models import Node
from .routers import auth, explain, quiz

Base.metadata.create_all(engine)
app = FastAPI(title="EduVision AI")
app.include_router(auth.router)
app.include_router(explain.router)
app.include_router(quiz.router)


@app.get("/api/v1/health")
def health():
    return {"status": "ok"}


@app.get("/api/v1/nodes")
def list_nodes(parent_id: int | None = None, db: Session = Depends(get_db)):
    rows = db.scalars(select(Node).where(Node.parent_id == parent_id).order_by(Node.id))
    return [{"id": n.id, "type": n.type, "name": n.name} for n in rows]
