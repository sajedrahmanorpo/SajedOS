"use strict";
/* SajedOS — standalone dashboard.
   Amar shob page, kaj ar decision — ek jaygay.
   No backend: data lives in this browser's localStorage, seeded from
   Sajed's page snapshot of 21 Dec 2026. Chat/instructions save local
   tasks only — no external agent or account is executed from here. */

const STORE_KEY = "sajedos-v1";
const PROJECTS = ["All Pages", "Portfolio", "RONG Winter '26", "Dr. Sweetener", "CadetCheck BD", "InterviewAI", "joBEE", "Sajed's Studio", "GitHub Profile"];

const PATHS = {
  briefcase: '<rect x="3" y="8" width="18" height="12" rx="2" /><path d="M9 8V6a3 3 0 0 1 6 0v2M3 13h18" />',
  shirt: '<path d="M8 4 3 8l3 3 2-1v10h8V10l2 1 3-3-5-4a4 4 0 0 1-8 0Z" />',
  heart: '<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9Z" />',
  shield: '<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3Z" /><path d="m9 12 2 2 4-4" />',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" />',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" />',
  branch: '<circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><circle cx="18" cy="8" r="2.5" /><path d="M6 8.5v7M18 10.5c0 4-6 3-9 5" />',
  megaphone: '<path d="M4 11v3l4 1 11 5V5L8 10H4v1ZM8 15v4a2 2 0 0 0 4 0v-3" />',
  gear: '<circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.5 5.5l2 2M16.5 16.5l2 2M18.5 5.5l-2 2M7.5 16.5l-2 2" />',
  target: '<circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" />',
  search: '<circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />',
  check: '<path d="m4 12 5 5L20 6" />',
  clock: '<circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />',
  alert: '<path d="M12 4 2.5 20h19L12 4Z" /><path d="M12 10v4M12 17.5v.5" />',
  x: '<path d="M6 6l12 12M18 6L6 18" />',
  chat: '<path d="M4 5h16v11H9l-5 4V5Z" />',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.5M4 12h.5M4 18h.5" />',
  chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" />',
  download: '<path d="M12 4v11m0 0 4-4m-4 4-4-4M4 20h16" />',
  pause: '<path d="M9 5v14M15 5v14" />',
  play: '<path d="M7 5l12 7-12 7V5Z" />',
  home: '<path d="m4 11 8-7 8 7v9H4v-9ZM10 20v-6h4v6" />',
  users: '<circle cx="9" cy="8" r="3.5" /><path d="M3 20c1-3.5 3.5-5 6-5s5 1.5 6 5M16 5a3.5 3.5 0 0 1 0 7M18 15c1.8.6 3 2.2 3.5 5" />',
  scale: '<path d="M12 4v16M6 20h12M12 6H5m7 0h7M5 6l-2.5 6a3.5 3.5 0 0 0 5 0L5 6Zm14 0-2.5 6a3.5 3.5 0 0 0 5 0L19 6Z" />',
  activity: '<path d="M3 12h4l2.5-6 4 12L16 12h5" />',
  more: '<path d="M5 12h.5M12 12h.5M19 12h.5" />',
  external: '<path d="M14 4h6v6M20 4 11 13M9 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-4" />',
  flag: '<path d="M5 21V4m0 1h12l-2.5 3.5L17 12H5" />',
};

function icon(name, size) {
  const s = size || 20;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (PATHS[name] || PATHS.briefcase) + "</svg>";
}

function brandMark(size) {
  const s = size || 34;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 40 40" aria-hidden="true">' +
    '<rect x="2" y="2" width="36" height="36" rx="10" fill="#edf5ef" />' +
    '<circle cx="20" cy="20" r="9" fill="none" stroke="#063f3e" stroke-width="2.4" />' +
    '<circle cx="20" cy="20" r="3" fill="#063f3e" />' +
    '<path d="M20 6v5M20 29v5M6 20h5M29 20h5" stroke="#063f3e" stroke-width="2.4" stroke-linecap="round" /></svg>';
}

/* ---------- Seed: Sajed's 8 actual pages (snapshot, 21 Dec 2026) ---------- */
const RECORDED = "2026-12-21";
const at = (date) => new Date(date + "T12:00:00+06:00").toISOString();

const SEED_PAGES = [
  { slug: "portfolio", name: "Portfolio", icon: "briefcase", status: "active", pageStatus: "Live",
    link: "https://sajed-9qz.pages.dev", role: "Portfolio page",
    contents: "“open for work” note, Asia/Dhaka time onujayi sky, 4ta curated project (QuizMaster, UCL Match Predictor, GitHub Profile Finder CLI, Tic-Tac-Toe), GitHub theke auto-updated project list.",
    tasks: [
      { title: "Portfolio live kora", status: "done" },
      { title: "GitHub theke auto-updated project list live kora", status: "done", completed: "2026-12-14" },
      { title: "Share preview (Open Graph image) add kora baki — link share korle khali preview ashe", status: "todo" },
    ] },
  { slug: "rong", name: "RONG Winter '26", icon: "shirt", status: "active", pageStatus: "Live",
    link: "https://rong-winter-26.vercel.app/", role: "Bangladeshi fashion store",
    contents: "Bangladeshi fashion store — complete look ৳4,410, ৳5,000-er upore free shipping, na hole ৳120.",
    tasks: [
      { title: "Public version live kora", status: "done" },
      { title: "Sample “Verified buyer” review real review diye bodlano/confirm kora baki", status: "todo" },
      { title: "Delivery 2–4 din ar 3 din exchange lekha RONG-er ashol policy kina confirm baki", status: "todo" },
      { title: "Footer social icon-er jonno Sajed-er Instagram/Facebook link baki", status: "todo" },
    ] },
  { slug: "dr-sweetener", name: "Dr. Sweetener", icon: "heart", status: "active", pageStatus: "Live",
    link: "https://family-sugar-care.vercel.app/", role: "Bangla family diabetes-care site + app",
    contents: "Motto “বাবা-মায়ের সুগার, পরিবারের নজরে”, বাংলা|English switch, Android APK download, QR code.",
    tasks: [
      { title: "Site live kora", status: "done" },
      { title: "Android APK live kora", status: "done", completed: "2026-12-15" },
      { title: "Share preview deploy kora baki — image ready, Sajed-er haa baki", status: "todo" },
    ] },
  { slug: "cadetcheck-bd", name: "CadetCheck BD", icon: "shield", status: "active", pageStatus: "Live",
    link: "https://cadetcheck-bd.vercel.app/", role: "ISSB eligibility checker",
    contents: "Ek form-e Army, Navy, Air Force eligibility verdict, official apply link, unofficial disclaimer. Navy deadline 7 Jan 2027, Air Force deadline 6 Apr 2027.",
    tasks: [
      { title: "Site live kora", status: "done", completed: "2026-12-17" },
      { title: "GitHub-e push kora", status: "done" },
      { title: "Official criteria abar re-check kora baki", status: "todo" },
      { title: "Repo About description/website bosano baki", status: "todo" },
    ] },
  { slug: "interviewai", name: "InterviewAI", icon: "mic", status: "active", pageStatus: "Live",
    link: "https://interviewai-iota-vert.vercel.app/", role: "AI mock-interview platform",
    contents: "6ta role, voice/typing interview room, per-answer feedback, final report, adaptive difficulty ar live coaching.",
    tasks: [
      { title: "Site live kora", status: "done", completed: "2026-12-20" },
      { title: "GitHub repo mockInterviewPractice-e push kora", status: "done", completed: "2026-12-20" },
      { title: "Real mic ar speech playback test baki", status: "todo" },
      { title: "Nijer AI (Gemini) key diye live test baki", status: "todo" },
      { title: "Repo About description/website/topics bosano baki", status: "todo" },
    ] },
  { slug: "jobee", name: "joBEE", icon: "mail", status: "active", pageStatus: "Repo",
    link: "https://github.com/sajedrahmanorpo/joBEE_theJobFinder", role: "Live page nai — Sunday mail bot",
    contents: "Live page nai — Sunday mail bot. Proti Sunday verified IT govt-job circular-er Bangla mail, eligibility label shoho.",
    tasks: [
      { title: "Weekly Sunday schedule sajano", status: "done" },
      { title: "20 Dec 2026 digest sajano", status: "done", completed: "2026-12-20" },
      { title: "20 Dec-er Sunday mail pathano hoyni", status: "todo" },
      { title: "GitHub Actions backup test run baki — workflow paste + secrets baki", status: "todo" },
    ] },
  { slug: "sajeds-studio", name: "Sajed's Studio", icon: "megaphone", status: "paused", pageStatus: "Showcase",
    link: "https://github.com/sajedrahmanorpo/socialMediaManager", role: "Showcase only — Sajed nije use korbe na",
    contents: "Showcase only — Sajed nije use korbe na. Facebook/Instagram/YouTube Shorts/TikTok posting, scheduling, analytics — simulated, real account connected na.",
    tasks: [
      { title: "Showcase banano ar GitHub-e push kora", status: "done", completed: "2026-12-11" },
    ] },
  { slug: "github-profile", name: "GitHub Profile", icon: "branch", status: "active", pageStatus: "Live",
    link: "https://github.com/sajedrahmanorpo", role: "GitHub profile page",
    contents: "Profile README (auto-generated data-story image, name/role/skills/portfolio/email), project repo gulo chhoto centred logo shoho README.",
    tasks: [
      { title: "Profile README sajano", status: "done" },
      { title: "8ta repo-te short description bosano", status: "done", completed: "2026-12-15" },
      { title: "familySugarCare repo-r description ekhono khali", status: "todo" },
      { title: "Profile image-er “JS / 5%” label-er permanent workflow file paste kora baki", status: "todo" },
      { title: "githubProfileFinder, uclMatchPredictor, quizMaster-er ready fix push korar go-ahead baki", status: "todo" },
    ] },
];

