"use client";

import { useParams } from "next/navigation";
import { getGameBySlug } from "@/lib/games";
import { BrowseDecks } from "@/app/components/browse-decks";

export default function BrowseGamePage() {
  const { game: slug } = useParams();
  const game = getGameBySlug(String(slug));

  if (!game) {
    return <div className="mt-16 text-center text-red-400">Unknown game. Go back and pick again.</div>;
  }

  return <BrowseDecks key={game.name} gameName={game.name} />;
}
