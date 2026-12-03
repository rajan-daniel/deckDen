import Link from "next/link";
import { Icon } from "../icons";
import { cardArt } from "./card-art";
import { Tile, TileText } from "./tile";

const SEARCH_RESULTS = [46986414, 38033121, 98502113];

export function DeckToolsTile() {
  return (
    <Tile className="lg:col-span-2">
      <TileText
        eyebrow="01 · Deck tools"
        title="Search any card, build your list"
        body="Live search for Yu-Gi-Oh! and Pokémon cards, with one-tap controls to add or remove copies."
      />
      <div aria-hidden="true" className="mt-8 rounded-xl border border-line bg-background/60 p-3">
        <div className="flex h-9 items-center gap-2 rounded-lg border border-line-strong bg-white/[0.03] px-3">
          <Icon name="search" className="h-3.5 w-3.5 text-neutral-500" />
          <span className="text-[13px] text-white">dark magician</span>
          <span className="ml-0.5 h-4 w-px animate-pulse bg-brand-hi" />
          <span className="ml-auto font-mono text-[11px] text-neutral-500">3 results</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {SEARCH_RESULTS.map((id) => (
            <div key={id} className="relative overflow-hidden rounded-md ring-1 ring-line" style={{ aspectRatio: "59 / 86" }}>
              <img src={cardArt(id)} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute inset-x-1 bottom-1 rounded bg-brand py-0.5 text-center font-mono text-[10px] font-semibold text-white">
                + Main
              </span>
            </div>
          ))}
        </div>
      </div>
      <Link href="/decks/new" className="btn-secondary btn-sm mt-6 self-start">
        Create a deck
        <Icon name="arrow" className="h-3 w-3" strokeWidth={2.5} />
      </Link>
    </Tile>
  );
}
