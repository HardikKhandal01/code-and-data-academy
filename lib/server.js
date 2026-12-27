import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";

export function getSupabaseAdmin() {
  return createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}

export function getSupabaseAnon() {
  return createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}

// Lightweight per-IP rate limiter
const rateStore = new Map();
export function checkRateLimit(req, limit = 15, windowMs = 60_000) {
  const ip =
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket?.remoteAddress ||
    "unknown";
  const now = Date.now();
  const entry = rateStore.get(ip) || { count: 0, resetAt: now + windowMs };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + windowMs;
  }
  entry.count += 1;
  rateStore.set(ip, entry);
  return entry.count <= limit;
}

export function cleanText(val, maxLen = 200) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

export function calculateAge(dobStr) {
  const dob = new Date(dobStr);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
  return age;
}

export function hashOtp(otp) {
  const secret = process.env.OTP_SECRET || "cda-otp-secret-change-me";
  return crypto.createHash("sha256").update(`${otp}:${secret}`).digest("hex");
}

export function getCookie(req, name) {
  const raw = req.headers.cookie || "";
  const match = raw.split(";").map((c) => c.trim()).find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
}

export function setAuthCookie(res, token) {
  res.setHeader(
    "Set-Cookie",
    `cda_access_token=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=86400`
  );
}

export function clearAuthCookie(res) {
  res.setHeader(
    "Set-Cookie",
    "cda_access_token=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0"
  );
}

export async function requireUser(req) {
  const token = getCookie(req, "cda_access_token");
  if (!token) return null;
  const admin = getSupabaseAdmin();
  const { data: userData, error } = await admin.auth.getUser(token);
  if (error || !userData?.user) return null;

  const { data: profile } = await admin
    .from("profiles")
    .select("*")
    .eq("id", userData.user.id)
    .single();

  if (!profile) return null;
  return { user: userData.user, profile };
}
