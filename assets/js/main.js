/* ==========================================================
   Alain David Berimana — Portfolio logic
   - EN/FR translations
   - Skills / experience / labs content
   - Automatic project list from the GitHub API
   ========================================================== */

/* ---------- 1. SETTINGS (edit these) ---------- */
const CONFIG = {
  githubUser: "Berimana",
  // Paste your public profile links here when you want them shown on the site.
  hackTheBoxProfile: "",   // e.g. "https://app.hackthebox.com/profile/123456"
  tryHackMeProfile: "",    // e.g. "https://tryhackme.com/p/Berimana"
  email: "adberimana@protonmail.com",
  linkedin: "https://www.linkedin.com/in/alain-david-berimana-a10447284/",
  location: "Lyon, France",
  newBadgeDays: 45         // repos created within N days get a "NEW" badge
};

/* ---------- 2. TRANSLATIONS ---------- */
const I18N = {
  en: {
    "nav.about": "About", "nav.skills": "Skills", "nav.experience": "Experience",
    "nav.projects": "Projects", "nav.labs": "Cyber labs", "nav.contact": "Contact",
    "hero.status": "Currently · Computer Science Bachelor · Université Lumière Lyon 2",
    "hero.bio": "Software & web developer since 2021 and Computer Science (Informatique) bachelor, I build, test and ship web applications and databases — and I train every week on Hack The Box and TryHackMe to become a cybersecurity engineer. I bring a methodical, security-minded approach to every system I touch.",
    "hero.cv": "Download CV", "hero.contact": "Contact me", "hero.projects": "See projects",
    "hero.stat1": "Years building web apps", "hero.stat2": "Public GitHub repos", "hero.stat3": "Active offensive-security labs",
    "about.title": "Who am I?",
    "about.p1": "I'm a Computer Science (Informatique) bachelor from Université Lumière Lyon 2, with earlier studies at Université de Caen Normandie and Cyprus International University. Since 2021 I have run We-Fr-Ex, where I analyse needs, then develop, test and deploy web applications and databases.",
    "about.p2": "My goal is clear: <strong>becoming a cybersecurity engineer</strong>. I practise Linux administration, network analysis (Nmap, Wireshark), application security (OWASP ZAP, GitLeaks) and offensive-security labs on Hack The Box and TryHackMe. I write professional technical reports in LaTeX.",
    "about.p3": "Trilingual (French, English, Kinyarwanda), former university-admissions advisor and assistant basketball coach: I explain technical topics clearly to non-technical people and I work well in a team.",
    "skills.title": "What I can bring to your team",
    "exp.title": "Experience & education", "exp.work": "// experience", "exp.edu": "// education",
    "proj.title": "Projects",
    "proj.sub": "This list syncs automatically with my GitHub: every new public repository appears here without any manual update.",
    "proj.loading": "Fetching repositories from GitHub…",
    "proj.all": "All", "proj.featured": "Featured", "proj.empty": "No projects in this category yet.",
    "proj.code": "Source code", "proj.demo": "Live demo", "proj.updated": "updated",
    "proj.nodesc": "No description yet — open the repository to learn more.",
    "proj.readme": "README preview", "proj.syncLive": "Live from the GitHub API", "proj.syncCache": "From the daily GitHub sync",
    "labs.title": "Road to cybersecurity engineer",
    "contact.title": "Let's work together", "contact.mail": "Send an email",
    "footer.built": "Hand-built · hosted on GitHub Pages · projects auto-synced",
    current: "● current",
    roles: ["Aspiring Cybersecurity Engineer", "Software & Web Developer", "Computer Science Bachelor", "Hack The Box · TryHackMe player"]
  },
  fr: {
    "nav.about": "À propos", "nav.skills": "Compétences", "nav.experience": "Parcours",
    "nav.projects": "Projets", "nav.labs": "Labs cyber", "nav.contact": "Contact",
    "hero.status": "Actuellement · Licence en informatique · Université Lumière Lyon 2",
    "hero.bio": "Développeur logiciel et web depuis 2021 et diplômé en informatique, je conçois, teste et déploie des applications web et des bases de données — membre actif de Hack The Box et TryHackMe, bientôt ingénieur en cybersécurité. J'apporte une approche méthodique, axée sur la sécurité, à chaque système sur lequel je travaille.",
    "hero.cv": "Télécharger le CV", "hero.contact": "Me contacter", "hero.projects": "Voir les projets",
    "hero.stat1": "Ans de développement web", "hero.stat2": "Dépôts GitHub publics", "hero.stat3": "Labs de sécurité offensive",
    "about.title": "Qui suis-je ?",
    "about.p1": "Je suis titulaire d'une licence en informatique de l'Université Lumière Lyon 2, après des études à l'Université de Caen Normandie et à la Cyprus International University. En tant que fondateur et propriétaire de We-Fr-Ex, j'ai conçu, développé, testé, sécurisé et déployé les applications web de la plateforme, qui sera bientôt disponible en application sur l'App Store d'Apple et sur Google Play.",
    "about.p2": "Mon objectif est de <strong>devenir ingénieur en cybersécurité</strong>. J'ai des compétences avancées en administration Linux, en analyse réseau (Nmap, Wireshark) et en sécurité applicative (OWASP ZAP, GitLeaks), et je pratique la sécurité offensive sur Hack The Box, TryHackMe et d'autres plateformes. Je rédige des rapports techniques professionnels en LaTeX.",
    "about.p3": "Multilingue : locuteur natif du français, de l'anglais et du kinyarwanda, débutant en espagnol et en allemand, et désireux d'apprendre d'autres langues. En tant qu'ancien conseiller en admissions universitaires et entraîneur adjoint de basket-ball, je sais expliquer clairement des sujets techniques à des non-spécialistes (et inversement), et j'aime travailler en équipe.",
    "skills.title": "Ce que j'apporte à votre équipe",
    "exp.title": "Expérience et formation", "exp.work": "// expérience", "exp.edu": "// formation",
    "proj.title": "Projets",
    "proj.sub": "Cette liste se synchronise automatiquement avec mon GitHub : chaque nouveau dépôt public apparaît ici sans mise à jour manuelle.",
    "proj.loading": "Récupération des dépôts GitHub…",
    "proj.all": "Tous", "proj.featured": "À la une", "proj.empty": "Aucun projet dans cette catégorie pour l'instant.",
    "proj.code": "Code source", "proj.demo": "Démo en ligne", "proj.updated": "mis à jour",
    "proj.nodesc": "Pas encore de description — ouvrez le dépôt pour en savoir plus.",
    "proj.readme": "Aperçu du README", "proj.syncLive": "En direct depuis l'API GitHub", "proj.syncCache": "Depuis la synchro GitHub quotidienne",
    "labs.title": "En route vers l'ingénierie cybersécurité",
    "contact.title": "Travaillons ensemble", "contact.mail": "Envoyer un e-mail",
    "footer.built": "Fait main · hébergé sur GitHub Pages · projets synchronisés automatiquement",
    current: "● en cours",
    roles: ["Futur ingénieur cybersécurité", "Développeur logiciel & web", "Licence Informatique", "Joueur Hack The Box · TryHackMe"]
  }
};

