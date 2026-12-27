/* ==================== COMPLETE COURSE CATALOGUE DATA ==================== */
const COURSES = [
  {
    id: "web-dev",
    number: "01",
    category: "coding",
    codeTag: '<course id="01" name="Web Development" />',
    title: "Web Development",
    shortDesc:
      "Design, code, and launch modern responsive websites — from clean UI layouts and interactive frontend pages to PHP, databases, and live hosting.",
    snippet: '<section class="hero">Design. Code. Launch.</section>',
    tools: [
      "Figma", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap",
      "JavaScript ES6+", "PHP", "MySQL", "Node.js", "WordPress",
      "Git & GitHub", "On-Page SEO"
    ],
    modules: [
      {
        title: "01. UI/UX & Web Foundations",
        points: [
          "How the Web Works: Browsers, domains, servers, and page loading.",
          "Wireframing & Flow: Structuring pages before writing code.",
          "Color & Typography: Clean fonts, spacing, and visual hierarchy.",
          "Figma Design Basics: Mobile-first layouts and website mockups."
        ]
      },
      {
        title: "02. Frontend Development",
        points: [
          "HTML5 Structure: Semantic sections, forms, media, and accessible markup.",
          "CSS3 Modern Layouts: Flexbox, CSS Grid, responsive screens, and animations.",
          "Tailwind CSS & Bootstrap: Styling polished, mobile-ready interfaces faster.",
          "JavaScript (ES6+) & DOM: Variables, functions, events, live validation, and sliders."
        ]
      },
      {
        title: "03. Backend, PHP & Databases",
        points: [
          "PHP & Server Scripting: Dynamic pages, form handling, sessions, and server logic.",
          "Databases (MySQL & SQL): Designing tables, CRUD queries, and PHP-MySQL integration.",
          "Node.js & REST APIs: Modern backend routing, JSON APIs, and MongoDB basics.",
          "Forms & Authentication: Working contact forms, sign-up, and secure user logins."
        ]
      },
      {
        title: "04. Beyond Code: CMS, Hosting & SEO",
        points: [
          "WordPress & Visual Builders: Launching fast business sites with themes and plugins.",
          "Git & GitHub: Tracking code versions and showcasing your work online.",
          "Domain & Live Hosting: Deploying websites with SSL certificates and custom domains.",
          "On-Page SEO & Speed: Meta tags, image optimization, and fast load times."
        ]
      }
    ],
    projects: [
      { name: "Personal Portfolio", desc: "A live, mobile-friendly site showcasing your skills and resume." },
      { name: "Business Website", desc: "A multi-page responsive brand site with forms and SEO." },
      { name: "Dynamic Web App", desc: "A PHP & MySQL project connected to a real database." }
    ]
  },
  {
    id: "python",
    number: "02",
    category: "coding",
    codeTag: '<course id="02" name="Python" />',
    title: "Python Programming",
    shortDesc:
      "Build rock-solid programming logic with the world's most versatile language — ideal for school students, beginners, automation, and data careers.",
    snippet: 'def build_future(skill): return f"Mastered {skill}!"',
    tools: [
      "Python 3", "VS Code", "Jupyter", "Logic Building", "Lists & Dicts",
      "OOP", "CSV & JSON", "REST APIs", "Automation", "NumPy",
      "Pandas", "Matplotlib"
    ],
    modules: [
      {
        title: "01. Python Foundations & Logic Building",
        points: [
          "Setup & Syntax: Installing Python, VS Code, Jupyter Notebooks, and clean syntax rules.",
          "Variables & Data Types: Numbers, strings, booleans, user input, and type conversion.",
          "Conditionals & Loops: If-else decision making, for/while loops, and pattern building.",
          "Debugging Basics: Reading error messages calmly and fixing bugs independently."
        ]
      },
      {
        title: "02. Data Structures & Modular Coding",
        points: [
          "Lists, Tuples & Sets: Storing collections, slicing, sorting, and comprehensions.",
          "Dictionaries: Working with key-value records for structured real-world data.",
          "Functions & Scope: Reusable code blocks, parameters, return values, and lambdas.",
          "Modules & Packages: Importing built-in libraries and structuring multi-file code."
        ]
      },
      {
        title: "03. Object-Oriented Programming & Files",
        points: [
          "Classes & Objects: Attributes, methods, constructors, and clean OOP design.",
          "Inheritance & Encapsulation: Writing scalable, maintainable codebases.",
          "File Handling: Reading, writing, and organizing TXT, CSV, and JSON files.",
          "Error Handling: Using try-except blocks so programs never crash unexpectedly."
        ]
      },
      {
        title: "04. Automation, APIs & Data Libraries Intro",
        points: [
          "Working with Web APIs: Pulling live weather, news, or stock data with Requests.",
          "Task Automation: Renaming files, processing Excel sheets, and sending alerts.",
          "NumPy & Pandas Intro: Fast calculations and working with tabular datasets.",
          "Charts with Matplotlib: Turning raw Python data into clean visual plots."
        ]
      }
    ],
    projects: [
      { name: "Student Manager App", desc: "An OOP-based record system saving data neatly to CSV/JSON files." },
      { name: "Automation Script", desc: "A practical tool that organizes files or cleans Excel reports automatically." },
      { name: "Live API Tracker", desc: "A real-time Python app fetching live data and plotting clean charts." }
    ]
  },
  {
    id: "ml",
    number: "03",
    category: "data",
    codeTag: '<course id="03" name="Machine Learning" />',
    title: "Machine Learning",
    shortDesc:
      "Understand how smart systems learn from data — from intuition and clean feature engineering to training, evaluating, and deploying predictive models.",
    snippet: "model.fit(X_train, y_train) # accuracy_score: 0.94",
    tools: [
      "ML Intuition", "Statistics", "Pandas", "NumPy", "Scikit-Learn",
      "Feature Engineering", "Regression", "Classification", "Random Forest",
      "K-Means", "Neural Networks", "Streamlit"
    ],
    modules: [
      {
        title: "01. ML Foundations & Math Intuition",
        points: [
          "How ML Works: Rules vs. learning from data, and real industry use cases.",
          "Types of Learning: Supervised, unsupervised, and reinforcement basics.",
          "Essential Statistics: Mean, variance, correlation, and probability intuition.",
          "ML Workflow: Problem framing from raw dataset to working prediction."
        ]
      },
      {
        title: "02. Data Preprocessing & Feature Engineering",
        points: [
          "Cleaning Raw Data: Handling missing values, duplicates, and noisy outliers.",
          "Encoding & Scaling: One-hot encoding, label encoding, and standardization.",
          "Feature Selection: Choosing impactful inputs that improve model accuracy.",
          "Train-Test Pipelines: Preventing data leakage with clean Scikit-Learn pipelines."
        ]
      },
      {
        title: "03. Supervised & Unsupervised Algorithms",
        points: [
          "Regression Models: Linear, Multiple, and Polynomial Regression for numeric predictions.",
          "Classification: Logistic Regression, KNN, Naive Bayes, and Support Vector Machines.",
          "Tree Ensembles: Decision Trees, Random Forests, and Gradient Boosting basics.",
          "Unsupervised Learning: K-Means Clustering and PCA dimensionality reduction."
        ]
      },
      {
        title: "04. Evaluation, Deep Learning Intro & Deployment",
        points: [
          "Evaluation Metrics: Confusion matrix, Precision, Recall, F1-Score, and RMSE.",
          "Tuning & Cross-Validation: Fixing overfitting and optimizing model parameters.",
          "Deep Learning Basics: How neural networks, layers, and activation functions work.",
          "Model Deployment: Saving models and launching interactive apps with Streamlit."
        ]
      }
    ],
    projects: [
      { name: "Price Predictor", desc: "A regression model predicting house or car prices from real features." },
      { name: "Smart Classifier", desc: "Spam detection or customer churn prediction with full metric analysis." },
      { name: "Deployed ML App", desc: "An end-to-end interactive prediction app hosted live on the web." }
    ]
  },
  {
    id: "data-analytics",
    number: "04",
    category: "data",
    codeTag: '<course id="04" name="Data Analytics" />',
    title: "Data Analytics",
    shortDesc:
      "Turn raw business spreadsheets and databases into clear insights, executive dashboards, and data-backed decisions using Excel, SQL, Python, and Power BI.",
    snippet: "SELECT region, SUM(revenue) FROM sales GROUP BY region;",
    tools: [
      "MS Excel", "XLOOKUP", "Pivot Tables", "SQL & MySQL", "Joins & KPIs",
      "Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI",
      "Tableau", "DAX Basics"
    ],
    modules: [
      {
        title: "01. Excel & Spreadsheet Mastery",
        points: [
          "Data Cleaning & Prep: Removing duplicates, text functions, and conditional formatting.",
          "Essential Formulas: VLOOKUP, XLOOKUP, INDEX-MATCH, IF, and SUMIFS.",
          "Pivot Tables & Slicers: Summarizing thousands of rows in seconds.",
          "Excel Dashboards: Building clean interactive business summary sheets."
        ]
      },
      {
        title: "02. SQL & Database Querying",
        points: [
          "SQL Fundamentals: SELECT, WHERE, ORDER BY, filtering, and data types.",
          "Aggregations: GROUP BY, HAVING, COUNT, AVG, and KPI calculations.",
          "Joins & Relationships: INNER, LEFT, and multi-table reporting queries.",
          "Subqueries & Views: Answering real business questions cleanly and fast."
        ]
      },
      {
        title: "03. Python for Data Analysis",
        points: [
          "NumPy Essentials: Fast numeric operations and statistical summaries.",
          "Pandas DataFrames: Loading, cleaning, merging, and grouping datasets.",
          "Exploratory Analysis (EDA): Spotting trends, anomalies, and business drivers.",
          "Data Plots: Creating publication-ready charts with Matplotlib & Seaborn."
        ]
      },
      {
        title: "04. Power BI, Tableau & Data Storytelling",
        points: [
          "Power BI Reports: Power Query, DAX basics, KPI cards, and drill-down filters.",
          "Tableau Visuals: Interactive charts, maps, and clean dashboard layouts.",
          "Business Metrics: Sales growth, retention, revenue, and operational KPIs.",
          "Insight Presentation: Turning numbers into clear, actionable recommendations."
        ]
      }
    ],
    projects: [
      { name: "Sales Excel & SQL Audit", desc: "Clean multi-sheet retail records and answer 15 real business queries." },
      { name: "Python EDA Study", desc: "Full trend and customer behavior report using Pandas and Seaborn." },
      { name: "Power BI Dashboard", desc: "An executive multi-page interactive dashboard ready for your portfolio." }
    ]
  },
  {
    id: "digital-marketing",
    number: "05",
    category: "marketing",
    codeTag: '<course id="05" name="Digital Marketing" />',
    title: "Digital Marketing",
    shortDesc:
      "Learn how brands grow online — from organic Google rankings and engaging social media campaigns to high-converting paid ads and freelancing skills.",
    snippet: "SEO + Reels + Google & Meta Ads => Real Business ROI",
    tools: [
      "Brand Strategy", "Copywriting", "Canva Design", "Keyword Research",
      "On-Page SEO", "Local SEO", "Instagram Reels", "YouTube & LinkedIn",
      "Google Ads", "Meta Ads", "GA4 Analytics", "Freelancing"
    ],
    modules: [
      {
        title: "01. Digital Strategy & Brand Foundations",
        points: [
          "Marketing Funnels: Awareness, consideration, conversion, and repeat loyalty.",
          "Audience & Personas: Identifying the right customers for any niche or local business.",
          "Copywriting Essentials: Writing clear headlines, hooks, and calls to action.",
          "Landing Pages: Structuring pages that turn visitors into real inquiries."
        ]
      },
      {
        title: "02. Search Engine Optimization (SEO)",
        points: [
          "Keyword Research: Finding high-intent search terms customers actually type.",
          "On-Page SEO: Optimizing titles, headings, URLs, alt text, and internal links.",
          "Technical & Off-Page SEO: Site speed, mobile indexing, and quality backlinks.",
          "Local SEO: Optimizing Google Business Profiles to win nearby customers."
        ]
      },
      {
        title: "03. Social Media & Content Marketing",
        points: [
          "Platform Playbooks: Instagram, Facebook, YouTube, and LinkedIn growth.",
          "Reels & Short Video: Scripting hooks, pacing, and organic reach strategy.",
          "Content Calendars: Planning consistent posts, hashtags, and Canva visuals.",
          "Community & Leads: Converting followers into WhatsApp and website inquiries."
        ]
      },
      {
        title: "04. Paid Ads, Email & Campaign Analytics",
        points: [
          "Google Ads: Search, Display, and YouTube ads with smart keyword bidding.",
          "Meta Ads Manager: Audience targeting, lead forms, and retargeting ads.",
          "Email & WhatsApp Funnels: Nurturing leads with automated follow-ups.",
          "Google Analytics (GA4): Tracking traffic, conversions, and campaign performance."
        ]
      }
    ],
    projects: [
      { name: "Local Business SEO Audit", desc: "Full keyword, on-page, and Google Business optimization plan." },
      { name: "30-Day Social Calendar", desc: "Complete Reels, posts, captions, and Canva creatives for a real brand." },
      { name: "Ad Campaign Blueprint", desc: "Targeted Google & Meta lead-generation campaign with budget tracking." }
    ]
  },
  {
    id: "ai-learning",
    number: "06",
    category: "data",
    codeTag: '<course id="06" name="AI & Learning" />',
    title: "AI & Learning",
    shortDesc:
      "A practical, easy-to-understand course on using Artificial Intelligence smartly to learn faster, study better, boost daily productivity, and stay future-ready.",
    snippet: "Role + Context + Goal + Format -> Clear AI Output",
    tools: [
      "AI Basics", "How LLMs Work", "Prompt Engineering", "AI Study Tutor",
      "Smart Notes", "AI Writing", "Visual Tools", "AI for Coding",
      "Custom Assistants", "No-Code Flows", "Digital Safety"
    ],
    modules: [
      {
        title: "01. Understanding Modern AI (Made Simple)",
        points: [
          "How AI Actually Works: Patterns, training data, and how modern chat models respond.",
          "Strengths & Limits: What AI does brilliantly vs. where human judgment matters.",
          "AI Landscape Today: Text, image, audio, coding, and research AI tools overview.",
          "Zero-Jargon Basics: Tokens, context, hallucinations, and verifying AI answers."
        ]
      },
      {
        title: "02. Prompt Engineering & Smart Study Workflows",
        points: [
          "Structured Prompting: Giving clear roles, step-by-step instructions, and examples.",
          "Concept Breakdown: Simplifying science, math, and coding chapters into clear notes.",
          "Smart Exam Prep: Generating practice quizzes, flashcards, and revision plans.",
          "Communication Skills: Improving English writing, emails, and interview answers."
        ]
      },
      {
        title: "03. Everyday AI Tools for Creativity & Work",
        points: [
          "Writing & Research: Drafting reports, resumes, summaries, and structured outlines.",
          "Slides & Visuals: Designing presentations, posters, and creative ideas faster.",
          "AI Coding Helpers: Understanding code, fixing bugs, and learning syntax faster.",
          "Spreadsheets & Docs: Generating formulas, tables, and organized project plans."
        ]
      },
      {
        title: "04. No-Code AI Assistants & Responsible Use",
        points: [
          "Custom AI Helpers: Creating reusable study bots and task-specific prompt templates.",
          "No-Code Automation: Connecting forms, notes, and summaries without complex code.",
          "Privacy & Safety: What personal data never to share and avoiding plagiarism.",
          "Career Readiness: Standing out in college projects, internships, and modern jobs."
        ]
      }
    ],
    projects: [
      { name: "Personal Study Tutor", desc: "A custom prompt system that turns any textbook chapter into quizzes." },
      { name: "AI Presentation Pack", desc: "A complete researched slide deck and visual story built with AI tools." },
      { name: "No-Code Mini Helper", desc: "A practical workflow that organizes notes, emails, or daily tasks." }
    ]
  }
];

