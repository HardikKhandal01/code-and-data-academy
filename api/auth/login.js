import { getSupabaseAnon, checkRateLimit, cleanText, setAuthCookie } from "../../lib/server.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!checkRateLimit(req, 8, 300_000)) return res.status(429).json({ error: "Too many login attempts. Wait 5 minutes." });

  const email = cleanText(req.body?.email, 120).toLowerCase();
  const password = String(req.body?.password || "");
  if (!email || !password) return res.status(400).json({ error: "Email and password are required." });

  const supabase = getSupabaseAnon();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error || !data?.session?.access_token) {
  return res.status(401).json({ error: error?.message || "Invalid email or password." });
}

  setAuthCookie(res, data.session.access_token);
  return res.status(200).json({ ok: true });
}
