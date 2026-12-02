"use client";

import { useState } from "react";
import { rulesFor } from "@/lib/deck-rules";
import { checkLegality } from "@/lib/deck-rules/legality";
import { splitDeck } from "@/lib/deck-sections";
import { useDeckBuilder } from "@/lib/use-deck-builder";
import type { Deck, DeckCard } from "@/lib/use-deck";
import { BuilderHeader } from "./builder-header";
import { CardPreview, deckCardPreview, type PreviewCard } from "../shared/card-preview";
import { DeckArea } from "./deck-area";
import { DeckChecks } from "../shared/deck-checks";
import { PreviewStepper } from "./preview-stepper";
import { SearchPanel } from "./search-panel";

type Props = {
  deck: Deck;
  types: Record<string, string>;
  error: string | null;
  reload: () => Promise<void>;
  setError: (message: string | null) => void;
};

export function DeckBuilder({ deck, types, error, reload, setError }: Props) {
  const rules = rulesFor(deck.game);
  const { isSaving, copiesOf, addCard, addCopy, removeCopy } = useDeckBuilder({ deck, reload, setError });
  const [hovered, setHovered] = useState<PreviewCard | null>(null);
  const { main, extra } = splitDeck(deck.cards);

  const shown = hovered ?? (main[0] ? deckCardPreview(main[0], types) : null);
  const shownCopies = shown?.externalId ? copiesOf(shown.externalId) : 0;
  const shownInDeck = shown?.externalId ? deck.cards.find((card) => card.external_card_id === shown.externalId) : undefined;

  function addShown() {
    if (shownInDeck) addCopy(shownInDeck);
    else if (shown?.externalId) addCard({ name: shown.name, externalId: shown.externalId, imageUrl: shown.imageUrl ?? "", type: shown.type });
  }

  const areaProps = {
    game: deck.game,
    types,
    onRemove: removeCopy,
    onPreview: (card: DeckCard) => setHovered(deckCardPreview(card, types)),
  };

  return (
    <div className="flex flex-1 flex-col">
      <BuilderHeader deck={deck} isSaving={isSaving} />

      <div className="mx-auto grid w-full max-w-[96rem] flex-1 items-start gap-4 px-5 py-5 lg:grid-cols-[20rem_minmax(0,1fr)_17rem]">
        <SearchPanel
          game={deck.game}
          copiesOf={copiesOf}
          onAdd={addCard}
          onPreview={(card) => setHovered({ name: card.name, imageUrl: card.imageUrl, externalId: card.externalId, type: card.type })}
        />

        <div className="card-surface flex flex-col gap-8 p-4 sm:p-5">
          {rules.extra ? (
            <>
              <DeckArea title="Main deck" cards={main} min={rules.main.min} max={rules.main.max} {...areaProps} />
              <DeckArea title="Extra deck" cards={extra} min={0} max={rules.extra.max} {...areaProps} />
            </>
          ) : (
            <DeckArea title="Deck" cards={deck.cards} min={rules.main.min} max={rules.main.max} {...areaProps} />
          )}
          {error && <p className="text-sm text-red-400">{error}</p>}
        </div>

        <aside className="hidden flex-col gap-4 lg:sticky lg:top-[4.5rem] lg:flex">
          <CardPreview card={shown} game={deck.game}>
            {shown && (
              <PreviewStepper
                copies={shownCopies}
                limit={rules.copyLimit}
                canRemove={!isSaving && !!shownInDeck}
                canAdd={!isSaving && shownCopies < rules.copyLimit}
                onRemove={() => shownInDeck && removeCopy(shownInDeck)}
                onAdd={addShown}
              />
            )}
          </CardPreview>
          <DeckChecks checks={checkLegality(deck.game, deck.cards)} />
        </aside>
      </div>
    </div>
  );
}
