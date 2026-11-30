import json
import os
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from webauthn import (
    generate_authentication_options,
    generate_registration_options,
    options_to_json,
    verify_authentication_response,
    verify_registration_response,
)
from webauthn.helpers import (
    base64url_to_bytes,
    bytes_to_base64url,
    parse_authentication_credential_json,
    parse_registration_credential_json,
)
from webauthn.helpers.structs import (
    AuthenticatorSelectionCriteria,
    PublicKeyCredentialDescriptor,
    UserVerificationRequirement,
)

from app import models, schemas
from app.database import get_db
from app.dependencies import get_current_user
from app.security import create_login_token

router = APIRouter()

RP_ID = os.getenv("WEBAUTHN_RP_ID", "localhost")
EXPECTED_ORIGIN = os.getenv("WEBAUTHN_EXPECTED_ORIGIN", "http://localhost:3000")
CHALLENGE_SECONDS = 60
LOGIN_FAILED = "Invalid email or password"


def save_challenge(db: Session, user_id: int, challenge: bytes, purpose: str):
    db.add(models.WebAuthnChallenge(
        user_id=user_id,
        challenge=bytes_to_base64url(challenge),
        purpose=purpose,
        expires_at=datetime.now(timezone.utc) + timedelta(seconds=CHALLENGE_SECONDS),
    ))
    db.commit()


def use_latest_challenge(db: Session, user_id: int, purpose: str):
    challenge = db.query(models.WebAuthnChallenge).filter(
        models.WebAuthnChallenge.user_id == user_id,
        models.WebAuthnChallenge.purpose == purpose,
        models.WebAuthnChallenge.used_at.is_(None),
    ).order_by(models.WebAuthnChallenge.expires_at.desc()).first()

    if challenge is None or challenge.expires_at < datetime.now(timezone.utc):
        return None

    challenge.used_at = datetime.now(timezone.utc)
    db.commit()
    return base64url_to_bytes(challenge.challenge)


@router.post("/webauthn/register/options")
def registration_options(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    options = generate_registration_options(
        rp_id=RP_ID,
        rp_name="DeckDen",
        user_id=str(current_user.id).encode(),
        user_name=current_user.email,
        authenticator_selection=AuthenticatorSelectionCriteria(user_verification=UserVerificationRequirement.REQUIRED),
    )
    save_challenge(db, current_user.id, options.challenge, "registration")
    return json.loads(options_to_json(options))


@router.post("/webauthn/register/verify")
def verify_registration(payload: dict, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    challenge = use_latest_challenge(db, current_user.id, "registration")
    if challenge is None:
        raise HTTPException(status_code=400, detail="Registration challenge not found or expired.")

    try:
        verified = verify_registration_response(
            credential=parse_registration_credential_json(payload),
            expected_challenge=challenge,
            expected_origin=EXPECTED_ORIGIN,
            expected_rp_id=RP_ID,
            require_user_verification=True,
        )
    except Exception:
        raise HTTPException(status_code=400, detail="Passkey registration failed.")

    db.add(models.WebAuthnCredential(
        user_id=current_user.id,
        credential_id=bytes_to_base64url(verified.credential_id),
        public_key=bytes_to_base64url(verified.credential_public_key),
        sign_count=verified.sign_count,
    ))
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="This passkey is already registered.")

    return {"message": "Passkey registered successfully"}


@router.post("/webauthn/login/options")
def login_options(payload: schemas.PasskeyLoginRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == payload.email).first()
    if user is None or not user.webauthn_credentials:
        raise HTTPException(status_code=401, detail=LOGIN_FAILED)

    options = generate_authentication_options(
        rp_id=RP_ID,
        allow_credentials=[
            PublicKeyCredentialDescriptor(id=base64url_to_bytes(passkey.credential_id))
            for passkey in user.webauthn_credentials
        ],
        user_verification=UserVerificationRequirement.REQUIRED,
    )
    save_challenge(db, user.id, options.challenge, "login")
    return json.loads(options_to_json(options))


@router.post("/webauthn/login/verify")
def verify_login(payload: dict, db: Session = Depends(get_db)):
    try:
        credential = parse_authentication_credential_json(payload)
    except Exception:
        raise HTTPException(status_code=401, detail=LOGIN_FAILED)

    passkey = db.query(models.WebAuthnCredential).filter(
        models.WebAuthnCredential.credential_id == credential.id
    ).first()
    if passkey is None:
        raise HTTPException(status_code=401, detail=LOGIN_FAILED)

    challenge = use_latest_challenge(db, passkey.user_id, "login")
    if challenge is None:
        raise HTTPException(status_code=401, detail=LOGIN_FAILED)

    try:
        verified = verify_authentication_response(
            credential=credential,
            expected_challenge=challenge,
            expected_rp_id=RP_ID,
            expected_origin=EXPECTED_ORIGIN,
            credential_public_key=base64url_to_bytes(passkey.public_key),
            credential_current_sign_count=passkey.sign_count,
            require_user_verification=True,
        )
    except Exception:
        raise HTTPException(status_code=401, detail=LOGIN_FAILED)

    passkey.sign_count = verified.new_sign_count
    passkey.last_used_at = datetime.now(timezone.utc)
    db.commit()

    return {"access_token": create_login_token(passkey.user_id), "token_type": "bearer"}


@router.get("/webauthn/credentials", response_model=list[schemas.PasskeyResponse])
def list_my_passkeys(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    return db.query(models.WebAuthnCredential).filter(
        models.WebAuthnCredential.user_id == current_user.id
    ).order_by(models.WebAuthnCredential.id.desc()).all()


@router.delete("/webauthn/credentials/{passkey_id}")
def delete_my_passkey(passkey_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    passkey = db.query(models.WebAuthnCredential).filter(
        models.WebAuthnCredential.id == passkey_id,
        models.WebAuthnCredential.user_id == current_user.id,
    ).first()
    if passkey is None:
        raise HTTPException(status_code=404, detail="Passkey not found")

    db.delete(passkey)
    db.commit()
    return {"message": "Passkey removed"}
