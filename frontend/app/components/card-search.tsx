"use client";

import { useEffect, useState } from "react";
import { searchCards, type SearchResult } from "@/lib/card-apis";
import { cardAspect } from "@/lib/games";
import { CardFocusModal, type FocusedCard } from "./card-focus-modal";
import { CardImage } from "./card-image";
import { EmptyState } from "./empty-state";
import { Icon } from "./icons";

export type DeckSection = "main" | "extra";

type Props = {
  game: string;
  onSelectCard: (card: SearchResult, section: DeckSection) => void;
};

export function CardSearch({ game, onSelectCard }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchFailed, setSearchFailed] = useState(false);
  const [focusedCard, setFocusedCard] = useState<FocusedCard | null>(null);

  const isYugioh = game === "Yu-Gi-Oh!";
  const hasQuery = query.trim().length >= 2;

  useEffect(() => {
    if (!hasQuery) return;

    const timer = setTimeout(async () => {
      setIsSearching(true);
      setSearchFailed(false);
      try {
        setResults(await searchCards(game, query));
      } catch {
        setResults([]);
        setSearchFailed(true);
      } finally {
        setIsSearching(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query, game, hasQuery]);

  let message = "";
  if (!hasQuery) message = "Search for a card to add it to your deck.";
  else if (isSearching) message = "Searching...";
  else if (searchFailed) message = "Couldn't reach the card database. Check your connection and try again.";
  else if (results.length === 0) message = "No results found.";

  return (
    <div>
      <div className="search-row">
        <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          type="text"
          placeholder="Search for a card..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="input-field h-full pl-9"
        />
      </div>

      <div className="tray">
        {message ? (
          <div className="tray-body flex items-center justify-center">
            <EmptyState title={message} icon="search" />
          </div>
        ) : (
          <div className="tray-body grid grid-cols-4 content-start items-start gap-3">
            {results.map((card) => (
              <div key={card.externalId} className="grid-card group">
                <CardImage
                  src={card.imageUrl}
                  alt={card.name}
                  aspect={cardAspect(game)}
                  className="grid-card-frame"
                  imgClassName="grid-card-img"
                >
                  <div className="absolute inset-x-0 bottom-1.5 flex items-center justify-center gap-1.5 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
                    <button type="button" onClick={() => onSelectCard(card, "main")} className="pill-btn-main">
                      {isYugioh ? "+ Main" : "+ Add"}
                    </button>
                    {isYugioh && (
                      <button type="button" onClick={() => onSelectCard(card, "extra")} className="pill-btn-extra">
                        + Extra
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setFocusedCard({ name: card.name, imageUrl: card.imageUrl, game })}
                    aria-label={`Enlarge ${card.name}`}
                    className="zoom-btn !bottom-auto !top-1.5"
                  >
                    <Icon name="zoom" className="h-3.5 w-3.5" />
                  </button>
                </CardImage>
              </div>
            ))}
          </div>
        )}
      </div>

      <CardFocusModal card={focusedCard} onClose={() => setFocusedCard(null)} />
    </div>
  );
}
