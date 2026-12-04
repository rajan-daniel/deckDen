"use client";

import { useEffect } from "react";
import { largeImage } from "@/lib/card-apis";
import { cardAspect } from "@/lib/games";
import { CardImage } from "./card-image";
import { Icon } from "./icons";

export type FocusedCard = {
  name: string;
  imageUrl: string | null;
  game: string;
};

type Props = {
  card: FocusedCard | null;
  onClose: () => void;
};

export function CardFocusModal({ card, onClose }: Props) {
  useEffect(() => {
    function closeOnEscape(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  if (!card) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-neutral-800 shadow-md hover:bg-white"
      >
        <Icon name="x" className="h-4 w-4" strokeWidth={2.5} />
      </button>

      <div className="flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-2.5 shadow-2xl shadow-black/60">
          <CardImage
            key={card.imageUrl}
            src={largeImage(card.imageUrl)}
            alt={card.name}
            aspect={cardAspect(card.game)}
            className="h-[70vh] max-w-[85vw] rounded-lg"
            imgClassName="object-contain"
          />
        </div>
        <p className="text-sm font-medium text-neutral-200">{card.name}</p>
      </div>
    </div>
  );
}