/* ---------- 3. CONTENT ---------- */
const SKILLS = [
  { icon: "$_", en: ["Systems & Linux", "<b>Linux</b> command line (files, permissions, <b>Bash</b> scripting), software maintenance and updates, <b>Windows Server</b> basics, <b>Active Directory</b> fundamentals."],
                fr: ["Systèmes & Linux", "Ligne de commande <b>Linux</b> (fichiers, droits, scripts <b>Bash</b>), maintenance et mises à jour logicielles, bases <b>Windows Server</b>, notions <b>Active Directory</b>."] },
  { icon: "⇄", en: ["Networking & diagnostics", "Network simulation with <b>Cisco Packet Tracer</b>, scanning with <b>Nmap</b>, packet capture and analysis with <b>Wireshark</b>, HTTP testing with <b>curl</b>."],
               fr: ["Réseaux & diagnostic", "Simulation réseau avec <b>Cisco Packet Tracer</b>, scan avec <b>Nmap</b>, capture et analyse de trames avec <b>Wireshark</b>, tests HTTP avec <b>curl</b>."] },
  { icon: "⚑", en: ["Offensive security & CTF", "Regular <b>Hack The Box</b> and <b>TryHackMe</b> labs: enumeration, exploitation, privilege escalation and write-ups."],
               fr: ["Sécurité offensive & CTF", "Labs réguliers sur <b>Hack The Box</b> et <b>TryHackMe</b> : énumération, exploitation, élévation de privilèges et write-ups."] },
  { icon: "⛨", en: ["Application security", "<b>OWASP Top 10</b>, dynamic testing with <b>OWASP ZAP</b>, secret detection with <b>GitLeaks</b>, suspicious PDF/file analysis with <b>peepdf</b>."],
               fr: ["Sécurité applicative", "<b>OWASP Top 10</b>, tests dynamiques avec <b>OWASP ZAP</b>, détection de secrets avec <b>GitLeaks</b>, analyse de PDF/fichiers suspects avec <b>peepdf</b>."] },
  { icon: "{ }", en: ["Programming", "<b>C, C++, C#, Java, Python, Swift, Bash, PHP, JavaScript, SQL</b> and <b>Flex</b> (lexical analysis)."],
                 fr: ["Programmation", "<b>C, C++, C#, Java, Python, Swift, Bash, PHP, JavaScript, SQL</b> et <b>Flex</b> (analyse lexicale)."] },
  { icon: "▤", en: ["Web & databases", "Full web application lifecycle: requirements, development, testing, deployment. <b>MySQL</b> and <b>PostgreSQL</b> databases, <b>Vercel</b> hosting."],
               fr: ["Web & bases de données", "Cycle complet d'une application web : besoins, développement, tests, déploiement. Bases <b>MySQL</b> et <b>PostgreSQL</b>, hébergement <b>Vercel</b>."] },
  { icon: "∑", en: ["Reporting & tools", "Professional technical reports in <b>LaTeX</b>, <b>Git/GitHub</b>, <b>Jira</b> basics, Excel/Word/PowerPoint for inventories, KPIs and reporting."],
               fr: ["Rapports & outils", "Rapports techniques professionnels en <b>LaTeX</b>, <b>Git/GitHub</b>, notions <b>Jira</b>, Excel/Word/PowerPoint pour inventaires, indicateurs et reporting."] },
  { icon: "☺", en: ["Soft skills", "Clear communication with non-technical users, methodical troubleshooting, documentation, confidentiality, self-learning and team spirit."],
               fr: ["Savoir-être", "Communication claire avec les non-techniciens, diagnostic méthodique, documentation, confidentialité, auto-formation et esprit d'équipe."] }
];

