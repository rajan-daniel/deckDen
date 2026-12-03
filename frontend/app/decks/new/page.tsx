"use client";

import Link from "next/link";
import { GAMES } from "@/lib/games";
import { Icon } from "@/app/components/icons";
import { PageBanner } from "@/app/components/page-banner";
import { ProtectedRoute } from "@/app/components/protected-route";

const BLURB: Record<string, string> = {
  "Yu-Gi-Oh!": "Main and Extra deck, searched live from YGOPRODeck.",
  "Union Arena": "Searched from DeckDen's own card database.",
  Pokemon: "Searched live from TCGdex.",
};

export default function PickGamePage() {
  return (
    <ProtectedRoute>
      <PageBanner tag="New deck / Step 1 of 2" title="Pick a game" subtitle="Which game is this deck for?" />
      <div className="container-page grid gap-3 py-10 pb-20 sm:grid-cols-2 lg:max-w-4xl lg:px-8">
        {GAMES.map((game) => (
          <Link key={game.slug} href={`/decks/new/${game.slug}`} className="card-surface group flex items-center gap-4 p-4 transition-colors hover:border-line-strong hover:bg-surface-2">
            <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl ${game.color}`}>
              <img src={game.logo} alt="" className="h-9 w-9 object-contain" />
            </span>
            <span className="min-w-0">
              <span className="block font-medium text-white">{game.name}</span>
              <span className="mt-0.5 block text-[13px] text-neutral-400">{BLURB[game.name]}</span>
            </span>
            <Icon
              name="arrow"
              className="ml-auto h-4 w-4 shrink-0 text-neutral-600 transition group-hover:translate-x-0.5 group-hover:text-white"
              strokeWidth={2.5}
            />
          </Link>
        ))}
      </div>
    </ProtectedRoute>
  );
}
