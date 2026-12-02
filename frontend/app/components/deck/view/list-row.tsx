import type { DeckCard } from "@/lib/use-deck";

type Props = {
  card: DeckCard;
  selected: boolean;
  onPreview: (card: DeckCard) => void;
  onOpen: (card: DeckCard) => void;
};

export function ListRow({ card, selected, onPreview, onOpen }: Props) {
  return (
    <li>
      <button
        type="button"
        onMouseEnter={() => onPreview(card)}
        onFocus={() => onPreview(card)}
        onClick={() => onOpen(card)}
        className={`flex w-full items-center gap-3 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-white/[0.05] ${
          selected ? "bg-white/[0.05]" : ""
        }`}
      >
        <span className="w-4 text-right font-mono text-[12px] text-neutral-500">{card.quantity}</span>
        <span className="truncate text-neutral-200">{card.card_name}</span>
      </button>
    </li>
  );
}