const WORK = [
  { current: true, date: { en: "01/2021 – present", fr: "01/2021 – aujourd'hui" },
    en: ["Software & Web Developer (founder)", "We-Fr-Ex · Lyon", "Analysed requirements, then developed, tested and deployed web applications and databases (Java, PHP, JavaScript, MySQL). Built and run the platform we-fr-ex.vercel.app."],
    fr: ["Développeur logiciel & web (fondateur)", "We-Fr-Ex · Lyon", "Analyse des besoins, développement, tests et déploiement d'applications web et de bases de données (Java, PHP, JavaScript, MySQL). Création et gestion de la plateforme we-fr-ex.vercel.app."] },
  { current: true, date: { en: "Ongoing", fr: "En continu" },
    en: ["Cybersecurity & systems self-training", "Hack The Box · TryHackMe · home lab", "Offensive-security labs, Linux administration, Bash scripting, network simulation (Packet Tracer) and traffic analysis (Nmap, Wireshark)."],
    fr: ["Auto-formation cybersécurité & systèmes", "Hack The Box · TryHackMe · lab personnel", "Labs de sécurité offensive, administration Linux, scripts Bash, simulation réseau (Packet Tracer) et analyse de trafic (Nmap, Wireshark)."] },
  { date: { en: "01/2020 – 2023", fr: "01/2020 – 2023" },
    en: ["University Recruitment Advisor", "Knowmore Consultancy and Trading Ltd · Nicosia", "Single point of contact between students, parents and universities; followed each application through to enrolment and handled reporting."],
    fr: ["Conseiller en recrutement universitaire", "Knowmore Consultancy and Trading Ltd · Nicosie", "Interface entre étudiants, parents et universités ; suivi personnalisé de chaque dossier jusqu'à l'inscription et reporting."] }
];

