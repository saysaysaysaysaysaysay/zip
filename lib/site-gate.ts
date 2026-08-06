/** Временный доступ к сайту. Удалить feature + middleware matcher, когда откроете публично. */

export const SITE_GATE_COOKIE = "zip_site_gate";

export function isSiteGateEnabled(): boolean {
  return process.env.SITE_GATE_ENABLED === "true";
}

export function getSiteGateCredentials(): {
  user: string;
  password: string;
} | null {
  const user = process.env.SITE_GATE_USER?.trim();
  const password = process.env.SITE_GATE_PASSWORD?.trim();

  if (!user || !password) {
    return null;
  }

  return { user, password };
}

function getGateSecret(): string {
  return (
    process.env.SITE_GATE_SECRET?.trim() ||
    process.env.BETTER_AUTH_SECRET?.trim() ||
    "dev-site-gate-secret"
  );
}

function bytesToHex(bytes: ArrayBuffer): string {
  return [...new Uint8Array(bytes)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function createSiteGateToken(): Promise<string> {
  const secret = getGateSecret();
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode("site-gate-v1"),
  );

  return bytesToHex(signature);
}

export async function isValidSiteGateToken(
  token: string | undefined,
): Promise<boolean> {
  if (!token) {
    return false;
  }

  const expected = await createSiteGateToken();

  if (token.length !== expected.length) {
    return false;
  }

  let mismatch = 0;

  for (let i = 0; i < token.length; i += 1) {
    mismatch |= token.charCodeAt(i) ^ expected.charCodeAt(i);
  }

  return mismatch === 0;
}
