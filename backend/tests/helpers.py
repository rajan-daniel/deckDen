PASSWORD = "password123"


def sign_up(client, username):
    return client.post("/signup", json={"username": username, "email": f"{username}@example.com", "password": PASSWORD})


def log_in(client, username):
    sign_up(client, username)
    response = client.post("/login", json={"email": f"{username}@example.com", "password": PASSWORD})
    return {"Authorization": f"Bearer {response.json()['access_token']}"}


def create_deck(client, headers, name="My Deck", is_public=True):
    response = client.post("/decks", json={"name": name, "game": "Yu-Gi-Oh!", "is_public": is_public}, headers=headers)
    return response.json()["id"]
