from helpers import create_deck, log_in

CARD = {"card_name": "Dark Magician", "external_card_id": "46986414", "quantity": 1}


def test_add_a_card_to_my_deck(client):
    headers = log_in(client, "alice")
    deck_id = create_deck(client, headers)

    response = client.post(f"/decks/{deck_id}/cards", json=CARD, headers=headers)

    assert response.status_code == 200
    deck = client.get(f"/me/decks/{deck_id}", headers=headers).json()
    assert [card["card_name"] for card in deck["cards"]] == ["Dark Magician"]


def test_change_how_many_copies_of_a_card(client):
    headers = log_in(client, "alice")
    deck_id = create_deck(client, headers)
    card_id = client.post(f"/decks/{deck_id}/cards", json=CARD, headers=headers).json()["id"]

    response = client.put(f"/decks/{deck_id}/cards/{card_id}", json={"quantity": 3}, headers=headers)

    assert response.status_code == 200
    assert response.json()["quantity"] == 3


def test_remove_a_card_from_my_deck(client):
    headers = log_in(client, "alice")
    deck_id = create_deck(client, headers)
    card_id = client.post(f"/decks/{deck_id}/cards", json=CARD, headers=headers).json()["id"]

    response = client.delete(f"/decks/{deck_id}/cards/{card_id}", headers=headers)

    assert response.status_code == 200
    assert client.get(f"/me/decks/{deck_id}", headers=headers).json()["cards"] == []


def test_cannot_add_a_card_to_someone_elses_deck(client):
    alice = log_in(client, "alice")
    bob = log_in(client, "bob")
    deck_id = create_deck(client, alice)

    response = client.post(f"/decks/{deck_id}/cards", json=CARD, headers=bob)

    assert response.status_code == 403