const SEED_DECISIONS = [
  { title: "Share-preview image konta hobe?", project: "Portfolio",
    detail: "Link share korle khali preview ashe. Kon chobi diye Open Graph preview banabo, Sajed-er choice baki." },
  { title: "Real review ar policy confirm", project: "RONG Winter '26",
    detail: "Live site-e sample “Verified buyer” review ache — real review diye bodlate/confirm korte hobe. Delivery 2–4 din ar 3 din exchange lekha ta RONG-er ashol policy kinao confirm baki." },
  { title: "Share preview deploy korbo kina?", project: "Dr. Sweetener",
    detail: "Share preview image ready ache, deploy kora baki — Sajed-er haa pele deploy hobe." },
];

const SEED_ACTIVITY = [
  { text: "Sajed's Studio showcase banano holo ar GitHub-e push holo", created: "2026-12-11" },
  { text: "Portfolio-te GitHub theke auto-updated project list live holo", created: "2026-12-14" },
  { text: "Dr. Sweetener Android APK live holo", created: "2026-12-15" },
  { text: "GitHub-er 8ta repo-te short description bosano holo", created: "2026-12-15" },
  { text: "CadetCheck BD live holo — Army, Navy, Air Force verdict ek form-e", created: "2026-12-17" },
  { text: "InterviewAI live holo ar GitHub repo mockInterviewPractice-e push holo", created: "2026-12-20" },
  { text: "joBEE-r 20 Dec Sunday digest sajano holo", created: "2026-12-20" },
  { text: "SajedOS data correction: ekhn shudhu Sajed-er 8ta page onujayi sajano, hudai data bad", created: "2026-12-21" },
];

function seedState() {
  let taskId = 0;
  const experts = [];
  const tasks = [];
  SEED_PAGES.forEach((p, i) => {
    experts.push({
      id: i + 1, slug: p.slug, name: p.name, project: p.name, role: p.role,
      responsibilities: p.contents, status: p.status, pageStatus: p.pageStatus,
      link: p.link, icon: p.icon,
    });
    p.tasks.forEach((t) => {
      taskId += 1;
      tasks.push({
        id: taskId, expertId: i + 1, title: t.title, priority: "normal", status: t.status,
        dueDate: null, source: "seed", createdAt: at(RECORDED),
        completedAt: t.completed ? at(t.completed) : null,
      });
    });
  });
  return {
    experts,
    tasks,
    decisions: SEED_DECISIONS.map((d, i) => ({
      id: i + 1, title: d.title, detail: d.detail, project: d.project,
      status: "pending", note: null, createdAt: at(RECORDED),
    })),
    activity: SEED_ACTIVITY.map((a, i) => ({ id: i + 1, text: a.text, kind: "milestone", createdAt: at(a.created) })),
    messages: [],
    settings: { displayName: "Sajed", lang: "mix" },
    nextId: 1000,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.experts) || !Array.isArray(parsed.tasks) ||
        !Array.isArray(parsed.decisions) || !Array.isArray(parsed.activity) ||
        !Array.isArray(parsed.messages) || !parsed.settings) return seedState();
    if (typeof parsed.nextId !== "number") parsed.nextId = 1000;
    return parsed;
  } catch (e) {
    return seedState();
  }
}

let state = loadState();
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage full/blocked: app still works for this visit */ }
}
save();

/* ---------- UI state ---------- */
const ui = {
  view: "team", project: "All Pages", statusFilter: "all", search: "",
  drawer: null, instructionFor: null, toast: "", toastTimer: null,
  cmdOpen: false, cmdQ: "", cmdIndex: 0, collapsed: false, moreOpen: false,
  boardQ: "", boardExpert: "all", boardPriority: "all", dragId: null,
  confirmReset: false, instructionError: "", chatError: "", quickError: "",
  decisionError: "",
};

/* ---------- Helpers ---------- */
const esc = (s) => String(s == null ? "" : s)
  .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const L = (mix, en) => (state.settings.lang === "en" ? en : mix);
const fmtDate = (iso) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Dhaka" }).format(new Date(iso));
const fmtDay = (iso) => new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Dhaka" }).format(new Date(iso));
const todayLabel = () => new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Dhaka" }).format(new Date());

function dueState(t) {
  if (!t.dueDate || t.status === "done") return null;
  const diff = new Date(t.dueDate + "T23:59:59+06:00").getTime() - Date.now();
  if (diff < 0) return "overdue";
  if (diff < 7 * 864e5) return "soon";
  return null;
}
const waitingDays = (iso) => Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 864e5));
const expertById = (id) => state.experts.find((e) => e.id === id);

function enrich(e) {
  const mine = state.tasks.filter((t) => t.expertId === e.id);
  const done = mine.filter((t) => t.status === "done").length;
  const openTasks = mine.filter((t) => t.status !== "done").sort((a, b) =>
    ((a.status === "doing" ? 0 : 1) - (b.status === "doing" ? 0 : 1)) ||
    ((a.source === "seed" ? 1 : 0) - (b.source === "seed" ? 1 : 0)) ||
    (a.source === "seed" && b.source === "seed" ? a.id - b.id : new Date(b.createdAt) - new Date(a.createdAt)));
  return Object.assign({}, e, {
    total: mine.length, done, open: mine.length - done,
    percent: mine.length ? Math.round((done / mine.length) * 100) : null,
    currentTask: openTasks.length ? openTasks[0].title : null,
  });
}
const experts = () => state.experts.map(enrich);
const openTasksAll = () => state.tasks.filter((t) => t.status !== "done");
const pendingDecisions = () => state.decisions.filter((d) => d.status === "pending");

function log(text, kind) {
  state.activity.push({ id: state.nextId++, text, kind: kind || "action", createdAt: new Date().toISOString() });
}
function showToast(msg) {
  ui.toast = msg;
  if (ui.toastTimer) clearTimeout(ui.toastTimer);
  ui.toastTimer = setTimeout(() => { ui.toast = ""; render(); }, 3400);
}

/* ---------- Shared pieces ---------- */
function emptyState(title, body, actionLabel, action) {
  return '<div class="empty card-shadow-soft"><h3>' + esc(title) + "</h3><p>" + esc(body) + "</p>" +
    (actionLabel ? '<button type="button" class="btn btn-primary" data-action="' + action + '">' + esc(actionLabel) + "</button>" : "") + "</div>";
}

function taskRow(t, showExpert) {
  const due = dueState(t);
  const e = expertById(t.expertId);
  let actions = "";
  if (t.status !== "done") {
    if (t.status === "todo") actions += '<button type="button" class="btn btn-outline btn-sm" data-action="task-status" data-id="' + t.id + '" data-status="doing" aria-label="Start task: ' + esc(t.title) + '">' + icon("play", 12) + " Doing</button>";
    actions += '<button type="button" class="btn btn-primary btn-sm" data-action="task-status" data-id="' + t.id + '" data-status="done" aria-label="Mark done: ' + esc(t.title) + '">' + icon("check", 12) + " Done</button>";
  } else {
    actions += '<button type="button" class="btn btn-outline btn-sm" data-action="task-status" data-id="' + t.id + '" data-status="todo" aria-label="Reopen task: ' + esc(t.title) + '">Reopen</button>';
  }
  actions += '<button type="button" class="delete-btn" data-action="task-delete" data-id="' + t.id + '" aria-label="Delete task: ' + esc(t.title) + '">Delete</button>';
  return '<div class="task-card card-shadow-soft' + (due === "overdue" ? " overdue" : "") + '">' +
    '<p class="task-title' + (t.status === "done" ? " done" : "") + '">' + esc(t.title) + "</p>" +
    '<p class="task-meta">' +
      (showExpert && e ? "<span>" + esc(e.name) + "</span>" : "") +
      '<span class="chip">' + esc(t.priority) + " priority</span>" +
      (t.dueDate ? '<span class="due-chip' + (due ? " hot" : "") + '">' + (due === "overdue" ? icon("alert", 12) : "") + icon("clock", 12) +
        (due === "overdue" ? "Overdue · " : due === "soon" ? "Due soon · " : "") + fmtDate(t.dueDate + "T12:00:00+06:00") + "</span>" : "") +
    "</p>" +
    '<div class="task-actions">' + actions + "</div></div>";
}

