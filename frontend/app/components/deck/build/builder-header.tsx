import Link from "next/link";
import { gameDot } from "@/lib/games";
import type { Deck } from "@/lib/use-deck";
import { Icon } from "../../icons";

export function BuilderHeader({ deck, isSaving }: { deck: Deck; isSaving: boolean }) {
  return (
    <div className="border-b border-line">
      <div className="mx-auto flex w-full max-w-[96rem] items-center gap-3 px-5 py-3">
        <Link href={`/decks/${deck.id}`} aria-label="Back to deck" className="btn-ghost btn-sm px-2">
          <Icon name="arrow" className="h-4 w-4 rotate-180" strokeWidth={2.25} />
        </Link>
        <div className="min-w-0">
          <p className="eyebrow">Deck builder</p>
          <h1 className="truncate text-lg font-semibold leading-tight text-white">{deck.name}</h1>
        </div>
        <span className="badge ml-2 hidden sm:inline-flex">
          <span className={`dot ${gameDot(deck.game)}`} />
          {deck.game}
        </span>
        <span className="ml-auto hidden items-center gap-1.5 font-mono text-[11px] text-neutral-500 sm:inline-flex">
          <span className={`dot bg-amber-400 ${isSaving ? "animate-pulse" : ""}`} />
          {isSaving ? "Saving…" : "All changes saved"}
        </span>
        <Link href={`/decks/${deck.id}/details`} className="btn-secondary btn-sm ml-auto sm:ml-2">
          Details
        </Link>
        <Link href={`/decks/${deck.id}`} className="btn-primary btn-sm">
          Done
        </Link>
      </div>
    </div>
  );
}
