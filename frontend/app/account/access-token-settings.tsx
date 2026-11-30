"use client";

import { useEffect, useState } from "react";
import { apiFetch, errorMessage } from "@/lib/api";
import { formatDate } from "@/lib/format-date";

type AccessToken = {
  id: number;
  name: string;
  token_prefix: string;
  created_at: string;
  last_used_at: string | null;
  expires_at: string;
};

export function AccessTokenSettings({ token }: { token: string | null }) {
  const [tokens, setTokens] = useState<AccessToken[]>([]);
  const [name, setName] = useState("");
  const [newToken, setNewToken] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    apiFetch<AccessToken[]>("/me/tokens", { token })
      .then(setTokens)
      .catch((err) => setError(errorMessage(err, "Couldn't load your connected assistants")));
  }, [token]);

  async function connectAssistant(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setCopied(false);
    setIsCreating(true);
    try {
      const created = await apiFetch<AccessToken & { token: string }>("/me/tokens", {
        method: "POST",
        token,
        body: { name },
      });
      setNewToken(created.token);
      setTokens([created, ...tokens]);
      setName("");
    } catch (err) {
      setError(errorMessage(err, "Couldn't connect an assistant. Please try again."));
    } finally {
      setIsCreating(false);
    }
  }

  async function copyToken() {
    if (!newToken) return;
    await navigator.clipboard.writeText(newToken);
    setCopied(true);
  }

  async function disconnect(id: number) {
    if (!confirm("Disconnect this assistant?")) return;
    try {
      await apiFetch(`/me/tokens/${id}`, { method: "DELETE", token });
      setTokens(tokens.filter((t) => t.id !== id));
    } catch (err) {
      setError(errorMessage(err, "Couldn't disconnect that assistant"));
    }
  }

  return (
    <div className="card-surface mb-6 p-6">
      <h2 className="mb-1 text-lg font-medium">AI assistants</h2>
      <p className="mb-4 text-sm text-neutral-400">
        Connect an AI assistant to work with your decks. It can read your decks, including private ones, and your
        username and email. It can&apos;t change anything.
      </p>

      {tokens.length === 0 ? (
        <p className="mb-4 text-sm text-neutral-500">No assistants connected yet.</p>
      ) : (
        <ul className="mb-4 divide-y divide-neutral-800">
          {tokens.map((t) => (
            <li key={t.id} className="flex items-center justify-between gap-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm text-neutral-200">
                  {t.name} <span className="font-mono text-xs text-neutral-500">{t.token_prefix}…</span>
                </p>
                <p className="text-xs text-neutral-500">
                  {t.last_used_at ? `Last used ${formatDate(t.last_used_at)}` : "Never used"} · Expires{" "}
                  {formatDate(t.expires_at)}
                </p>
              </div>
              <button onClick={() => disconnect(t.id)} className="btn-danger shrink-0">
                Disconnect
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

      <form onSubmit={connectAssistant} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          aria-label="Assistant name"
          placeholder="Name it, e.g. Claude Desktop"
          value={name}
          maxLength={60}
          onChange={(e) => setName(e.target.value)}
          className="input-field"
        />
        <button type="submit" disabled={isCreating || !name.trim()} className="btn-secondary shrink-0">
          {isCreating ? "Connecting..." : "Connect an assistant"}
        </button>
      </form>

      {newToken && (
        <div className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4">
          <p className="mb-2 text-sm font-medium text-amber-200">
            Copy your token now. You won&apos;t be able to see it again.
          </p>
          <code className="block select-all break-all rounded-lg bg-neutral-950 px-3 py-2 text-xs text-neutral-200">
            {newToken}
          </code>
          <div className="mt-3 flex items-center gap-2">
            <button onClick={copyToken} className="btn-secondary">
              {copied ? "Copied" : "Copy"}
            </button>
            <button onClick={() => setNewToken(null)} className="btn-ghost">
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