function expertCard(e) {
  const progress = e.percent === null
    ? '<p class="block-text dim" style="font-size:13px;font-weight:600">No work record</p>'
    : '<p class="progress-line"><span class="dim" style="font-weight:600">' + e.done + "/" + e.total + ' recorded tasks done</span><span class="pct">' + e.percent + '%</span></p>' +
      '<div class="progress" role="progressbar" aria-valuenow="' + e.percent + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + esc(e.name) + ' recorded tasks completed"><div class="progress-fill" style="width:' + e.percent + '%"></div></div>' +
      '<p class="progress-sub">' + e.done + " done · " + e.open + " open</p>";
  return '<article class="card card-shadow">' +
    '<div class="card-head"><span class="icon-tile">' + icon(e.icon, 22) + "</span>" +
      '<div class="card-head-main"><h2 class="card-name">' + esc(e.name) + "</h2>" +
      '<p class="status-line"><span class="status-dot' + (e.status === "active" ? "" : " paused") + '" aria-hidden="true"></span>' +
      (e.status === "active" ? "Active" : "Paused") + '<span class="chip">' + esc(e.pageStatus) + "</span></p></div></div>" +
    (e.link ? '<a class="page-link" href="' + esc(e.link) + '" target="_blank" rel="noreferrer" aria-label="Open ' + esc(e.name) + (e.pageStatus === "Live" ? " live link" : " repo link") + '">' + icon("external", 14) + " " + esc(e.link.replace("https://", "")) + "</a>" : "") +
    '<div class="card-block"><p class="block-label">Page-e ki ache</p><p class="block-text dim">' + esc(e.responsibilities) + "</p></div>" +
    '<div class="card-block"><p class="block-label">Current open item</p><p class="block-text strong' + (e.currentTask ? "" : " dim") + '">' + esc(e.currentTask || "No pending task on record") + "</p></div>" +
    '<div class="progress-wrap">' + progress + "</div>" +
    '<div class="card-actions">' +
      '<div class="btn-row">' +
        '<button type="button" class="btn btn-primary btn-grow" data-action="instruction-open" data-id="' + e.id + '" aria-label="Give instruction to ' + esc(e.name) + '">' + icon("target", 16) + " Give instruction</button>" +
        '<button type="button" class="btn btn-soft" data-action="drawer-open" data-id="' + e.id + '" data-tab="tasks" aria-label="Tasks of ' + esc(e.name) + '">' + icon("list", 16) + " Tasks</button>" +
      "</div>" +
      '<div class="btn-row">' +
        '<button type="button" class="btn btn-outline" data-action="drawer-open" data-id="' + e.id + '" data-tab="overview" aria-label="Details of ' + esc(e.name) + '">Details</button>' +
        '<button type="button" class="btn btn-outline" data-action="drawer-open" data-id="' + e.id + '" data-tab="chat" aria-label="Chat with ' + esc(e.name) + '">' + icon("chat", 15) + " Chat</button>" +
      "</div>" +
    "</div></article>";
}

/* ---------- Views ---------- */
function teamView() {
  const all = experts();
  const q = ui.search.trim().toLowerCase();
  const filtered = all.filter((e) =>
    (ui.project === "All Pages" || e.project === ui.project) &&
    (ui.statusFilter === "all" || e.status === ui.statusFilter) &&
    (e.name + " " + e.project + " " + e.role + " " + (e.currentTask || "")).toLowerCase().includes(q));
  const tiles = [
    { icon: "users", label: L("Mot page", "Total pages"), value: all.length, action: "overview-pages" },
    { icon: "external", label: L("Live page", "Live pages"), value: all.filter((e) => e.pageStatus === "Live").length, action: "go", view: "status" },
    { icon: "list", label: L("Khola task", "Open tasks"), value: openTasksAll().length, action: "go", view: "board" },
    { icon: "scale", label: L("Decision baki", "Decisions waiting"), value: pendingDecisions().length, action: "go", view: "decisions" },
    { icon: "check", label: L("Recorded done", "Recorded done"), value: state.tasks.filter((t) => t.status === "done").length, action: "go", view: "reports" },
  ];
  let html = '<div class="page-heading"><h1>SajedOS</h1><p>Amar shob page, kaj ar decision — ek jaygay.</p></div>';
  html += '<section class="overview panel-petrol panel-shadow" aria-label="Overview"><div class="overview-grid">' +
    tiles.map((t, i) => '<button type="button" class="overview-tile' + (i === tiles.length - 1 ? " wide" : "") + '" data-action="' + t.action + '"' +
      (t.view ? ' data-view="' + t.view + '"' : "") + ' aria-label="' + esc(t.label) + ": " + t.value + '. Open.">' +
      '<span class="overview-label"><span class="overview-icon">' + icon(t.icon, 15) + "</span>" + esc(t.label) + "</span>" +
      '<span class="overview-value">' + t.value + "</span></button>").join("") +
    "</div></section>";
  html += '<div class="toolbar">' +
    '<label class="search-box card-shadow-soft">' + icon("search", 17) +
      '<input id="team-search" aria-label="Search pages" value="' + esc(ui.search) + '" placeholder="' + esc(L("Page khujo — naam ba kaj diye…", "Search pages by name or task…")) + '" />' +
      (ui.search ? '<button type="button" class="clear-btn" data-action="search-clear" aria-label="Clear search">' + icon("x", 16) + "</button>" : "") +
    "</label>" +
    '<div class="seg" role="group" aria-label="Status filter">' +
      ["all", "active", "paused"].map((s) => '<button type="button" class="seg-btn' + (ui.statusFilter === s ? " active" : "") +
        '" data-action="status-filter" data-value="' + s + '" aria-pressed="' + (ui.statusFilter === s) + '" aria-label="Show ' + s + ' pages">' +
        (s === "all" ? L("Shobai", "All") : s === "active" ? "Active" : "Paused") + "</button>").join("") +
    "</div></div>";
  html += '<p class="count-line">' + filtered.length + " / " + all.length + " page" + (ui.project !== "All Pages" ? " · " + esc(ui.project) : "") + "</p>";
  html += filtered.length === 0
    ? emptyState(L("Ei filter-e kono page nai.", "No pages match this filter."),
        L("Search ba page filter bodle dekho.", "Try a different search or page filter."),
        L("Filter clear koro", "Clear filters"), "filters-clear")
    : '<div class="card-grid">' + filtered.map(expertCard).join("") + "</div>";
  return html;
}

function chiefView() {
  const all = experts();
  const open = openTasksAll();
  const pending = pendingDecisions();
  const dueSoon = open.filter((t) => dueState(t));
  const pagesWithOpen = all.filter((e) => e.open > 0);
  let html = '<div class="stack">';
  html += '<section class="panel-petrol-card panel-petrol panel-shadow">' +
    '<p class="kicker">SajedOS · Amar shob page, kaj ar decision — ek jaygay.</p>' +
    '<h2 class="hero-title">Assalamu alaikum, ' + esc(state.settings.displayName) + ".</h2>" +
    '<p class="hero-sub">Tomar ' + all.length + "ta page-er moddhe " + all.filter((e) => e.pageStatus === "Live").length +
      "ta live, " + open.length + "ta recorded kaj khola, ar " + pending.length + "ta decision tomar jonno opekkha korche.</p>" +
    '<div class="quick-row">' +
      '<label class="sr-only" for="quick-expert">Page bachai koro</label>' +
      '<select id="quick-expert">' + all.map((e) => '<option value="' + e.id + '">' + esc(e.name) + "</option>").join("") + "</select>" +
      '<label class="sr-only" for="quick-text">Quick instruction</label>' +
      '<input id="quick-text" maxlength="240" placeholder="Quick instruction likho…" />' +
      '<button type="button" class="btn btn-cream" data-action="quick-instruction">Instruction dao</button>' +
    "</div>" +
    (ui.quickError ? '<p class="error-text" role="alert">' + esc(ui.quickError) + "</p>" : "") +
    "</section>";

  html += '<section class="panel card-shadow" aria-label="Attention dorkar">' +
    '<h3 class="attention-title">' + icon("alert", 19) + " Attention dorkar</h3>" +
    '<div class="stack-sm" style="margin-top:12px">';
  dueSoon.forEach((t) => {
    const e = expertById(t.expertId);
    html += '<button type="button" class="list-row' + (dueState(t) === "overdue" ? " strong-border" : "") + '" data-action="drawer-open" data-id="' + t.expertId + '" data-tab="overview" aria-label="Open page for task: ' + esc(t.title) + '">' +
      icon("clock", 17) + '<span class="grow"><span class="title">' + esc(t.title) + '</span><span class="sub">' +
      esc(e ? e.name : "") + " · " + (dueState(t) === "overdue" ? "Overdue" : "Deadline kachhe") + " · " +
      (t.dueDate ? fmtDate(t.dueDate + "T12:00:00+06:00") : "") + "</span></span></button>";
  });
  pending.slice(0, 3).forEach((d) => {
    html += '<button type="button" class="list-row" data-action="go" data-view="decisions" aria-label="Open decision: ' + esc(d.title) + '">' +
      icon("scale", 17) + '<span class="grow"><span class="title">' + esc(d.title) + '</span><span class="sub">' +
      esc(d.project) + " · " + waitingDays(d.createdAt) + " din dhore opekkha</span></span></button>";
  });
  if (open.length > 0) {
    html += '<button type="button" class="list-row" data-action="go" data-view="board" aria-label="Open task board with all open items">' +
      icon("list", 17) + '<span class="grow"><span class="title">' + open.length + 'ta recorded kaj khola ache</span><span class="sub">' +
      esc(pagesWithOpen.map((e) => e.name).join(", ")) + "</span></span></button>";
  }
  if (dueSoon.length === 0 && pending.length === 0 && open.length === 0) {
    html += '<p class="block-text dim" style="font-weight:600">Shob thik ache — ekhon attention lagbe emon kichu nai.</p>';
  }
  html += "</div></section>";

  html += '<section class="panel card-shadow"><h3 class="section-title">Page onujayi khola kaj</h3><div class="two-col">';
  if (pagesWithOpen.length === 0) html += '<p class="block-text dim" style="font-weight:600">Kono page-e khola kaj nai.</p>';
  pagesWithOpen.forEach((e) => {
    html += '<button type="button" class="list-row" data-action="drawer-open" data-id="' + e.id + '" data-tab="overview" aria-label="Open ' + esc(e.name) + ' details">' +
      icon(e.icon, 18) + '<span class="grow"><span class="title" style="font-weight:800">' + esc(e.name) + '</span><span class="sub truncate">' +
      esc(e.currentTask || "No pending task on record") + '</span></span><span class="open-count">' + e.open + " open</span></button>";
  });
  html += '</div><p class="small-note" style="margin-top:12px">Sajed\'s Studio showcase only, tai paused — okhane khola kaj nai. joBEE-r live page nai, ota Sunday mail bot.</p></section>';
  html += "</div>";
  return html;
}

