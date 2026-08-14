// Thin client for the /api/admin/* Vercel serverless functions that replaced
// the old TanStack Start server functions (src/lib/admin.functions.ts).
// The admin session is a signed, httpOnly cookie set by /api/admin/login —
// these calls just need `credentials: "include"` so the browser sends it.

export type Inquiry = {
  id: string;
  name: string;
  email: string;
  message: string | null;
  status: string;
  created_at: string;
};

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) {
    throw new Error(`Request to ${path} failed with ${res.status}`);
  }
  return (await res.json()) as T;
}

export function adminLogin(username: string, password: string) {
  return api<{ ok: boolean }>("/api/admin/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export function adminLogout() {
  return api<{ ok: true }>("/api/admin/logout", { method: "POST" });
}

export function adminStatus() {
  return api<{ authed: boolean }>("/api/admin/status", { method: "GET" });
}

export function listInquiries() {
  return api<Inquiry[]>("/api/admin/inquiries", { method: "GET" });
}

export function setInquiryStatus(id: string, status: "New" | "Viewed") {
  return api<{ ok: true }>("/api/admin/inquiries", {
    method: "PATCH",
    body: JSON.stringify({ id, status }),
  });
}
