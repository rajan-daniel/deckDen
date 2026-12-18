"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiFetch, errorMessage } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { checkLegality } from "@/lib/deck-rules/legality";
import { buildSections, splitDeck } from "@/lib/deck-sections";
import { countCards, useDeck, type DeckCard } from "@/lib/use-deck";
import { CardFocusModal, type FocusedCard } from "@/app/components/card-focus-modal";
import { CardPreview, deckCardPreview } from "@/app/components/deck/shared/card-preview";
import { DeckChecks } from "@/app/components/deck/shared/deck-checks";
import { DeckHeader } from "@/app/components/deck/view/deck-header";
import { DeckSection } from "@/app/components/deck/view/deck-section";
import { ViewToggle, type DeckView } from "@/app/components/deck/view/view-toggle";
import { Loading } from "@/app/components/loading";

export default function DeckPage() {
  const deckId = String(useParams().deck_id);
  const router = useRouter();
  const { user, token } = useAuth();
  const { deck, error, setError, isLoading, types } = useDeck(deckId);

  const [view, setView] = useState<DeckView>("visual");
  const [hovered, setHovered] = useState<DeckCard | null>(null);
  const [focusedCard, setFocusedCard] = useState<FocusedCard | null>(null);

  if (isLoading) return <Loading />;
  if (!deck) return <div className="mt-16 text-center text-red-400">{error ?? "Deck not found"}</div>;

  const isOwner = user?.id === deck.owner_id;
  const sections = buildSections(deck, types);
  const shown = hovered ?? splitDeck(deck.cards).main[0] ?? null;

  async function deleteDeck() {
    if (!deck || !confirm(`Delete "${deck.name}"? This can't be undone.`)) return;
    try {
      await apiFetch(`/decks/${deckId}`, { method: "DELETE", token });
      router.push("/decks/mine");
    } catch (err) {
      setError(errorMessage(err, "Failed to delete deck"));
    }
  }

  return (
    <>
      <DeckHeader deck={deck} isOwner={isOwner} onDelete={deleteDeck} />

      <div className="container-page py-8 pb-20">
        {error && <p className="mb-4 text-sm text-red-400">{error}</p>}
        <div className="mb-6 flex items-center justify-between gap-4">
          <ViewToggle view={view} onChange={setView} />
          <p className="hidden font-mono text-[11px] text-neutral-500 sm:block">
            {sections.map((section) => `${section.title.toLowerCase()} ${countCards(section.cards)}`).join("  ·  ")}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <div className="flex flex-col gap-12">
            {sections.map((section) => (
              <DeckSection
                key={section.title}
                section={section}
                view={view}
                game={deck.game}
                selectedId={shown?.id}
                onPreview={setHovered}
                onOpen={(card) => setFocusedCard({ name: card.card_name, imageUrl: card.image_url, game: deck.game })}
              />
            ))}
          </div>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-20 lg:z-50">
            <CardPreview game={deck.game} card={shown && deckCardPreview(shown, types)}>
              {shown && <p className="mt-2 font-mono text-[11px] text-neutral-400">{shown.quantity} in this deck</p>}
            </CardPreview>
            <DeckChecks checks={checkLegality(deck.game, deck.cards)} />
            {!isOwner && (
              <Link href="/decks/new" className="btn-secondary w-full">
                Build your own deck
              </Link>
            )}
          </aside>
        </div>

        <CardFocusModal card={focusedCard} onClose={() => setFocusedCard(null)} />
      </div>
    </>
  );
}
