from sqlalchemy import ForeignKey
from sqlalchemy.orm import Mapped, mapped_column

from .database import Base


class Node(Base):
    """One item in the library tree: country, board, class, subject, topic..."""

    __tablename__ = "nodes"

    id: Mapped[int] = mapped_column(primary_key=True)
    parent_id: Mapped[int | None] = mapped_column(ForeignKey("nodes.id"), index=True)
    type: Mapped[str]
    name: Mapped[str]


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    email: Mapped[str] = mapped_column(unique=True)
    password_hash: Mapped[str]
    role: Mapped[str] = mapped_column(default="student")


class LoginToken(Base):
    __tablename__ = "login_tokens"

    token_hash: Mapped[str] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    expires_at: Mapped[float]


class AIExplanation(Base):
    """Saved AI answers, so the same topic and language is paid for only once."""

    __tablename__ = "ai_explanations"

    topic_id: Mapped[int] = mapped_column(ForeignKey("nodes.id"), primary_key=True)
    language: Mapped[str] = mapped_column(primary_key=True)
    content: Mapped[str]


class Question(Base):
    __tablename__ = "questions"

    id: Mapped[int] = mapped_column(primary_key=True)
    topic_id: Mapped[int] = mapped_column(ForeignKey("nodes.id"), index=True)
    text: Mapped[str]
    options: Mapped[str]  # choices separated by |
    correct: Mapped[int]  # 0 is the first choice


class QuizAttempt(Base):
    __tablename__ = "quiz_attempts"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    topic_id: Mapped[int] = mapped_column(ForeignKey("nodes.id"))
    score: Mapped[int]
    total: Mapped[int]
