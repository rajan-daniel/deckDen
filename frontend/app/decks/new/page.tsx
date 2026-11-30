"use client";

import Link from "next/link";
import { GAMES } from "@/lib/games";
import { PageBanner } from "@/app/components/page-banner";
import { ProtectedRoute } from "@/app/components/protected-route";

export default function PickGamePage() {
  return (
    <ProtectedRoute>
      <PageBanner tag="010101_NEW" title="Create a deck" subtitle="Which game is this deck for?" />
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 px-4 py-12 pb-16 sm:flex-row sm:justify-center">
        {GAMES.map((game) => (
          <Link
            key={game.slug}
            href={`/decks/new/${game.slug}`}
            className={`flex items-center justify-center rounded-2xl px-6 py-10 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-72 ${game.color}`}
          >
            <img src={game.logo} alt={game.name} className="max-h-14 w-auto object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]" />
          </Link>
        ))}
      </div>
    </ProtectedRoute>
  );
}