function boardView() {
  const q = ui.boardQ.trim().toLowerCase();
  const visible = state.tasks.filter((t) => {
    const e = expertById(t.expertId);
    return (ui.project === "All Pages" || (e && e.project === ui.project)) &&
      (ui.boardExpert === "all" || t.expertId === Number(ui.boardExpert)) &&
      (ui.boardPriority === "all" || t.priority === ui.boardPriority) &&
      (t.title + " " + (e ? e.name : "")).toLowerCase().includes(q);
  });
  let html = '<div class="board-toolbar">' +
    '<label class="search-box card-shadow-soft">' + icon("search", 17) +
      '<input id="board-search" aria-label="Search tasks" value="' + esc(ui.boardQ) + '" placeholder="Task khujo…" /></label>' +
    '<label class="sr-only" for="board-expert">Page filter</label>' +
    '<select id="board-expert" class="select-input"><option value="all">Shob page</option>' +
      state.experts.map((e) => '<option value="' + e.id + '"' + (ui.boardExpert === String(e.id) ? " selected" : "") + ">" + esc(e.name) + "</option>").join("") + "</select>" +
    '<label class="sr-only" for="board-priority">Priority filter</label>' +
    '<select id="board-priority" class="select-input">' +
      [["all", "Shob priority"], ["high", "High"], ["normal", "Normal"], ["low", "Low"]]
        .map(([v, l]) => '<option value="' + v + '"' + (ui.boardPriority === v ? " selected" : "") + ">" + l + "</option>").join("") + "</select>" +
    "</div>";
  if (ui.project !== "All Pages") html += '<p class="count-line" style="font-weight:700">Page filter: ' + esc(ui.project) + " (uporer pill theke bodlano jabe)</p>";
  html += '<div class="board">';
  [["todo", "To do"], ["doing", "Doing"], ["done", "Done"]].forEach(([colId, label]) => {
    const items = visible.filter((t) => t.status === colId);
    html += '<section class="board-col card-shadow-soft" data-col="' + colId + '" aria-label="' + label + ' column">' +
      '<h3 class="board-col-head">' + label + '<span class="col-count">' + items.length + "</span></h3>" +
      '<div class="stack-sm">';
    if (items.length === 0) html += '<p class="board-empty">Ekhane kichu nai.</p>';
    items.forEach((t) => {
      const e = expertById(t.expertId);
      html += '<div draggable="true" data-drag-id="' + t.id + '">' + taskRow(t, true) +
        '<button type="button" class="open-expert-link" data-action="drawer-open" data-id="' + t.expertId + '" data-tab="tasks" aria-label="Open ' + esc(e ? e.name : "") + '">' + esc(e ? e.name : "") + " kholo</button></div>";
    });
    html += "</div></section>";
  });
  html += '</div><p class="small-note" style="margin-top:12px">Desktop-e task drag kore column bodlano jabe; phone-e Done / Doing button use koro.</p>';
  return html;
}

function decisionsView() {
  const pending = pendingDecisions();
  const decided = state.decisions.filter((d) => d.status === "decided");
  let html = '<div class="stack"><section><h2 class="section-title">Decision baki (' + pending.length + ')</h2><div class="decision-grid">';
  if (pending.length === 0) html += emptyState("Kono decision baki nai.", "Shob clear. Notun kichu thakle niche add koro.");
  pending.forEach((d) => {
    html += '<article class="decision-card card-shadow">' +
      '<p class="decision-meta"><span class="chip">' + esc(d.project) + '</span>' +
      '<span class="wait-chip">' + icon("clock", 12) + " " + waitingDays(d.createdAt) + " din dhore opekkha</span></p>" +
      '<h3 class="decision-title">' + esc(d.title) + "</h3>" +
      (d.detail ? '<p class="decision-detail">' + esc(d.detail) + "</p>" : "") +
      '<label class="sr-only" for="note-' + d.id + '">Decision note for ' + esc(d.title) + "</label>" +
      '<input id="note-' + d.id + '" class="text-input" maxlength="400" placeholder="Decision ta ek line-e likho (optional)…" style="margin-top:16px" />' +
      '<button type="button" class="btn btn-primary" style="margin-top:12px" data-action="decision-decide" data-id="' + d.id + '" aria-label="Mark decided: ' + esc(d.title) + '">' + icon("check", 16) + " Decision nilam</button>" +
      "</article>";
  });
  html += "</div></section>";
  html += '<section class="panel card-shadow"><h3 class="section-title" style="margin-bottom:0">Notun decision add koro</h3>' +
    '<div class="form-grid">' +
      '<label class="sr-only" for="new-decision-title">Decision title</label>' +
      '<input id="new-decision-title" class="text-input" maxlength="200" placeholder="Ki decision nite hobe?" />' +
      '<label class="sr-only" for="new-decision-project">Decision project</label>' +
      '<select id="new-decision-project" class="select-input">' +
        PROJECTS.slice(1).map((p) => '<option value="' + esc(p) + '">' + esc(p) + "</option>").join("") + "</select>" +
    "</div>" +
    '<label class="sr-only" for="new-decision-detail">Decision detail</label>' +
    '<textarea id="new-decision-detail" class="text-area" maxlength="600" rows="2" placeholder="Details — keno decision ta dorkar, option ki ki…" style="margin-top:10px"></textarea>' +
    (ui.decisionError ? '<p class="error-text" role="alert">' + esc(ui.decisionError) + "</p>" : "") +
    '<button type="button" class="btn btn-primary" style="margin-top:12px" data-action="decision-add">Decision add koro</button></section>';
  if (decided.length > 0) {
    html += '<section><h3 class="section-title">Decision history (' + decided.length + ')</h3><div class="stack-sm">';
    decided.forEach((d) => {
      html += '<article class="history-row card-shadow-soft">' + icon("check", 18) +
        '<div style="flex:1;min-width:0"><p style="font-size:14px;font-weight:800">' + esc(d.title) + "</p>" +
        '<p class="small-note">' + esc(d.project) + (d.note ? " · Note: " + esc(d.note) : "") + "</p></div>" +
        '<button type="button" class="btn btn-outline btn-sm" data-action="decision-reopen" data-id="' + d.id + '" aria-label="Reopen decision: ' + esc(d.title) + '">Reopen</button></article>';
    });
    html += "</div></section>";
  }
  html += "</div>";
  return html;
}

function bar(label, value, max, suffix) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return '<div class="bar-row"><p class="bar-line"><span class="bar-label">' + esc(label) + '</span><span class="bar-value">' + esc(suffix) +
    '</span></p><div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div></div>';
}

function reportsView() {
  const all = experts();
  const byProject = PROJECTS.slice(1).map((p) => {
    const tasks = state.tasks.filter((t) => { const e = expertById(t.expertId); return e && e.project === p; });
    return { p, total: tasks.length, open: tasks.filter((t) => t.status !== "done").length, done: tasks.filter((t) => t.status === "done").length };
  }).filter((x) => x.total > 0);
  const maxOpen = Math.max.apply(null, byProject.map((y) => y.open).concat([1]));
  let html = '<div class="stack"><p class="block-text dim" style="font-weight:600">Shob number page gulo-r recorded task theke hisab kora — banano percentage nai.</p>' +
    '<div class="report-grid">';
  html += '<section class="panel card-shadow"><h3 class="section-title">Page onujayi recorded task</h3>' +
    all.slice().sort((a, b) => (b.percent == null ? -1 : b.percent) - (a.percent == null ? -1 : a.percent))
      .map((e) => bar(e.name, e.percent || 0, 100, e.percent === null ? "No record" : e.percent + "% · " + e.done + "/" + e.total)).join("") +
    "</section>";
  html += '<div class="stack"><section class="panel card-shadow"><h3 class="section-title">Page onujayi khola kaj</h3>' +
    byProject.map((x) => bar(x.p, x.open, maxOpen, x.open + " open · " + x.done + " done")).join("") + "</section>";
  html += '<section class="panel-petrol-card panel-petrol panel-shadow"><h3 class="section-title" style="margin-bottom:0">Mot chobi</h3>' +
    '<div class="mot-grid">' +
      "<div><p class=\"mot-value\">" + all.filter((e) => e.pageStatus === "Live").length + "/" + all.length + '</p><p class="mot-label">Live page</p></div>' +
      '<div><p class="mot-value">' + openTasksAll().length + '</p><p class="mot-label">Open tasks</p></div>' +
      '<div><p class="mot-value">' + state.tasks.filter((t) => t.status === "done").length + '</p><p class="mot-label">Done total</p></div>' +
    "</div></section></div></div></div>";
  return html;
}

