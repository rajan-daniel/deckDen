"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { apiFetch } from "@/lib/api";
import { GAMES } from "@/lib/games";
import { Icon } from "./icons";

type UserResult = {
  id: number;
  username: string;
};

function navLinkClass(active: boolean) {
  const base = "relative px-1 py-1.5 text-sm font-semibold transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full";
  return active ? `${base} text-white after:bg-brand` : `${base} text-neutral-300 hover:text-white`;
}

export function Nav() {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<UserResult[]>([]);

  useEffect(() => {
    if (query.trim().length < 2) return;

    const timer = setTimeout(() => {
      apiFetch<UserResult[]>(`/users/search?q=${encodeURIComponent(query)}`)
        .then(setResults)
        .catch(() => setResults([]));
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  function goToProfile(username: string) {
    router.push(`/users/${encodeURIComponent(username)}`);
    setQuery("");
    setResults([]);
  }

  const profileHref = user ? `/users/${encodeURIComponent(user.username)}` : "";
  const showResults = query.trim().length >= 2 && results.length > 0;

  return (
    <nav className="sticky top-0 z-40 border-b border-neutral-800/60 bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <img src="/logo.svg" alt="" className="h-8 w-8" />
          <span className="font-display-xl text-[1.05rem] uppercase tracking-[0.08em] text-white">DeckDen</span>
        </Link>

        <div className="ml-4 hidden items-center gap-6 md:flex">
          <Link href="/decks" className={navLinkClass(pathname === "/decks" || pathname.startsWith("/decks/browse"))}>
            Browse Decks
          </Link>

          <div className="group relative">
            <button type="button" className={`${navLinkClass(false)} inline-flex items-center gap-1`}>
              Games
              <Icon name="chevron" className="h-4 w-4" />
            </button>
            <ul className="invisible absolute left-0 top-full z-50 mt-1 w-48 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 p-1 shadow-xl shadow-black/60 group-focus-within:visible group-hover:visible">
              {GAMES.map((game) => (
                <li key={game.slug}>
                  <Link
                    href={`/decks/browse/${game.slug}`}
                    className="block rounded-lg px-3 py-2 text-sm text-neutral-200 transition-colors hover:bg-brand/15 hover:text-white"
                  >
                    {game.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Link href="/about" className={navLinkClass(pathname === "/about")}>
            About
          </Link>
        </div>

        <div className="relative ml-auto w-full max-w-[14rem] flex-1 md:max-w-xs">
          <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            aria-label="Find a player"
            placeholder="Find a player..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input-field rounded-full border-neutral-800 bg-neutral-900/80 py-1.5 pl-10"
          />

          {showResults && (
            <ul className="absolute z-50 mt-1.5 w-full overflow-hidden rounded-xl border border-neutral-700 bg-neutral-900 shadow-lg shadow-black/50">
              {results.map((result) => (
                <li key={result.id}>
                  <button
                    type="button"
                    onClick={() => goToProfile(result.username)}
                    className="w-full px-3.5 py-2 text-left text-sm text-neutral-200 transition-colors hover:bg-brand/15"
                  >
                    {result.username}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hidden items-center gap-1 md:flex">
          {isLoading ? null : user ? (
            <>
              <Link href="/decks/mine" className={`${navLinkClass(pathname.startsWith("/decks/mine"))} mx-2`}>
                My Decks
              </Link>
              <Link href={profileHref} className={`${navLinkClass(pathname === profileHref)} mx-2`}>
                My Profile
              </Link>
              <Link
                href="/account"
                className="ml-2 flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900 py-1 pl-1 pr-3.5 text-sm font-semibold text-white transition-colors hover:border-brand/60"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                  {user.username.slice(0, 1).toUpperCase()}
                </span>
                <span className="hidden max-w-[8rem] truncate lg:inline">{user.username}</span>
              </Link>
              <button onClick={logout} className="btn-ghost">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-outline-brand">
                Log in
              </Link>
              <Link href="/signup" className="btn-primary ml-1">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