const EDU = [
  { current: true, date: { en: "2026 – present", fr: "2026 – en cours" },
    en: ["Bachelor in Computer Science (Licence 3 Informatique)", "Université Lumière Lyon 2 · Lyon", "Computer science & digital creation track."],
    fr: ["Licence 3 Informatique / Création numérique", "Université Lumière Lyon 2 · Lyon", ""] },
  { date: { en: "2025 – 2026", fr: "2025 – 2026" },
    en: ["Licence 2 Informatique", "Université Lumière Lyon 2 · Lyon", ""], fr: ["Licence 2 Informatique", "Université Lumière Lyon 2 · Lyon", ""] },
  { date: { en: "2023 – 2025", fr: "2023 – 2025" },
    en: ["Licence 2 Informatique", "Université de Caen Normandie · Caen", ""], fr: ["Licence 2 Informatique", "Université de Caen Normandie · Caen", ""] },
  { date: { en: "2020 – 2022", fr: "2020 – 2022" },
    en: ["Bachelor in Computer Science", "Cyprus International University · Nicosia", ""], fr: ["Bachelor Informatique", "Cyprus International University · Nicosie", ""] }
];

const LABS = [
  { name: "Hack The Box", logo: "HTB", color: "#9fef00", profile: () => CONFIG.hackTheBoxProfile, home: "https://www.hackthebox.com",
    en: "Retired and active machines, challenges and Academy modules: enumeration, web exploitation, Linux/Windows privilege escalation.",
    fr: "Machines, challenges et modules Academy : énumération, exploitation web, élévation de privilèges Linux/Windows." },
  { name: "TryHackMe", logo: "THM", color: "#ff4b5c", profile: () => CONFIG.tryHackMeProfile, home: "https://tryhackme.com",
    en: "Guided learning paths and rooms covering networking, web security, Linux, and red/blue team fundamentals.",
    fr: "Parcours guidés et rooms : réseaux, sécurité web, Linux et fondamentaux red/blue team." },
  { name: "Tooling & reporting", logo: "TeX", color: "#3ea6ff", profile: () => "", home: "",
    en: "Nmap, Wireshark, OWASP ZAP, GitLeaks, peepdf, Bash — findings documented in clean LaTeX reports.",
    fr: "Nmap, Wireshark, OWASP ZAP, GitLeaks, peepdf, Bash — résultats documentés dans des rapports LaTeX soignés." }
];

const TICKER = ["Linux", "Bash", "Nmap", "Wireshark", "OWASP ZAP", "GitLeaks", "Hack The Box", "TryHackMe", "Cisco Packet Tracer",
  "Python", "C / C++", "C#", "Java", "PHP", "JavaScript", "SQL", "PostgreSQL", "MySQL", "Flex", "LaTeX", "Git", "Windows Server", "Active Directory", "Vercel"];

const LANG_COLORS = { "JavaScript": "#f1e05a", "TypeScript": "#3178c6", "Python": "#3572A5", "Java": "#b07219", "C": "#8b8b8b",
  "C++": "#f34b7d", "C#": "#178600", "PHP": "#4F5D95", "HTML": "#e34c26", "CSS": "#663399", "Shell": "#89e051", "Swift": "#F05138",
  "Jupyter Notebook": "#DA5B0B", "TeX": "#3D6117", "Lex": "#DBCA00", "Go": "#00ADD8", "Rust": "#dea584", "Kotlin": "#A97BFF" };

/* ---------- 4. HELPERS ---------- */
let LANG = "en";
try { LANG = localStorage.getItem("lang") || (navigator.language || "en").slice(0, 2); } catch (e) {}
if (!I18N[LANG]) LANG = "en";

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// English text is read from index.html, so you can edit it there directly.
// French text lives in I18N.fr below.
const HTML_EN = {};
const t = (k) => (LANG === "en" && HTML_EN[k] !== undefined) ? HTML_EN[k] : (I18N[LANG][k] ?? I18N.en[k] ?? k);
const pick = (v) => (v && typeof v === "object" && !Array.isArray(v)) ? (v[LANG] || v.en || "") : (v || "");
const pretty = (name) => name.replace(/[-_]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());
const fmtDate = (d) => new Date(d).toLocaleDateString(LANG === "fr" ? "fr-FR" : "en-GB", { month: "short", year: "numeric" });

