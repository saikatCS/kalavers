// GET /api/admin/inquiries  — replaces the old `listInquiries` TanStack server function.
// PATCH /api/admin/inquiries — replaces the old `setInquiryStatus` TanStack server function.
// Both require a valid admin session; both use the service-role Supabase client,
// which never runs in the browser.
import { z } from "zod";
import { isAuthed } from "../_lib/session";
import { getSupabaseAdmin } from "../_lib/supabaseAdmin";

const updateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["New", "Viewed"]),
});

function parseBody(body: unknown): unknown {
  if (typeof body === "string") {
    try {
      return JSON.parse(body);
    } catch {
      return {};
    }
  }
  return body ?? {};
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function handler(req: any, res: any) {
  if (!isAuthed(req.headers.cookie)) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "GET") {
    const { data, error } = await getSupabaseAdmin()
      .from("inquiries")
      .select("id, name, email, message, status, created_at")
      .order("created_at", { ascending: false });
    if (error) return res.status(500).json({ error: "Could not load inquiries." });
    return res.status(200).json(data ?? []);
  }

  if (req.method === "PATCH") {
    const parsed = updateSchema.safeParse(parseBody(req.body));
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid request." });
    }

    const { error } = await getSupabaseAdmin()
      .from("inquiries")
      .update({ status: parsed.data.status })
      .eq("id", parsed.data.id);
    if (error) return res.status(500).json({ error: "Could not update inquiry." });
    return res.status(200).json({ ok: true });
  }

  res.setHeader("Allow", "GET, PATCH");
  return res.status(405).json({ error: "Method not allowed" });
}