/* ==================== PRELOADER CONTROLLER ==================== */
const preloader = document.getElementById("preloader");
let preloaderTimer = null;

function playLogoIntro() {
  if (!preloader) return;
  clearTimeout(preloaderTimer);

  preloader.classList.remove("hidden", "animate");
  document.body.classList.add("loading");

  void preloader.offsetWidth;
  preloader.classList.add("animate");

  preloaderTimer = setTimeout(() => {
    preloader.classList.add("hidden");
    document.body.classList.remove("loading");
  }, 3450);
}

window.addEventListener("DOMContentLoaded", () => {
  playLogoIntro();
  renderCourses("all");
  initScrollReveal();

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

document.getElementById("replayIntroBtn")?.addEventListener("click", () => {
  closeMobileMenu();
  playLogoIntro();
});

document.getElementById("footerReplayBtn")?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  playLogoIntro();
});

/* ==================== NAVBAR & MOBILE MENU ==================== */
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  if (!navbar) return;
  if (window.scrollY > 30) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

function closeMobileMenu() {
  navLinks?.classList.remove("open");
  hamburger?.setAttribute("aria-expanded", "false");
}

hamburger?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

/* ==================== RENDER COURSES & FILTER ==================== */
const coursesGrid = document.getElementById("coursesGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderCourses(filter = "all") {
  if (!coursesGrid) return;

  const filtered =
    filter === "all"
      ? COURSES
      : COURSES.filter((course) => course.category === filter);

  coursesGrid.innerHTML = filtered
    .map(
      (course) => `
      <article class="course-card">
        <div>
          <div class="course-top">
            <span class="course-num">COURSE ${course.number}</span>
            <span class="course-code-tag">4 Modules &bull; 3 Projects</span>
          </div>
          <h3>${course.title}</h3>
          <p class="course-summary">${course.shortDesc}</p>
          <div class="course-snippet">${escapeHtml(course.snippet)}</div>
          <div class="course-tags">
            ${course.tools.slice(0, 6).map((tool) => `<span>${tool}</span>`).join("")}
            ${course.tools.length > 6 ? `<span>+${course.tools.length - 6} more</span>` : ""}
          </div>
        </div>

        <div class="course-card-footer">
          <span class="course-meta">Certificate Included</span>
          <button type="button" class="btn-syllabus" data-course-id="${course.id}">
            View Syllabus &rarr;
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCourses(btn.dataset.filter);
  });
});

/* ==================== COURSE SYLLABUS MODAL ==================== */
const modalOverlay = document.getElementById("courseModal");
const modalBody = document.getElementById("modalBody");
const modalCloseBtn = document.getElementById("modalCloseBtn");

function openCourseModal(courseId) {
  const course = COURSES.find((c) => c.id === courseId);
  if (!course || !modalOverlay || !modalBody) return;

  const waText = encodeURIComponent(
    `Hello Code & Data Academy, I checked the ${course.title} syllabus on your website and want to book a Free Demo Class.`
  );

  modalBody.innerHTML = `
    <div class="modal-header-block">
      <span class="section-tag">${escapeHtml(course.codeTag)}</span>
      <h2>${course.number}. ${course.title}</h2>
      <p>${course.shortDesc}</p>
    </div>

    <div class="modal-modules">
      ${course.modules
        .map(
          (mod) => `
          <div class="module-box">
            <h4>${mod.title}</h4>
            <ul>
              ${mod.points.map((pt) => `<li>${pt}</li>`).join("")}
            </ul>
          </div>
        `
        )
        .join("")}
    </div>

    <div class="modal-projects">
      <h3>Hands-On Projects You Will Build</h3>
      <div class="project-cards">
        ${course.projects
          .map(
            (proj, idx) => `
            <div class="project-item">
              <strong>0${idx + 1}. ${proj.name}</strong>
              <p>${proj.desc}</p>
            </div>
          `
          )
          .join("")}
      </div>
    </div>

    <div class="course-tags" style="margin-bottom: 20px;">
      ${course.tools.map((tool) => `<span>${tool}</span>`).join("")}
    </div>

    <div class="modal-cta">
      <span class="course-meta">Offline Center Batches &bull; Beginner Friendly &bull; Certificate Included</span>
      <a
        href="https://wa.me/919571174871?text=${waText}"
        target="_blank"
        rel="noopener"
        class="btn btn-whatsapp"
      >
        Book Free Demo for ${course.title} &rarr;
      </a>
    </div>
  `;

  modalOverlay.classList.add("open");
  modalOverlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeCourseModal() {
  if (!modalOverlay) return;
  modalOverlay.classList.remove("open");
  modalOverlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

coursesGrid?.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-syllabus");
  if (btn) openCourseModal(btn.dataset.courseId);
});

document.querySelectorAll("[data-open-course]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    openCourseModal(link.dataset.openCourse);
  });
});

modalCloseBtn?.addEventListener("click", closeCourseModal);

modalOverlay?.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeCourseModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCourseModal();
});

/* ==================== AGE HELPER (DPDP <18 CHECK) ==================== */
function calculateAge(dobStr) {
  if (!dobStr) return null;
  const dob = new Date(dobStr);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
  return age;
}

/* ==================== DPDP-COMPLIANT DEMO BOOKING FORM ==================== */
const demoForm = document.getElementById("demoForm");
const formFeedback = document.getElementById("formFeedback");
const studentDobInput = document.getElementById("studentDob");
const demoParentFields = document.getElementById("demoParentFields");
const demoParentName = document.getElementById("demoParentName");
const demoParentPhone = document.getElementById("demoParentPhone");

studentDobInput?.addEventListener("change", () => {
  const age = calculateAge(studentDobInput.value);
  const isMinor = age !== null && age < 18;
  demoParentFields?.classList.toggle("hidden", !isMinor);
  if (demoParentName) demoParentName.required = isMinor;
  if (demoParentPhone) demoParentPhone.required = isMinor;
});

demoForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const phone = document.getElementById("studentPhone").value.trim();
  const dob = studentDobInput.value;
  const course = document.getElementById("courseSelect").value;
  const timing = document.getElementById("batchTiming").value;
  const consent = document.getElementById("demoConsent").checked;
  const age = calculateAge(dob);
  const isMinor = age !== null && age < 18;
  const parentName = demoParentName?.value.trim() || "";
  const parentPhone = demoParentPhone?.value.trim() || "";

  if (!name || !phone || !dob || !course || !consent) {
    formFeedback.style.color = "#f87171";
    formFeedback.textContent = "Please fill all required fields and tick the consent checkbox.";
    return;
  }

  if (isMinor && (!parentName || parentPhone.length < 10)) {
    formFeedback.style.color = "#f87171";
    formFeedback.textContent = "Under-18 students must provide Parent / Guardian name and phone number.";
    return;
  }

  const submitBtn = document.getElementById("demoSubmitBtn");
  if (submitBtn) submitBtn.disabled = true;
  formFeedback.style.color = "#38bdf8";
  formFeedback.textContent = "Saving your demo request securely...";

  try {
    await fetch("/api/demo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_name: name,
        phone,
        dob,
        is_minor: isMinor,
        parent_name: isMinor ? parentName : null,
        parent_phone: isMinor ? parentPhone : null,
        course,
        batch_timing: timing,
        consent_given: true
      })
    });
  } catch (_) {
    // WhatsApp redirect still proceeds smoothly if offline/local testing
  }

  const message =
    `Hello Code & Data Academy!%0A` +
    `I want to book a Free Demo Class (Offline Center).%0A%0A` +
    `*Name:* ${encodeURIComponent(name)}%0A` +
    `*Phone:* ${encodeURIComponent(phone)}%0A` +
    `*Course:* ${encodeURIComponent(course)}%0A` +
    `*Preferred Timing:* ${encodeURIComponent(timing)}` +
    (isMinor ? `%0A*Parent/Guardian:* ${encodeURIComponent(parentName)} (${encodeURIComponent(parentPhone)})` : "");

  formFeedback.style.color = "#4ade80";
  formFeedback.textContent = "Demo request saved! Opening WhatsApp for quick confirmation...";
  window.open(`https://wa.me/919571174871?text=${message}`, "_blank", "noopener");
  demoForm.reset();
  demoParentFields?.classList.add("hidden");
  if (submitBtn) submitBtn.disabled = false;
});

/* ==================== DPDP DATA RIGHTS & GRIEVANCE FORM ==================== */
const dataRequestForm = document.getElementById("dataRequestForm");
const dataRequestFeedback = document.getElementById("dataRequestFeedback");

dataRequestForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    requester_name: document.getElementById("reqName").value.trim(),
    phone: document.getElementById("reqPhone").value.trim(),
    email: document.getElementById("reqEmail").value.trim(),
    student_id_code: document.getElementById("reqStudentId").value.trim() || null,
    request_type: document.getElementById("reqType").value,
    details: document.getElementById("reqDetails").value.trim()
  };

  dataRequestFeedback.style.color = "#38bdf8";
  dataRequestFeedback.textContent = "Submitting your request...";

  try {
    const res = await fetch("/api/data-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Request failed.");
    dataRequestFeedback.style.color = "#4ade80";
    dataRequestFeedback.textContent = "Request received! Our Grievance Officer will respond within 7 working days.";
    dataRequestForm.reset();
  } catch (err) {
    dataRequestFeedback.style.color = "#f87171";
    dataRequestFeedback.textContent = err.message || "Could not submit request. Please contact us via phone/email.";
  }
});

/* ==================== SCROLL REVEAL ANIMATION ==================== */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}
