// GET /api/admin/status — replaces the old `adminStatus` TanStack server function.
import { isAuthed } from "../_lib/session";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function handler(req: any, res: any) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  return res.status(200).json({ authed: isAuthed(req.headers.cookie) });
}