/* ---------- 5. RENDER STATIC CONTENT ---------- */
function renderStatic() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  $("#langToggle").textContent = LANG === "en" ? "FR" : "EN";
  // "Download CV" button: French CV on the French page, English CV otherwise
  document.querySelectorAll('a[href*="assets/cv/"]').forEach(el => {
    el.setAttribute("href", LANG === "fr" ? "assets/cv/CV_Alain_David_Berimana_FR.pdf" : "assets/cv/CV_Alain_David_Berimana.pdf");
  });

  $("#skillCards").innerHTML = SKILLS.map(s => {
    const [title, body] = s[LANG];
    return `<article class="card reveal"><div class="card__icon">${esc(s.icon)}</div><h3>${title}</h3><p>${body}</p></article>`;
  }).join("");

  const tl = (items) => items.map(i => {
    const [role, org, desc] = i[LANG];
    return `<li class="tl-item reveal ${i.current ? "current" : ""}">
      <span class="tl-date">${esc(i.date[LANG])}</span>${i.current ? `<span class="badge-current">${t("current")}</span>` : ""}
      <h4>${esc(role)}</h4><div class="tl-org">${esc(org)}</div>${desc ? `<p>${esc(desc)}</p>` : ""}</li>`;
  }).join("");
  $("#workTimeline").innerHTML = tl(WORK);
  $("#eduTimeline").innerHTML = tl(EDU);

  $("#labCards").innerHTML = LABS.map(l => {
    const url = l.profile() || l.home;
    const label = l.profile() ? (LANG === "fr" ? "Voir mon profil →" : "View my profile →") : (l.home ? (LANG === "fr" ? "Découvrir la plateforme →" : "About the platform →") : "");
    return `<article class="lab reveal"><div class="lab__top"><div class="lab__logo" style="background:${l.color}22;color:${l.color}">${esc(l.logo)}</div><h3>${esc(l.name)}</h3></div>
      <p>${esc(l[LANG])}</p>${url ? `<a class="link" href="${esc(url)}" target="_blank" rel="noopener">${label}</a>` : ""}</article>`;
  }).join("");

  renderTerminal();
  observeReveal();
}

function renderTicker() {
  const items = TICKER.map(x => `<span>${esc(x)}</span>`).join("");
  $("#ticker").innerHTML = items + items; // doubled for a seamless loop
}

function renderTerminal() {
  const gh = `https://github.com/${CONFIG.githubUser}`;
  $("#terminal").innerHTML =
`<span class="p">berimana@portfolio:~$</span> whoami
Alain David Berimana — ${LANG === "fr" ? "Licence en informatique · futur ingénieur en cybersécurité" : "Computer Science bachelor · aspiring cybersecurity engineer"}

<span class="p">berimana@portfolio:~$</span> cat contact.json
{
  <span class="k">"email"</span>:    <a class="s" href="mailto:${CONFIG.email}">"${CONFIG.email}"</a>,
  <span class="k">"linkedin"</span>: <a class="s" href="${CONFIG.linkedin}" target="_blank" rel="noopener">"linkedin.com/in/alain-david-berimana"</a>,
  <span class="k">"github"</span>:   <a class="s" href="${gh}" target="_blank" rel="noopener">"github.com/${CONFIG.githubUser}"</a>,
  <span class="k">"platform"</span>: <a class="s" href="https://we-fr-ex.vercel.app/" target="_blank" rel="noopener">"we-fr-ex.vercel.app"</a>,
  <span class="k">"location"</span>: <span class="s">"${CONFIG.location}"</span>,
  <span class="k">"languages"</span>: <span class="s">["French", "English", "Kinyarwanda"]</span>,
  <span class="k">"open_to"</span>: <span class="s">${LANG === "fr" ? '["stage", "alternance", "CDI", "cybersécurité", "support / admin sys", "développement"]' : '["internship", "apprenticeship", "full-time", "cybersecurity", "IT support / sysadmin", "development"]'}</span>
}

<span class="p">berimana@portfolio:~$</span> <span class="cursor">█</span>`;
}

/* rotating role in hero */
let roleTimer;
function startTyping() {
  clearInterval(roleTimer);
  const el = $("#typed"); const roles = t("roles"); let i = 0;
  el.textContent = roles[0];
  roleTimer = setInterval(() => { i = (i + 1) % roles.length; el.textContent = roles[i]; }, 2800);
}

/* reveal on scroll */
let io;
function observeReveal() {
  if (!("IntersectionObserver" in window)) { document.querySelectorAll(".reveal").forEach(e => e.classList.add("in")); return; }
  io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal:not(.in)").forEach(e => io.observe(e));
}

/* ---------- 6. PROJECTS (automatic from GitHub) ---------- */
let PROJECTS = [];
let FILTER = "all";
let SYNC = { source: "", time: null };
let OVERRIDES = { manual: [], overrides: {}, hide: [] };

