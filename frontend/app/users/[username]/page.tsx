"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiFetch, errorMessage } from "@/lib/api";
import { CopyLinkButton } from "@/app/components/copy-link-button";
import type { DeckSummary } from "@/app/components/deck-card";
import { DeckGrid } from "@/app/components/deck-grid";
import { Loading } from "@/app/components/loading";
import { PageBanner } from "@/app/components/page-banner";

export default function ProfilePage() {
  const username = String(useParams().username);

  const [decks, setDecks] = useState<DeckSummary[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    apiFetch<DeckSummary[]>(`/users/${encodeURIComponent(username)}/decks`)
      .then(setDecks)
      .catch((err) => setError(errorMessage(err, "Failed to load profile")))
      .finally(() => setIsLoading(false));
  }, [username]);

  if (isLoading) return <Loading />;
  if (error) return <div className="mt-16 text-center text-red-400">{error}</div>;

  const gameCount = new Set(decks.map((deck) => deck.game)).size;

  return (
    <>
      <PageBanner
        tag="Profile"
        title={username}
        subtitle="Public decks across every game."
        avatar={
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-dk font-mono text-xl font-semibold text-white ring-1 ring-white/10 sm:h-14 sm:w-14">
            {username.slice(0, 1).toUpperCase()}
          </span>
        }
      >
        <span className="badge">
          {decks.length} {decks.length === 1 ? "deck" : "decks"}
        </span>
        <span className="badge">
          {gameCount} {gameCount === 1 ? "game" : "games"}
        </span>
        <CopyLinkButton />
      </PageBanner>

      <div className="container-page py-10 pb-20">
        {decks.length === 0 ? <p className="text-sm text-neutral-400">No public decks yet.</p> : <DeckGrid decks={decks} />}
      </div>
    </>
  );
}
