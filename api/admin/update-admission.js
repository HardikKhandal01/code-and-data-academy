import { getSupabaseAdmin, requireUser, cleanText } from "../../lib/server.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const session = await requireUser(req);
  if (!session || session.profile.role !== "admin") {
    return res.status(403).json({ error: "Admin access required." });
  }

  const id = cleanText(req.body?.id, 60);
  const status = cleanText(req.body?.status, 20);
  if (!id || !["approved", "rejected"].includes(status)) {
    return res.status(400).json({ error: "Invalid admission update." });
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("admissions").update({ status }).eq("id", id);
  if (error) return res.status(500).json({ error: "Update failed." });
  return res.status(200).json({ ok: true });
}
