"use client";

import { useEffect, useRef, useState } from "react";
import { searchCards, type SearchResult } from "@/lib/card-apis";
import { rulesFor } from "@/lib/deck-rules";
import { cardAspect } from "@/lib/games";
import { CardImage } from "../../card-image";
import { Icon } from "../../icons";

type Props = {
  game: string;
  copiesOf: (externalId: string) => number;
  onAdd: (card: SearchResult) => void;
  onPreview: (card: SearchResult) => void;
};

export function SearchPanel({ game, copiesOf, onAdd, onPreview }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchFailed, setSearchFailed] = useState(false);

  const rules = rulesFor(game);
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
    }, 300);
    return () => clearTimeout(timer);
  }, [query, game, hasQuery]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea, select");
      if (e.key === "/" && !typing) {
        e.preventDefault();
        e.stopPropagation();
        inputRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, []);

  let status = `${results.length} ${results.length === 1 ? "result" : "results"}`;
  if (!hasQuery) status = "Type at least 2 letters";
  else if (isSearching) status = "Searching…";
  else if (searchFailed) status = "Couldn't reach the card database";

  return (
    <div className="card-surface flex flex-col overflow-hidden lg:sticky lg:top-[4.5rem] lg:h-[calc(100vh-5.5rem)]">
      <div className="border-b border-line p-3">
        <div className="relative">
          <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-500" />
          <input
            ref={inputRef}
            type="text"
            aria-label="Search cards"
            placeholder={`Search ${game} cards`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results[0]) onAdd(results[0]);
            }}
            className="input-field pl-9 pr-9"
          />
          <span className="kbd pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2">/</span>
        </div>
        <p className="mt-2 px-0.5 font-mono text-[11px] text-neutral-500">{status}</p>
      </div>

      {hasQuery && results.length > 0 ? (
        <ul className="flex-1 overflow-y-auto p-1.5">
          {results.map((card) => {
            const copies = copiesOf(card.externalId);
            const full = copies >= rules.copyLimit;
            const toExtra = rules.goesToExtraDeck(card.type);
            return (
              <li key={card.externalId}>
                <button
                  type="button"
                  disabled={full}
                  onClick={() => onAdd(card)}
                  onMouseEnter={() => onPreview(card)}
                  onFocus={() => onPreview(card)}
                  className="group flex w-full items-center gap-3 rounded-lg p-1.5 text-left transition-colors hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <span className="w-9 shrink-0">
                    <CardImage src={card.imageUrl} alt="" aspect={cardAspect(game)} className="rounded ring-1 ring-line" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] text-neutral-100">{card.name}</span>
                    <span className="block truncate font-mono text-[10.5px] text-neutral-500">
                      {card.type ?? game}
                      {toExtra && <span className="text-sky-400"> · extra</span>}
                    </span>
                  </span>
                  <span className={`font-mono text-[11px] ${copies > 0 ? "text-neutral-300" : "text-neutral-600"}`}>
                    {copies}/{rules.copyLimit}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line-strong text-neutral-300 transition-colors group-enabled:group-hover:border-brand group-enabled:group-hover:bg-brand group-enabled:group-hover:text-white">
                    <Icon name="plus" className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <ul className="flex-1 space-y-3 p-4 text-[13px] text-neutral-400">
          {[
            "Click a result to add a copy. Enter adds the top result.",
            rules.extra ? "Cards that belong in the Extra deck are sent there on their own." : null,
            "Click a card in your deck to take a copy out.",
            "Press / anywhere to jump back to this search.",
          ]
            .filter(Boolean)
            .map((tip) => (
              <li key={tip} className="flex gap-2.5">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-neutral-600" />
                {tip}
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
