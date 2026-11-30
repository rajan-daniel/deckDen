from passlib.context import CryptContext
from datetime import datetime, timedelta, timezone
from jose import jwt
import hashlib
import os
import secrets

SECRET_KEY = os.getenv("SECRET_KEY")
if not SECRET_KEY:
    raise RuntimeError(
        "SECRET_KEY environment variable is not set. Generate one with "
        "`openssl rand -hex 32` and set it in your .env (local) or your "
        "hosting platform's environment variables (production)."
    )
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(plain_password: str) -> str:
    return pwd_context.hash(plain_password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


def generate_reset_token() -> str:
    return secrets.token_urlsafe(32)


def hash_reset_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


PAT_PREFIX = "dd_pat_"
PAT_DISPLAY_LENGTH = len(PAT_PREFIX) + 4
PAT_IDLE_DAYS = 90
PAT_MAX_LIFETIME_DAYS = 365


def generate_pat() -> str:
    return PAT_PREFIX + secrets.token_urlsafe(32)


def hash_pat(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()
