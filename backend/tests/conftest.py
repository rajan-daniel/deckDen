import os
import tempfile
from pathlib import Path

import pytest

os.environ.setdefault("SECRET_KEY", "test-secret-key-not-for-production")
os.environ.setdefault("CORS_ORIGINS", "http://localhost:3000")
os.environ["DATABASE_URL"] = f"sqlite:///{Path(tempfile.gettempdir()) / 'deckden_test.db'}"

from fastapi.testclient import TestClient

from app.database import Base, SessionLocal, engine
from app.main import app


@pytest.fixture(autouse=True)
def _clean_database():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    yield


@pytest.fixture
def client():
    return TestClient(app)


@pytest.fixture
def db_session():
    session = SessionLocal()
    try:
        yield session
    finally:
        session.close()


@pytest.fixture
def make_user(client):
    def _make(username="alice", email="alice@example.com", password="hunter2222"):
        signup_resp = client.post(
            "/signup",
            json={"username": username, "email": email, "password": password},
        )
        assert signup_resp.status_code == 200, signup_resp.text
        login_resp = client.post("/login", json={"email": email, "password": password})
        assert login_resp.status_code == 200, login_resp.text
        token = login_resp.json()["access_token"]
        return signup_resp.json(), {"Authorization": f"Bearer {token}"}

    return _make
