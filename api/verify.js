import { getSupabaseAdmin, checkRateLimit, cleanText } from "../lib/server.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  if (!checkRateLimit(req, 20, 60_000)) return res.status(429).json({ error: "Too many lookups." });

  const id = cleanText(req.query?.id, 30).toUpperCase();
  if (!/^CDA-\d{4}-\d{3,6}$/.test(id)) {
    return res.status(400).json({ error: "Invalid Student ID format (example: CDA-2026-001)." });
  }

  const supabase = getSupabaseAdmin();
  const { data: profile } = await supabase
    .from("profiles")
    .select("student_id_code, full_name, course, status, certificate_issued, certificate_date")
    .eq("student_id_code", id)
    .single();

  if (profile) return res.status(200).json(profile);

  const { data: adm } = await supabase
    .from("admissions")
    .select("student_id_code, full_name, course, status")
    .eq("student_id_code", id)
    .eq("status", "approved")
    .single();

  if (adm) {
    return res.status(200).json({
      student_id_code: adm.student_id_code,
      full_name: adm.full_name,
      course: adm.course,
      status: "enrolled",
      certificate_issued: false,
      certificate_date: null
    });
  }

  return res.status(404).json({ error: "No verified record found for this Student ID." });
}
