import os

from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.database import Base, engine, get_db
from app.routers import access_tokens, auth, card_search, decks, passkeys, users

Base.metadata.create_all(bind=engine)

app = FastAPI(title="DeckDen API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(users.router)
app.include_router(decks.router)
app.include_router(card_search.router)
app.include_router(passkeys.router)
app.include_router(access_tokens.router)


@app.get("/")
def root():
    return {"message": "DeckDen API is running"}


@app.get("/health/db")
def database_health(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))
    return {"database": "connected"}
