import { getSupabaseAdmin, checkRateLimit, cleanText, calculateAge, hashOtp } from "../lib/server.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!checkRateLimit(req, 6, 60_000)) return res.status(429).json({ error: "Too many submissions. Please wait." });

  const b = req.body || {};
  const dob = cleanText(b.dob, 20);
  const age = calculateAge(dob);
  const is_minor = age !== null && age < 18;

  if (!cleanText(b.full_name, 100) || !cleanText(b.father_mother_name, 100) || !dob || !cleanText(b.phone, 20) || !cleanText(b.email, 120) || b.consent_given !== true) {
    return res.status(400).json({ error: "Missing required admission fields or consent." });
  }

  const supabase = getSupabaseAdmin();
  let parentVerified = false;

  // Enforce DPDP <18 Verifiable Parental OTP server-side
  if (is_minor) {
    const parentEmail = cleanText(b.parent_email, 120).toLowerCase();
    const parentOtp = cleanText(b.parent_otp, 10);
    if (!cleanText(b.parent_name, 100) || !cleanText(b.parent_phone, 20) || !parentEmail || parentOtp.length !== 6) {
      return res.status(400).json({ error: "Under-18 admissions require Parent details and verified 6-digit OTP." });
    }

    const { data: otpRow } = await supabase
      .from("parent_otp_verifications")
      .select("*")
      .eq("parent_email", parentEmail)
      .eq("verified", false)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    if (!otpRow || new Date(otpRow.expires_at) < new Date() || otpRow.otp_hash !== hashOtp(parentOtp)) {
      return res.status(400).json({ error: "Invalid or expired Parent OTP. Please request a fresh OTP." });
    }

    await supabase.from("parent_otp_verifications").update({ verified: true }).eq("id", otpRow.id);
    parentVerified = true;
  }

  // Optional photo upload (strict JPG/PNG, max 2 MB)
  let photo_path = null;
  if (b.photo?.base64 && ["image/jpeg", "image/png"].includes(b.photo.type)) {
    const buf = Buffer.from(b.photo.base64, "base64");
    if (buf.length > 2 * 1024 * 1024) return res.status(400).json({ error: "Photo exceeds 2 MB limit." });
    const ext = b.photo.type === "image/png" ? "png" : "jpg";
    const filePath = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("student-photos")
      .upload(filePath, buf, { contentType: b.photo.type, upsert: false });
    if (!upErr) photo_path = filePath;
  }

  const { data, error } = await supabase
    .from("admissions")
    .insert({
      full_name: cleanText(b.full_name, 100),
      father_mother_name: cleanText(b.father_mother_name, 100),
      dob,
      is_minor,
      phone: cleanText(b.phone, 20),
      whatsapp: cleanText(b.whatsapp, 20) || null,
      email: cleanText(b.email, 120).toLowerCase(),
      address: cleanText(b.address, 250),
      city: cleanText(b.city, 80) || "Fatehpur Shekhawati",
      district: cleanText(b.district, 80) || "Sikar",
      highest_qualification: cleanText(b.highest_qualification, 80),
      school_college: cleanText(b.school_college, 120) || null,
      course: cleanText(b.course, 80),
      batch_timing: cleanText(b.batch_timing, 40),
      emergency_contact: cleanText(b.emergency_contact, 20),
      photo_path,
      computer_level: cleanText(b.computer_level, 40) || null,
      coding_level: cleanText(b.coding_level, 40) || null,
      english_level: cleanText(b.english_level, 40) || null,
      career_goal: cleanText(b.career_goal, 80) || null,
      preferred_job_role: cleanText(b.preferred_job_role, 80) || null,
      preferred_job_location: cleanText(b.preferred_job_location, 80) || null,
      consent_given: true,
      parent_name: is_minor ? cleanText(b.parent_name, 100) : null,
      parent_phone: is_minor ? cleanText(b.parent_phone, 20) : null,
      parent_email: is_minor ? cleanText(b.parent_email, 120).toLowerCase() : null,
      parent_consent_verified: parentVerified,
      parent_verification_method: is_minor ? "email_otp" : null
    })
    .select("student_id_code")
    .single();

  if (error) return res.status(500).json({ error: "Could not save admission application." });
  return res.status(200).json({ ok: true, student_id_code: data.student_id_code });
}
