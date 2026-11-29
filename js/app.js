/* =====================================================================
   STUDENT SITE  —  draws the steps, the island map and everything on it
   ---------------------------------------------------------------------
   You normally do NOT need to edit this file.
   Text, subjects and colours: js/settings.js and css/theme.css
   Papers, videos, games: js/content.js

   How a child moves through the site (the web address changes too):
     #start                         Step 1: pick a syllabus
     #local                         Step 2: pick a medium (Local only)
     #local-si  #local-en           the island map for that choice
     #cambridge  #edexcel           (Cambridge and Edexcel skip step 2)
     #local-si-g5                   Grade 5 island: list of subjects
     #local-si-g5-s1                one subject: the 6 places
     #local-si-g5-s1-papers         one subject's past papers
     #search                        search results

   Parts of this file:
     1. Setup and saved progress
     2. Subjects (read from settings.js)
     3. Icons (small pictures, drawn in code)
     4. Steps: syllabus and medium
     5. The map: islands, dotted route, balloon
     6. Island panel: subjects, places, resource lists
     7. Viewer pop-up: PDFs, videos, games
     8. Stars, footer, start-up
   ===================================================================== */

(function () {
  "use strict";

  /* ---------- 1. Setup and saved progress ---------- */
  const S = window.LMS_SETTINGS;
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Browser storage (may be blocked in private windows, so always wrapped)
  const store = {
    get(key, fallback) { try { const v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ } },
    remove(key) { try { localStorage.removeItem(key); } catch (e) { /* ignore */ } }
  };

  // Content comes from content.js, unless the admin panel saved a preview on this browser
  let content = window.LMS_CONTENT || [];
  const adminPreview = store.get("lms-admin-content", null);
  if (Array.isArray(adminPreview)) { content = adminPreview; $("previewBanner").hidden = false; }

  const state = {
    path: store.get("lms-path", null), // { syl: "local", medium: "si" } once chosen
    grade: null, subject: null, type: null, query: ""
  };
  const progress = {
    stars: store.get("lms-stars", 0),
    opened: store.get("lms-opened", []),
    visited: store.get("lms-visited", [])
  };

  const gradeInfo = (g) => S.grades.find((x) => x.grade === g);
  const typeInfo = (t) => S.types.find((x) => x.id === t);
  // Grade 1 (Local) shows only fun things: games, story videos, worksheets and papers.
  const G1_TYPES = ["games", "videos", "worksheets", "papers"];
  const isG1 = (g) => Number(g) <= 3 && state.path && state.path.syl === "local";
  const typesFor = (g) => isG1(g) ? G1_TYPES.map(typeInfo) : S.types.filter((t) => t.id !== "worksheets");
  const sylInfo = (id) => S.syllabuses.find((x) => x.id === id);
  const mediumLabel = (m) => (S.mediums.find((x) => x.id === m) || {}).label || m;
  const pathKey = (p) => p.syl + (p.syl === "local" ? "-" + p.medium : "");
  const pathName = (p) => sylInfo(p.syl).label + " syllabus" + (p.syl === "local" ? " · " + mediumLabel(p.medium) : "");
  const inPath = (r, p) => p && r.syllabus === p.syl && r.medium === p.medium;

  /* ---------- 2. Subjects ---------- */
  function bandFor(syl, g) {
    const s = sylInfo(syl);
    return s && s.bands.find((b) => g >= b.grades[0] && g <= b.grades[1]);
  }
  // Subjects for a grade: the list in settings.js, plus any subject used in
  // content.js that is missing from that list (so nothing gets lost).
  function subjectsFor(p, g) {
    const band = bandFor(p.syl, g);
    const list = band ? band.subjects.map((s) => ({ en: s[0], si: s[1] || s[0] })) : [];
    content.filter((r) => inPath(r, p) && r.grade === g && r.subject && !list.some((s) => s.en === r.subject))
      .forEach((r) => { if (!list.some((s) => s.en === r.subject)) list.push({ en: r.subject, si: r.subject }); });
    // Ravi: no Sinhala subject in English medium Grades 1 to 5
    return list.filter((s) => !(p.syl === "local" && p.medium === "en" && g <= 5 && s.en === "Sinhala"));
  }
  // Sinhala medium shows Sinhala subject names. Everything else is English.
  // Sinhala medium shows Sinhala subject names. Everything else is English.
  const subjectName = (s, p) => (p && p.medium === "si" ? s.si : s.en);
  const isSi = () => !!(state.path && state.path.medium === "si");
  const typeLabel = (t) => (isSi() && t.si ? t.si : t.label);
  const isPlaylist = (r) => r.type === "videos" && "playlist" in r;
  // Lesson names from js/lessons.js (Local syllabus, by medium, grade and subject)
  function lessonsFor(p, g, subjectEn) {
    const L = window.LMS_LESSONS || {};
    const bySyl = L[p.syl] || {};
    const pick = (m) => (((bySyl[m] || {})[g] || {})[subjectEn]) || [];
    const own = pick(p.medium);
    return own.length ? own : pick("en");
  }
  const subjectNameByEn = (en, r) => {
    if (r.medium !== "si") return en;
    const band = bandFor(r.syllabus, r.grade);
    const hit = band && band.subjects.find((s) => s[0] === en);
    return hit && hit[1] ? hit[1] : en;
  };
  const isSinhala = (text) => /[඀-෿]/.test(text);
  const siClass = (text) => (isSinhala(text) ? " si" : "");

  /* ---------- 3. Icons ---------- */
  // Cute "kawaii" pictures drawn in code. FACE() adds eyes, rosy cheeks and a smile.
  const K = 'stroke="var(--on-pastel)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
  function FACE(x, y, s, gap) {
    s = s || 1; gap = (gap || 5.5) * s;
    const eye = (ex) => '<ellipse cx="' + ex + '" cy="' + y + '" rx="' + 2.3 * s + '" ry="' + 2.7 * s + '" fill="var(--on-pastel)"/>' +
      '<circle cx="' + (ex + .8 * s) + '" cy="' + (y - 1 * s) + '" r="' + .85 * s + '" fill="#fff"/>';
    const cheek = (cx) => '<ellipse cx="' + cx + '" cy="' + (y + 4 * s) + '" rx="' + 2.8 * s + '" ry="' + 1.7 * s + '" fill="#FF8FAB" opacity=".75"/>';
    return eye(x - gap) + eye(x + gap) + cheek(x - gap - 3 * s) + cheek(x + gap + 3 * s) +
      '<path d="M' + (x - 2.6 * s) + " " + (y + 3.2 * s) + "q" + 2.6 * s + " " + 2.8 * s + " " + 5.2 * s + ' 0" fill="none" stroke="var(--on-pastel)" stroke-width="' + 1.9 * s + '" stroke-linecap="round"/>';
  }
  const SPARK = (x, y, r, fill) => '<path d="M' + x + " " + (y - r) + "q" + r * .25 + " " + r * .75 + " " + r + " " + r + "q" + (-r * .75) + " " + r * .25 + " " + (-r) + " " + r +
    "q" + (-r * .25) + " " + (-r * .75) + " " + (-r) + " " + (-r) + "q" + r * .75 + " " + (-r * .25) + " " + r + " " + (-r) + 'z" fill="' + fill + '"/>';
  const ICONS = {
    papers: // smiling exam paper with a gold star
      '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="13" y="7" width="38" height="48" rx="9" fill="var(--cream)" ' + K + '/>' +
      '<path d="M21 17h22M21 23h14" stroke="var(--sky)" stroke-width="3.2" stroke-linecap="round"/>' + FACE(32, 35, 1) +
      '<path d="M49 41l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="var(--butter)" ' + K + '/>' + SPARK(10, 50, 4, "var(--accent)") + "</svg>",
    tutes: // happy pencil
      '<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="rotate(28 32 32)"><rect x="21" y="2" width="22" height="11" rx="5.5" fill="var(--rose)" ' + K + '/>' +
      '<rect x="21" y="11" width="22" height="6" fill="var(--lilac)" ' + K + '/><rect x="21" y="17" width="22" height="28" fill="var(--butter)" ' + K + '/>' +
      '<path d="M21 45h22L32 61z" fill="var(--peach)" ' + K + '/><path d="M28.5 55.5L32 61l3.5-5.5z" fill="var(--on-pastel)"/>' + FACE(32, 29, .9, 5) + "</g>" +
      SPARK(54, 10, 4.5, "var(--accent)") + SPARK(9, 52, 3.5, "var(--sky)") + "</svg>",
    notes: // smiling open book
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 17c-7-5-15-6-23-5v36c8-1 16 0 23 5 7-5 15-6 23-5V12c-8-1-16 0-23 5z" fill="var(--cream)" ' + K + '/>' +
      '<path d="M32 17v36" ' + K + '/><path d="M14 20c4-.4 8 0 12 1.6M38 21.6c4-1.6 8-2 12-1.6" stroke="var(--lilac)" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      FACE(32, 33, 1, 9) + '<path d="M44 4l1.4 3.6L49 9l-3.6 1.4L44 14l-1.4-3.6L39 9l3.6-1.4z" fill="var(--butter)" ' + K + '/></svg>',
    short: // smiling kite with bows
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 3l19 20-19 22-19-22z" fill="var(--rose)" ' + K + '/>' +
      '<path d="M32 3v42M13 23h38" stroke="var(--on-pastel)" stroke-width="1.6" opacity=".35"/>' + FACE(32, 22, .95) +
      '<path d="M32 45c-4 5 4 7 0 12" fill="none" ' + K + '/>' +
      '<path d="M32 50l-6-3v6zM32 50l6-3v6z" fill="var(--butter)" ' + K + '/><path d="M31 59l-5-2.5v5zM31 59l5-2.5v5z" fill="var(--sky)" ' + K + '/></svg>',
    videos: // happy little TV
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M23 6l9 9 9-9" fill="none" ' + K + '/><circle cx="23" cy="6" r="3" fill="var(--accent)" ' + K + '/><circle cx="41" cy="6" r="3" fill="var(--butter)" ' + K + '/>' +
      '<rect x="7" y="15" width="50" height="38" rx="12" fill="var(--sky)" ' + K + '/><rect x="13" y="21" width="38" height="26" rx="8" fill="var(--cream)" ' + K + '/>' +
      FACE(32, 32, 1) + '<path d="M17 53l-2 6M47 53l2 6" ' + K + '/></svg>',
    games: // smiling game controller
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 19h28c9 0 14 8 14 18v3c0 9-7 13-12 8l-6-6H22l-6 6c-5 5-12 1-12-8v-3c0-10 5-18 14-18z" fill="var(--lilac)" ' + K + '/>' +
      '<path d="M15 28v10M10 33h10" stroke="var(--on-pastel)" stroke-width="3.4" stroke-linecap="round"/>' +
      '<circle cx="47" cy="29" r="3.2" fill="var(--rose)" ' + K + '/><circle cx="53" cy="35" r="3.2" fill="var(--butter)" ' + K + '/>' + FACE(32, 30, .85, 5) +
      SPARK(32, 8, 4.5, "var(--accent)") + "</svg>"
  };
  ICONS.worksheets = ICONS.tutes;
  const SHIP = // a smiling little boat for the syllabus cards
    '<svg viewBox="0 0 80 70" aria-hidden="true"><path d="M40 6v36" ' + K + '/><path d="M42 9c12 6 20 18 22 31H42z" fill="var(--cream)" ' + K + '/>' +
    '<path d="M38 15c-9 6-15 15-17 25h17z" fill="var(--cream)" ' + K + '/><path d="M40 4l12 4-12 4" fill="var(--accent)" ' + K + '/>' +
    '<path d="M6 44h68c-2 10-10 17-20 17H26C16 61 8 54 6 44z" fill="var(--peach)" ' + K + '/>' + FACE(40, 51, .9, 6) +
    '<path d="M2 67c6-3 10-3 16 0s10 3 16 0 10-3 16 0 10 3 16 0 8-3 12 0" fill="none" stroke="var(--on-pastel)" stroke-width="2.5" stroke-linecap="round"/></svg>';
  const BOOKS = // smiling book for the subject cards
    '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="9" y="5" width="30" height="38" rx="6" fill="var(--cream)" ' + K + '/>' +
    '<path d="M15 5v38" stroke="var(--accent)" stroke-width="3"/><path d="M9 11h6" ' + K + '/>' + FACE(27, 22, .8, 5) +
    '<path d="M40 3l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" fill="var(--butter)" stroke="var(--on-pastel)" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  const TREE = '<svg class="isle-tree" viewBox="0 0 34 40" aria-hidden="true"><path d="M17 38c0-10 0-18 2-26" fill="none" stroke="var(--on-pastel)" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M19 12c-4-6-10-6-14-3 5 0 9 1 14 3zM19 12c3-6 10-8 14-5-5 0-10 2-14 5zM19 12c-1-5 2-10 7-11-2 4-4 7-7 11z" fill="var(--good)" stroke="var(--on-pastel)" stroke-width="2" stroke-linejoin="round"/></svg>';
  const FLAG = '<svg class="isle-flag" viewBox="0 0 26 30" aria-hidden="true"><path d="M4 2v27" stroke="var(--on-pastel)" stroke-width="3" stroke-linecap="round"/><path d="M5 3h17l-4 5 4 5H5z" fill="var(--accent)" stroke="var(--on-pastel)" stroke-width="2" stroke-linejoin="round"/></svg>';
  const TICK = '<svg class="done" viewBox="0 0 20 20" aria-label="Opened before"><circle cx="10" cy="10" r="9" fill="var(--good)"/><path d="M6 10.5l2.6 2.5L14 7.5" fill="none" stroke="var(--cream)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SPYGLASS = '<svg viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="40" fill="var(--sky)"/>' +
    '<path d="M56 56l14 14" stroke="var(--on-pastel)" stroke-width="9" stroke-linecap="round"/><path d="M57 57l12 12" stroke="var(--peach)" stroke-width="4.5" stroke-linecap="round"/>' +
    '<circle cx="40" cy="40" r="21" fill="var(--cream)" stroke="var(--on-pastel)" stroke-width="3.5"/>' + FACE(40, 39, 1.2) + SPARK(70, 20, 5, "var(--butter)") + "</svg>";
  const SUBJECT_COLOURS = ["sky", "mint", "lilac", "butter", "rose", "peach"];

  // The O/L Quest card on the home page (Local syllabus, Grade 11)
  const TROPHY = '<svg viewBox="0 0 96 96" aria-hidden="true"><path d="M28 14h40v22c0 13-9 22-20 22S28 49 28 36z" fill="var(--butter)" ' + K + '/>' +
    '<path d="M28 20H16c0 12 6 18 14 18M68 20h12c0 12-6 18-14 18" fill="none" ' + K + '/><path d="M42 58h12l3 12H39z" fill="var(--peach)" ' + K + '/>' +
    '<rect x="30" y="70" width="36" height="12" rx="5" fill="var(--rose)" ' + K + '/>' + FACE(48, 32, 1.3) +
    SPARK(12, 60, 6, "var(--accent)") + SPARK(86, 56, 5, "var(--sky)") + SPARK(82, 8, 4, "var(--accent)") + "</svg>";
  function questHtml() {
    const as = Array.from({ length: 9 }, (_, i) => '<span class="a-badge c-' + SUBJECT_COLOURS[i % SUBJECT_COLOURS.length] + '" style="--i:' + i + '">A</span>').join("");
    return '<section class="quest" aria-labelledby="questTitle"><div class="quest-pic">' + TROPHY + "</div>" +
      '<div class="quest-text"><h2 class="quest-title" id="questTitle">O/L QUEST</h2>' +
      '<p class="quest-sub">Let\'s make 9 As!</p>' +
      "<p>Nine As. Zero panic. Maybe one tiny snack break. Grab a pencil, wake up your brain and let's go A-hunting!</p>" +
      '<div class="a-row" aria-label="Nine A grades">' + as + "</div>" +
      '<div class="quest-go"><a class="btn btn-primary" href="#local-si-g11">Start in Sinhala medium</a>' +
      '<a class="btn" href="#local-en-g11">Start in English medium</a>' +
      '<a class="btn btn-mcq" href="https://drcjayawardena.github.io/ol-science-ict-quest/" target="_blank" rel="noopener">🎯 O/L MCQ quiz game</a></div></div></section>';
  }

  /* ---------- 4. Steps: syllabus and medium ---------- */
  function stepsBar(active, isLocal) {
    const steps = ["Syllabus"].concat(isLocal ? ["Medium"] : []).concat(["Grade"]);
    return '<ol class="steps-bar">' + steps.map((s, i) =>
      '<li class="' + (i < active ? "done" : i === active ? "on" : "") + '"><span>' + (i + 1) + "</span>" + s + "</li>").join("") + "</ol>";
  }

  function showSyllabusStep() {
    setIntro("Which syllabus do you follow?", "Step 1. Tap your school's syllabus.");
    $("chooser").innerHTML = stepsBar(0, true) + '<div class="choices">' + S.syllabuses.map((s) =>
      '<a class="choice c-' + s.colour + '" href="#' + (s.mediums.length > 1 ? s.id : s.id) + '">' + SHIP +
      "<b>" + esc(s.label) + "</b><span>" + esc(s.long) + "</span></a>").join("") + "</div>" + questHtml();
    showMap(false);
  }

  function showMediumStep(syl) {
    const s = sylInfo(syl);
    setIntro("Which medium do you learn in?", "Step 2. " + s.label + " syllabus has two mediums.");
    const glyph = { si: "අ", en: "Aa" };
    $("chooser").innerHTML = stepsBar(1, true) + '<div class="choices two">' + s.mediums.map((m) =>
      '<a class="choice medium c-' + (m === "si" ? "rose" : "sky") + '" href="#' + syl + "-" + m + '">' +
      '<span class="glyph" aria-hidden="true">' + glyph[m] + "</span>" + (m === "si"
        ? '<b class="si">' + esc(S.mediums.find((x) => x.id === "si").siLabel || mediumLabel(m)) + "</b><small>Sinhala medium</small>"
        : "<b>" + esc(mediumLabel(m)) + "</b>") + "</a>").join("") +
      '</div><p class="back-link"><a href="#start">‹ Pick a different syllabus</a></p>';
    showMap(false);
  }

  function setIntro(title, sub) { $("introTitle").textContent = title; $("introSub").textContent = sub || ""; }

  // Shows the map (true) or the step cards (false)
  function showMap(on) {
    $("chooser").hidden = on;
    $("world").hidden = !on;
    $("pathBar").hidden = !on || !state.path;
    if (on) {
      setIntro("Where shall we fly today?", "Pick your grade island.");
      $("pathValue").textContent = pathName(state.path);
    }
  }

  /* ---------- 5. The map ---------- */
  const islandsBox = $("islands");
  const world = $("world");
  let positions = {}; // grade -> {x, y}

  function renderIslands() {
    islandsBox.innerHTML = S.grades.map((g) =>
      '<button class="island c-' + g.colour + '" type="button" data-grade="' + g.grade + '">' +
        '<span class="isle-shape">' + TREE + '<span class="isle-num">' + g.grade + "</span>" +
          '<span class="isle-count" data-count></span>' + FLAG + "</span>" +
        '<span class="isle-label"><b>Grade ' + g.grade + "</b><small>" + esc(g.island) + "</small></span>" +
      "</button>").join("");
    islandsBox.querySelectorAll(".island").forEach((b) =>
      b.addEventListener("click", () => go(pathKey(state.path) + "-g" + b.dataset.grade)));
    renderIslandCounts();
  }

  function renderIslandCounts() {
    if (!state.path) return;
    islandsBox.querySelectorAll(".island").forEach((b) => {
      const g = Number(b.dataset.grade);
      const n = content.filter((r) => r.grade === g && inPath(r, state.path)).length;
      b.querySelector("[data-count]").textContent = n;
      b.classList.toggle("empty", n === 0);
      b.querySelector(".isle-flag").style.display = progress.visited.includes(g) ? "" : "none";
      b.setAttribute("aria-label", "Grade " + g + ", " + gradeInfo(g).island + ", " + n + " things to explore");
    });
  }

  // Place islands in a snake path that fits the screen width
  function layout() {
    if (world.hidden) return;
    const W = world.clientWidth;
    const cols = W >= 1000 ? 4 : W >= 680 ? 3 : 2;
    const rowH = 210, top = 120;
    const rows = Math.ceil(S.grades.length / cols);
    const cellW = W / cols;
    positions = {};
    S.grades.forEach((g, i) => {
      const r = Math.floor(i / cols);
      let c = i % cols;
      if (r % 2 === 1) c = cols - 1 - c;                   // every other row goes backwards
      const wobbleX = [0, .14, -.1, .08][i % 4] * cellW;   // small shifts so it looks hand-drawn
      const wobbleY = [0, 26, -14, 18][(i + r) % 4];
      positions[g.grade] = { x: (c + .5) * cellW + wobbleX, y: top + r * rowH + wobbleY };
    });
    world.style.height = (top + rows * rowH - 60) + "px";

    islandsBox.querySelectorAll(".island").forEach((b) => {
      const p = positions[b.dataset.grade];
      b.style.left = p.x + "px";
      b.style.top = p.y + "px";
    });
    drawRoute();
    placeBalloon(state.grade || store.get("lms-last-grade", 1), false);
  }

  // Smooth dotted line through every island
  function drawRoute() {
    const pts = S.grades.map((g) => positions[g.grade]).map((p) => ({ x: p.x, y: p.y - 24 }));
    let d = "M" + pts[0].x + " " + pts[0].y;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
      const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
      d += " C" + c1.x + " " + c1.y + " " + c2.x + " " + c2.y + " " + p2.x + " " + p2.y;
    }
    $("route").innerHTML = '<path d="' + d + '"/>';
  }

  function placeBalloon(grade, animate) {
    const p = positions[grade]; if (!p) return;
    const b = $("balloon");
    if (!animate) { b.style.transition = "none"; requestAnimationFrame(() => { b.style.transition = ""; }); }
    b.style.left = (p.x + 62) + "px";
    b.style.top = (p.y - 34) + "px";
    islandsBox.querySelectorAll(".island").forEach((x) => x.classList.toggle("current", Number(x.dataset.grade) === grade));
  }

  /* ---------- 6. Island panel ---------- */
  function go(hash) { if (location.hash === "#" + hash) onRoute(); else location.hash = hash; }

  let lastGrade = null;
  let shownPath = null; // which syllabus/medium the islands were last counted for
  function onRoute() {
    const h = location.hash.replace("#", "");

    // Step 1 and 2
    if (h === "start" || (!h && !state.path)) { closeSheet(); return showSyllabusStep(); }
    if (sylInfo(h) && sylInfo(h).mediums.length > 1) { closeSheet(); return showMediumStep(h); }

    if (h === "search") {
      if (state.query.length < 2) return go(state.path ? pathKey(state.path) : "start");
      if (state.path) { showMap(true); layout(); } else showSyllabusStep();
      renderSearch(); return openSheet();
    }

    // Map and island pages:  local-si | cambridge  (-g5 (-s1 (-papers)))
    const m = h.match(/^(local-si|local-en|[a-z]+)(?:-g(\d+)(?:-s(\d+)(?:-([a-z]+))?)?)?$/);
    const p = m && parsePath(m[1]);
    if (!p) {
      if (state.path) return go(pathKey(state.path));
      return go("start");
    }
    state.path = p; store.set("lms-path", p);
    showMap(true);
    if (shownPath !== pathKey(p)) { shownPath = pathKey(p); renderIslandCounts(); }
    layout();

    const g = m[2] ? Number(m[2]) : null;
    if (!g || !gradeInfo(g)) { state.grade = null; closeSheet(); return; }
    const subjects = subjectsFor(p, g);
    const sIdx = m[3] != null && subjects[Number(m[3])] ? Number(m[3]) : null;
    const t = sIdx != null && m[4] && typeInfo(m[4]) ? m[4] : null;

    const flying = g !== lastGrade && $("sheet").hidden && !reducedMotion();
    state.grade = g; state.subject = sIdx; state.type = t;
    visit(g);
    placeBalloon(g, true);
    lastGrade = g;
    const show = () => {
      $("sheet").classList.toggle("g1", isG1(g));
      if (t) renderList(g, sIdx, t);
      else if (sIdx != null) renderPlaces(g, sIdx);
      else renderSubjects(g);
      openSheet();
    };
    if (flying) setTimeout(show, 700); else show();
  }

  function parsePath(key) {
    const parts = key.split("-");
    const s = sylInfo(parts[0]);
    if (!s) return null;
    if (s.mediums.length > 1) return s.mediums.includes(parts[1]) ? { syl: s.id, medium: parts[1] } : null;
    return parts.length === 1 ? { syl: s.id, medium: s.mediums[0] } : null;
  }

  const reducedMotion = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function openSheet() { $("sheet").hidden = false; $("backdrop").hidden = false; }
  function closeSheet() { $("sheet").hidden = true; $("backdrop").hidden = true; }

  function crumbs(parts) {
    $("crumbs").innerHTML = parts.map((p, i) =>
      i === parts.length - 1 ? '<b class="' + siClass(p.label).trim() + '">' + esc(p.label) + "</b>"
        : '<a href="#' + p.hash + '" class="' + siClass(p.label).trim() + '">' + esc(p.label) + "</a> ›").join(" ");
  }

  const base = () => pathKey(state.path);
  const itemsFor = (g, subjectEn) => content.filter((r) => inPath(r, state.path) && r.grade === g && (!subjectEn || r.subject === subjectEn));

  function heroHtml(g, extra) {
    const info = gradeInfo(g);
    const band = bandFor(state.path.syl, g);
    return '<div class="isle-hero c-' + info.colour + '"><span class="big">' + g + "</span><div>" +
      '<h2 id="sheetTitle">' + esc(info.island) + "</h2>" +
      "<p>Grade " + g + (band ? " · " + esc(band.level) : "") + " · " + esc(pathName(state.path)) + "</p>" + (extra || "") + "</div></div>";
  }

  // Island page: choose a subject
  function renderSubjects(g) {
    crumbs([{ label: "Map", hash: base() }, { label: "Grade " + g }]);
    const subjects = subjectsFor(state.path, g);
    $("sheetBody").innerHTML = heroHtml(g) +
      (isSi() ? '<h3 class="section-title si">විෂයයක් තෝරන්න</h3>' : '<h3 class="section-title">Choose a subject</h3>') +
      '<div class="subjects">' + subjects.map((s, i) => {
        const n = itemsFor(g, s.en).length;
        const name = subjectName(s, state.path);
        return '<a class="subject c-' + SUBJECT_COLOURS[i % SUBJECT_COLOURS.length] + (n ? "" : " none") + '" href="#' + base() + "-g" + g + "-s" + i + '">' +
          BOOKS + '<b class="' + siClass(name).trim() + '">' + esc(name) + "</b><small>" + (isSi() ? (n ? "අයිතම " + n : "ළඟදීම") : (n ? n + " item" + (n > 1 ? "s" : "") : "Coming soon")) + "</small></a>";
      }).join("") + "</div>";
    $("sheetBody").scrollTop = 0;
  }

  // Subject page: the 6 places
  function renderPlaces(g, sIdx) {
    const s = subjectsFor(state.path, g)[sIdx];
    const name = subjectName(s, state.path);
    crumbs([{ label: "Map", hash: base() }, { label: "Grade " + g, hash: base() + "-g" + g }, { label: name }]);
    const items = itemsFor(g, s.en);
    $("sheetBody").innerHTML = heroHtml(g, '<p class="hero-subject' + siClass(name) + '">' + esc(name) + "</p>") +
      '<div class="places' + (isG1(g) ? " g1-places" : "") + '">' + typesFor(g).concat(!isG1(g) && items.some((r) => r.type === "worksheets") ? [typeInfo("worksheets")] : []).map((t) => {
        const n = items.filter((r) => r.type === t.id).length;
        return '<a class="place c-' + t.colour + (n ? "" : " none") + '" href="#' + base() + "-g" + g + "-s" + sIdx + "-" + t.id + '">' +
          '<span class="count">' + n + "</span>" + ICONS[t.id] +
          (isSi() ? '<b class="si">' : "<b>") + esc(typeLabel(t)) + "</b><small>" + esc(isSi() ? t.label : t.place) + "</small></a>";
      }).join("") + "</div>";
    $("sheetBody").scrollTop = 0;
  }

  // List of papers, tutes, etc.
  function renderList(g, sIdx, t) {
    const s = subjectsFor(state.path, g)[sIdx];
    const name = subjectName(s, state.path);
    const info = typeInfo(t);
    crumbs([{ label: "Map", hash: base() }, { label: "Grade " + g, hash: base() + "-g" + g },
      { label: name, hash: base() + "-g" + g + "-s" + sIdx }, { label: typeLabel(info) }]);
    const items = itemsFor(g, s.en).filter((r) => r.type === t)
      .sort((a, b) => (b.year || 0) - (a.year || 0) || a.title.localeCompare(b.title));
    const byTerm = t === "papers" && state.path && state.path.syl === "local";
    const lessons = ((t === "games" && !items.some((r) => r.lesson)) || byTerm) ? [] : lessonsFor(state.path, g, s.en);
    let body;
    if (byTerm) {
      // Local past papers are grouped by school term instead of by lesson
      const TERMS = isSi() ? ["පළමු වාරය", "දෙවන වාරය", "තෙවන වාරය"] : ["First Term", "Second Term", "Third Term"];
      const firstTerm = [1, 2, 3].find((n) => items.some((r) => Number(r.term) === n));
      body = '<div class="lessons">' + TERMS.map((tn, i) => {
        const mine = items.filter((r) => Number(r.term) === i + 1);
        return '<details class="lesson' + (mine.length ? " has" : "") + '"' + (i + 1 === firstTerm ? " open" : "") + "><summary>" +
          '<span class="lesson-no">' + (i + 1) + "</span>" +
          '<span class="lesson-name' + siClass(tn) + '">' + esc(tn) + "</span>" +
          '<span class="lesson-count">' + (mine.length ? mine.length : (isSi() ? "ළඟදීම" : "Soon")) + "</span></summary>" +
          (mine.length ? paperGrid(mine)
            : '<p class="lesson-empty">' + (isSi() ? "මෙම වාරයට තවම ප්‍රශ්න පත්‍ර නැත." : "No papers for this term yet. Check back soon!") + "</p>") +
          "</details>";
      }).join("") + "</div>";
      const other = items.filter((r) => !(Number(r.term) >= 1 && Number(r.term) <= 3));
      if (other.length) body += '<h3 class="section-title">' + (isSi() ? "වෙනත් ප්‍රශ්න පත්‍ර" : "Other papers") + '</h3><div class="list">' + other.map(resourceCard).join("") + "</div>";
    } else if (lessons.length) {
      // One block per lesson, in textbook order. Items with no lesson go last.
      const LW = isSi() ? "පාඩම" : "Lesson";
      body = '<p class="lesson-note">' + (isSi() ? "පාඩම " + lessons.length + " ක් · පාඩමක් තෝරන්න" : lessons.length + " lessons · tap a lesson to open it") + "</p>" +
        '<div class="lessons">' + lessons.map((ln, i) => {
          const mine = items.filter((r) => Number(r.lesson) === i + 1);
          return '<details class="lesson' + (mine.length ? " has" : "") + '"' + (mine.length ? " open" : "") + "><summary>" +
            '<span class="lesson-no">' + (i + 1) + "</span>" +
            '<span class="lesson-name' + siClass(ln) + '">' + esc(ln) + "</span>" +
            '<span class="lesson-count">' + (mine.length ? mine.length : (isSi() ? "ළඟදීම" : "Soon")) + "</span></summary>" +
            (mine.length ? paperGrid(mine)
              : '<p class="lesson-empty">' + (isSi() ? "මෙම පාඩමට තවම කිසිවක් නැත." : "Nothing for this lesson yet. Check back soon!") + "</p>") +
            "</details>";
        }).join("") + "</div>";
      const other = items.filter((r) => !(Number(r.lesson) >= 1 && Number(r.lesson) <= lessons.length));
      if (other.length) body += '<h3 class="section-title">' + (isSi() ? "සියලු පාඩම්" : "Whole subject") + '</h3><div class="list">' + other.map(resourceCard).join("") + "</div>";
      void LW;
    } else {
      body = items.length ? '<div class="list">' + items.map(resourceCard).join("") + "</div>" : emptyState();
    }
    $("sheetBody").innerHTML =
      '<div class="list-head c-' + info.colour + '"><span class="res-icon" style="width:64px;height:64px">' + ICONS[t] + "</span><div>" +
        '<h2 id="sheetTitle"' + (isSi() ? ' class="si"' : "") + '>' + esc(typeLabel(info)) + '</h2><p><span class="' + siClass(name).trim() + '">' + esc(name) + "</span> · Grade " + g + " · " + esc(info.place) + "</p></div></div>" + body;
    bindCards($("sheetBody"));
    $("sheetBody").scrollTop = 0;
  }

  function renderSearch() {
    const q = state.query.toLowerCase();
    crumbs([{ label: "Map", hash: state.path ? base() : "start" }, { label: "Search" }]);
    const items = content.filter((r) => (!state.path || inPath(r, state.path)) &&
      [r.title, r.subject, subjectNameByEn(r.subject, r), r.about, "grade " + r.grade, (typeInfo(r.type) || {}).label].join(" ").toLowerCase().includes(q));
    $("sheetBody").innerHTML =
      '<div class="list-head"><div><h2 id="sheetTitle">Search: “' + esc(state.query) + '”</h2><p>' + items.length + " found" +
      (state.path ? " in " + esc(pathName(state.path)) : "") + "</p></div></div>" +
      (items.length ? '<div class="list">' + items.map(resourceCard).join("") + "</div>" : emptyState());
    bindCards($("sheetBody"));
  }

  function emptyState() {
    return '<div class="empty-state">' + SPYGLASS + "<b>Nothing here yet</b>New things are added often. Try another place on this island.</div>";
  }

  function resourceCard(r) {
    const t = typeInfo(r.type) || { colour: "sky", label: r.type };
    const opened = progress.opened.includes(r.id);
    const action = r.type === "games" ? "Play" : r.type === "videos" ? "Watch" : "Open";
    const subj = r.subject ? subjectNameByEn(r.subject, r) : "";
    const typeTag = isPlaylist(r) ? "Playlist" : t.label;
    return '<button type="button" class="res" data-id="' + r.id + '">' +
      '<span class="res-icon c-' + t.colour + '">' + (ICONS[r.type] || "") + "</span>" +
      '<span class="res-main"><span class="res-title' + siClass(r.title) + '">' + esc(r.title) + "</span>" +
        '<span class="res-meta"><span class="tag">Grade ' + r.grade + "</span>" +
        (subj ? '<span class="tag medium' + siClass(subj) + '">' + esc(subj) + "</span>" : "") +
        '<span class="tag syl">' + esc(typeTag) + "</span>" +
        (r.year ? '<span class="tag">' + r.year + "</span>" : "") + "</span></span>" +
      '<span class="res-go">' + (opened ? TICK : "") + action + " ›</span></button>";
  }

  // Model papers that come with an answer sheet: one small card with two buttons
  function paperGrid(list) {
    const pairs = list.filter((r) => r.answers), rest = list.filter((r) => !r.answers);
    const A = isSi() ? ["ප්‍රශ්න පත්‍රය", "පිළිතුරු"] : [pairs.some((r) => r.type === "worksheets") ? "Worksheet" : "Paper", "Answers"];
    return (pairs.length ? '<div class="mp-grid">' + pairs.map((r, i) =>
      '<div class="mp-card c-' + ["sky", "mint", "butter", "rose", "lilac"][i % 5] + '">' +
        '<span class="mp-name' + siClass(r.title) + '">' + (progress.opened.includes(r.id) ? TICK : "") + esc(r.title) + "</span>" +
        '<span class="mp-btns"><a class="mp-btn" data-open="' + r.id + '" href="' + esc(encodeURI(r.file)) + '" target="_blank" rel="noopener">📄 ' + A[0] + "</a>" +
        '<a class="mp-btn ans" href="' + esc(encodeURI(r.answers)) + '" target="_blank" rel="noopener">✅ ' + A[1] + "</a></span></div>").join("") + "</div>" : "") +
      (rest.length ? '<div class="list">' + rest.map(resourceCard).join("") + "</div>" : "");
  }

  function bindCards(root) {
    root.querySelectorAll("[data-open]").forEach((a) => a.addEventListener("click", () => {
      const id = Number(a.dataset.open);
      if (!progress.opened.includes(id)) { progress.opened.push(id); store.set("lms-opened", progress.opened); }
    }));
    root.querySelectorAll(".res").forEach((b) =>
      b.addEventListener("click", () => openResource(content.find((r) => String(r.id) === b.dataset.id))));
  }

  /* ---------- 7. Viewer pop-up ---------- */
  let stopGame = null;

  function youtubeId(url) {
    const m = String(url || "").match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : null;
  }
  // Videos play inside the page when the site is hosted online.
  // Opened as a local file or in a preview, a "Watch on YouTube" button is shown instead.
  const canEmbed = /^https?:$/.test(location.protocol) && !/claude/i.test(location.hostname);

  function openResource(r) {
    if (!r) return;
    const t = typeInfo(r.type) || { colour: "sky" };
    if (!progress.opened.includes(r.id)) {
      progress.opened.push(r.id); store.set("lms-opened", progress.opened);
      addStars(1, "First time here! +1 star");
    }
    const subj = r.subject ? subjectNameByEn(r.subject, r) : "";
    const card = $("modalCard");
    card.classList.toggle("g1", Number(r.grade) <= 3 && r.syllabus === "local");
    const head =
      '<button class="icon-btn modal-close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg></button>' +
      '<h2 class="' + siClass(r.title).trim() + '">' + esc(r.title) + "</h2>" +
      '<p class="modal-about">Grade ' + r.grade + (subj ? ' · <span class="' + siClass(subj).trim() + '">' + esc(subj) + "</span>" : "") +
      " · " + esc(pathName({ syl: r.syllabus, medium: r.medium })) +
      (r.about ? "<br>" + esc(r.about) : "") + "</p>";

    if (r.type === "games" || (r.type === "videos" && r.game)) {
      card.innerHTML = head + '<div id="gameBox"></div>';
      const game = window.LMS_GAMES && window.LMS_GAMES[r.game];
      if (game) stopGame = game($("gameBox"), r, { addStars: (n) => addStars(n, "Well played! +" + n + " stars") });
      else $("gameBox").innerHTML = '<p class="note">This game is not set up yet.</p>';
    } else if (r.type === "videos" && isPlaylist(r)) {
      // A whole YouTube playlist
      const list = (String(r.playlist).match(/[?&]list=([\w-]+)/) || [])[1];
      let body;
      if (list && canEmbed) {
        body = '<div class="video-box"><iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=' + list + '" title="' + esc(r.title) + '" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
      } else if (list) {
        body = '<div class="video-box c-' + t.colour + '">' + ICONS.videos + '</div><div class="modal-actions"><a class="btn btn-primary" href="https://www.youtube.com/playlist?list=' + list + '" target="_blank" rel="noopener">Open the playlist on YouTube</a></div>';
      } else {
        body = '<div class="video-box c-lilac"><div>' + ICONS.videos + "<p><strong>Playlist coming soon</strong></p></div></div>";
      }
      card.innerHTML = head + body;
    } else if (r.type === "videos" && /\.(mp4|webm|m4v)$/i.test(r.video || "")) {
      // A video file saved in the files folder
      card.innerHTML = head + '<div class="video-box"><video controls preload="metadata" src="' + esc(encodeURI(r.video)) + '"></video></div>';
    } else if (r.type === "videos") {
      const id = youtubeId(r.video);
      let body;
      if (id && canEmbed) {
        body = '<div class="video-box"><iframe src="https://www.youtube-nocookie.com/embed/' + id + '" title="' + esc(r.title) + '" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
      } else if (id) {
        body = '<div class="video-box c-' + t.colour + '">' + ICONS.videos + '</div><div class="modal-actions"><a class="btn btn-primary" href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener">Watch on YouTube</a></div>';
      } else {
        body = '<div class="video-box c-' + t.colour + '"><div>' + ICONS.videos + "<p><strong>Video coming soon</strong></p></div></div>";
      }
      card.innerHTML = head + body;
    } else {
      card.innerHTML = head +
        '<div class="doc-preview c-' + t.colour + '">' + ICONS[r.type] + "<div><strong>" + esc((typeInfo(r.type) || {}).label || "") + "</strong>" +
          (r.year ? " · " + r.year : "") + "<br><code>" + esc(r.file || "No file yet") + "</code></div></div>" +
        '<div class="modal-actions">' +
          '<a class="btn btn-primary" id="openFile" href="' + esc(r.file ? encodeURI(r.file) : "#") + '" target="_blank" rel="noopener">Open</a>' +
          '<a class="btn" id="downloadFile" href="' + esc(r.file ? encodeURI(r.file) : "#") + '" download>Download</a></div>' +
        '<p class="note" id="fileNote" hidden></p>';
      checkFile(r.file);
    }
    card.querySelector(".modal-close").addEventListener("click", closeModal);
    $("modal").hidden = false;
    card.querySelector(".modal-close").focus();
    // refresh tick marks in lists
    if (!$("sheet").hidden) {
      if (state.type && location.hash !== "#search") renderList(state.grade, state.subject, state.type);
      else if (location.hash === "#search") renderSearch();
    }
  }

  // If the PDF is not uploaded yet, say so instead of opening an error page
  function checkFile(path) {
    if (!path || !/^https?:$/.test(location.protocol)) return;
    fetch(encodeURI(path), { method: "HEAD" }).then((res) => {
      if (res.ok) return;
      ["openFile", "downloadFile"].forEach((id) => { const a = $(id); if (a) { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); a.style.opacity = .5; } });
      const n = $("fileNote"); if (n) { n.hidden = false; n.textContent = "This file has not been uploaded yet. It will open here once it is added."; }
    }).catch(() => {});
  }

  function closeModal() {
    if (stopGame) { stopGame(); stopGame = null; }
    $("modal").hidden = true;
    $("modalCard").innerHTML = "";
  }

  /* ---------- 8. Stars, footer, start-up ---------- */
  function addStars(n, message) {
    progress.stars += n; store.set("lms-stars", progress.stars);
    $("starCount").textContent = progress.stars;
    const b = $("starsBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
    if (message) toast(message);
  }
  function visit(g) {
    store.set("lms-last-grade", g);
    if (!progress.visited.includes(g)) { progress.visited.push(g); store.set("lms-visited", progress.visited); renderIslandCounts(); }
  }

  let toastTimer;
  function toast(text) {
    const t = $("toast"); t.textContent = text; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2200);
  }

  function fillSiteText() {
    const o = S.owner;
    document.title = S.siteName;
    $("brandName").textContent = S.siteName;
    $("footerSite").textContent = S.siteName;
    $("tagline").textContent = S.tagline;
    $("footerSite2").textContent = S.siteName;
    $("ownerName").textContent = o.name;
    $("ownerQual").textContent = o.qualification;
    $("ownerPhoneText").textContent = o.phone; $("ownerPhone").href = "tel:" + o.phone.replace(/\s/g, "");
    $("ownerEmailText").textContent = o.email; $("ownerEmail").href = "mailto:" + o.email;
    // Co-founder section
    $("founderName").textContent = o.name;
    $("founderRole").textContent = o.role || "Co-founder";
    $("founderQual").textContent = o.qualification;
    $("founderAbout").textContent = o.about || "";
    $("founderAbout").hidden = !o.about;
    if (o.photo) { $("founderPhoto").src = o.photo; document.querySelector(".footer-person img").src = o.photo; }
    $("founderPhoto").alt = o.name;
    $("founderEmailBtn").href = "mailto:" + o.email;
    // WhatsApp: every .wa-link opens a chat with a friendly first message
    const wa = String(o.whatsapp || "").replace(/\D/g, "");
    document.querySelectorAll(".wa-link").forEach((a) => {
      if (!wa) { a.hidden = true; return; }
      a.href = "https://wa.me/" + wa + "?text=" + encodeURIComponent("Hi " + o.name.split(" ")[0] + "! I have a question about " + S.siteName + ".");
    });
    $("founderWaText").textContent = "WhatsApp " + o.name.split(" ")[0];
    $("founderEmailBtn").textContent = "Email " + o.name.split(" ")[0];
    $("year").textContent = new Date().getFullYear();
    $("starCount").textContent = progress.stars;
  }

  // Back goes one level up: list -> subject -> island -> map
  function goUp() {
    if (location.hash === "#search") return go(state.path ? base() : "start");
    if (state.type) return go(base() + "-g" + state.grade + "-s" + state.subject);
    if (state.subject != null) return go(base() + "-g" + state.grade);
    go(base());
  }

  function wireEvents() {
    $("sheetClose").addEventListener("click", () => go(state.path ? base() : "start"));
    $("backdrop").addEventListener("click", () => go(state.path ? base() : "start"));
    $("sheetBack").addEventListener("click", goUp);
    $("modal").addEventListener("click", (e) => { if (e.target === $("modal")) closeModal(); });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!$("modal").hidden) closeModal(); else if (!$("sheet").hidden) goUp();
    });
    $("starsBtn").addEventListener("click", () =>
      toast("You have " + progress.stars + " stars and visited " + progress.visited.length + " of " + S.grades.length + " islands"));

    let searchTimer;
    $("searchBox").addEventListener("input", (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.query = e.target.value.trim();
        if (state.query.length >= 2) go("search");
        else if (location.hash === "#search") go(state.path ? base() : "start");
      }, 250);
    });

    $("clearPreview").addEventListener("click", () => {
      store.remove("lms-admin-content");
      content = window.LMS_CONTENT || [];
      $("previewBanner").hidden = true;
      renderIslandCounts(); onRoute();
    });

    window.addEventListener("hashchange", onRoute);
    let resizeTimer;
    window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(layout, 120); });
  }

  // Start: a returning child goes straight to their own map
  fillSiteText();
  renderIslands();
  wireEvents();
  if (!location.hash && state.path) location.replace("#" + pathKey(state.path));
  lastGrade = -1; // open straight away if the page loads on an island address
  const firstHash = location.hash.match(/-g(\d+)/);
  if (firstHash) lastGrade = Number(firstHash[1]);
  onRoute();
})();
