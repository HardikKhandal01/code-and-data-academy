import { getSupabaseAdmin, checkRateLimit, cleanText } from "../lib/server.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  if (!checkRateLimit(req, 25, 60_000)) return res.status(429).json({ error: "Too many lookups. Please wait." });

  const id = cleanText(req.query?.id, 30).toUpperCase();
  if (!/^[A-Z0-9-]{3,30}$/.test(id)) {
    return res.status(400).json({ error: "Invalid Student ID format (example: CDA-2026-001)." });
  }

  const supabase = getSupabaseAdmin();
  const { data: rec } = await supabase
    .from("student_records")
    .select("student_id_code, full_name, course, batch_timing, attendance_percent, fees_status, status, certificate_issued, certificate_date, remarks")
    .eq("student_id_code", id)
    .single();

  if (rec) return res.status(200).json(rec);

  return res.status(404).json({ error: "No student record found for this ID. Please check with your teacher." });
}