function activityView(milestonesOnly) {
  const sorted = state.activity.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt) || b.id - a.id);
  const items = milestonesOnly ? sorted.filter((a) => a.kind === "milestone") : sorted;
  const groups = new Map();
  items.forEach((a) => {
    const key = fmtDay(a.createdAt);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(a);
  });
  let html = '<div class="narrow"><h2 class="section-title" style="margin-bottom:4px">' + (milestonesOnly ? "Project updates" : "Activity timeline") + "</h2>" +
    '<p class="block-text dim" style="margin-bottom:20px">' +
    (milestonesOnly ? "Project-er boro milestone gulo, date onujayi." : "SajedOS-e ja ja holo — instruction, task update, decision — shob ekhane.") + "</p>";
  if (items.length === 0) html += emptyState("Ekhono kichu nai.", "Kaj shuru hole ekhane timeline asbe.");
  groups.forEach((list, day) => {
    html += '<section class="timeline-day"><h3>' + esc(day) + '</h3><div class="timeline-list">' +
      list.map((a) => '<div class="timeline-item card-shadow-soft"><p>' + icon(a.kind === "milestone" ? "flag" : "activity", 16) + esc(a.text) + "</p></div>").join("") +
      "</div></section>";
  });
  html += "</div>";
  return html;
}

function statusView() {
  const all = experts();
  let html = '<div class="narrow stack">';
  html += '<section class="panel-petrol-card panel-petrol panel-shadow">' +
    '<p class="healthy-title"><span class="dot" aria-hidden="true"></span> Healthy</p>' +
    '<p class="hero-sub">SajedOS thikmoto cholche — Sajed-er ' + all.length + "ta page, tar moddhe " +
      all.filter((e) => e.pageStatus === "Live").length + "ta live, " + openTasksAll().length + "ta recorded kaj khola ache. " +
      "Bahirer account (Vercel, GitHub, mail) SajedOS-er bhitor connect kora nai, tai ekhane kono live check-er bhongi nai — link gulo niche deya, nije khule verify korte parba.</p></section>";
  html += '<section class="panel card-shadow"><h3 class="section-title">Sajed-er page gulo</h3><div class="stack-sm">';
  all.forEach((e) => {
    html += '<a class="list-row" href="' + esc(e.link || "#") + '" target="_blank" rel="noreferrer" style="text-decoration:none" aria-label="Open ' + esc(e.name) + (e.pageStatus === "Live" ? " live link" : " repo link") + '">' +
      icon(e.icon, 18) + '<span class="grow"><span class="title" style="font-weight:800">' + esc(e.name) + '</span><span class="sub truncate">' +
      esc(e.role) + " · " + esc((e.link || "").replace("https://", "")) + '</span></span><span class="chip">' + esc(e.pageStatus) + "</span>" + icon("external", 16) + "</a>";
  });
  html += '</div><button type="button" class="btn btn-primary" style="margin-top:16px" data-action="go" data-view="team">Team Directory-te phire jao</button></section>';
  html += "</div>";
  return html;
}

function settingsView() {
  const lang = state.settings.lang;
  let html = '<div class="narrow-md stack">';
  html += '<section class="panel card-shadow"><h3 class="section-title" style="margin-bottom:0">Display</h3>' +
    '<label class="field-label" for="settings-name" style="margin-top:16px">Tomar naam</label>' +
    '<input id="settings-name" class="text-input" maxlength="60" value="' + esc(state.settings.displayName) + '" style="margin-top:6px" />' +
    '<p class="field-label" style="margin-top:16px">Label-er bhasha</p>' +
    '<div class="seg" role="group" aria-label="Label language" style="margin-top:6px">' +
      '<button type="button" class="seg-btn' + (lang === "mix" ? " active" : "") + '" data-action="settings-lang" data-value="mix" aria-pressed="' + (lang === "mix") + '" aria-label="Bangla English mix labels">Bangla + English mix</button>' +
      '<button type="button" class="seg-btn' + (lang === "en" ? " active" : "") + '" data-action="settings-lang" data-value="en" aria-pressed="' + (lang === "en") + '" aria-label="English labels">English</button>' +
    "</div>" +
    '<button type="button" class="btn btn-primary" style="margin-top:20px" data-action="settings-save">Save koro</button></section>';
  html += '<section class="panel card-shadow"><h3 class="section-title" style="margin-bottom:0">Export</h3>' +
    '<p class="block-text dim" style="margin-top:4px">Task ar decision nijer kache rekhe dao — JSON ba CSV file-e.</p>' +
    '<div class="btn-row" style="margin-top:12px;flex-wrap:wrap">' +
      '<button type="button" class="btn btn-outline" data-action="export-json" aria-label="Export tasks and decisions as JSON">' + icon("download", 16) + " JSON download</button>" +
      '<button type="button" class="btn btn-outline" data-action="export-csv" aria-label="Export tasks and decisions as CSV">' + icon("download", 16) + " CSV download</button>" +
    "</div></section>";
  html += '<section class="panel card-shadow"><h3 class="section-title" style="margin-bottom:0">Data kothay thake</h3>' +
    '<p class="block-text dim" style="margin-top:4px">Data ta Sajed-er page snapshot (21 Dec 2026) theke shuru hoy, tarpor ei browser-er localStorage-e thake. ' +
    "Kono backend, account ba bahirer agent connect kora nai — chat/instruction shudhu local task banay.</p></section>";
  html += '<section class="reset-panel"><h3 class="section-title" style="margin-bottom:0">Reset</h3>' +
    '<p class="block-text dim" style="margin-top:4px">Shob task, decision ar chat muche SajedOS 8ta page-er dataset-e phire jabe. Export kore rakha na thakle phire pawa jabe na.</p>';
  if (!ui.confirmReset) {
    html += '<button type="button" class="btn btn-outline" style="margin-top:12px" data-action="reset-ask" aria-label="Reset SajedOS to the 8-page dataset">Reset to page data</button>';
  } else {
    html += '<div class="btn-row" style="margin-top:12px;flex-wrap:wrap">' +
      '<button type="button" class="btn btn-primary" data-action="reset-confirm" aria-label="Confirm reset">Haa, reset koro</button>' +
      '<button type="button" class="btn btn-outline" data-action="reset-cancel" aria-label="Cancel reset">Na, thak</button></div>';
  }
  html += "</section></div>";
  return html;
}

/* ---------- Sheets ---------- */
function sheet(title, inner, wide) {
  return '<div class="overlay" data-action="overlay-close" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
    '<div class="sheet panel-shadow' + (wide ? " wide" : "") + '" data-sheet="1">' +
    '<div class="sheet-head"><h2 class="sheet-title">' + esc(title) + "</h2>" +
    '<button type="button" class="close-btn" data-action="sheet-close" aria-label="Close">' + icon("x", 17) + "</button></div>" +
    inner + "</div></div>";
}

function instructionSheet(e) {
  const inner = '<p class="block-text dim" style="margin-bottom:12px">' + esc(e.role) + ". Instruction ta Task Board-e task hoye jabe.</p>" +
    '<label class="field-label" for="instruction-text">Instruction</label>' +
    '<textarea id="instruction-text" class="text-area" rows="3" maxlength="240" placeholder="Ki kaj korte hobe, ek line-e bolo…" style="margin-top:6px;background:var(--surface)"></textarea>' +
    '<p class="char-count"><span id="instruction-count">0</span>/240</p>' +
    '<div class="form-grid-2">' +
      '<div><label class="field-label" for="instruction-priority">Priority</label>' +
      '<select id="instruction-priority" class="select-input" style="width:100%;margin-top:6px"><option value="low">Low</option><option value="normal" selected>Normal</option><option value="high">High</option></select></div>' +
      '<div><label class="field-label" for="instruction-due">Due date (optional)</label>' +
      '<input id="instruction-due" type="date" class="text-input" style="margin-top:6px;background:var(--surface)" /></div>' +
    "</div>" +
    (ui.instructionError ? '<p class="error-box" role="alert">' + esc(ui.instructionError) + "</p>" : "") +
    '<button type="button" class="btn btn-primary" style="width:100%;margin-top:20px" data-action="instruction-submit" data-id="' + e.id + '">Instruction dao — Task Board-e add koro</button>';
  return sheet("Give instruction — " + e.name, inner, false);
}

