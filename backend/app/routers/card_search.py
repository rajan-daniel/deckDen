from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app import models
from app.database import get_db

router = APIRouter()


@router.get("/card-search/union-arena")
def search_union_arena_cards(q: str, db: Session = Depends(get_db)):
    if len(q.strip()) < 2:
        return []

    cards = db.query(models.UnionArenaCard).filter(
        models.UnionArenaCard.name.ilike(f"%{q}%") | models.UnionArenaCard.card_code.ilike(f"%{q}%")
    ).order_by(models.UnionArenaCard.name, models.UnionArenaCard.card_code).limit(50).all()

    return [{"name": card.name, "externalId": card.card_code, "imageUrl": card.image_url or ""} for card in cards]
