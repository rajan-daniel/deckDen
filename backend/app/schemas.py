from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field

Game = Literal["Yu-Gi-Oh!", "Union Arena", "Pokemon"]

PlayStyle = Literal["Competitive", "Meta", "Casual", "Fun", "Beginner", "Advanced", "Budget", "Test"]


class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    username: str
    email: str


class UserSearchResult(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    username: str


class PasswordResetRequest(BaseModel):
    email: EmailStr


class PasswordResetConfirm(BaseModel):
    token: str
    new_password: str = Field(min_length=8, max_length=200)


class DeckCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    game: Game
    format: str | None = Field(default=None, max_length=100)
    play_style: PlayStyle | None = None
    description: str | None = Field(default=None, max_length=1000)
    is_public: bool = True


class DeckUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=100)
    play_style: PlayStyle | None = None
    description: str | None = Field(default=None, max_length=1000)
    is_public: bool | None = None


class DeckCardCreate(BaseModel):
    card_name: str = Field(min_length=1, max_length=150)
    external_card_id: str | None = Field(default=None, max_length=150)
    image_url: str | None = Field(default=None, max_length=1000)
    quantity: int = Field(default=1, gt=0, le=99)
    category: str | None = Field(default=None, max_length=50)


class DeckCardUpdate(BaseModel):
    quantity: int = Field(gt=0, le=99)


class DeckCardResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    deck_id: int
    card_name: str
    external_card_id: str | None
    image_url: str | None
    quantity: int
    category: str | None
    notes: str | None


class DeckResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    game: str
    format: str | None
    play_style: str | None
    description: str | None
    is_public: bool
    owner_id: int


class DeckSummaryResponse(DeckResponse):
    owner_username: str
    preview_image_url: str | None
    card_count: int


class DeckWithCardsResponse(DeckResponse):
    cards: list[DeckCardResponse]


class PasskeyLoginRequest(BaseModel):
    email: EmailStr


class PasskeyResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    device_label: str | None
    created_at: datetime
    last_used_at: datetime | None


class AccessTokenCreate(BaseModel):
    name: str = Field(min_length=1, max_length=60)


class AccessTokenResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    token_prefix: str
    created_at: datetime
    last_used_at: datetime | None
    expires_at: datetime


class AccessTokenCreated(AccessTokenResponse):
    token: str
