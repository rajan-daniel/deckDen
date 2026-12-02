import Link from "next/link";
import { gameDot } from "@/lib/games";
import { countCards, type Deck } from "@/lib/use-deck";
import { CopyLinkButton } from "../../copy-link-button";
import { Icon } from "../../icons";
import { PageBanner } from "../../page-banner";

type Props = {
  deck: Deck;
  isOwner: boolean;
  onDelete: () => void;
};

export function DeckHeader({ deck, isOwner, onDelete }: Props) {
  const total = countCards(deck.cards);

  return (
    <PageBanner
      tag={`Deck / ${deck.game}`}
      title={deck.name}
      subtitle={deck.description ?? undefined}
      actions={
        <>
          <CopyLinkButton label="Share" />
          {isOwner && (
            <>
              <button type="button" onClick={onDelete} className="btn-danger btn-sm">
                <Icon name="trash" className="h-3.5 w-3.5" />
                Delete
              </button>
              <Link href={`/decks/${deck.id}/build`} className="btn-primary btn-sm">
                Edit deck
              </Link>
            </>
          )}
        </>
      }
    >
      <span className="badge">
        <span className={`dot ${gameDot(deck.game)}`} />
        {deck.game}
      </span>
      {deck.play_style && <span className="badge">{deck.play_style}</span>}
      {!deck.is_public && (
        <span className="badge">
          <Icon name="lock" className="h-3 w-3" />
          Private
        </span>
      )}
      <span className="badge">
        {total} {total === 1 ? "card" : "cards"}
      </span>
    </PageBanner>
  );
}
