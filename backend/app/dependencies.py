from datetime import datetime, timezone

from fastapi import Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from sqlalchemy.orm import Session

from app import models
from app.database import get_db
from app.security import ACCESS_TOKEN_PREFIX, ALGORITHM, SECRET_KEY, hash_token

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")


def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = int(payload["sub"])
    except (JWTError, KeyError, ValueError):
        raise HTTPException(status_code=401, detail="Invalid authentication token")

    user = db.query(models.User).filter(models.User.id == user_id).first()
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return user


def get_current_user_or_assistant(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    if not token.startswith(ACCESS_TOKEN_PREFIX):
        return get_current_user(token, db)

    access_token = db.query(models.PersonalAccessToken).filter(
        models.PersonalAccessToken.token_hash == hash_token(token)
    ).first()
    if access_token is None:
        raise HTTPException(status_code=401, detail="Invalid authentication token")

    now = datetime.now(timezone.utc)
    if access_token.expires_at <= now:
        raise HTTPException(
            status_code=401,
            detail="This access token has expired. Reconnect your assistant in your account settings.",
        )

    access_token.last_used_at = now
    db.commit()

    user = db.query(models.User).filter(models.User.id == access_token.user_id).first()
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return user