function drawerSheet(e, tab) {
  const myTasks = state.tasks.filter((t) => t.expertId === e.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt) || b.id - a.id);
  const myMessages = state.messages.filter((m) => m.expertId === e.id);
  const myActivity = state.activity.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt) || b.id - a.id)
    .filter((a) => a.text.includes(e.name) || myTasks.some((t) => a.text.includes(t.title.slice(0, 30))));
  let inner = '<div class="drawer-head"><span class="icon-tile lg">' + icon(e.icon, 24) + "</span>" +
    '<div class="drawer-head-main"><p class="drawer-role">' + esc(e.role) + "</p>" +
    '<p class="drawer-sub"><span class="status-dot' + (e.status === "active" ? "" : " paused") + '" aria-hidden="true"></span>' +
    (e.status === "active" ? "Active" : "Paused") + " · " + esc(e.pageStatus) + " · " + e.done + "/" + e.total +
    " recorded tasks done" + (e.percent !== null ? " · " + e.percent + "%" : "") + "</p></div>" +
    '<button type="button" class="btn btn-outline" data-action="expert-toggle" data-id="' + e.id + '" aria-label="' +
      (e.status === "active" ? "Pause " : "Activate ") + esc(e.name) + '">' +
      icon(e.status === "active" ? "pause" : "play", 14) + " " + (e.status === "active" ? "Pause" : "Active koro") + "</button></div>";
  inner += '<div class="tabs" role="tablist" aria-label="' + esc(e.name) + ' sections">' +
    ["overview", "tasks", "chat", "activity"].map((t) =>
      '<button type="button" role="tab" aria-selected="' + (tab === t) + '" class="tab-btn' + (tab === t ? " active" : "") +
      '" data-action="drawer-tab" data-tab="' + t + '" aria-label="' + t + " tab for " + esc(e.name) + '">' +
      t + (t === "tasks" ? " (" + myTasks.length + ")" : "") + "</button>").join("") + "</div>";

  if (tab === "overview") {
    inner += '<div class="stack">' +
      '<div><h3 style="font-size:14px;font-weight:800">Page-e ki ache</h3><p class="block-text dim" style="line-height:1.65">' + esc(e.responsibilities) + "</p></div>" +
      '<div><h3 style="font-size:14px;font-weight:800">Current open item</h3><p class="block-text">' + esc(e.currentTask || "No pending task on record — notun instruction dao.") + "</p></div>";
    if (e.percent !== null) {
      inner += '<div><p class="progress-line"><span class="dim" style="font-weight:600">' + e.done + "/" + e.total +
        ' recorded tasks done</span><span class="pct">' + e.percent + '%</span></p>' +
        '<div class="progress"><div class="progress-fill" style="width:' + e.percent + '%"></div></div></div>';
    }
    if (e.link) {
      inner += '<a class="drawer-link" href="' + esc(e.link) + '" target="_blank" rel="noreferrer" aria-label="Open ' +
        (e.pageStatus === "Live" ? "live" : "repo") + " link for " + esc(e.name) + '">' + icon("external", 16) + " " + esc(e.link.replace("https://", "")) + "</a>";
    }
    inner += '<button type="button" class="btn btn-primary" style="width:100%" data-action="instruction-open" data-id="' + e.id +
      '" aria-label="Give instruction to ' + esc(e.name) + '">' + icon("target", 16) + " Give instruction</button></div>";
  } else if (tab === "tasks") {
    inner += '<div class="stack-sm">' + (myTasks.length === 0
      ? emptyState("Kono task record nai.", "Instruction dile ekhane task asbe.", "Give instruction", "instruction-open-current")
      : myTasks.map((t) => taskRow(t, false)).join("")) + "</div>";
  } else if (tab === "chat") {
    inner += '<div><div class="chat-list" aria-live="polite">';
    if (myMessages.length === 0) {
      inner += '<p class="chat-empty">Ekhane message likhle seta ' + esc(e.name) +
        "-er local task hoye Task Board-e jabe, ei browser-ei save thakbe. Bahirer kono agent ba account-e kaj hobe na.</p>";
    }
    myMessages.forEach((m) => {
      inner += '<div class="chat-row ' + m.sender + '"><p class="chat-bubble ' + m.sender + '">' + esc(m.text) + "</p></div>";
    });
    inner += '</div><div class="chat-form">' +
      '<label class="sr-only" for="chat-input">Message to ' + esc(e.name) + "</label>" +
      '<input id="chat-input" maxlength="500" placeholder="' + esc(e.name) + '-ke bolo ki korte hobe…" />' +
      '<button type="button" class="btn btn-primary" data-action="chat-send" data-id="' + e.id + '" aria-label="Send message to ' + esc(e.name) + '">Pathao</button></div>' +
      (ui.chatError ? '<p class="error-text" role="alert">' + esc(ui.chatError) + "</p>" : "") + "</div>";
  } else {
    inner += '<div class="stack-sm">' + (myActivity.length === 0
      ? emptyState("Ekhono activity nai.", "Instruction ba task update hole ekhane dekhabe.")
      : myActivity.map((a) => '<p class="activity-mini"><span style="font-weight:700">' + esc(a.text) +
          '</span><span class="when">' + fmtDate(a.createdAt) + "</span></p>").join("")) + "</div>";
  }
  return sheet(e.name, inner, true);
}

function paletteResults() {
  const query = ui.cmdQ.trim().toLowerCase();
  const all = experts();
  const results = [];
  all.filter((e) => !query || (e.name + " " + e.project).toLowerCase().includes(query))
    .forEach((e) => results.push({ icon: e.icon, label: e.name, hint: e.pageStatus + " · " + e.status, action: "cmd-expert", id: e.id }));
  all.filter((e) => query && ("instruction " + e.name).toLowerCase().includes(query))
    .forEach((e) => results.push({ icon: "target", label: "Give instruction — " + e.name, hint: "Notun task", action: "cmd-instruction", id: e.id }));
  state.tasks.filter((t) => query && t.title.toLowerCase().includes(query)).slice(0, 6)
    .forEach((t) => { const e = expertById(t.expertId); results.push({ icon: "list", label: t.title, hint: (e ? e.name : "") + " · " + t.status, action: "cmd-go", view: "board" }); });
  state.decisions.filter((d) => query && d.title.toLowerCase().includes(query))
    .forEach((d) => results.push({ icon: "scale", label: d.title, hint: "Decision · " + d.status, action: "cmd-go", view: "decisions" }));
  ["chief", "team", "board", "decisions", "reports", "activity", "status", "updates", "settings"]
    .filter((v) => query && v.includes(query))
    .forEach((v) => results.push({ icon: "external", label: v.charAt(0).toUpperCase() + v.slice(1), hint: "Page", action: "cmd-go", view: v }));
  return results.slice(0, 12);
}

function commandPalette() {
  const results = paletteResults();
  return '<div class="overlay palette-overlay" data-action="overlay-close" role="dialog" aria-modal="true" aria-label="Command search">' +
    '<div class="palette panel-shadow" data-sheet="1">' +
    '<label class="palette-search">' + icon("search", 18) +
      '<input id="cmd-input" aria-label="Command search input" value="' + esc(ui.cmdQ) + '" placeholder="Page, task, decision ba section khujo…" />' +
      '<button type="button" class="clear-btn" data-action="cmd-close" aria-label="Close search">' + icon("x", 17) + "</button></label>" +
    '<div class="palette-results" role="listbox" aria-label="Search results">' +
      (results.length === 0 ? '<p class="palette-empty">Kichu pawa gelo na — onno word diye try koro.</p>' :
        results.map((r, i) => '<button type="button" role="option" aria-selected="' + (i === ui.cmdIndex) +
          '" class="palette-item' + (i === ui.cmdIndex ? " selected" : "") + '" data-action="' + r.action + '"' +
          (r.id ? ' data-id="' + r.id + '"' : "") + (r.view ? ' data-view="' + r.view + '"' : "") +
          ' data-index="' + i + '" aria-label="' + esc(r.label) + " — " + esc(r.hint) + '">' + icon(r.icon, 17) +
          '<span class="label">' + esc(r.label) + '</span><span class="hint">' + esc(r.hint) + "</span></button>").join("")) +
    '</div><p class="small-note" style="margin-top:8px;padding:0 8px">↑↓ diye bachai, Enter-e kholo, Esc-e bondho.</p>' +
    "</div></div>";
}

/* ---------- Shell ---------- */
const NAV = [
  { id: "chief", label: "Chief of Staff", icon: "home" },
  { id: "team", label: "Team Directory", icon: "users" },
  { id: "board", label: "Task Board", icon: "list" },
  { id: "decisions", label: "Decisions", icon: "scale" },
  { id: "reports", label: "Reports", icon: "chart" },
  { id: "activity", label: "Activity", icon: "activity" },
  { id: "status", label: "Status", icon: "check" },
  { id: "updates", label: "Updates", icon: "megaphone" },
  { id: "settings", label: "Settings", icon: "gear" },
];

