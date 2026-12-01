import { cardAspect } from "@/lib/games";
import type { DeckCard } from "@/lib/use-deck";
import { CardImage } from "../../card-image";

type Props = {
  card: DeckCard;
  game: string;
  onPreview: (card: DeckCard) => void;
  onOpen: (card: DeckCard) => void;
};

export function StackTile({ card, game, onPreview, onOpen }: Props) {
  return (
    <button
      type="button"
      onMouseEnter={() => onPreview(card)}
      onFocus={() => onPreview(card)}
      onClick={() => onOpen(card)}
      aria-label={`${card.quantity} × ${card.card_name}, enlarge`}
      className="group relative block w-full text-left"
    >
      {card.quantity > 2 && (
        <span aria-hidden className="absolute inset-0 translate-x-[7px] -translate-y-[7px] rounded-[9px] bg-neutral-800 ring-1 ring-line" />
      )}
      {card.quantity > 1 && (
        <span aria-hidden className="absolute inset-0 translate-x-[3.5px] -translate-y-[3.5px] rounded-[9px] bg-neutral-700 ring-1 ring-line" />
      )}
      <CardImage
        src={card.image_url}
        alt={card.card_name}
        aspect={cardAspect(game)}
        className="grid-card-frame transition-transform duration-200 group-hover:-translate-y-1"
        imgClassName="grid-card-img"
      />
      {card.quantity > 1 && <span className="qty-badge">×{card.quantity}</span>}
    </button>
  );
}
