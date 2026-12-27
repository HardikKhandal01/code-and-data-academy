/* ==================== SHARED HELPERS ==================== */
function getAge(dobStr) {
  if (!dobStr) return null;
  const dob = new Date(dobStr);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
  return age;
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.readAsDataURL(file);
  });
}

/* ==================== 1. ADMISSION FORM + <18 PARENT OTP ==================== */
const admissionForm = document.getElementById("admissionForm");
const admDob = document.getElementById("admDob");
const admMinorBox = document.getElementById("admMinorBox");
const sendParentOtpBtn = document.getElementById("sendParentOtpBtn");
const otpStatusText = document.getElementById("otpStatusText");

admDob?.addEventListener("change", () => {
  const age = getAge(admDob.value);
  const isMinor = age !== null && age < 18;
  admMinorBox?.classList.toggle("hidden", !isMinor);
  ["admGuardianName", "admGuardianPhone", "admGuardianEmail", "admParentOtp"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.required = isMinor;
  });
});

sendParentOtpBtn?.addEventListener("click", async () => {
  const parentEmail = document.getElementById("admGuardianEmail")?.value.trim();
  if (!parentEmail) {
    otpStatusText.style.color = "#f87171";
    otpStatusText.textContent = "Please enter Parent Email first.";
    return;
  }
  sendParentOtpBtn.disabled = true;
  otpStatusText.style.color = "#38bdf8";
  otpStatusText.textContent = "Sending OTP to parent email...";
  try {
    const res = await fetch("/api/parent-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ parent_email: parentEmail })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to send OTP.");
    otpStatusText.style.color = "#4ade80";
    otpStatusText.textContent = data.message || "OTP sent! Ask parent to check email.";
  } catch (err) {
    otpStatusText.style.color = "#f87171";
    otpStatusText.textContent = err.message;
  } finally {
    sendParentOtpBtn.disabled = false;
  }
});

admissionForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const feedback = document.getElementById("admFeedback");
  const submitBtn = document.getElementById("admSubmitBtn");
  const dob = admDob.value;
  const age = getAge(dob);
  const isMinor = age !== null && age < 18;

  const photoFile = document.getElementById("admPhoto")?.files?.[0] || null;
  let photoPayload = null;
  if (photoFile) {
    if (!["image/jpeg", "image/png"].includes(photoFile.type) || photoFile.size > 2 * 1024 * 1024) {
      feedback.style.color = "#f87171";
      feedback.textContent = "Photo must be JPG or PNG and under 2 MB.";
      return;
    }
    photoPayload = {
      name: photoFile.name,
      type: photoFile.type,
      base64: await fileToBase64(photoFile)
    };
  }

  const payload = {
    full_name: document.getElementById("admName").value.trim(),
    father_mother_name: document.getElementById("admParent").value.trim(),
    dob,
    is_minor: isMinor,
    email: document.getElementById("admEmail").value.trim(),
    phone: document.getElementById("admPhone").value.trim(),
    whatsapp: document.getElementById("admWhatsapp").value.trim() || null,
    emergency_contact: document.getElementById("admEmergency").value.trim(),
    address: document.getElementById("admAddress").value.trim(),
    city: document.getElementById("admCity").value.trim(),
    district: document.getElementById("admDistrict").value.trim(),
    highest_qualification: document.getElementById("admQual").value,
    school_college: document.getElementById("admCollege").value.trim() || null,
    course: document.getElementById("admCourse").value,
    batch_timing: document.getElementById("admBatch").value,
    computer_level: document.getElementById("profComputer").value,
    coding_level: document.getElementById("profCoding").value,
    english_level: document.getElementById("profEnglish").value,
    career_goal: document.getElementById("profGoal").value,
    preferred_job_role: document.getElementById("profRole").value.trim() || null,
    preferred_job_location: document.getElementById("profLoc").value.trim() || null,
    consent_given: document.getElementById("admConsent").checked,
    parent_name: isMinor ? document.getElementById("admGuardianName").value.trim() : null,
    parent_phone: isMinor ? document.getElementById("admGuardianPhone").value.trim() : null,
    parent_email: isMinor ? document.getElementById("admGuardianEmail").value.trim() : null,
    parent_otp: isMinor ? document.getElementById("admParentOtp").value.trim() : null,
    photo: photoPayload
  };

  submitBtn.disabled = true;
  feedback.style.color = "#38bdf8";
  feedback.textContent = "Submitting admission securely...";

  try {
    const res = await fetch("/api/admissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Admission submission failed.");
    feedback.style.color = "#4ade80";
    feedback.textContent = `Admission submitted! Your Temporary Student ID is ${data.student_id_code}. Visit our center to complete onboarding.`;
    admissionForm.reset();
    admMinorBox?.classList.add("hidden");
  } catch (err) {
    feedback.style.color = "#f87171";
    feedback.textContent = err.message;
  } finally {
    submitBtn.disabled = false;
  }
});

