import secrets
import time

from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import LoginToken, User
from ..security import hash_password, hash_token, verify_password

router = APIRouter(prefix="/api/v1/auth", tags=["auth"])
bearer = HTTPBearer()
EMAIL = r"^[^@\s]+@[^@\s]+\.[^@\s]+$"


class RegisterIn(BaseModel):
    name: str = Field(min_length=2, max_length=60)
    email: str = Field(pattern=EMAIL, max_length=120)
    password: str = Field(min_length=8, max_length=100)


class LoginIn(BaseModel):
    email: str
    password: str = Field(max_length=100)


def public(user: User):
    return {"id": user.id, "name": user.name, "email": user.email, "role": user.role}


@router.post("/register", status_code=201)
def register(data: RegisterIn, db: Session = Depends(get_db)):
    user = User(name=data.name, email=data.email.lower(), password_hash=hash_password(data.password))
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        raise HTTPException(409, "This email is already registered")
    return public(user)


@router.post("/login")
def login(data: LoginIn, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == data.email.lower()))
    if user is None or not verify_password(data.password, user.password_hash):
        raise HTTPException(401, "Wrong email or password")
    token = secrets.token_urlsafe(32)
    db.add(LoginToken(token_hash=hash_token(token), user_id=user.id,
                      expires_at=time.time() + 7 * 24 * 3600))
    db.commit()
    return {"token": token, "user": public(user)}


@router.get("/me")
def me(cred: HTTPAuthorizationCredentials = Depends(bearer), db: Session = Depends(get_db)):
    row = db.get(LoginToken, hash_token(cred.credentials))
    if row is None or row.expires_at < time.time():
        raise HTTPException(401, "Please log in again")
    return public(db.get(User, row.user_id))
