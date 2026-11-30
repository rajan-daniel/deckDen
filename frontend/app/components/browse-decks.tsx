"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch, errorMessage } from "@/lib/api";
import { GAMES } from "@/lib/games";
import type { DeckSummary } from "./deck-card";
import { DeckGrid } from "./deck-grid";
import { Loading } from "./loading";
import { PageBanner } from "./page-banner";

function pillClass(active: boolean) {
  const base = "inline-flex shrink-0 items-center whitespace-nowrap rounded-full border px-5 py-2 text-sm font-semibold transition-colors";
  return active
    ? `${base} border-brand bg-brand text-white shadow-lg shadow-brand/30`
    : `${base} border-neutral-800 bg-neutral-900 text-neutral-200 hover:border-neutral-600 hover:text-white`;
}

export function BrowseDecks({ gameName }: { gameName?: string }) {
  const [decks, setDecks] = useState<DeckSummary[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const path = gameName ? `/decks?game=${encodeURIComponent(gameName)}` : "/decks";
    apiFetch<DeckSummary[]>(path)
      .then(setDecks)
      .catch((err) => setError(errorMessage(err, "Failed to load decks")))
      .finally(() => setIsLoading(false));
  }, [gameName]);

  return (
    <>
      <PageBanner
        tag="010101_BROWSE"
        title={gameName ? `${gameName} Decks` : "Browse Decks"}
        subtitle="Public decklists from players across every game."
      />

      <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6">
        <div className="-mx-4 flex gap-3 overflow-x-auto px-4 py-8 sm:mx-0 sm:px-0">
          <Link href="/decks" className={pillClass(!gameName)}>
            All games
          </Link>
          {GAMES.map((game) => (
            <Link key={game.slug} href={`/decks/browse/${game.slug}`} className={pillClass(gameName === game.name)}>
              {game.name}
            </Link>
          ))}
        </div>

        {isLoading ? (
          <Loading />
        ) : error ? (
          <p className="text-sm text-red-400">{error}</p>
        ) : decks.length === 0 ? (
          <p className="text-sm text-neutral-400">No public decks yet.</p>
        ) : (
          <DeckGrid decks={decks} />
        )}
      </div>
    </>
  );
}
