import { DeckCard, type DeckSummary } from "./deck-card";

export function DeckGrid({ decks }: { decks: DeckSummary[] }) {
  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
      {decks.map((deck) => (
        <DeckCard key={deck.id} deck={deck} />
      ))}
    </div>
  );
}
