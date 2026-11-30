/**
 * Owner: workstream F (admin dashboard). Simple one-password admin login.
 *
 * ADMIN_PASSWORD        the owner's password (server-only env var)
 * ADMIN_SESSION_SECRET  a long random string used to sign the session cookie
 *
 * The cookie holds "<expiry>.<signature>", signed with HMAC-SHA256. Works in both
 * middleware (edge) and route handlers because it only uses Web Crypto.
 */
export const SESSION_COOKIE = "mb_admin";
const SESSION_DAYS = 7;

async function sign(value: string): Promise<string> {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not set");
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  // btoa instead of Buffer, so this also runs in middleware (edge runtime).
  return btoa(String.fromCharCode(...new Uint8Array(sig)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export async function createSessionToken(): Promise<{ token: string; maxAge: number }> {
  const maxAge = SESSION_DAYS * 24 * 60 * 60;
  const expires = String(Date.now() + maxAge * 1000);
  return { token: `${expires}.${await sign(expires)}`, maxAge };
}

export async function isValidSession(token: string | undefined): Promise<boolean> {
  if (!token || !process.env.ADMIN_SESSION_SECRET) return false;
  const [expires, sig] = token.split(".");
  if (!expires || !sig || Number(expires) < Date.now()) return false;
  return (await sign(expires)) === sig;
}

export function checkPassword(attempt: string): boolean {
  const real = process.env.ADMIN_PASSWORD;
  return Boolean(real) && attempt === real;
}
