"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { Icon } from "../icons";

export function HeroCtas({ single = false, centered = false }: { single?: boolean; centered?: boolean }) {
  const { user, isLoading } = useAuth();
  const signedIn = !isLoading && !!user;

  return (
    <div className={`mt-8 flex flex-wrap items-center gap-3 ${centered ? "justify-center" : ""}`}>
      {signedIn ? (
        <>
          <Link href="/decks/mine" className="btn-primary btn-lg">
            Go to my decks
            <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2.5} />
          </Link>
          {!single && (
            <Link href="/decks/new" className="btn-secondary btn-lg">
              Create a deck
            </Link>
          )}
        </>
      ) : (
        <>
          <Link href="/signup" className="btn-primary btn-lg">
            {single ? "Sign up free" : "Get started"}
            <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2.5} />
          </Link>
          {!single && (
            <Link href="/decks" className="btn-secondary btn-lg">
              Browse decks
            </Link>
          )}
        </>
      )}
    </div>
  );
}