async function getJSON(url) {
  const r = await fetch(url, { cache: "no-store" });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}

function buildProjects(repos, cacheLangs = {}) {
  const hide = new Set((OVERRIDES.hide || []).map(s => s.toLowerCase()));
  hide.add(`${CONFIG.githubUser}.github.io`.toLowerCase());

  const fromGitHub = repos
    .filter(r => !r.fork && !hide.has(r.name.toLowerCase()))
    .map(r => {
      const o = OVERRIDES.overrides?.[r.name] || {};
      if (o.hidden) return null;
      const langs = Object.keys(r.languages || cacheLangs[r.name] || {});
      return {
        id: r.name,
        title: o.title || pretty(r.name),
        description: o.description || r.description || "",
        details: o.details || "",
        tags: o.tags || [...new Set([...(r.topics || []), ...langs])].slice(0, 6),
        language: r.language,
        stars: r.stargazers_count || 0,
        url: r.html_url,
        demo: o.demo || r.homepage || "",
        updated: r.pushed_at || r.updated_at,
        created: r.created_at,
        featured: !!o.featured,
        category: o.category || r.language || "Other",
        github: true
      };
    }).filter(Boolean);

  const manual = (OVERRIDES.manual || []).map(m => ({ ...m, github: false, category: m.category || "Web", tags: m.tags || [] }));
  PROJECTS = [...manual, ...fromGitHub].sort((a, b) =>
    (b.featured - a.featured) || (new Date(b.updated || 0) - new Date(a.updated || 0)));
  $("#repoCount").textContent = repos.filter(r => !r.fork).length;
}

function renderFilters() {
  const cats = [...new Set(PROJECTS.map(p => p.category).filter(Boolean))].sort();
  const list = [["all", t("proj.all")], ...(PROJECTS.some(p => p.featured) ? [["featured", t("proj.featured")]] : []), ...cats.map(c => [c, c])];
  $("#filters").innerHTML = list.map(([k, label]) =>
    `<button class="chip ${FILTER === k ? "active" : ""}" data-f="${esc(k)}">${esc(label)}</button>`).join("");
  $("#filters").querySelectorAll(".chip").forEach(b => b.onclick = () => { FILTER = b.dataset.f; renderFilters(); renderProjects(); });
}

