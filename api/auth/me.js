import { getSupabaseAdmin, getCookie } from "../../lib/server.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

  const token = getCookie(req, "cda_access_token");
  if (!token) return res.status(401).json({ error: "NO_COOKIE_FOUND" });

  const supabase = getSupabaseAdmin();
  const { data: userData, error: authErr } = await supabase.auth.getUser(token);
  if (authErr || !userData?.user) {
    return res.status(401).json({ error: "AUTH_GETUSER_FAILED", detail: authErr?.message || "No user" });
  }

  const { data: profile, error: profErr } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userData.user.id)
    .single();

  if (profErr || !profile) {
    return res.status(401).json({ error: "PROFILE_NOT_FOUND", detail: profErr?.message || "No profile row", uid: userData.user.id });
  }

  if (profile.role !== "admin") {
    return res.status(200).json({ profile });
  }

  const [students, admissions, demos, placements, requests] = await Promise.all([
    supabase.from("student_records").select("*").order("updated_at", { ascending: false }).limit(100),
    supabase.from("admissions").select("id,student_id_code,full_name,course,phone,is_minor,status,created_at").order("created_at", { ascending: false }).limit(50),
    supabase.from("demo_leads").select("id,student_name,phone,course,batch_timing,created_at").order("created_at", { ascending: false }).limit(50),
    supabase.from("placement_registrations").select("id,student_id_code,full_name,course_completed,status").order("created_at", { ascending: false }).limit(50),
    supabase.from("data_requests").select("id,requester_name,phone,request_type,details,status").order("created_at", { ascending: false }).limit(50)
  ]);

  return res.status(200).json({
    profile,
    adminData: {
      students: students.data || [],
      admissions: admissions.data || [],
      demos: demos.data || [],
      placements: placements.data || [],
      requests: requests.data || []
    }
  });
}
