from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import get_db
from app.dependencies import get_current_user, get_current_user_or_assistant

router = APIRouter()


def deck_summary(deck: models.Deck) -> models.Deck:
    deck.owner_username = deck.owner.username
    deck.card_count = sum(card.quantity for card in deck.cards)
    first_card = min(deck.cards, key=lambda card: card.id, default=None)
    deck.preview_image_url = first_card.image_url if first_card else None
    return deck


def find_deck(deck_id: int, db: Session) -> models.Deck:
    deck = db.query(models.Deck).filter(models.Deck.id == deck_id).first()
    if deck is None:
        raise HTTPException(status_code=404, detail="Deck not found")
    return deck


def find_my_deck(deck_id: int, user: models.User, db: Session) -> models.Deck:
    deck = find_deck(deck_id, db)
    if deck.owner_id != user.id:
        raise HTTPException(status_code=403, detail="You do not have permission to edit this deck")
    return deck


def find_card(deck: models.Deck, card_id: int, db: Session) -> models.DeckCard:
    card = db.query(models.DeckCard).filter(models.DeckCard.id == card_id, models.DeckCard.deck_id == deck.id).first()
    if card is None:
        raise HTTPException(status_code=404, detail="Card not found")
    return card


@router.get("/decks", response_model=list[schemas.DeckSummaryResponse])
def get_public_decks(game: str | None = None, db: Session = Depends(get_db)):
    query = db.query(models.Deck).filter(models.Deck.is_public.is_(True))
    if game is not None:
        query = query.filter(models.Deck.game == game)
    return [deck_summary(deck) for deck in query.all()]


@router.get("/decks/{deck_id}", response_model=schemas.DeckWithCardsResponse)
def get_public_deck(deck_id: int, db: Session = Depends(get_db)):
    deck = find_deck(deck_id, db)
    if not deck.is_public:
        raise HTTPException(status_code=404, detail="Deck not found")
    return deck


@router.get("/me/decks", response_model=list[schemas.DeckSummaryResponse])
def get_my_decks(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user_or_assistant)):
    decks = db.query(models.Deck).filter(models.Deck.owner_id == current_user.id).all()
    return [deck_summary(deck) for deck in decks]


@router.get("/me/decks/{deck_id}", response_model=schemas.DeckWithCardsResponse)
def get_my_deck(deck_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user_or_assistant)):
    deck = find_deck(deck_id, db)
    if deck.owner_id != current_user.id:
        raise HTTPException(status_code=404, detail="Deck not found")
    return deck


@router.post("/decks", response_model=schemas.DeckResponse)
def create_deck(payload: schemas.DeckCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    deck = models.Deck(**payload.model_dump(), owner_id=current_user.id)
    db.add(deck)
    db.commit()
    db.refresh(deck)
    return deck


@router.put("/decks/{deck_id}", response_model=schemas.DeckResponse)
def update_deck(deck_id: int, payload: schemas.DeckUpdate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    deck = find_my_deck(deck_id, current_user, db)
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(deck, field, value)
    db.commit()
    db.refresh(deck)
    return deck


@router.delete("/decks/{deck_id}")
def delete_deck(deck_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    deck = find_my_deck(deck_id, current_user, db)
    db.delete(deck)
    db.commit()
    return {"message": "Deck deleted"}


@router.post("/decks/{deck_id}/cards", response_model=schemas.DeckCardResponse)
def add_card(deck_id: int, payload: schemas.DeckCardCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    deck = find_my_deck(deck_id, current_user, db)
    card = models.DeckCard(**payload.model_dump(), deck_id=deck.id)
    db.add(card)
    db.commit()
    db.refresh(card)
    return card


@router.put("/decks/{deck_id}/cards/{card_id}", response_model=schemas.DeckCardResponse)
def update_card(deck_id: int, card_id: int, payload: schemas.DeckCardUpdate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    deck = find_my_deck(deck_id, current_user, db)
    card = find_card(deck, card_id, db)
    card.quantity = payload.quantity
    db.commit()
    db.refresh(card)
    return card


@router.delete("/decks/{deck_id}/cards/{card_id}")
def remove_card(deck_id: int, card_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    deck = find_my_deck(deck_id, current_user, db)
    card = find_card(deck, card_id, db)
    db.delete(card)
    db.commit()
    return {"message": "Card deleted"}
