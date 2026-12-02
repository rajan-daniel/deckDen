"use client";

import { useCallback, useEffect, useState } from "react";
import { useAuth } from "./auth-context";
import { apiFetch, errorMessage } from "./api";
import { rulesFor } from "./deck-rules";

export type DeckCard = {
  id: number;
  card_name: string;
  external_card_id: string | null;
  quantity: number;
  category: string | null;
  image_url: string | null;
};

export type Deck = {
  id: number;
  name: string;
  game: string;
  format: string | null;
  play_style: string | null;
  description: string | null;
  is_public: boolean;
  owner_id: number;
  cards: DeckCard[];
};

export function countCards(cards: DeckCard[]) {
  return cards.reduce((total, card) => total + card.quantity, 0);
}

export function useDeck(deckId: string) {
  const { token } = useAuth();
  const [deck, setDeck] = useState<Deck | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [types, setTypes] = useState<Record<string, string>>({});

  const reload = useCallback(async () => {
    try {
      setDeck(await apiFetch<Deck>(`/me/decks/${deckId}`, { token }));
    } catch {
      try {
        setDeck(await apiFetch<Deck>(`/decks/${deckId}`));
      } catch (err) {
        setError(errorMessage(err, "Deck not found"));
      }
    } finally {
      setIsLoading(false);
    }
  }, [deckId, token]);

  useEffect(() => {
    reload();
  }, [reload]);

  const fetchTypes = deck ? rulesFor(deck.game).fetchTypes : undefined;
  const missing =
    deck && fetchTypes
      ? deck.cards
          .map((card) => card.external_card_id)
          .filter((id): id is string => !!id && !(id in types))
          .join(",")
      : "";

  useEffect(() => {
    if (!missing || !fetchTypes) return;
    fetchTypes(missing.split(",")).then((found) => setTypes((known) => ({ ...known, ...found })));
  }, [missing, fetchTypes]);

  return { deck, error, setError, isLoading, reload, types };
}
