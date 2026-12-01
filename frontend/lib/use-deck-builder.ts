"use client";

import { useState } from "react";
import { apiFetch, errorMessage } from "./api";
import { useAuth } from "./auth-context";
import type { SearchResult } from "./card-apis";
import { rulesFor } from "./deck-rules";
import { countCards, type Deck, type DeckCard } from "./use-deck";

type Props = {
  deck: Deck;
  reload: () => Promise<void>;
  setError: (message: string | null) => void;
};

export function useDeckBuilder({ deck, reload, setError }: Props) {
  const { token } = useAuth();
  const rules = rulesFor(deck.game);
  const [isSaving, setIsSaving] = useState(false);

  function copiesOf(externalId: string) {
    return countCards(deck.cards.filter((card) => card.external_card_id === externalId));
  }

  async function saveChange(request: () => Promise<unknown>) {
    if (isSaving) return;
    setIsSaving(true);
    try {
      await request();
      await reload();
    } catch (err) {
      setError(errorMessage(err, "Couldn't update the deck"));
    } finally {
      setIsSaving(false);
    }
  }

  function addCard(card: SearchResult) {
    if (copiesOf(card.externalId) >= rules.copyLimit) return;
    const category = rules.extra ? (rules.goesToExtraDeck(card.type) ? "Extra Deck" : "Main Deck") : null;
    const existing = deck.cards.find((c) => c.external_card_id === card.externalId && c.category === category);
    saveChange(() =>
      existing
        ? apiFetch(`/decks/${deck.id}/cards/${existing.id}`, { method: "PUT", token, body: { quantity: existing.quantity + 1 } })
        : apiFetch(`/decks/${deck.id}/cards`, {
            method: "POST",
            token,
            body: { card_name: card.name, external_card_id: card.externalId, image_url: card.imageUrl, quantity: 1, category },
          }),
    );
  }

  function addCopy(card: DeckCard) {
    if (copiesOf(card.external_card_id ?? "") >= rules.copyLimit) return;
    saveChange(() => apiFetch(`/decks/${deck.id}/cards/${card.id}`, { method: "PUT", token, body: { quantity: card.quantity + 1 } }));
  }

  function removeCopy(card: DeckCard) {
    saveChange(() =>
      card.quantity > 1
        ? apiFetch(`/decks/${deck.id}/cards/${card.id}`, { method: "PUT", token, body: { quantity: card.quantity - 1 } })
        : apiFetch(`/decks/${deck.id}/cards/${card.id}`, { method: "DELETE", token }),
    );
  }

  return { isSaving, copiesOf, addCard, addCopy, removeCopy };
}
