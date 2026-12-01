"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useDeck } from "@/lib/use-deck";
import { DeckBuilder } from "@/app/components/deck/build/deck-builder";
import { Loading } from "@/app/components/loading";
import { ProtectedRoute } from "@/app/components/protected-route";

function OwnerOnlyBuilder() {
  const deckId = String(useParams().deck_id);
  const { user } = useAuth();
  const { deck, error, setError, isLoading, reload, types } = useDeck(deckId);

  if (isLoading) return <Loading />;
  if (!deck) return <div className="mt-16 text-center text-red-400">{error ?? "Deck not found"}</div>;
  if (user?.id !== deck.owner_id) {
    return (
      <div className="mt-16 text-center text-neutral-400">
        Only the owner can edit this deck.{" "}
        <Link href={`/decks/${deckId}`} className="text-white underline underline-offset-4">
          View it instead
        </Link>
      </div>
    );
  }

  return <DeckBuilder deck={deck} types={types} error={error} reload={reload} setError={setError} />;
}

export default function DeckBuildPage() {
  return (
    <ProtectedRoute>
      <OwnerOnlyBuilder />
    </ProtectedRoute>
  );
}
