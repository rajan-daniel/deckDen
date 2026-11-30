"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { apiFetch, errorMessage } from "@/lib/api";
import type { SearchResult } from "@/lib/card-apis";
import { cardAspect, getGameByName } from "@/lib/games";
import { CardFocusModal, type FocusedCard } from "@/app/components/card-focus-modal";
import { CardImage } from "@/app/components/card-image";
import { CardSearch, type DeckSection } from "@/app/components/card-search";
import { EmptyState } from "@/app/components/empty-state";
import { Icon } from "@/app/components/icons";
import { Loading } from "@/app/components/loading";
import { PageBanner } from "@/app/components/page-banner";

type DeckCard = {
  id: number;
  card_name: string;
  external_card_id: string | null;
  quantity: number;
  category: string | null;
  image_url: string | null;
};

type Deck = {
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

function countCards(cards: DeckCard[]) {
  return cards.reduce((total, card) => total + card.quantity, 0);
}

export default function DeckPage() {
  const { deck_id: deckId } = useParams();
  const { token, user } = useAuth();
  const router = useRouter();

  const [deck, setDeck] = useState<Deck | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [focusedCard, setFocusedCard] = useState<FocusedCard | null>(null);

  async function loadDeck() {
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
  }

  useEffect(() => {
    loadDeck();
  }, [deckId, token]);

  async function saveChange(request: () => Promise<unknown>) {
    if (isSaving) return;
    setIsSaving(true);
    try {
      await request();
      await loadDeck();
    } catch (err) {
      setError(errorMessage(err, "Couldn't update the deck"));
    } finally {
      setIsSaving(false);
    }
  }

  function addCard(card: SearchResult, section: DeckSection) {
    if (!deck) return;
    const category = deck.game === "Yu-Gi-Oh!" ? (section === "extra" ? "Extra Deck" : "Main Deck") : null;
    const existing = deck.cards.find((c) => c.external_card_id === card.externalId && c.category === category);

    saveChange(() =>
      existing
        ? apiFetch(`/decks/${deckId}/cards/${existing.id}`, { method: "PUT", token, body: { quantity: existing.quantity + 1 } })
        : apiFetch(`/decks/${deckId}/cards`, {
            method: "POST",
            token,
            body: { card_name: card.name, external_card_id: card.externalId, image_url: card.imageUrl, quantity: 1, category },
          }),
    );
  }

  function removeOneCopy(card: DeckCard) {
    saveChange(() =>
      card.quantity > 1
        ? apiFetch(`/decks/${deckId}/cards/${card.id}`, { method: "PUT", token, body: { quantity: card.quantity - 1 } })
        : apiFetch(`/decks/${deckId}/cards/${card.id}`, { method: "DELETE", token }),
    );
  }

  async function deleteDeck() {
    if (!deck || !confirm(`Delete "${deck.name}"? This can't be undone.`)) return;
    try {
      await apiFetch(`/decks/${deckId}`, { method: "DELETE", token });
      router.push("/decks/mine");
    } catch (err) {
      setError(errorMessage(err, "Failed to delete deck"));
    }
  }

  if (isLoading) return <Loading />;
  if (!deck) return <div className="mt-16 text-center text-red-400">{error ?? "Deck not found"}</div>;

  const isOwner = user?.id === deck.owner_id;
  const isYugioh = deck.game === "Yu-Gi-Oh!";

  function cardTile(card: DeckCard) {
    return (
      <div key={card.id} className="grid-card group">
        <CardImage
          src={card.image_url}
          alt={card.card_name}
          aspect={cardAspect(deck?.game)}
          className="grid-card-frame"
          imgClassName="grid-card-img"
        >
          <button
            type="button"
            onClick={() => setFocusedCard({ name: card.card_name, imageUrl: card.image_url, game: deck?.game ?? "" })}
            aria-label={`Enlarge ${card.card_name}`}
            className="zoom-btn"
          >
            <Icon name="zoom" className="h-3.5 w-3.5" />
          </button>
        </CardImage>

        {card.quantity > 1 && <span className="qty-badge">×{card.quantity}</span>}

        {isOwner && (
          <button
            onClick={() => removeOneCopy(card)}
            aria-label={`Remove one copy of ${card.card_name}`}
            className="absolute right-1.5 top-1.5 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white/95 text-red-600 opacity-0 shadow-md transition-opacity hover:bg-red-600 hover:text-white group-focus-within:opacity-100 group-hover:opacity-100"
          >
            <Icon name="x" className="h-3.5 w-3.5" strokeWidth={2.5} />
          </button>
        )}
      </div>
    );
  }

  function cardTray(title: string, cards: DeckCard[], small = false) {
    const bodyClass = small ? "tray-body-sm" : "tray-body";
    return (
      <div>
        {title && (
          <h3 className="mb-2 text-sm font-medium text-neutral-400">
            {title} <span className="font-normal text-neutral-500">({countCards(cards)})</span>
          </h3>
        )}
        <div className="tray">
          {cards.length > 0 ? (
            <div className={`${bodyClass} grid grid-cols-4 content-start items-start gap-3`}>{cards.map(cardTile)}</div>
          ) : (
            <div className={`${bodyClass} flex items-center justify-center`}>
              <EmptyState title="No cards added yet." />
            </div>
          )}
        </div>
      </div>
    );
  }

  const totalCards = countCards(deck.cards);
  const extraDeck = deck.cards.filter((card) => card.category === "Extra Deck");
  const mainDeck = deck.cards.filter((card) => card.category !== "Extra Deck");

  return (
    <>
      <PageBanner tag="010101_DECK" title={deck.name} subtitle={deck.description ?? undefined}>
        <span className={`rounded-full px-3 py-1 text-xs font-bold text-white ${getGameByName(deck.game)?.color ?? "bg-brand"}`}>
          {deck.game}
        </span>
        {deck.format && <span className="badge">{deck.format}</span>}
        {deck.play_style && <span className="badge">{deck.play_style}</span>}
        {!deck.is_public && <span className="badge">Private</span>}
        <span className="badge">
          {totalCards} {totalCards === 1 ? "card" : "cards"}
        </span>
      </PageBanner>

      <div className="mx-auto mt-10 w-full max-w-7xl px-4 pb-16">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
          {isOwner && (
            <div>
              <h2 className="mb-3 text-lg font-medium">Add cards</h2>
              <CardSearch game={deck.game} onSelectCard={addCard} />
            </div>
          )}

          <div>
            <h2 className="mb-3 text-lg font-medium">
              Deck <span className="font-normal text-neutral-400">({totalCards})</span>
            </h2>
            {isOwner && <div className="search-row" aria-hidden="true" />}

            {isYugioh ? (
              <div className="flex flex-col gap-6">
                {cardTray("Main Deck", mainDeck)}
                {cardTray("Extra Deck", extraDeck, true)}
              </div>
            ) : (
              cardTray("", deck.cards)
            )}

            {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
          </div>
        </div>

        {isOwner && (
          <div className="mt-8 flex gap-3 border-t border-neutral-800 pt-6">
            <Link href="/decks/mine" className="btn-primary px-4 py-2">
              Done editing
            </Link>
            <Link href={`/decks/${deckId}/edit`} className="btn-secondary px-4 py-2">
              Edit deck
            </Link>
            <button onClick={deleteDeck} className="btn-danger">
              Delete deck
            </button>
          </div>
        )}

        <CardFocusModal card={focusedCard} onClose={() => setFocusedCard(null)} />
      </div>
    </>
  );
}
