import Link from "next/link";
import { getGameByName } from "@/lib/games";
import { CardImage } from "./card-image";
import { Icon } from "./icons";

export type DeckSummary = {
  id: number;
  name: string;
  game: string;
  format: string | null;
  play_style: string | null;
  owner_username: string;
  preview_image_url: string | null;
  card_count: number;
  is_public: boolean;
};

export function DeckCard({ deck }: { deck: DeckSummary }) {
  const game = getGameByName(deck.game);

  const fallback = (
    <div className={`absolute inset-0 flex items-center justify-center ${game?.color ?? "bg-neutral-800"}`}>
      {game ? (
        <img src={game.logo} alt="" className="h-14 w-14 object-contain opacity-50" />
      ) : (
        <Icon name="cards" className="h-10 w-10 text-white/40" strokeWidth={1.5} />
      )}
    </div>
  );

  return (
    <Link href={`/decks/${deck.id}`} className="deck-card group">
      <CardImage
        src={deck.preview_image_url}
        alt=""
        aspect="3 / 4"
        className="deck-card-art"
        imgClassName="deck-card-art-img"
        fallback={fallback}
      >
        <div className="deck-card-scrim" />
        <div className="absolute left-2 top-2 flex items-center gap-1.5">
          {deck.format && <span className="deck-card-chip">{deck.format}</span>}
          {deck.play_style && <span className="deck-card-chip">{deck.play_style}</span>}
        </div>
        <span className="deck-card-chip absolute right-2 top-2">
          {deck.card_count} {deck.card_count === 1 ? "card" : "cards"}
        </span>
        {!deck.is_public && <span className="deck-card-chip absolute bottom-2 left-2">Private</span>}
      </CardImage>

      <div className="deck-card-body">
        <p className="line-clamp-2 min-h-[2.5rem] font-semibold text-neutral-100 transition-colors group-hover:text-brand-hi">
          {deck.name}
        </p>
        <div className="deck-card-owner">
          <span className="deck-avatar">{deck.owner_username.slice(0, 1).toUpperCase()}</span>
          <span className="truncate text-xs text-neutral-400">{deck.owner_username}</span>
        </div>
      </div>
    </Link>
  );
}
