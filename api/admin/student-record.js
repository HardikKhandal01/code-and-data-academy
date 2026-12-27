import { getSupabaseAdmin, requireUser, cleanText } from "../../lib/server.js";

const VALID_FEES = new Set(["pending", "partial", "paid"]);
const VALID_STATUS = new Set(["enrolled", "completed", "inactive"]);

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const session = await requireUser(req);
  if (!session || session.profile.role !== "admin") {
    return res.status(403).json({ error: "Teacher / Admin login required." });
  }

  const b = req.body || {};
  const student_id_code = cleanText(b.student_id_code, 30).toUpperCase();
  const full_name = cleanText(b.full_name, 100);
  const course = cleanText(b.course, 80);
  const batch_timing = cleanText(b.batch_timing, 50) || "Morning Batch";
  const fees_status = cleanText(b.fees_status, 20).toLowerCase();
  const status = cleanText(b.status, 20).toLowerCase();
  const attendance_percent = Math.min(100, Math.max(0, Number(b.attendance_percent) || 0));
  const certificate_issued = b.certificate_issued === true;
  const remarks = cleanText(b.remarks, 250) || null;

  if (!/^[A-Z0-9-]{3,30}$/.test(student_id_code)) {
    return res.status(400).json({ error: "Valid Student ID required (letters, numbers, hyphen only, e.g. CDA-2026-001)." });
  }
  if (!full_name || !course || !VALID_FEES.has(fees_status) || !VALID_STATUS.has(status)) {
    return res.status(400).json({ error: "Please fill Student Name, Course, Fees Status, and Status." });
  }

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("student_records")
    .upsert(
      {
        student_id_code,
        full_name,
        course,
        batch_timing,
        attendance_percent,
        fees_status,
        status,
        certificate_issued,
        certificate_date: certificate_issued ? new Date().toISOString().slice(0, 10) : null,
        remarks,
        updated_at: new Date().toISOString()
      },
      { onConflict: "student_id_code" }
    )
    .select("*")
    .single();

  if (error) return res.status(500).json({ error: "Could not save student record." });
  return res.status(200).json({ ok: true, record: data });
}
