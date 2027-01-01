from typing import Literal

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import AIExplanation, Node
from ..services.ai import AIError, ask_ai
from .auth import me

router = APIRouter(prefix="/api/v1/topics", tags=["ai"])


class ExplainIn(BaseModel):
    language: Literal["English", "Tamil", "Hindi"]


@router.post("/{topic_id}/explain")
def explain(topic_id: int, data: ExplainIn, user=Depends(me), db: Session = Depends(get_db)):
    node = db.get(Node, topic_id)
    if node is None or node.type != "topic":
        raise HTTPException(404, "Topic not found")
    saved = db.get(AIExplanation, (topic_id, data.language))
    if saved:
        return {"content": saved.content}

    names = []
    while node:
        names.insert(0, node.name)
        node = db.get(Node, node.parent_id) if node.parent_id else None
    prompt = (f"You are a patient teacher. Course path: {' > '.join(names)}.\n"
              f"Explain the last item in simple {data.language} for this level, in under 250 words, "
              "step by step, with one real-life example. Plain text only, no Markdown.")
    try:
        content = ask_ai(prompt)
    except AIError as error:
        raise HTTPException(503, str(error))
    db.add(AIExplanation(topic_id=topic_id, language=data.language, content=content))
    db.commit()
    return {"content": content}