/* ==================== 2. PLACEMENT REGISTRATION FORM ==================== */
const placementForm = document.getElementById("placementForm");
placementForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const feedback = document.getElementById("plFeedback");
  const submitBtn = document.getElementById("plSubmitBtn");
  const resumeFile = document.getElementById("plResume")?.files?.[0];

  if (!resumeFile || resumeFile.type !== "application/pdf" || resumeFile.size > 2 * 1024 * 1024) {
    feedback.style.color = "#f87171";
    feedback.textContent = "Resume must be a PDF file under 2 MB.";
    return;
  }

  submitBtn.disabled = true;
  feedback.style.color = "#38bdf8";
  feedback.textContent = "Uploading resume and saving registration...";

  try {
    const resumeBase64 = await fileToBase64(resumeFile);
    const res = await fetch("/api/placement", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_id_code: document.getElementById("plStudentId").value.trim().toUpperCase(),
        full_name: document.getElementById("plName").value.trim(),
        phone: document.getElementById("plPhone").value.trim(),
        email: document.getElementById("plEmail").value.trim(),
        course_completed: document.getElementById("plCourse").value,
        skills: document.getElementById("plSkills").value.trim(),
        github_url: document.getElementById("plGithub").value.trim() || null,
        linkedin_url: document.getElementById("plLinkedin").value.trim() || null,
        preferred_role: document.getElementById("plRole").value.trim(),
        preferred_location: document.getElementById("plLocation").value.trim(),
        resume_share_consent: document.getElementById("plConsent").checked,
        resume: { name: resumeFile.name, type: resumeFile.type, base64: resumeBase64 }
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Placement registration failed.");
    feedback.style.color = "#4ade80";
    feedback.textContent = "Placement registration saved! Our Training & Placement Cell will review your profile.";
    placementForm.reset();
  } catch (err) {
    feedback.style.color = "#f87171";
    feedback.textContent = err.message;
  } finally {
    submitBtn.disabled = false;
  }
});