function render() {
  const active = document.activeElement;
  const focusId = active && active.id ? active.id : null;
  const selStart = active && typeof active.selectionStart === "number" ? active.selectionStart : null;
  const selEnd = active && typeof active.selectionEnd === "number" ? active.selectionEnd : null;

  const openCount = openTasksAll().length;
  const pendingCount = pendingDecisions().length;
  const badgeFor = (id) => (id === "board" ? openCount : id === "decisions" ? pendingCount : 0);

  let html = '<div class="layout">';
  /* Sidebar */
  html += '<aside class="sidebar panel-petrol' + (ui.collapsed ? " collapsed" : "") + '">' +
    '<div class="brand-row">' + brandMark(34) +
    (ui.collapsed ? "" : '<div style="min-width:0"><p class="brand-name">SajedOS</p><p class="brand-tag">Amar shob page, kaj ar decision — ek jaygay.</p></div>') +
    '</div><nav class="side-nav" aria-label="Main">';
  NAV.forEach((n) => {
    const badge = badgeFor(n.id);
    html += '<button type="button" class="side-link' + (ui.view === n.id ? " active" : "") + '" data-action="go" data-view="' + n.id +
      '" aria-label="' + n.label + '"' + (ui.view === n.id ? ' aria-current="page"' : "") + ">" + icon(n.icon, 19) +
      (ui.collapsed ? "" : '<span class="grow">' + n.label + "</span>" +
        (badge > 0 ? '<span class="badge">' + badge + "</span>" : "") +
        (n.id === "status" ? '<span class="hint-pill"><span class="dot" aria-hidden="true"></span>Healthy</span>' : "")) +
      "</button>";
  });
  html += '</nav><div class="side-foot">' +
    '<button type="button" class="side-search" data-action="cmd-open" aria-label="Search everything (Ctrl K)">' + icon("search", 18) +
      (ui.collapsed ? "" : '<span>Search <span class="dim">Ctrl K</span></span>') + "</button>" +
    '<button type="button" class="collapse-btn" data-action="sidebar-toggle" aria-label="' + (ui.collapsed ? "Expand sidebar" : "Collapse sidebar") + '">' +
      (ui.collapsed ? "»" : "« Sidebar chhoto koro") + "</button></div></aside>";

  /* Main column */
  const viewLabel = (NAV.find((n) => n.id === ui.view) || {}).label || "";
  html += '<div class="main-col"><header class="topbar"><div class="topbar-inner"><div class="topbar-row">' +
    '<span class="mobile-brand">' + brandMark(30) + "</span>" +
    '<p class="topbar-title">' + esc(viewLabel) +
      '<span class="topbar-sub">SajedOS · ' + esc(state.settings.displayName) + "-er " + state.experts.length + "ta page</span></p>" +
    '<button type="button" class="search-btn" data-action="cmd-open" aria-label="Search pages, tasks and decisions">' + icon("search", 16) + '<span class="lbl">Search</span></button>' +
    '<span class="healthy-pill"><span class="dot" aria-hidden="true"></span> Healthy</span>' +
    '</div><div class="filter-row" role="group" aria-label="Page filter">' +
    PROJECTS.map((p) => '<button type="button" class="filter-pill' + (ui.project === p ? " active" : "") +
      '" data-action="project-filter" data-value="' + esc(p) + '" aria-label="Filter by page ' + esc(p) +
      '" aria-pressed="' + (ui.project === p) + '">' + esc(p) + "</button>").join("") +
    "</div></div></header>";

  html += '<main><div class="meta-row"><span class="date-pill card-shadow-soft">' + icon("calendar", 15) + " " + todayLabel() +
    ' · Asia/Dhaka</span><span class="meta-note">' +
    esc(L("Data shudhu Sajed-er page gulo onujayi — prottek card-e page-e ki ache ar real open item.",
          "Data follows Sajed's pages only — each card shows what is on the page and its real open items.")) +
    "</span></div>";

  if (ui.view === "team") html += teamView();
  else if (ui.view === "chief") html += chiefView();
  else if (ui.view === "board") html += boardView();
  else if (ui.view === "decisions") html += decisionsView();
  else if (ui.view === "reports") html += reportsView();
  else if (ui.view === "activity") html += activityView(false);
  else if (ui.view === "updates") html += activityView(true);
  else if (ui.view === "status") html += statusView();
  else if (ui.view === "settings") html += settingsView();
  html += "</main></div></div>";

  /* Phone bottom nav */
  const bottom = [
    { id: "chief", label: "Chief", icon: "home" },
    { id: "team", label: "Team", icon: "users" },
    { id: "board", label: "Tasks", icon: "list", badge: openCount },
    { id: "decisions", label: "Decide", icon: "scale", badge: pendingCount },
  ];
  html += '<nav class="bottom-nav" aria-label="Main"><div class="bottom-nav-row">' +
    bottom.map((n) => '<button type="button" class="bottom-link' + (ui.view === n.id ? " active" : "") +
      '" data-action="go" data-view="' + n.id + '" aria-label="' + n.label + '"' + (ui.view === n.id ? ' aria-current="page"' : "") + ">" +
      '<span class="bottom-icon">' + icon(n.icon, 20) + "</span>" + n.label +
      (n.badge ? '<span class="bottom-badge">' + n.badge + "</span>" : "") + "</button>").join("") +
    '<button type="button" class="bottom-link" data-action="more-open" aria-label="More pages"><span class="bottom-icon">' + icon("more", 20) + "</span>More</button>" +
    "</div></nav>";

  if (ui.moreOpen) {
    html += sheet("Aro page", '<div class="stack-sm" style="gap:4px">' +
      NAV.filter((n) => ["chief", "team", "board", "decisions"].indexOf(n.id) === -1)
        .map((n) => '<button type="button" class="more-link" data-action="go" data-view="' + n.id + '" aria-label="' + n.label + '">' +
          icon(n.icon, 19) + n.label + (n.id === "status" ? '<span class="hint-pill">Healthy</span>' : "") + "</button>").join("") +
      "</div>", false);
  }
  if (ui.drawer) {
    const e = experts().find((x) => x.id === ui.drawer.id);
    if (e) html += drawerSheet(e, ui.drawer.tab);
  }
  if (ui.instructionFor) {
    const e = expertById(ui.instructionFor);
    if (e) html += instructionSheet(e);
  }
  if (ui.cmdOpen) html += commandPalette();
  if (ui.toast) html += '<div class="toast panel-shadow" role="status">' + icon("check", 16) + esc(ui.toast) + "</div>";

  document.getElementById("app").innerHTML = html;

  if (focusId) {
    const el = document.getElementById(focusId);
    if (el) {
      el.focus();
      if (selStart !== null && typeof el.setSelectionRange === "function") {
        try { el.setSelectionRange(selStart, selEnd); } catch (err) { /* date/number inputs */ }
      }
    }
  }
  if (ui.cmdOpen) {
    const input = document.getElementById("cmd-input");
    if (input && document.activeElement !== input) input.focus();
  }
  if (ui.drawer && ui.drawer.tab === "chat") {
    const list = document.querySelector(".chat-list");
    if (list) list.scrollTop = list.scrollHeight;
  }
}

/* ---------- Mutations ---------- */
function go(view) { ui.view = view; ui.moreOpen = false; render(); window.scrollTo({ top: 0 }); }

function createTask(expertId, title, priority, dueDate, source) {
  const e = expertById(expertId);
  state.tasks.push({
    id: state.nextId++, expertId, title, priority: priority || "normal",
    status: "todo", dueDate: dueDate || null, source: source || "instruction",
    createdAt: new Date().toISOString(), completedAt: null,
  });
  log((e ? e.name : "Page") + "-ke instruction: " + title);
  save();
}

function download(filename, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
  showToast(filename + " download holo.");
}

const val = (id) => { const el = document.getElementById(id); return el ? el.value : ""; };

