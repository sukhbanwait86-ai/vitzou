/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */

/** Demo credentials for the Vitzou HQ staff backend (pitch only). */
export const DEMO_HQ_CREDENTIALS = { username: "vitzou", password: "admin" };

export const HQ_COOKIE = "cxllab_hq_session";

const SECRET = process.env.HQ_SESSION_SECRET || "cxllab-dev-secret-change-me";

/** Base64url helpers (Edge + Node compatible via Web Crypto). */
function b64url(bytes: ArrayBuffer | Uint8Array): string {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let bin = "";
  for (const b of arr) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(payload: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload),
  );
  return b64url(sig);
}

/** Returns a signed session token "<payload>.<sig>". */
export async function createHqToken(username: string): Promise<string> {
  const payload = b64url(new TextEncoder().encode(`${username}:${Date.now()}`));
  const sig = await hmac(payload);
  return `${payload}.${sig}`;
}

/** Constant-ish-time verify of a signed session token. */
export async function verifyHqToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = await hmac(payload);
  return sig === expected;
}
