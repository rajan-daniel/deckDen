from helpers import PASSWORD, log_in, sign_up


def test_sign_up_creates_a_user(client):
    response = sign_up(client, "alice")

    assert response.status_code == 200
    assert response.json()["username"] == "alice"
    assert "password" not in response.json()


def test_sign_up_rejects_a_taken_email(client):
    sign_up(client, "alice")

    response = client.post("/signup", json={"username": "alice2", "email": "alice@example.com", "password": PASSWORD})

    assert response.status_code == 400


def test_log_in_and_get_my_account(client):
    headers = log_in(client, "alice")

    response = client.get("/me", headers=headers)

    assert response.status_code == 200
    assert response.json()["email"] == "alice@example.com"


def test_log_in_rejects_a_wrong_password(client):
    sign_up(client, "alice")

    response = client.post("/login", json={"email": "alice@example.com", "password": "wrong-password"})

    assert response.status_code == 401
