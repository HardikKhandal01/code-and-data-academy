import crypto from "node:crypto";
import { getSupabaseAdmin, checkRateLimit, cleanText, hashOtp } from "../lib/server.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!checkRateLimit(req, 5, 300_000)) return res.status(429).json({ error: "Please wait 5 minutes before requesting another OTP." });

  const parent_email = cleanText(req.body?.parent_email, 120).toLowerCase();
  if (!parent_email || !parent_email.includes("@")) {
    return res.status(400).json({ error: "Valid parent email is required." });
  }

  const otp = String(crypto.randomInt(100000, 999999));
  const expires_at = new Date(Date.now() + 10 * 60_000).toISOString();

  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("parent_otp_verifications").insert({
    parent_email,
    otp_hash: hashOtp(otp),
    expires_at
  });

  if (error) return res.status(500).json({ error: "Could not generate OTP." });

  // Send OTP via Resend API (Free tier: 3,000 emails/month)
  if (process.env.RESEND_API_KEY) {
    const mailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "Code & Data Academy <onboarding@resend.dev>",
        to: [parent_email],
        subject: "Parental Consent OTP — Code & Data Academy",
        text: `Namaste! Your 6-digit Parental Consent verification OTP for Code & Data Academy admission is: ${otp}. It is valid for 10 minutes. If you did not authorize this admission, please ignore this email.`
      })
    });
    if (!mailRes.ok) return res.status(500).json({ error: "Email delivery failed. Please contact the center." });
    return res.status(200).json({ ok: true, message: "OTP sent to parent email (valid 10 mins)." });
  }

  return res.status(503).json({
    error: "Email OTP service not configured yet. Admin must set RESEND_API_KEY in Vercel."
  });
}
