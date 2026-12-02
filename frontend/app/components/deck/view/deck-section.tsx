import type { DeckSectionData } from "@/lib/deck-sections";
import { countCards, type DeckCard } from "@/lib/use-deck";
import { EmptyState } from "../../empty-state";
import { ListRow } from "./list-row";
import { StackTile } from "./stack-tile";
import type { DeckView } from "./view-toggle";

type Props = {
  section: DeckSectionData;
  view: DeckView;
  game: string;
  selectedId: number | undefined;
  onPreview: (card: DeckCard) => void;
  onOpen: (card: DeckCard) => void;
};

function GroupTitle({ group, count, className }: { group: string; count: number; className: string }) {
  return (
    <h3 className={`flex items-center gap-2 text-sm font-medium text-neutral-300 ${className}`}>
      {group}
      <span className="font-mono text-[11px] text-neutral-500">{count}</span>
    </h3>
  );
}

export function DeckSection({ section, view, game, selectedId, onPreview, onOpen }: Props) {
  return (
    <section>
      <div className="mb-5 flex items-baseline justify-between border-b border-line pb-2">
        <h2 className="text-lg font-semibold text-white">{section.title}</h2>
        <span className="font-mono text-sm text-neutral-400">{countCards(section.cards)}</span>
      </div>

      {section.groups.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line-strong py-10">
          <EmptyState title="No cards here yet." />
        </div>
      ) : view === "visual" ? (
        <div className="flex flex-col gap-8">
          {section.groups.map(({ group, cards }) => (
            <div key={group}>
              {section.groups.length > 1 && <GroupTitle group={group} count={countCards(cards)} className="mb-3" />}
              <div className="grid grid-cols-3 gap-x-4 gap-y-5 pt-2 sm:grid-cols-5 lg:grid-cols-6">
                {cards.map((card) => (
                  <StackTile key={card.id} card={card} game={game} onPreview={onPreview} onOpen={onOpen} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {section.groups.map(({ group, cards }) => (
            <div key={group}>
              <GroupTitle group={group} count={countCards(cards)} className="mb-1.5 px-2" />
              <ul>
                {cards.map((card) => (
                  <ListRow key={card.id} card={card} selected={selectedId === card.id} onPreview={onPreview} onOpen={onOpen} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
