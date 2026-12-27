import { getSupabaseAdmin, checkRateLimit, cleanText } from "../lib/server.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!checkRateLimit(req, 6, 60_000)) return res.status(429).json({ error: "Too many requests." });

  const b = req.body || {};
  if (
    !cleanText(b.student_id_code, 30) ||
    !cleanText(b.full_name, 100) ||
    !cleanText(b.phone, 20) ||
    !cleanText(b.email, 120) ||
    !cleanText(b.course_completed, 80) ||
    b.resume_share_consent !== true
  ) {
    return res.status(400).json({ error: "Required fields and explicit resume-sharing consent are mandatory." });
  }

  if (!b.resume?.base64 || b.resume.type !== "application/pdf") {
    return res.status(400).json({ error: "Valid PDF resume is required." });
  }

  const pdfBuf = Buffer.from(b.resume.base64, "base64");
  // Verify actual PDF magic header (%PDF-) & 2 MB max limit
  if (pdfBuf.length > 2 * 1024 * 1024 || pdfBuf.subarray(0, 5).toString("ascii") !== "%PDF-") {
    return res.status(400).json({ error: "Invalid PDF file or file exceeds 2 MB." });
  }

  const supabase = getSupabaseAdmin();
  const safeId = cleanText(b.student_id_code, 30).replace(/[^A-Z0-9-]/gi, "");
  const resumePath = `${safeId}-${Date.now()}.pdf`;

  const { error: upErr } = await supabase.storage
    .from("student-resumes")
    .upload(resumePath, pdfBuf, { contentType: "application/pdf", upsert: false });

  if (upErr) return res.status(500).json({ error: "Resume upload failed." });

  const { error } = await supabase.from("placement_registrations").insert({
    student_id_code: safeId.toUpperCase(),
    full_name: cleanText(b.full_name, 100),
    phone: cleanText(b.phone, 20),
    email: cleanText(b.email, 120).toLowerCase(),
    course_completed: cleanText(b.course_completed, 80),
    skills: cleanText(b.skills, 300),
    resume_path: resumePath,
    github_url: cleanText(b.github_url, 200) || null,
    linkedin_url: cleanText(b.linkedin_url, 200) || null,
    preferred_role: cleanText(b.preferred_role, 100) || null,
    preferred_location: cleanText(b.preferred_location, 100) || null,
    resume_share_consent: true
  });

  if (error) return res.status(500).json({ error: "Could not save placement registration." });
  return res.status(200).json({ ok: true });
}
