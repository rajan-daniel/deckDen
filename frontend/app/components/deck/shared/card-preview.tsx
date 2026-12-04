import { useState, type ReactNode } from "react";
import { largeImage } from "@/lib/card-apis";
import { cardAspect } from "@/lib/games";
import type { DeckCard } from "@/lib/use-deck";
import { CardFocusModal } from "../../card-focus-modal";
import { CardImage } from "../../card-image";

export type PreviewCard = {
  name: string;
  imageUrl: string | null;
  externalId: string | null;
  type?: string;
};

export function deckCardPreview(card: DeckCard, types: Record<string, string>): PreviewCard {
  return {
    name: card.card_name,
    imageUrl: card.image_url,
    externalId: card.external_card_id,
    type: types[card.external_card_id ?? ""],
  };
}

export function CardPreview({ card, game, children }: { card: PreviewCard | null; game: string; children?: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card-surface overflow-hidden">
      <CardFocusModal card={open && card ? { name: card.name, imageUrl: card.imageUrl, game } : null} onClose={() => setOpen(false)} />
      <div className="p-3">
        {card ? (
          <button type="button" onClick={() => setOpen(true)} className="block w-full cursor-zoom-in">
            <CardImage
              key={card.externalId ?? card.name}
              src={largeImage(card.imageUrl)}
              alt={card.name}
              aspect={cardAspect(game)}
              className="rounded-lg ring-1 ring-line"
            />
          </button>
        ) : (
          <div
            className="flex items-center justify-center rounded-lg border border-dashed border-line-strong p-6 text-center text-[13px] text-neutral-500"
            style={{ aspectRatio: cardAspect(game) }}
          >
            Hover a card to see it here
          </div>
        )}
      </div>
      <div className="border-t border-line px-4 py-3">
        <p className="truncate text-sm font-medium text-white">{card?.name ?? "No card selected"}</p>
        {card?.type && <p className="mt-0.5 truncate font-mono text-[11px] text-neutral-500">{card.type}</p>}
        {children}
      </div>
    </div>
  );
}
