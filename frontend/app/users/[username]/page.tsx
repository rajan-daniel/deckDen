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
        tag="010101_PROFILE"
        title={username}
        subtitle="Public decks"
        avatar={
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-2xl font-extrabold text-white shadow-lg shadow-brand/30 sm:h-16 sm:w-16">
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

      <div className="mx-auto w-full max-w-7xl px-4 py-10 pb-16 sm:px-6">
        {decks.length === 0 ? <p className="text-sm text-neutral-400">No public decks yet.</p> : <DeckGrid decks={decks} />}
      </div>
    </>
  );
}