document.addEventListener("click", (event) => {
  const overlay = event.target.classList && event.target.classList.contains("overlay") ? event.target : null;
  const btn = event.target.closest ? event.target.closest("[data-action]") : null;
  if (overlay && (!btn || btn === overlay)) {
    ui.moreOpen = false; ui.drawer = null; ui.instructionFor = null; ui.cmdOpen = false;
    ui.instructionError = ""; ui.chatError = "";
    render();
    return;
  }
  if (!btn) return;
  const action = btn.getAttribute("data-action");
  const id = Number(btn.getAttribute("data-id") || 0);

  switch (action) {
    case "go": go(btn.getAttribute("data-view")); break;
    case "overview-pages": ui.statusFilter = "all"; ui.project = "All Pages"; render(); break;
    case "project-filter": {
      ui.project = btn.getAttribute("data-value");
      if (ui.view !== "team" && ui.view !== "board") ui.view = "team";
      render();
      break;
    }
    case "status-filter": ui.statusFilter = btn.getAttribute("data-value"); render(); break;
    case "search-clear": ui.search = ""; render(); break;
    case "filters-clear": ui.search = ""; ui.project = "All Pages"; ui.statusFilter = "all"; render(); break;
    case "sidebar-toggle": ui.collapsed = !ui.collapsed; render(); break;
    case "more-open": ui.moreOpen = true; render(); break;
    case "sheet-close":
      ui.moreOpen = false; ui.drawer = null; ui.instructionFor = null;
      ui.instructionError = ""; ui.chatError = "";
      render();
      break;
    case "cmd-open": ui.cmdOpen = true; ui.cmdQ = ""; ui.cmdIndex = 0; render(); break;
    case "cmd-close": ui.cmdOpen = false; render(); break;
    case "cmd-expert": ui.cmdOpen = false; ui.drawer = { id, tab: "overview" }; render(); break;
    case "cmd-instruction": ui.cmdOpen = false; ui.instructionFor = id; ui.instructionError = ""; render(); break;
    case "cmd-go": ui.cmdOpen = false; go(btn.getAttribute("data-view")); break;
    case "drawer-open":
      ui.drawer = { id, tab: btn.getAttribute("data-tab") || "overview" };
      ui.chatError = "";
      render();
      break;
    case "drawer-tab":
      if (ui.drawer) ui.drawer.tab = btn.getAttribute("data-tab");
      ui.chatError = "";
      render();
      break;
    case "instruction-open":
      ui.drawer = null; ui.instructionFor = id; ui.instructionError = "";
      render();
      break;
    case "instruction-open-current":
      if (ui.drawer) { ui.instructionFor = ui.drawer.id; ui.drawer = null; ui.instructionError = ""; render(); }
      break;
    case "instruction-submit": {
      const title = val("instruction-text").trim();
      if (!title) { ui.instructionError = "Age instruction ta likho — ki kaj korte hobe seta ek line-e bolo."; render(); break; }
      if (title.length > 240) { ui.instructionError = "Instruction ta ektu chhoto koro — 240 character-er moddhe rakho."; render(); break; }
      const e = expertById(id);
      createTask(id, title, val("instruction-priority") || "normal", val("instruction-due") || null, "instruction");
      ui.instructionFor = null; ui.instructionError = "";
      showToast((e ? e.name : "Page") + "-ke instruction deya holo — Task Board-e ache.");
      render();
      break;
    }
    case "quick-instruction": {
      const title = val("quick-text").trim();
      if (!title) { ui.quickError = "Age instruction ta likho."; render(); break; }
      ui.quickError = "";
      createTask(Number(val("quick-expert")), title, "normal", null, "instruction");
      showToast("Instruction Task Board-e add holo.");
      render();
      break;
    }
    case "task-status": {
      const t = state.tasks.find((x) => x.id === id);
      if (!t) break;
      const status = btn.getAttribute("data-status");
      t.status = status;
      t.completedAt = status === "done" ? new Date().toISOString() : null;
      log(status === "done" ? "Task shesh: " + t.title : "Task " + (status === "doing" ? "cholche" : "to-do te gelo") + ": " + t.title);
      save();
      showToast(status === "done" ? "Task shesh — card-er % update holo." : "Task update holo.");
      render();
      break;
    }
    case "task-delete": {
      const t = state.tasks.find((x) => x.id === id);
      state.tasks = state.tasks.filter((x) => x.id !== id);
      if (t) log("Task muche fela holo: " + t.title);
      save();
      showToast("Task muche fela holo.");
      render();
      break;
    }
    case "expert-toggle": {
      const e = expertById(id);
      if (!e) break;
      e.status = e.status === "active" ? "paused" : "active";
      log(e.name + (e.status === "paused" ? " paused holo" : " abar active holo"));
      save();
      showToast(e.status === "paused" ? e.name + " paused holo." : e.name + " abar active holo.");
      render();
      break;
    }
    case "chat-send": {
      const text = val("chat-input").trim();
      if (!text) { ui.chatError = "Age message ta likho."; render(); break; }
      const e = expertById(id);
      state.messages.push({ id: state.nextId++, expertId: id, sender: "user", text, createdAt: new Date().toISOString() });
      createTask(id, text.slice(0, 240), "normal", null, "chat");
      state.messages.push({
        id: state.nextId++, expertId: id, sender: "system",
        text: "Task Board-e add kore dilam. Eta ei browser-e save thaka local task — bahirer kono agent ba account-e kaj hoy na.",
        createdAt: new Date().toISOString(),
      });
      log((e ? e.name : "Page") + "-er chat theke task: " + text.slice(0, 120));
      save();
      ui.chatError = "";
      showToast("Message theke task banano holo — Task Board-e ache.");
      render();
      break;
    }
    case "decision-add": {
      const title = val("new-decision-title").trim();
      if (!title) { ui.decisionError = "Age decision-er title ta likho."; render(); break; }
      ui.decisionError = "";
      state.decisions.push({
        id: state.nextId++, title, detail: val("new-decision-detail").trim(),
        project: val("new-decision-project") || "Portfolio",
        status: "pending", note: null, createdAt: new Date().toISOString(),
      });
      log("Notun decision: " + title);
      save();
      showToast("Notun decision add holo.");
      render();
      break;
    }
    case "decision-decide": {
      const d = state.decisions.find((x) => x.id === id);
      if (!d) break;
      const note = val("note-" + id).trim();
      d.status = "decided";
      if (note) d.note = note;
      log("Decision neya holo: " + d.title);
      save();
      showToast("Decision neya holo — history te roilo.");
      render();
      break;
    }
    case "decision-reopen": {
      const d = state.decisions.find((x) => x.id === id);
      if (!d) break;
      d.status = "pending";
      log("Decision abar khola holo: " + d.title);
      save();
      showToast("Decision abar khola holo.");
      render();
      break;
    }
    case "settings-lang": state.settings.lang = btn.getAttribute("data-value"); save(); render(); break;
    case "settings-save": {
      const name = val("settings-name").trim();
      state.settings.displayName = name || "Sajed";
      save();
      showToast("Settings save holo.");
      render();
      break;
    }
    case "export-json": {
      const payload = {
        exportedAt: new Date().toISOString(),
        experts: experts(),
        tasks: state.tasks.map((t) => Object.assign({}, t, {
          expertName: (expertById(t.expertId) || {}).name || "",
          project: (expertById(t.expertId) || {}).project || "",
        })),
        decisions: state.decisions,
      };
      download("sajedos.json", JSON.stringify(payload, null, 2), "application/json");
      render();
      break;
    }
    case "export-csv": {
      const q = (s) => '"' + String(s == null ? "" : s).replaceAll('"', '""') + '"';
      const rows = [["type", "title", "expert/project", "status", "priority", "due"].join(",")];
      state.tasks.forEach((t) => rows.push(["task", q(t.title), q((expertById(t.expertId) || {}).name || ""), t.status, t.priority, t.dueDate || ""].join(",")));
      state.decisions.forEach((d) => rows.push(["decision", q(d.title), q(d.project), d.status, "", ""].join(",")));
      download("sajedos.csv", rows.join("\n"), "text/csv");
      render();
      break;
    }
    case "reset-ask": ui.confirmReset = true; render(); break;
    case "reset-cancel": ui.confirmReset = false; render(); break;
    case "reset-confirm":
      state = seedState();
      save();
      ui.confirmReset = false;
      ui.drawer = null; ui.instructionFor = null;
      showToast("SajedOS prothom obosthay phire gelo.");
      render();
      break;
    default: break;
  }
});

document.addEventListener("input", (event) => {
  const el = event.target;
  if (!el || !el.id) return;
  if (el.id === "team-search") { ui.search = el.value; render(); }
  else if (el.id === "board-search") { ui.boardQ = el.value; render(); }
  else if (el.id === "cmd-input") { ui.cmdQ = el.value; ui.cmdIndex = 0; render(); }
  else if (el.id === "instruction-text") {
    const counter = document.getElementById("instruction-count");
    if (counter) counter.textContent = String(el.value.length);
  }
});

document.addEventListener("change", (event) => {
  const el = event.target;
  if (!el || !el.id) return;
  if (el.id === "board-expert") { ui.boardExpert = el.value; render(); }
  else if (el.id === "board-priority") { ui.boardPriority = el.value; render(); }
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    ui.cmdOpen = true; ui.cmdQ = ""; ui.cmdIndex = 0;
    render();
    return;
  }
  if (event.key === "Escape") {
    ui.cmdOpen = false; ui.drawer = null; ui.instructionFor = null; ui.moreOpen = false;
    ui.instructionError = ""; ui.chatError = "";
    render();
    return;
  }
  const el = event.target;
  if (ui.cmdOpen && el && el.id === "cmd-input") {
    const results = paletteResults();
    if (event.key === "ArrowDown") { event.preventDefault(); ui.cmdIndex = Math.min(ui.cmdIndex + 1, results.length - 1); render(); }
    else if (event.key === "ArrowUp") { event.preventDefault(); ui.cmdIndex = Math.max(ui.cmdIndex - 1, 0); render(); }
    else if (event.key === "Enter") {
      const r = results[ui.cmdIndex];
      if (r) {
        if (r.action === "cmd-expert") { ui.cmdOpen = false; ui.drawer = { id: r.id, tab: "overview" }; render(); }
        else if (r.action === "cmd-instruction") { ui.cmdOpen = false; ui.instructionFor = r.id; ui.instructionError = ""; render(); }
        else { ui.cmdOpen = false; go(r.view); }
      }
    }
    return;
  }
  if (event.key === "Enter" && el && el.id === "chat-input") {
    const sendBtn = document.querySelector('[data-action="chat-send"]');
    if (sendBtn) sendBtn.click();
  } else if (event.key === "Enter" && el && el.id === "quick-text") {
    const quickBtn = document.querySelector('[data-action="quick-instruction"]');
    if (quickBtn) quickBtn.click();
  }
});

document.addEventListener("dragstart", (event) => {
  const el = event.target.closest ? event.target.closest("[data-drag-id]") : null;
  if (el) ui.dragId = Number(el.getAttribute("data-drag-id"));
});
document.addEventListener("dragend", () => { ui.dragId = null; });
document.addEventListener("dragover", (event) => {
  const col = event.target.closest ? event.target.closest("[data-col]") : null;
  if (col) { event.preventDefault(); col.classList.add("drag-over"); }
});
document.addEventListener("dragleave", (event) => {
  const col = event.target.closest ? event.target.closest("[data-col]") : null;
  if (col) col.classList.remove("drag-over");
});
document.addEventListener("drop", (event) => {
  const col = event.target.closest ? event.target.closest("[data-col]") : null;
  if (!col || !ui.dragId) return;
  event.preventDefault();
  const t = state.tasks.find((x) => x.id === ui.dragId);
  ui.dragId = null;
  if (!t) { render(); return; }
  const status = col.getAttribute("data-col");
  t.status = status;
  t.completedAt = status === "done" ? new Date().toISOString() : null;
  log(status === "done" ? "Task shesh: " + t.title : "Task " + (status === "doing" ? "cholche" : "to-do te gelo") + ": " + t.title);
  save();
  showToast("Task move holo.");
  render();
});

render();
