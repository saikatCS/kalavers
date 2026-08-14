// Signed, httpOnly admin session cookie.
//
// The old TanStack Start app used `useSession()` from `@tanstack/react-start/server`,
// which is an encrypted/signed cookie session backed by h3. That runtime is gone in
// the plain Vite + Vercel Functions setup, so this re-implements the same shape
// (httpOnly, Secure, SameSite=Lax, 8h expiry) as a small HMAC-signed cookie.
import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "kalavers_admin";
const MAX_AGE_SECONDS = 60 * 60 * 8; // 8 hours — matches the previous session config

type SessionPayload = { authed: true; exp: number };

function getSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) {
    throw new Error("Missing ADMIN_SESSION_SECRET environment variable.");
  }
  return secret;
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

function serializeCookie(value: string, maxAgeSeconds: number): string {
  return [
    `${COOKIE_NAME}=${value}`,
    "Path=/",
    "HttpOnly",
    "Secure",
    "SameSite=Lax",
    `Max-Age=${maxAgeSeconds}`,
  ].join("; ");
}

export function createSessionCookie(): string {
  const payload: SessionPayload = { authed: true, exp: Date.now() + MAX_AGE_SECONDS * 1000 };
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = sign(encodedPayload);
  return serializeCookie(`${encodedPayload}.${signature}`, MAX_AGE_SECONDS);
}

export function clearSessionCookie(): string {
  return serializeCookie("", 0);
}

function parseCookies(header: string | undefined): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!header) return cookies;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const value = part.slice(idx + 1).trim();
    if (key) cookies[key] = decodeURIComponent(value);
  }
  return cookies;
}

export function isAuthed(cookieHeader: string | undefined): boolean {
  const raw = parseCookies(cookieHeader)[COOKIE_NAME];
  if (!raw) return false;

  const dotIndex = raw.lastIndexOf(".");
  if (dotIndex === -1) return false;
  const encodedPayload = raw.slice(0, dotIndex);
  const signature = raw.slice(dotIndex + 1);

  let expectedSignature: string;
  try {
    expectedSignature = sign(encodedPayload);
  } catch {
    return false;
  }

  const a = Buffer.from(signature);
  const b = Buffer.from(expectedSignature);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8"),
    ) as SessionPayload;
    return payload.authed === true && typeof payload.exp === "number" && payload.exp > Date.now();
  } catch {
    return false;
  }
}
