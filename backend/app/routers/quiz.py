from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import Node, Question, QuizAttempt
from .auth import me

router = APIRouter(prefix="/api/v1", tags=["quiz"])


def questions_for(db, topic_id):
    return db.scalars(select(Question).where(Question.topic_id == topic_id).order_by(Question.id)).all()


@router.get("/topics/{topic_id}/quiz")
def get_quiz(topic_id: int, db: Session = Depends(get_db)):
    return [{"id": q.id, "text": q.text, "options": q.options.split("|")}
            for q in questions_for(db, topic_id)]


class AnswersIn(BaseModel):
    answers: dict[int, int]


@router.post("/topics/{topic_id}/quiz")
def submit(topic_id: int, data: AnswersIn, user=Depends(me), db: Session = Depends(get_db)):
    questions = questions_for(db, topic_id)
    if not questions or any(q.id not in data.answers for q in questions):
        raise HTTPException(400, "Answer every question")
    score = sum(data.answers[q.id] == q.correct for q in questions)
    db.add(QuizAttempt(user_id=user["id"], topic_id=topic_id, score=score, total=len(questions)))
    db.commit()
    return {"score": score, "total": len(questions),
            "correct": {q.id: q.options.split("|")[q.correct] for q in questions}}


@router.get("/progress")
def progress(user=Depends(me), db: Session = Depends(get_db)):
    best = {}
    rows = db.execute(select(QuizAttempt, Node.name).join(Node, Node.id == QuizAttempt.topic_id)
                      .where(QuizAttempt.user_id == user["id"]))
    for attempt, name in rows:
        if name not in best or attempt.score > best[name]["score"]:
            best[name] = {"topic": name, "score": attempt.score, "total": attempt.total}
    return list(best.values())
