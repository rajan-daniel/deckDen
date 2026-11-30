"use client";

import { useEffect, useState } from "react";
import { startRegistration, type PublicKeyCredentialCreationOptionsJSON } from "@simplewebauthn/browser";
import { apiFetch, ApiError, errorMessage } from "@/lib/api";
import { formatDate } from "@/lib/format-date";

type Passkey = {
  id: number;
  device_label: string | null;
  created_at: string;
  last_used_at: string | null;
};

export function PasskeySettings({ token }: { token: string | null }) {
  const [passkeys, setPasskeys] = useState<Passkey[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  async function loadPasskeys() {
    try {
      setPasskeys(await apiFetch<Passkey[]>("/webauthn/credentials", { token }));
    } catch (err) {
      setError(errorMessage(err, "Couldn't load your passkeys"));
    }
  }

  useEffect(() => {
    loadPasskeys();
  }, [token]);

  async function addPasskey() {
    setError(null);
    setIsAdding(true);
    try {
      const options = await apiFetch<PublicKeyCredentialCreationOptionsJSON>("/webauthn/register/options", {
        method: "POST",
        token,
      });
      const answer = await startRegistration({ optionsJSON: options });
      await apiFetch("/webauthn/register/verify", { method: "POST", token, body: answer });
      await loadPasskeys();
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else if (err instanceof Error && err.name === "NotAllowedError") setError("Passkey setup was cancelled or timed out.");
      else setError("Couldn't add a passkey. Please try again.");
    } finally {
      setIsAdding(false);
    }
  }

  async function removePasskey(id: number) {
    if (!confirm("Remove this passkey?")) return;
    try {
      await apiFetch(`/webauthn/credentials/${id}`, { method: "DELETE", token });
      setPasskeys(passkeys.filter((passkey) => passkey.id !== id));
    } catch (err) {
      setError(errorMessage(err, "Couldn't remove that passkey"));
    }
  }

  return (
    <div className="card-surface mb-6 p-6">
      <h2 className="mb-1 text-lg font-medium">Passkeys</h2>
      <p className="mb-4 text-sm text-neutral-400">
        A passkey lets you sign in with your device&apos;s fingerprint, face, or PIN instead of a password. You can have
        more than one.
      </p>

      {passkeys.length === 0 ? (
        <p className="mb-4 text-sm text-neutral-500">You haven&apos;t added a passkey yet.</p>
      ) : (
        <ul className="mb-4 divide-y divide-neutral-800">
          {passkeys.map((passkey) => (
            <li key={passkey.id} className="flex items-center justify-between gap-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm text-neutral-200">
                  {passkey.device_label ?? `Passkey added ${formatDate(passkey.created_at)}`}
                </p>
                <p className="text-xs text-neutral-500">
                  {passkey.last_used_at ? `Last used ${formatDate(passkey.last_used_at)}` : "Never used"}
                </p>
              </div>
              <button onClick={() => removePasskey(passkey.id)} className="btn-danger shrink-0">
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

      <button onClick={addPasskey} disabled={isAdding} className="btn-secondary">
        {isAdding ? "Waiting for your device..." : "Add a passkey"}
      </button>
    </div>
  );
}
