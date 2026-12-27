import { getSupabaseAdmin, checkRateLimit, cleanText } from "../lib/server.js";

const ALLOWED_TYPES = new Set(["access", "correction", "withdraw_consent", "erasure", "grievance"]);

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!checkRateLimit(req, 8, 60_000)) return res.status(429).json({ error: "Too many requests." });

  const b = req.body || {};
  const requester_name = cleanText(b.requester_name, 100);
  const phone = cleanText(b.phone, 20);
  const email = cleanText(b.email, 120);
  const request_type = cleanText(b.request_type, 30);
  const details = cleanText(b.details, 1000);

  if (!requester_name || phone.length < 10 || !email || !ALLOWED_TYPES.has(request_type) || !details) {
    return res.status(400).json({ error: "Please fill all required fields accurately." });
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("data_requests").insert({
    requester_name,
    phone,
    email,
    student_id_code: cleanText(b.student_id_code, 30) || null,
    request_type,
    details
  });

  if (error) return res.status(500).json({ error: "Could not submit request." });
  return res.status(200).json({ ok: true });
}
