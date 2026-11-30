import {
  startAuthentication,
  type PublicKeyCredentialRequestOptionsJSON,
} from "@simplewebauthn/browser";
import { apiFetch, ApiError } from "./api";

type LoginResult = { access_token: string; token_type: string };

export async function authenticateWithPasskey(email: string): Promise<string> {
  const options = await apiFetch<PublicKeyCredentialRequestOptionsJSON>(
    "/webauthn/login/options",
    { method: "POST", body: { email } }
  );

  const assertion = await startAuthentication({ optionsJSON: options });

  const result = await apiFetch<LoginResult>("/webauthn/login/verify", {
    method: "POST",
    body: assertion,
  });

  return result.access_token;
}

export function passkeyErrorMessage(err: unknown): string {
  if (err instanceof ApiError && err.status === 401) {
    return "We couldn't sign you in with a passkey. Check your email, or use your password.";
  }
  if (err instanceof ApiError && err.status === 422) {
    return "Enter a valid email address to sign in with a passkey.";
  }
  if (err instanceof Error && err.name === "NotAllowedError") {
    return "Passkey sign-in was cancelled or timed out. Try again when you're ready.";
  }
  return "Something went wrong signing in with a passkey. Please try again.";
}
