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
    return list;
  }
  // Sinhala medium shows Sinhala subject names. Everything else is English.
  const subjectName = (s, p) => (p && p.medium === "si" ? s.si : s.en);
  const subjectNameByEn = (en, r) => {
    if (r.medium !== "si") return en;
    const band = bandFor(r.syllabus, r.grade);
    const hit = band && band.subjects.find((s) => s[0] === en);
    return hit && hit[1] ? hit[1] : en;
  };
  const isSinhala = (text) => /[඀-෿]/.test(text);
  const siClass = (text) => (isSinhala(text) ? " si" : "");

  /* ---------- 3. Icons ---------- */
  const K = 'stroke="var(--on-pastel)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const ICONS = {
    papers: // lighthouse
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 18l13 5M56 18l-13 5" ' + K + '/>' +
      '<path d="M25 26h14l4 30H21z" fill="var(--cream)" ' + K + '/><path d="M24 36h16M22.6 46h18.8" stroke="var(--accent)" stroke-width="5"/>' +
      '<path d="M25 26h14l4 30H21z" fill="none" ' + K + '/><rect x="24" y="14" width="16" height="12" rx="2" fill="var(--butter)" ' + K + '/>' +
      '<path d="M22 14h20L32 6z" fill="var(--accent)" ' + K + '/><path d="M14 57h36" ' + K + '/></svg>',
    tutes: // treehouse
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M29 38h6v19h-6z" fill="var(--peach)" ' + K + '/>' +
      '<circle cx="32" cy="24" r="18" fill="var(--mint)" ' + K + '/><path d="M22 26h20v12H22z" fill="var(--cream)" ' + K + '/>' +
      '<path d="M19 27l13-10 13 10" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="29" y="30" width="6" height="8" fill="var(--sky)" ' + K + '/><path d="M18 57h28" ' + K + '/></svg>',
    notes: // open book
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 16c-6-4-14-5-22-4v38c8-1 16 0 22 4 6-4 14-5 22-4V12c-8-1-16 0-22 4z" fill="var(--cream)" ' + K + '/>' +
      '<path d="M32 16v38" ' + K + '/><path d="M16 22h10M16 30h10M16 38h8M38 22h10M38 30h10M38 38h6" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/></svg>',
    short: // kite
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M30 4l18 18-14 20L14 24z" fill="var(--rose)" ' + K + '/>' +
      '<path d="M30 4l4 38M14 24l34-2" ' + K + '/><path d="M34 42c-2 6 4 8 2 14" fill="none" ' + K + '/>' +
      '<path d="M33 49l-5 2M37 54l-5 2" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/></svg>',
    videos: // movie tent
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 8L6 54h52z" fill="var(--cream)" ' + K + '/>' +
      '<path d="M32 8l-8 46M32 8l8 46" stroke="var(--accent)" stroke-width="3"/><path d="M32 8L6 54h52z" fill="none" ' + K + '/>' +
      '<circle cx="32" cy="38" r="9" fill="var(--butter)" ' + K + '/><path d="M29.5 34v8l6.5-4z" fill="var(--on-pastel)"/><path d="M32 8V3" ' + K + '/></svg>',
    games: // ferris wheel
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 30L20 58M32 30l12 28M16 58h32" ' + K + '/>' +
      '<circle cx="32" cy="28" r="20" fill="var(--cream)" ' + K + '/><path d="M32 8v40M12 28h40M18 14l28 28M46 14L18 42" stroke="var(--on-pastel)" stroke-width="2"/>' +
      '<circle cx="32" cy="8" r="4" fill="var(--rose)" ' + K + '/><circle cx="52" cy="28" r="4" fill="var(--sky)" ' + K + '/>' +
      '<circle cx="12" cy="28" r="4" fill="var(--mint)" ' + K + '/><circle cx="32" cy="48" r="4" fill="var(--butter)" ' + K + '/><circle cx="32" cy="28" r="3" fill="var(--accent)"/></svg>'
  };
  const SHIP = // a little boat for the syllabus cards
    '<svg viewBox="0 0 80 70" aria-hidden="true"><path d="M40 6v40" ' + K + '/><path d="M40 8l24 34H40z" fill="var(--cream)" ' + K + '/>' +
    '<path d="M38 14L18 42h20z" fill="var(--cream)" ' + K + '/><path d="M40 6l12 4-12 4" fill="var(--accent)" ' + K + '/>' +
    '<path d="M8 48h64l-8 14H16z" fill="var(--paper)" ' + K + '/><path d="M2 66c6-3 10-3 16 0s10 3 16 0 10-3 16 0 10 3 16 0 8-3 12 0" fill="none" stroke="var(--on-pastel)" stroke-width="2.5" stroke-linecap="round"/></svg>';
  const BOOKS = // subject card picture
    '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="10" width="10" height="32" rx="2" fill="var(--cream)" ' + K + '/>' +
    '<rect x="16" y="6" width="10" height="36" rx="2" fill="var(--paper)" ' + K + '/><path d="M28 12l8-2 7 30-8 2z" fill="var(--cream)" ' + K + '/>' +
    '<path d="M6 34h10M16 14h10" stroke="var(--accent)" stroke-width="3"/></svg>';
  const TREE = '<svg class="isle-tree" viewBox="0 0 34 40" aria-hidden="true"><path d="M17 38c0-10 0-18 2-26" fill="none" stroke="var(--on-pastel)" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M19 12c-4-6-10-6-14-3 5 0 9 1 14 3zM19 12c3-6 10-8 14-5-5 0-10 2-14 5zM19 12c-1-5 2-10 7-11-2 4-4 7-7 11z" fill="var(--good)" stroke="var(--on-pastel)" stroke-width="2" stroke-linejoin="round"/></svg>';
  const FLAG = '<svg class="isle-flag" viewBox="0 0 26 30" aria-hidden="true"><path d="M4 2v27" stroke="var(--on-pastel)" stroke-width="3" stroke-linecap="round"/><path d="M5 3h17l-4 5 4 5H5z" fill="var(--accent)" stroke="var(--on-pastel)" stroke-width="2" stroke-linejoin="round"/></svg>';
  const TICK = '<svg class="done" viewBox="0 0 20 20" aria-label="Opened before"><circle cx="10" cy="10" r="9" fill="var(--good)"/><path d="M6 10.5l2.6 2.5L14 7.5" fill="none" stroke="var(--cream)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SPYGLASS = '<svg viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="40" fill="var(--sky)"/><path d="M22 58l34-26 8 10-34 26z" fill="var(--butter)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M56 32l6-5 9 11-6 5z" fill="var(--peach)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><path d="M38 64l-6 14M32 78h14" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/></svg>';
  const SUBJECT_COLOURS = ["sky", "mint", "lilac", "butter", "rose", "peach"];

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
      "<b>" + esc(s.label) + "</b><span>" + esc(s.long) + "</span><small>" + esc(s.about) + "</small></a>").join("") + "</div>";
    showMap(false);
  }

  function showMediumStep(syl) {
    const s = sylInfo(syl);
    setIntro("Which medium do you learn in?", "Step 2. " + s.label + " syllabus has two mediums.");
    const glyph = { si: "අ", en: "Aa" };
    $("chooser").innerHTML = stepsBar(1, true) + '<div class="choices two">' + s.mediums.map((m) =>
      '<a class="choice medium c-' + (m === "si" ? "rose" : "sky") + '" href="#' + syl + "-" + m + '">' +
      '<span class="glyph" aria-hidden="true">' + glyph[m] + "</span><b>" + esc(mediumLabel(m)) + "</b>" +
      "<small>" + (m === "si" ? "Subjects are shown in Sinhala." : "Subjects are shown in English.") + "</small></a>").join("") +
      '</div><p class="back-link"><a href="#start">‹ Pick a different syllabus</a></p>';
    showMap(false);
  }

  function setIntro(title, sub) { $("introTitle").textContent = title; $("introSub").textContent = sub || ""; }

  // Shows the map (true) or the step cards (false)
  function showMap(on) {
    $("chooser").hidden = on;
    $("world").hidden = !on;
    $("pathBar").hidden = !on || !state.path;
    $("newestSection").hidden = !state.path;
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
    if (shownPath !== pathKey(p)) { shownPath = pathKey(p); renderIslandCounts(); renderNewest(); }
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
      '<h3 class="section-title">Choose a subject</h3>' +
      '<div class="subjects">' + subjects.map((s, i) => {
        const n = itemsFor(g, s.en).length;
        const name = subjectName(s, state.path);
        return '<a class="subject c-' + SUBJECT_COLOURS[i % SUBJECT_COLOURS.length] + (n ? "" : " none") + '" href="#' + base() + "-g" + g + "-s" + i + '">' +
          BOOKS + '<b class="' + siClass(name).trim() + '">' + esc(name) + "</b><small>" + (n ? n + " item" + (n > 1 ? "s" : "") : "Coming soon") + "</small></a>";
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
      '<div class="places">' + S.types.map((t) => {
        const n = items.filter((r) => r.type === t.id).length;
        return '<a class="place c-' + t.colour + (n ? "" : " none") + '" href="#' + base() + "-g" + g + "-s" + sIdx + "-" + t.id + '">' +
          '<span class="count">' + n + "</span>" + ICONS[t.id] +
          "<b>" + esc(t.label) + "</b><small>" + esc(t.place) + "</small></a>";
      }).join("") + "</div>";
    $("sheetBody").scrollTop = 0;
  }

  // List of papers, tutes, etc.
  function renderList(g, sIdx, t) {
    const s = subjectsFor(state.path, g)[sIdx];
    const name = subjectName(s, state.path);
    const info = typeInfo(t);
    crumbs([{ label: "Map", hash: base() }, { label: "Grade " + g, hash: base() + "-g" + g },
      { label: name, hash: base() + "-g" + g + "-s" + sIdx }, { label: info.label }]);
    const items = itemsFor(g, s.en).filter((r) => r.type === t)
      .sort((a, b) => (b.year || 0) - (a.year || 0) || a.title.localeCompare(b.title));
    $("sheetBody").innerHTML =
      '<div class="list-head c-' + info.colour + '"><span class="res-icon" style="width:64px;height:64px">' + ICONS[t] + "</span><div>" +
        '<h2 id="sheetTitle">' + esc(info.label) + '</h2><p><span class="' + siClass(name).trim() + '">' + esc(name) + "</span> · Grade " + g + " · " + esc(info.place) + "</p></div></div>" +
      (items.length ? '<div class="list">' + items.map(resourceCard).join("") + "</div>" : emptyState());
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

  function bindCards(root) {
    root.querySelectorAll(".res").forEach((b) =>
      b.addEventListener("click", () => openResource(content.find((r) => String(r.id) === b.dataset.id))));
  }

  // The three shelves under the map: Lesson Videos, Lesson Playlists, Learning Games
  const isPlaylist = (r) => r.type === "videos" && "playlist" in r;
  const SHELVES = [
    { title: "Lesson Videos", sub: "Watch one lesson at a time", type: "videos", colour: "rose", test: (r) => r.type === "videos" && !isPlaylist(r) },
    { title: "Lesson Playlists", sub: "Whole topics, one video after another", type: "videos", colour: "lilac", test: isPlaylist },
    { title: "Learning Games", sub: "Play, practise and earn stars", type: "games", colour: "peach", test: (r) => r.type === "games" }
  ];
  function renderNewest() {
    if (!state.path) return;
    $("newest").innerHTML = SHELVES.map((sh) => {
      const items = content.filter((r) => inPath(r, state.path) && sh.test(r)).sort((a, b) => a.grade - b.grade || b.id - a.id).slice(0, 8);
      return '<section class="shelf c-' + sh.colour + '"><div class="shelf-head"><span class="shelf-icon">' + ICONS[sh.type] + "</span><div><h2>" + sh.title +
        "</h2><p>" + sh.sub + " · " + esc(pathName(state.path)) + "</p></div></div>" +
        (items.length ? '<div class="card-row">' + items.map(resourceCard).join("") + "</div>"
          : '<p class="shelf-empty">Coming soon for this syllabus.</p>') + "</section>";
    }).join("");
    bindCards($("newest"));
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
    const head =
      '<button class="icon-btn modal-close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg></button>' +
      '<h2 class="' + siClass(r.title).trim() + '">' + esc(r.title) + "</h2>" +
      '<p class="modal-about">Grade ' + r.grade + (subj ? ' · <span class="' + siClass(subj).trim() + '">' + esc(subj) + "</span>" : "") +
      " · " + esc(pathName({ syl: r.syllabus, medium: r.medium })) +
      (r.about ? "<br>" + esc(r.about) : "") + "</p>";

    if (r.type === "games") {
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
    renderNewest();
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
    $("ownerName").textContent = o.name;
    $("ownerName2").textContent = o.name;
    $("ownerQual").textContent = o.qualification;
    $("ownerPhone").textContent = o.phone; $("ownerPhone").href = "tel:" + o.phone.replace(/\s/g, "");
    $("ownerEmail").textContent = o.email; $("ownerEmail").href = "mailto:" + o.email;
    $("year").textContent = new Date().getFullYear();
    $("starCount").textContent = progress.stars;

    document.querySelectorAll(".copy").forEach((btn) => btn.addEventListener("click", () => {
      const text = $(btn.dataset.copy).textContent;
      const done = () => { btn.textContent = "Copied"; setTimeout(() => { btn.textContent = "Copy"; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => selectText($(btn.dataset.copy)));
      else selectText($(btn.dataset.copy));
    }));
  }
  function selectText(el) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }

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
      renderIslandCounts(); renderNewest(); onRoute();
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