/* ==================== 3. PUBLIC STUDENT ID / CERTIFICATE VERIFY ==================== */
const verifyForm = document.getElementById("verifyForm");
verifyForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const idVal = document.getElementById("verifyInput").value.trim().toUpperCase();
  const feedback = document.getElementById("verifyFeedback");
  const card = document.getElementById("verifyResultCard");
  card.classList.add("hidden");

  feedback.style.color = "#38bdf8";
  feedback.textContent = "Checking academy records...";

  try {
    const res = await fetch(`/api/verify?id=${encodeURIComponent(idVal)}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Record not found.");

    document.getElementById("vId").textContent = data.student_id_code;
    document.getElementById("vName").textContent = data.full_name;
    document.getElementById("vCourse").textContent = data.course;
    document.getElementById("vStatus").textContent = data.status;
    document.getElementById("vCert").textContent = data.certificate_issued
      ? `Yes (${data.certificate_date || "Verified"})`
      : "In Progress / Not Issued Yet";

    card.classList.remove("hidden");
    feedback.style.color = "#4ade80";
    feedback.textContent = "Record verified successfully.";
  } catch (err) {
    feedback.style.color = "#f87171";
    feedback.textContent = err.message;
  }
});

/* ==================== 4. SECURE LOGIN ==================== */
const loginForm = document.getElementById("loginForm");
loginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const feedback = document.getElementById("loginFeedback");
  const btn = document.getElementById("loginBtn");
  btn.disabled = true;
  feedback.style.color = "#38bdf8";
  feedback.textContent = "Authenticating...";

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: document.getElementById("loginEmail").value.trim(),
        password: document.getElementById("loginPassword").value
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Invalid credentials.");
    window.location.href = "dashboard.html";
  } catch (err) {
    feedback.style.color = "#f87171";
    feedback.textContent = err.message;
    btn.disabled = false;
  }
});

/* ==================== 5. ROLE-BASED DASHBOARD (STUDENT & ADMIN) ==================== */
const studentPanel = document.getElementById("studentPanel");
const adminPanel = document.getElementById("adminPanel");

function createRowElement(text, actionBtn) {
  const row = document.createElement("div");
  row.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid rgba(255,255,255,0.08);flex-wrap:wrap;";
  const span = document.createElement("span");
  span.style.fontSize = "0.9rem";
  span.textContent = text;
  row.appendChild(span);
  if (actionBtn) row.appendChild(actionBtn);
  return row;
}

async function initDashboard() {
  if (!studentPanel && !adminPanel) return;

  try {
    const res = await fetch("/api/auth/me");
    if (!res.ok) {
      window.location.href = "login.html";
      return;
    }
    const { profile, adminData } = await res.json();

    document.getElementById("dashRoleTag").textContent =
      profile.role === "admin" ? "ADMIN CONTROL PANEL" : "STUDENT PORTAL";
    document.getElementById("dashWelcome").textContent = `Welcome, ${profile.full_name}`;
    document.getElementById("dashSub").textContent =
      profile.role === "admin"
        ? "Manage admissions, demo leads, placements, and DPDP data requests."
        : "Your verified Code & Data Academy student profile.";

    if (profile.role === "admin" && adminData) {
      adminPanel.classList.remove("hidden");
      document.getElementById("statAdmissions").textContent = String(adminData.admissions.length);
      document.getElementById("statDemos").textContent = String(adminData.demos.length);
      document.getElementById("statPlacements").textContent = String(adminData.placements.length);
      document.getElementById("statRequests").textContent = String(adminData.requests.length);

      const admList = document.getElementById("adminAdmissionsList");
      admList.textContent = "";
      adminData.admissions.forEach((a) => {
        const btnWrap = document.createElement("div");
        if (a.status === "pending") {
          const approveBtn = document.createElement("button");
          approveBtn.type = "button";
          approveBtn.className = "btn btn-primary btn-sm";
          approveBtn.textContent = "Approve";
          approveBtn.addEventListener("click", async () => {
            approveBtn.disabled = true;
            await fetch("/api/admin/update-admission", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id: a.id, status: "approved" })
            });
            window.location.reload();
          });
          btnWrap.appendChild(approveBtn);
        } else {
          btnWrap.textContent = a.status.toUpperCase();
        }
        admList.appendChild(
          createRowElement(
            `${a.student_id_code} | ${a.full_name} | ${a.course} | ${a.phone} | Minor: ${a.is_minor ? "Yes" : "No"}`,
            btnWrap
          )
        );
      });

      const demoList = document.getElementById("adminDemosList");
      demoList.textContent = "";
      adminData.demos.forEach((d) => {
        demoList.appendChild(
          createRowElement(`${d.student_name} | ${d.phone} | ${d.course} (${d.batch_timing})`)
        );
      });

      const reqList = document.getElementById("adminRequestsList");
      reqList.textContent = "";
      adminData.requests.forEach((r) => {
        reqList.appendChild(
          createRowElement(`[${r.request_type.toUpperCase()}] ${r.requester_name} (${r.phone}) — ${r.details}`)
        );
      });
    } else {
      studentPanel.classList.remove("hidden");
      document.getElementById("sIdCode").textContent = profile.student_id_code || "Pending Approval";
      document.getElementById("sName").textContent = profile.full_name;
      document.getElementById("sCourse").textContent = profile.course || "Not Assigned";
      document.getElementById("sBatch").textContent = profile.batch_timing || "TBA";
      document.getElementById("sStatus").textContent = profile.status;
      document.getElementById("sAttendance").textContent = String(profile.attendance_percent ?? 0);
      document.getElementById("sFees").textContent = profile.fees_status;
      document.getElementById("sCert").textContent = profile.certificate_issued
        ? `Issued (${profile.certificate_date || "Verified"})`
        : "Not Issued Yet";
    }
  } catch (_) {
    window.location.href = "login.html";
  }
}

document.getElementById("logoutBtn")?.addEventListener("click", async () => {
  await fetch("/api/auth/logout", { method: "POST" });
  window.location.href = "login.html";
});

initDashboard();
