"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { errorMessage } from "@/lib/api";
import { passkeyErrorMessage, signInWithPasskey } from "@/lib/passkeys";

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
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="card-surface w-full max-w-sm p-8">
        <h1 className="mb-1 text-2xl font-semibold">Welcome back</h1>
        <p className="mb-6 text-sm text-neutral-400">Log in to manage your decks.</p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="input-field"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="input-field"
          />
          <Link href="/forgot-password" className="-mt-2 self-end text-sm font-medium text-brand-hi hover:underline">
            Forgot password?
          </Link>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button type="submit" disabled={isBusy} className="btn-primary mt-1 py-2.5">
            {isBusy ? "Logging in..." : "Log in"}
          </button>
          <div className="flex items-center gap-3 text-xs text-neutral-500">
            <span className="flex-1 border-t border-neutral-800" />
            or
            <span className="flex-1 border-t border-neutral-800" />
          </div>
          <button type="button" onClick={handlePasskey} disabled={isBusy || !email.trim()} className="btn-secondary">
            Sign in with a passkey
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-neutral-400">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-medium text-brand-hi hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
