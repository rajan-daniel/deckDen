from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import get_db
from app.dependencies import get_current_user
from app.security import ACCESS_TOKEN_PREFIX, hash_token, make_random_token

router = APIRouter()

TOKEN_LIFETIME_DAYS = 90


@router.post("/me/tokens", response_model=schemas.AccessTokenCreated)
def create_access_token(payload: schemas.AccessTokenCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    name = payload.name.strip()
    if not name:
        raise HTTPException(status_code=400, detail="Give this connection a name.")

    token = ACCESS_TOKEN_PREFIX + make_random_token()
    access_token = models.PersonalAccessToken(
        user_id=current_user.id,
        name=name,
        token_hash=hash_token(token),
        token_prefix=token[: len(ACCESS_TOKEN_PREFIX) + 4],
        expires_at=datetime.now(timezone.utc) + timedelta(days=TOKEN_LIFETIME_DAYS),
    )
    db.add(access_token)
    db.commit()
    db.refresh(access_token)

    access_token.token = token
    return access_token


@router.get("/me/tokens", response_model=list[schemas.AccessTokenResponse])
def list_access_tokens(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    return db.query(models.PersonalAccessToken).filter(
        models.PersonalAccessToken.user_id == current_user.id
    ).order_by(models.PersonalAccessToken.id.desc()).all()


@router.delete("/me/tokens/{token_id}")
def delete_access_token(token_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    access_token = db.query(models.PersonalAccessToken).filter(
        models.PersonalAccessToken.id == token_id,
        models.PersonalAccessToken.user_id == current_user.id,
    ).first()
    if access_token is None:
        raise HTTPException(status_code=404, detail="Token not found")

    db.delete(access_token)
    db.commit()
    return {"message": "Disconnected"}
