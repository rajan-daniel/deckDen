from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import get_db
from app.dependencies import get_current_user, get_current_user_or_assistant
from app.routers.decks import deck_summary

router = APIRouter()


@router.get("/me", response_model=schemas.UserResponse)
def get_me(current_user: models.User = Depends(get_current_user_or_assistant)):
    return current_user


@router.delete("/me")
def delete_my_account(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    db.delete(current_user)
    db.commit()
    return {"message": "Account deleted"}


@router.get("/users/search", response_model=list[schemas.UserSearchResult])
def search_users(q: str, db: Session = Depends(get_db)):
    if len(q.strip()) < 2:
        return []
    return db.query(models.User).filter(models.User.username.ilike(f"%{q}%")).limit(8).all()


@router.get("/users/{username}/decks", response_model=list[schemas.DeckSummaryResponse])
def get_user_public_decks(username: str, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.username == username).first()
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")

    decks = db.query(models.Deck).filter(models.Deck.owner_id == user.id, models.Deck.is_public.is_(True)).all()
    return [deck_summary(deck) for deck in decks]
