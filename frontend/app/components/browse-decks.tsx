"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiFetch, errorMessage } from "@/lib/api";
import { GAMES } from "@/lib/games";
import type { DeckSummary } from "./deck-card";
import { DeckGrid } from "./deck-grid";
import { EmptyState } from "./empty-state";
import { Loading } from "./loading";
import { PageBanner } from "./page-banner";
import { tabClass } from "./tab-class";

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
        tag={gameName ? `Browse / ${gameName}` : "Browse"}
        title={gameName ? `${gameName} decks` : "Browse decks"}
        subtitle="Public decklists from players across every game."
      />

      <div className="container-page pb-20">
        <div className="sticky top-14 z-30 flex items-center justify-between gap-4 bg-background/80 py-3 backdrop-blur-xl">
          <nav aria-label="Filter by game" className="flex gap-1 overflow-x-auto rounded-[10px] border border-line bg-white/[0.02] p-1">
            <Link href="/decks" className={tabClass(!gameName)}>
              All games
            </Link>
            {GAMES.map((game) => (
              <Link key={game.slug} href={`/decks/browse/${game.slug}`} className={tabClass(gameName === game.name)}>
                {game.name}
              </Link>
            ))}
          </nav>
          {!isLoading && !error && (
            <p className="hidden shrink-0 font-mono text-[11px] text-neutral-500 sm:block">
              {decks.length} {decks.length === 1 ? "deck" : "decks"}
            </p>
          )}
        </div>

        <div className="mt-6">
          {isLoading ? (
            <Loading />
          ) : error ? (
            <p className="text-sm text-red-400">{error}</p>
          ) : decks.length === 0 ? (
            <div className="py-20">
              <EmptyState title="No public decks yet." />
            </div>
          ) : (
            <DeckGrid decks={decks} />
          )}
        </div>
      </div>
    </>
  );
}
