import { rulesFor, sizeLabel } from "@/lib/deck-rules";
import { cardAspect } from "@/lib/games";
import { countCards, type DeckCard } from "@/lib/use-deck";
import { CardImage } from "../../card-image";
import { Icon } from "../../icons";

type Props = {
  title: string;
  cards: DeckCard[];
  min: number;
  max: number;
  game: string;
  types: Record<string, string>;
  onRemove: (card: DeckCard) => void;
  onPreview: (card: DeckCard) => void;
};

function sortedCopies(cards: DeckCard[], types: Record<string, string>, game: string) {
  const rules = rulesFor(game);
  const order = (card: DeckCard) => rules.groups.indexOf(rules.groupOf(types[card.external_card_id ?? ""]));
  return [...cards]
    .sort((a, b) => order(a) - order(b) || a.card_name.localeCompare(b.card_name))
    .flatMap((card) => Array.from({ length: card.quantity }, (_, copy) => ({ card, key: `${card.id}-${copy}` })));
}

export function DeckArea({ title, cards, min, max, game, types, onRemove, onPreview }: Props) {
  const count = countCards(cards);
  const ok = count >= min && count <= max;
  const emptySlots = Math.max(0, min - count);

  return (
    <section>
      <div className="mb-3 flex items-center gap-3">
        <h2 className="text-sm font-semibold text-white">{title}</h2>
        <span className={`font-mono text-[11px] ${ok ? "text-neutral-400" : "text-amber-400"}`}>
          {count} / {sizeLabel(min, max)}
        </span>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className={`h-full rounded-full transition-[width] ${ok ? "bg-amber-400" : "bg-brand-hi"}`}
            style={{ width: `${Math.min(100, (count / Math.max(min || max, 1)) * 100)}%` }}
          />
        </div>
      </div>
      <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-8 2xl:grid-cols-10">
        {sortedCopies(cards, types, game).map(({ card, key }) => (
          <button
            key={key}
            type="button"
            onClick={() => onRemove(card)}
            onMouseEnter={() => onPreview(card)}
            onFocus={() => onPreview(card)}
            aria-label={`Remove one ${card.card_name}`}
            className="group relative"
          >
            <CardImage src={card.image_url} alt={card.card_name} aspect={cardAspect(game)} className="rounded-md ring-1 ring-line" />
            <span className="absolute inset-0 flex items-center justify-center rounded-md bg-black/55 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-white shadow-lg">
                <Icon name="x" className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
            </span>
          </button>
        ))}
        {Array.from({ length: emptySlots }, (_, i) => (
          <span key={`slot-${i}`} aria-hidden className="rounded-md border border-dashed border-line" style={{ aspectRatio: cardAspect(game) }} />
        ))}
      </div>
    </section>
  );
}
