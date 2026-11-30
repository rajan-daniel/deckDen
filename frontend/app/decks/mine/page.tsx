"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { apiFetch, errorMessage } from "@/lib/api";
import type { DeckSummary } from "@/app/components/deck-card";
import { DeckGrid } from "@/app/components/deck-grid";
import { Loading } from "@/app/components/loading";
import { PageBanner } from "@/app/components/page-banner";
import { ProtectedRoute } from "@/app/components/protected-route";

function MyDecks() {
  const { token } = useAuth();
  const [decks, setDecks] = useState<DeckSummary[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    apiFetch<DeckSummary[]>("/me/decks", { token })
      .then(setDecks)
      .catch((err) => setError(errorMessage(err, "Failed to load decks")))
      .finally(() => setIsLoading(false));
  }, [token]);

  return (
    <>
      <PageBanner tag="010101_MINE" title="My Decks" subtitle="Every deck you've built, across every game.">
        <Link href="/decks/new" className="btn-primary px-5 py-2.5">
          + New deck
        </Link>
      </PageBanner>

      <div className="mx-auto w-full max-w-7xl px-4 py-10 pb-16 sm:px-6">
        {isLoading ? (
          <Loading />
        ) : error ? (
          <p className="mt-8 text-center text-red-400">{error}</p>
        ) : decks.length === 0 ? (
          <p className="text-sm text-neutral-400">
            You haven&apos;t created any decks yet.{" "}
            <Link href="/decks/new" className="font-medium text-brand-hi hover:underline">
              Create your first one
            </Link>
            .
          </p>
        ) : (
          <DeckGrid decks={decks} />
        )}
      </div>
    </>
  );
}

export default function MyDecksPage() {
  return (
    <ProtectedRoute>
      <MyDecks />
    </ProtectedRoute>
  );
}
