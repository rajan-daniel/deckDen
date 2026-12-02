"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { apiFetch, errorMessage } from "@/lib/api";
import { ProtectedRoute } from "@/app/components/protected-route";
import { AccessTokenSettings } from "./access-token-settings";
import { PasskeySettings } from "./passkey-settings";

function AccountSettings() {
  const { user, token, logout } = useAuth();
  const [confirmText, setConfirmText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canDelete = confirmText === user?.username;

  async function deleteAccount() {
    setError(null);
    setIsDeleting(true);
    try {
      await apiFetch("/me", { method: "DELETE", token });
      logout();
    } catch (err) {
      setError(errorMessage(err, "Failed to delete account"));
      setIsDeleting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-5 py-12 pb-20 sm:px-8">
      <p className="eyebrow">Settings</p>
      <h1 className="mt-3 mb-1 font-display-xl text-4xl text-white">Account</h1>
      <p className="mb-8 text-sm text-neutral-400">
        Signed in as <span className="text-neutral-200">{user?.username}</span> ({user?.email})
      </p>

      <PasskeySettings token={token} />
      <AccessTokenSettings token={token} />

      <div className="card-surface border-red-500/30 p-6">
        <h2 className="mb-1 text-lg font-medium text-red-400">Danger zone</h2>
        <p className="mb-4 text-sm text-neutral-400">
          Deleting your account permanently removes your profile and every deck you own — public and private. This
          can&apos;t be undone.
        </p>

        <label className="mb-2 block text-sm text-neutral-400">
          Type <span className="font-medium text-neutral-200">{user?.username}</span> to confirm
        </label>
        <input
          type="text"
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          placeholder={user?.username}
          className="input-field mb-4"
        />

        {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

        <button onClick={deleteAccount} disabled={!canDelete || isDeleting} className="btn-danger border border-red-500/40">
          {isDeleting ? "Deleting..." : "Delete my account"}
        </button>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <ProtectedRoute>
      <AccountSettings />
    </ProtectedRoute>
  );
}
