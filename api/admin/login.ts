// POST /api/admin/login — replaces the old `adminLogin` TanStack server function.
// Credentials are compared server-side only; the password never ships to the browser.
import { createHash, timingSafeEqual } from "node:crypto";
import { createSessionCookie } from "../_lib/session";

function parseBody(body: unknown): { username?: unknown; password?: unknown } {
  if (typeof body === "string") {
    try {
      return JSON.parse(body) as { username?: unknown; password?: unknown };
    } catch {
      return {};
    }
  }
  return (body ?? {}) as { username?: unknown; password?: unknown };
}

function digest(value: string) {
  return createHash("sha256").update(value, "utf8").digest();
}

function timingSafeMatches(a: string, b: string) {
  const da = digest(a);
  const db = digest(b);
  return da.length === db.length && timingSafeEqual(da, db);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { username, password } = parseBody(req.body);
  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    username.length === 0 ||
    password.length === 0 ||
    username.length > 120 ||
    password.length > 200
  ) {
    return res.status(200).json({ ok: false });
  }

  const expectedUser = process.env.ADMIN_USERNAME;
  const expectedPass = process.env.ADMIN_PASSWORD;

  if (!expectedUser || !expectedPass) {
    console.error("[AdminAuth] Missing ADMIN_USERNAME or ADMIN_PASSWORD");
    return res.status(500).json({ error: "Admin access is not configured." });
  }

  if (!timingSafeMatches(username, expectedUser) || !timingSafeMatches(password, expectedPass)) {
    return res.status(200).json({ ok: false });
  }

  res.setHeader("Set-Cookie", createSessionCookie());
  return res.status(200).json({ ok: true });
}
