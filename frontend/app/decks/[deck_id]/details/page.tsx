"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { apiFetch, errorMessage } from "@/lib/api";
import { PLAY_STYLES } from "@/lib/deck-options";
import { Loading } from "@/app/components/loading";
import { ProtectedRoute } from "@/app/components/protected-route";

type Deck = {
  name: string;
  play_style: string | null;
  description: string | null;
  is_public: boolean;
};

function EditDeckForm() {
  const { deck_id: deckId } = useParams();
  const { token } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [playStyle, setPlayStyle] = useState("");
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    apiFetch<Deck>(`/me/decks/${deckId}`, { token })
      .then((deck) => {
        setName(deck.name);
        setPlayStyle(deck.play_style ?? "");
        setDescription(deck.description ?? "");
        setIsPublic(deck.is_public);
      })
      .catch((err) => setLoadError(errorMessage(err, "Deck not found")))
      .finally(() => setIsLoading(false));
  }, [deckId, token]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSaving(true);
    try {
      await apiFetch(`/decks/${deckId}`, {
        method: "PUT",
        token,
        body: { name, play_style: playStyle || null, description, is_public: isPublic },
      });
      router.push(`/decks/${deckId}`);
    } catch (err) {
      setError(errorMessage(err, "Failed to update deck"));
      setIsSaving(false);
    }
  }

  if (isLoading) return <Loading />;
  if (loadError) return <div className="mt-16 text-center text-red-400">{loadError}</div>;

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="card-surface w-full max-w-md p-8">
        <h1 className="mb-6 text-2xl font-semibold">Deck details</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Deck name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="input-field"
          />

          <select value={playStyle} onChange={(e) => setPlayStyle(e.target.value)} className="input-field">
            <option value="">Play style (optional)</option>
            {PLAY_STYLES.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>

          <textarea
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input-field"
            rows={3}
          />

          <label className="flex items-center gap-2 text-sm text-neutral-300">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              className="h-4 w-4 rounded border-neutral-600 bg-neutral-900 text-brand focus:ring-brand-hi"
            />
            Make this deck public
          </label>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button type="submit" disabled={isSaving} className="btn-primary mt-1 py-2.5">
            {isSaving ? "Saving..." : "Save changes"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function EditDeckPage() {
  return (
    <ProtectedRoute>
      <EditDeckForm />
    </ProtectedRoute>
  );
}
