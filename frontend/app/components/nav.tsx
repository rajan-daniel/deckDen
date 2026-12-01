"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { apiFetch } from "@/lib/api";
import { Icon } from "./icons";

type UserResult = {
  id: number;
  username: string;
};

function navLinkClass(active: boolean) {
  const base = "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors";
  return active ? `${base} bg-white/[0.07] text-white` : `${base} text-neutral-400 hover:text-white`;
}

export function Nav() {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const searchRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<UserResult[]>([]);

  useEffect(() => {
    if (query.trim().length < 2) return;

    const timer = setTimeout(() => {
      apiFetch<UserResult[]>(`/users/search?q=${encodeURIComponent(query)}`)
        .then(setResults)
        .catch(() => setResults([]));
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea, select");
      if (e.key === "/" && !typing) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function goToProfile(username: string) {
    router.push(`/users/${encodeURIComponent(username)}`);
    setQuery("");
    setResults([]);
  }

  const profileHref = user ? `/users/${encodeURIComponent(user.username)}` : "";
  const showResults = query.trim().length >= 2 && results.length > 0;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="container-page flex h-14 items-center gap-2">
        <Link href="/" className="mr-3 flex shrink-0 items-center gap-2">
          <img src="/logo.svg" alt="" className="h-6 w-6" />
          <span className="text-[15px] font-semibold tracking-[-0.03em] text-white">DeckDen</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 md:flex">
          <Link href="/decks" className={navLinkClass(pathname === "/decks" || pathname.startsWith("/decks/browse"))}>
            Browse
          </Link>
          <Link href="/about" className={navLinkClass(pathname === "/about")}>
            About
          </Link>
        </nav>

        <div className="relative ml-auto w-full max-w-[13rem] flex-1 md:max-w-[15rem]">
          <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-500" />
          <input
            ref={searchRef}
            type="text"
            aria-label="Find a player"
            placeholder="Find a player"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input-field h-8 rounded-lg py-1 pl-8 pr-8 text-[13px]"
          />
          <span className="kbd pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 sm:inline-flex">/</span>

          {showResults && (
            <ul className="absolute z-50 mt-1.5 w-full overflow-hidden rounded-xl border border-line-strong bg-surface-2 p-1 shadow-2xl shadow-black/60">
              {results.map((result) => (
                <li key={result.id}>
                  <button
                    type="button"
                    onClick={() => goToProfile(result.username)}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm text-neutral-200 transition-colors hover:bg-white/[0.06]"
                  >
                    <span className="deck-avatar">{result.username.slice(0, 1).toUpperCase()}</span>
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
              <Link href="/decks/mine" className={navLinkClass(pathname.startsWith("/decks/mine"))}>
                My decks
              </Link>
              <Link href={profileHref} className={navLinkClass(pathname === profileHref)}>
                Profile
              </Link>
              <Link href="/decks/new" className="btn-primary btn-sm ml-1">
                <Icon name="plus" className="h-3.5 w-3.5" strokeWidth={2.5} />
                New deck
              </Link>
              <Link
                href="/account"
                aria-label="Account"
                className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-brand-dk font-mono text-xs font-semibold text-white ring-1 ring-white/10 transition hover:ring-white/30"
              >
                {user.username.slice(0, 1).toUpperCase()}
              </Link>
              <button onClick={logout} className="btn-ghost btn-sm">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-ghost btn-sm">
                Log in
              </Link>
              <Link href="/signup" className="btn-primary btn-sm">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
