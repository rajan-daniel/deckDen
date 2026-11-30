import { startAuthentication, type PublicKeyCredentialRequestOptionsJSON } from "@simplewebauthn/browser";
import { apiFetch, ApiError } from "./api";

export async function signInWithPasskey(email: string): Promise<string> {
  const options = await apiFetch<PublicKeyCredentialRequestOptionsJSON>("/webauthn/login/options", {
    method: "POST",
    body: { email },
  });

  const answer = await startAuthentication({ optionsJSON: options });

  const result = await apiFetch<{ access_token: string }>("/webauthn/login/verify", {
    method: "POST",
    body: answer,
  });
  return result.access_token;
}

export function passkeyErrorMessage(err: unknown): string {
  if (err instanceof ApiError && err.status === 401) {
    return "We couldn't sign you in with a passkey. Check your email, or use your password.";
  }
  if (err instanceof Error && err.name === "NotAllowedError") {
    return "Passkey sign-in was cancelled or timed out. Try again when you're ready.";
  }
  return "Something went wrong signing in with a passkey. Please try again.";
}
