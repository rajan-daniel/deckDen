import Link from "next/link";
import { gameDot, getGameByName } from "@/lib/games";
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
    <div className={`absolute inset-0 flex items-center justify-center ${game?.color ?? "bg-neutral-800"} opacity-80`}>
      {game ? (
        <img src={game.logo} alt="" className="h-12 w-12 object-contain opacity-60" />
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
        aspect="4 / 5"
        className="deck-card-art"
        imgClassName="deck-card-art-img"
        fallback={fallback}
      >
        <div className="deck-card-scrim" />
        <div className="absolute left-2 top-2 flex items-center gap-1">
          {!deck.is_public && (
            <span className="deck-card-chip inline-flex items-center gap-1">
              <Icon name="lock" className="h-2.5 w-2.5" />
              Private
            </span>
          )}
          {deck.play_style && <span className="deck-card-chip">{deck.play_style}</span>}
        </div>
      </CardImage>

      <div className="deck-card-body">
        <p className="line-clamp-1 font-medium tracking-[-0.01em] text-neutral-100">{deck.name}</p>
        <div className="flex items-center gap-2 font-mono text-[11px] text-neutral-500">
          <span className="inline-flex items-center gap-1.5">
            <span className={`dot ${gameDot(deck.game)}`} />
            {deck.game}
          </span>
          <span className="text-neutral-700">/</span>
          <span>
            {deck.card_count} {deck.card_count === 1 ? "card" : "cards"}
          </span>
        </div>
        <div className="deck-card-owner pt-1.5">
          <span className="deck-avatar">{deck.owner_username.slice(0, 1).toUpperCase()}</span>
          <span className="truncate text-xs text-neutral-400">{deck.owner_username}</span>
          <Icon
            name="arrow"
            className="ml-auto h-3.5 w-3.5 -translate-x-1 text-neutral-600 opacity-0 transition group-hover:translate-x-0 group-hover:text-white group-hover:opacity-100"
            strokeWidth={2.5}
          />
        </div>
      </div>
    </Link>
  );
}
