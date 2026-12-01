"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { errorMessage } from "@/lib/api";
import { passkeyErrorMessage, signInWithPasskey } from "@/lib/passkeys";
import { Icon } from "@/app/components/icons";

export default function LoginPage() {
  const { login, loginWithToken } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsBusy(true);
    try {
      await login(email, password);
      router.push("/");
    } catch (err) {
      setError(errorMessage(err, "Something went wrong. Please try again."));
      setIsBusy(false);
    }
  }

  async function handlePasskey() {
    setError(null);
    setIsBusy(true);
    try {
      await loginWithToken(await signInWithPasskey(email));
      router.push("/");
    } catch (err) {
      setError(passkeyErrorMessage(err));
      setIsBusy(false);
    }
  }

  return (
    <div className="flex flex-1 items-center justify-center px-5 py-16 sm:py-24">
      <div className="w-full max-w-[22rem]">
        <img src="/logo.svg" alt="" className="h-8 w-8" />
        <h1 className="mt-6 text-2xl font-semibold text-white">Welcome back</h1>
        <p className="mt-1 text-sm text-neutral-400">Log in to manage your decks.</p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
          <div>
            <label htmlFor="email" className="field-label">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="username webauthn"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input-field"
            />
          </div>
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="password" className="field-label">
                Password
              </label>
              <Link href="/forgot-password" className="text-xs text-neutral-400 transition-colors hover:text-white">
                Forgot?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="input-field"
            />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button type="submit" disabled={isBusy} className="btn-primary mt-1 w-full">
            {isBusy ? "Logging in..." : "Log in"}
          </button>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-neutral-600">
            <span className="flex-1 border-t border-line" />
            or
            <span className="flex-1 border-t border-line" />
          </div>
          <button type="button" onClick={handlePasskey} disabled={isBusy || !email.trim()} className="btn-secondary w-full">
            <Icon name="key" className="h-4 w-4" />
            Sign in with a passkey
          </button>
        </form>
        <p className="mt-8 text-sm text-neutral-400">
          New to DeckDen?{" "}
          <Link href="/signup" className="font-medium text-white underline-offset-4 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