function renderProjects() {
  const list = PROJECTS.filter(p => FILTER === "all" || (FILTER === "featured" ? p.featured : p.category === FILTER));
  const grid = $("#projectGrid");
  if (!list.length) { grid.innerHTML = `<div class="empty mono">${t("proj.empty")}</div>`; return; }
  const now = Date.now();
  // "NEW" badge: only the 3 most recently created repos, and only if recent enough
  const newest = new Set(PROJECTS.filter(p => p.created && (now - new Date(p.created)) / 864e5 < CONFIG.newBadgeDays)
    .sort((a, b) => new Date(b.created) - new Date(a.created)).slice(0, 3).map(p => p.id));
  grid.innerHTML = list.map((p) => {
    const isNew = newest.has(p.id);
    const desc = pick(p.description) || t("proj.nodesc");
    return `<article class="project reveal" data-idx="${PROJECTS.indexOf(p)}" tabindex="0">
      <div class="project__head"><h3>${esc(p.title)}</h3>
        <div>${p.featured ? `<span class="pill pill--featured">★ ${t("proj.featured")}</span>` : ""}${isNew ? ` <span class="pill pill--new">NEW</span>` : ""}</div></div>
      <p class="project__desc">${esc(desc)}</p>
      <div class="tags">${p.tags.map(x => `<span class="tag">${esc(x)}</span>`).join("")}</div>
      <div class="project__meta">
        ${p.language ? `<span><span class="lang-dot" style="background:${LANG_COLORS[p.language] || "#8a9ab8"}"></span>${esc(p.language)}</span>` : ""}
        ${p.github ? `<span>★ ${p.stars}</span>` : ""}
        ${p.updated ? `<span>${t("proj.updated")} ${fmtDate(p.updated)}</span>` : ""}
      </div></article>`;
  }).join("");
  grid.querySelectorAll(".project").forEach(c => {
    const open = () => openModal(PROJECTS[+c.dataset.idx]);
    c.onclick = open; c.onkeydown = e => { if (e.key === "Enter") open(); };
  });
  observeReveal();
  const s = SYNC.source ? `${SYNC.source === "live" ? t("proj.syncLive") : t("proj.syncCache")}${SYNC.time ? " · " + new Date(SYNC.time).toLocaleString(LANG === "fr" ? "fr-FR" : "en-GB") : ""}` : "";
  $("#syncInfo").textContent = s ? `// ${s}` : "";
}

async function openModal(p) {
  const box = $("#modalContent");
  box.innerHTML = `<h3>${esc(p.title)}</h3>
    <div class="tags" style="margin-bottom:1rem">${p.tags.map(x => `<span class="tag">${esc(x)}</span>`).join("")}</div>
    <p>${esc(pick(p.description) || t("proj.nodesc"))}</p>
    ${pick(p.details) ? `<p>${esc(pick(p.details))}</p>` : ""}
    <div class="readme" id="readme" hidden></div>
    <div class="links">
      ${p.url ? `<a class="btn btn--ghost" href="${esc(p.url)}" target="_blank" rel="noopener">${t("proj.code")}</a>` : ""}
      ${p.demo ? `<a class="btn btn--primary" href="${esc(p.demo)}" target="_blank" rel="noopener">${t("proj.demo")}</a>` : ""}
    </div>`;
  $("#modal").classList.add("open"); $("#modal").setAttribute("aria-hidden", "false");
  if (p.github) {
    try {
      const r = await fetch(`https://api.github.com/repos/${CONFIG.githubUser}/${p.id}/readme`, { headers: { Accept: "application/vnd.github.raw" } });
      if (r.ok) {
        const txt = (await r.text()).replace(/<[^>]+>/g, "").trim();
        if (txt) { const el = $("#readme"); el.hidden = false; el.textContent = `${t("proj.readme")}\n\n` + txt.slice(0, 1800) + (txt.length > 1800 ? "\n…" : ""); }
      }
    } catch (e) { /* README preview is optional */ }
  }
}
function closeModal() { $("#modal").classList.remove("open"); $("#modal").setAttribute("aria-hidden", "true"); }

async function loadProjects() {
  // 1) Your descriptions / extra projects (data/projects.json)
  try { OVERRIDES = await getJSON("data/projects.json"); } catch (e) {}

  // 2) Daily cache written by the GitHub Action (fast, never rate-limited)
  let cache = null;
  try { cache = await getJSON("data/repos.json"); } catch (e) {}
  const cacheLangs = {};
  if (cache?.repos?.length) {
    cache.repos.forEach(r => cacheLangs[r.name] = r.languages || {});
    SYNC = { source: "cache", time: cache.updated_at };
    buildProjects(cache.repos); renderFilters(); renderProjects();
  }

  // 3) Live GitHub API (picks up a repo the minute you create it)
  try {
    const live = await getJSON(`https://api.github.com/users/${CONFIG.githubUser}/repos?per_page=100&sort=pushed`);
    SYNC = { source: "live", time: new Date().toISOString() };
    buildProjects(live, cacheLangs); renderFilters(); renderProjects();
  } catch (e) {
    if (!cache?.repos?.length) {
      buildProjects([]); renderFilters(); renderProjects();
    }
  }
}

/* ---------- 7. INIT ---------- */
function init() {
  document.querySelectorAll("[data-i18n]").forEach(el => { if (!(el.dataset.i18n in HTML_EN)) HTML_EN[el.dataset.i18n] = el.innerHTML.trim(); });
  $("#year").textContent = new Date().getFullYear();
  renderTicker(); renderStatic(); startTyping(); loadProjects();

  $("#langToggle").onclick = () => {
    LANG = LANG === "en" ? "fr" : "en";
    try { localStorage.setItem("lang", LANG); } catch (e) {}
    renderStatic(); startTyping(); if (PROJECTS.length || SYNC.source) { renderFilters(); renderProjects(); }
  };
  $("#burger").onclick = () => $("#navLinks").classList.toggle("open");
  $("#navLinks").querySelectorAll("a").forEach(a => a.onclick = () => $("#navLinks").classList.remove("open"));
  $("#modalClose").onclick = closeModal;
  $("#modal").onclick = e => { if (e.target.id === "modal") closeModal(); };
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  // highlight current section in the nav
  const links = [...document.querySelectorAll(".nav__links a")];
  const secObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => secObs.observe(s));
  observeReveal();
}
document.addEventListener("DOMContentLoaded", init);
