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
      <PageBanner
        tag="Library"
        title="My decks"
        subtitle="Every deck you've built, across every game."
        actions={
          <Link href="/decks/new" className="btn-primary">
            + New deck
          </Link>
        }
      />
      <div className="container-page py-10 pb-20">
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
