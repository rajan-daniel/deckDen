from helpers import create_deck, log_in


def test_create_a_deck_and_see_it_in_my_decks(client):
    headers = log_in(client, "alice")

    create_deck(client, headers, name="Dark Magician")
    response = client.get("/me/decks", headers=headers)

    assert response.status_code == 200
    assert [deck["name"] for deck in response.json()] == ["Dark Magician"]


def test_public_deck_is_visible_to_everyone(client):
    headers = log_in(client, "alice")
    deck_id = create_deck(client, headers, is_public=True)

    assert client.get(f"/decks/{deck_id}").status_code == 200
    assert len(client.get("/decks").json()) == 1


def test_private_deck_is_hidden_from_everyone_else(client):
    headers = log_in(client, "alice")
    deck_id = create_deck(client, headers, is_public=False)

    assert client.get(f"/decks/{deck_id}").status_code == 404
    assert client.get("/decks").json() == []


def test_update_my_deck(client):
    headers = log_in(client, "alice")
    deck_id = create_deck(client, headers)

    response = client.put(f"/decks/{deck_id}", json={"name": "New Name"}, headers=headers)

    assert response.status_code == 200
    assert response.json()["name"] == "New Name"


def test_delete_my_deck(client):
    headers = log_in(client, "alice")
    deck_id = create_deck(client, headers)

    response = client.delete(f"/decks/{deck_id}", headers=headers)

    assert response.status_code == 200
    assert client.get("/me/decks", headers=headers).json() == []


def test_cannot_change_someone_elses_deck(client):
    alice = log_in(client, "alice")
    bob = log_in(client, "bob")
    deck_id = create_deck(client, alice)

    assert client.put(f"/decks/{deck_id}", json={"name": "Stolen"}, headers=bob).status_code == 403
    assert client.delete(f"/decks/{deck_id}", headers=bob).status_code == 403
