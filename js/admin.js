/* =====================================================================
   ADMIN PANEL  —  add, edit and delete content (front end only)
   ---------------------------------------------------------------------
   How it works without a server:
   - It starts from js/content.js.
   - Your changes are kept in this browser (localStorage), so the
     student site on the same browser shows them straight away.
   - "Publish changes" builds a new content.js for you to paste into
     your website folder.
   When a real back end is added later (e.g. Firebase), replace the
   load() and save() functions below with calls to it.
   ===================================================================== */

(function () {
  "use strict";

  const S = window.LMS_SETTINGS;
  const ORIGINAL = window.LMS_CONTENT || [];
  const KEY = "lms-admin-content";
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const typeInfo = (t) => S.types.find((x) => x.id === t) || { label: t, colour: "sky" };
  const gradeColour = (g) => (S.grades.find((x) => x.grade === g) || {}).colour || "sky";
  const label = (list, id) => (list.find((x) => x.id === id) || {}).label || id;
  const FILE_TYPES = ["papers", "tutes", "notes", "short", "worksheets"];

  /* ---------- Load and save ---------- */
  function load() {
    try { const v = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(v)) return v; } catch (e) { /* ignore */ }
    return JSON.parse(JSON.stringify(ORIGINAL));
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { toast("This browser blocked saving. Use Publish to copy your changes."); }
    markUnsaved();
  }
  let items = load();
  let editingId = null;
  const originalIds = new Set(ORIGINAL.map((r) => r.id));

  function isChanged() { return JSON.stringify(items) !== JSON.stringify(ORIGINAL); }
  function markUnsaved() { $("unsavedDot").hidden = !isChanged(); }

  /* ---------- Sign in (demo) ---------- */
  function signedIn() { try { return sessionStorage.getItem("lms-admin") === "1"; } catch (e) { return false; } }
  $("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    try { sessionStorage.setItem("lms-admin", "1"); } catch (err) { /* ignore */ }
    showApp();
  });
  $("signOut").addEventListener("click", () => {
    try { sessionStorage.removeItem("lms-admin"); } catch (e) { /* ignore */ }
    $("app").hidden = true; $("login").hidden = false;
  });
  function showApp() { $("login").hidden = true; $("app").hidden = false; show("overview"); }

  /* ---------- Views ---------- */
  function show(view) {
    document.querySelectorAll(".view").forEach((v) => { v.hidden = v.id !== "view-" + view; });
    document.querySelectorAll("#sideNav button").forEach((b) => {
      if (b.dataset.view === view) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    if (view === "overview") renderOverview();
    if (view === "content") renderTable();
    if (view === "edit" && editingId == null) fillForm(null);
    if (view === "publish") $("exportBox").value = buildExport();
    window.scrollTo(0, 0);
  }
  $("sideNav").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.view === "edit") editingId = null;
    show(b.dataset.view);
  });
  document.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => { editingId = null; show(b.dataset.go); }));

  /* ---------- Overview ---------- */
  function renderOverview() {
    $("ownerFirst").textContent = S.owner.name.split(" ")[0];
    $("siteName").textContent = S.siteName;

    $("typeTiles").innerHTML = S.types.map((t) =>
      '<button type="button" class="tile c-' + t.colour + '" data-type="' + t.id + '"><b>' + items.filter((r) => r.type === t.id).length +
      "</b><span>" + esc(t.label) + "</span></button>").join("");
    $("typeTiles").querySelectorAll(".tile").forEach((b) => b.addEventListener("click", () => {
      $("fType").value = b.dataset.type; show("content");
    }));

    const max = Math.max(1, ...S.grades.map((g) => items.filter((r) => r.grade === g.grade).length));
    $("gradeBars").innerHTML = S.grades.map((g) => {
      const n = items.filter((r) => r.grade === g.grade).length;
      return '<div class="bar c-' + g.colour + '"><span>Grade ' + g.grade + '</span><span class="bar-track"><span class="bar-fill" style="width:' +
        (n / max * 100) + '%"></span></span><span>' + n + "</span></div>";
    }).join("");

    const split = (title, list, field, colours) => {
      const total = items.length || 1;
      return '<div class="split"><div class="split-label"><b>' + title + "</b></div><div class=\"split-track\">" +
        list.map((o, i) => '<span class="c-' + colours[i] + '" style="width:' + (items.filter((r) => r[field] === o.id).length / total * 100) + '%"></span>').join("") +
        '</div><div class="legend">' + list.map((o, i) => '<span class="c-' + colours[i] + '"><i></i>' + esc(o.label) + " " + items.filter((r) => r[field] === o.id).length + "</span>").join("") + "</div></div>";
    };
    $("splits").innerHTML = split("Medium", S.mediums, "medium", ["sky", "rose"]) + split("Syllabus", S.syllabuses, "syllabus", ["mint", "lilac", "peach"]);

    $("recent").innerHTML = items.slice().sort((a, b) => b.id - a.id).slice(0, 5).map((r) =>
      "<li><span>" + esc(r.title) + "</span><span>Grade " + r.grade + " · " + esc(typeInfo(r.type).label) + "</span></li>").join("");
  }

  /* ---------- Content table ---------- */
  const opt = (v, t) => '<option value="' + esc(v) + '">' + esc(t) + "</option>";
  function fillSelects() {
    const grades = S.grades.map((g) => opt(g.grade, "Grade " + g.grade)).join("");
    const types = S.types.map((t) => opt(t.id, t.label)).join("");
    const mediums = S.mediums.map((m) => opt(m.id, m.label)).join("");
    const syls = S.syllabuses.map((s) => opt(s.id, s.label)).join("");
    $("fGrade").innerHTML = opt("", "All grades") + grades;
    $("fType").innerHTML = opt("", "All types") + types;
    $("fMedium").innerHTML = opt("", "All mediums") + mediums;
    $("fSyllabus").innerHTML = opt("", "All syllabuses") + syls;
    $("iGrade").innerHTML = grades; $("iType").innerHTML = types; $("iMedium").innerHTML = mediums; $("iSyllabus").innerHTML = syls;
  }
  ["fSearch", "fGrade", "fType", "fMedium", "fSyllabus"].forEach((id) => $(id).addEventListener("input", renderTable));

  let confirmId = null;
  function renderTable() {
    const q = $("fSearch").value.trim().toLowerCase();
    const g = $("fGrade").value, t = $("fType").value, m = $("fMedium").value, s = $("fSyllabus").value;
    const list = items.filter((r) =>
      (!g || r.grade === Number(g)) && (!t || r.type === t) && (!m || r.medium === m) && (!s || r.syllabus === s) &&
      (!q || (r.title + " " + (r.subject || "")).toLowerCase().includes(q))
    ).sort((a, b) => a.grade - b.grade || a.type.localeCompare(b.type) || b.id - a.id);

    $("contentCount").textContent = list.length + " of " + items.length + " items";
    $("rows").innerHTML = list.length ? list.map((r) => {
      const ti = typeInfo(r.type);
      const actions = confirmId === r.id
        ? '<span class="row-actions"><span class="confirm-text">Delete this?</span><button class="btn btn-small" data-yes="' + r.id + '">Yes, delete</button><button class="link-btn" data-no>Keep</button></span>'
        : '<span class="row-actions"><button class="link-btn" data-edit="' + r.id + '">Edit</button><button class="link-btn danger" data-del="' + r.id + '">Delete</button></span>';
      return "<tr><td" + (r.medium === "si" ? ' class="si"' : "") + ">" + esc(r.title) + (originalIds.has(r.id) ? "" : '<span class="new-badge">new</span>') + "</td>" +
        '<td><span class="pill c-' + ti.colour + '">' + esc(ti.label) + "</span></td>" +
        '<td><span class="pill c-' + gradeColour(r.grade) + '">' + r.grade + "</span></td>" +
        "<td>" + esc(label(S.mediums, r.medium)) + "</td><td>" + esc(label(S.syllabuses, r.syllabus)) + "</td>" +
        "<td>" + esc(r.subject || "") + "</td><td>" + actions + "</td></tr>";
    }).join("") : '<tr><td colspan="7">Nothing matches these filters.</td></tr>';
  }
  $("rows").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.edit) { editingId = Number(b.dataset.edit); fillForm(items.find((r) => r.id === editingId)); show("edit"); }
    else if (b.dataset.del) { confirmId = Number(b.dataset.del); renderTable(); }
    else if (b.dataset.yes) {
      const r = items.find((x) => x.id === Number(b.dataset.yes));
      items = items.filter((x) => x.id !== Number(b.dataset.yes)); confirmId = null; save(); renderTable();
      toast("Deleted “" + (r ? r.title : "") + "”");
    } else if ("no" in b.dataset) { confirmId = null; renderTable(); }
  });

  /* ---------- Add / edit form ---------- */
  function fillForm(r) {
    $("formTitle").textContent = r ? "Edit item" : "Add new";
    $("saveBtn").textContent = r ? "Save changes" : "Add to the islands";
    $("formError").hidden = true;
    $("iTitle").value = r ? r.title : "";
    $("iType").value = r ? r.type : "papers";
    $("iGrade").value = r ? r.grade : 5;
    $("iSyllabus").value = r ? r.syllabus : "local";
    $("iMedium").value = r ? r.medium : "si";
    $("iYear").value = r && r.year ? r.year : "";
    $("iFile").value = r ? r.file || "" : "";
    $("iAnswers").value = r ? r.answers || "" : "";
    $("iIsPlaylist").checked = !!(r && "playlist" in r);
    $("iVideo").value = r ? (("playlist" in r) ? r.playlist : r.video) || "" : "";
    $("iGame").value = r && r.game ? r.game : "balloon-sums";
    $("iLevel").value = r && r.level ? r.level : 1;
    $("iAbout").value = r ? r.about || "" : "";
    toggleFields();
    if (r && r.subject) {
      // keep an old subject even if it is no longer in settings.js
      if (![...$("iSubject").options].some((o) => o.value === r.subject)) $("iSubject").insertAdjacentHTML("beforeend", opt(r.subject, r.subject));
      $("iSubject").value = r.subject;
    }
    fillLessons(r ? (r.type === "papers" && r.syllabus === "local" ? (r.term || "") : (r.lesson || "")) : "");
  }

  // Subjects for the chosen syllabus and grade, from settings.js
  function fillSubjects() {
    const syl = S.syllabuses.find((x) => x.id === $("iSyllabus").value);
    const g = Number($("iGrade").value);
    const band = syl && syl.bands.find((b) => g >= b.grades[0] && g <= b.grades[1]);
    const keep = $("iSubject").value;
    $("iSubject").innerHTML = band ? band.subjects.map((s) => opt(s[0], s[0])).join("") : "";
    if ([...$("iSubject").options].some((o) => o.value === keep)) $("iSubject").value = keep;
    fillLessons();
  }
  // Lessons for the chosen syllabus, medium, grade and subject, from lessons.js
  function fillLessons(want) {
    const L = (window.LMS_LESSONS || {})[$("iSyllabus").value] || {};
    const pick = (m) => ((L[m] || {})[$("iGrade").value] || {})[$("iSubject").value] || [];
    const own = pick($("iMedium").value);
    const list = own.length ? own : pick("en");
    const keep = want != null ? String(want) : $("iLesson").value;
    const byTerm = $("iType").value === "papers" && $("iSyllabus").value === "local";
    $("iLesson").previousElementSibling.textContent = byTerm ? "Term" : "Lesson";
    if (byTerm) {
      $("iLesson").innerHTML = opt("", "No term (e.g. O/L or scholarship paper)") +
        ["First Term", "Second Term", "Third Term"].map((n, i) => opt(String(i + 1), n)).join("");
    } else {
      $("iLesson").innerHTML = opt("", list.length ? "Whole subject (no lesson)" : "No lessons listed") +
        list.map((n, i) => opt(String(i + 1), (i + 1) + ". " + n)).join("");
    }
    $("iLesson").value = [...$("iLesson").options].some((o) => o.value === keep) ? keep : "";
    $("iLesson").disabled = byTerm ? false : (!list.length || $("iType").value === "games");
  }
  // Only syllabuses with more than one medium (Local) can pick Sinhala
  function fillMediums() {
    const syl = S.syllabuses.find((x) => x.id === $("iSyllabus").value);
    const allowed = syl ? syl.mediums : ["en"];
    const keep = $("iMedium").value;
    $("iMedium").innerHTML = allowed.map((m) => opt(m, label(S.mediums, m))).join("");
    $("iMedium").value = allowed.includes(keep) ? keep : allowed[0];
    $("iMedium").disabled = allowed.length < 2;
    $("mediumHint").hidden = allowed.length > 1;
  }
  function toggleFields() {
    fillMediums();
    fillSubjects();
    const t = $("iType").value;
    $("fileField").hidden = !FILE_TYPES.includes(t);
    $("answersField").hidden = t !== "papers";
    $("videoField").hidden = t !== "videos";
    $("gameField").hidden = t !== "games";
    $("levelField").hidden = !(t === "games" && $("iGame").value === "balloon-sums");
    $("fileHint").textContent = "After publishing, copy the file into " + folderFor() + "/ on your website.";
    const pl = $("iIsPlaylist").checked;
    $("videoLabel").textContent = pl ? "YouTube playlist link" : "YouTube link or video file";
    $("iVideo").placeholder = pl ? "https://www.youtube.com/playlist?list=..." : "https://www.youtube.com/watch?v=...";
  }

  // The folder for a file: files / Syllabus / Medium (Local only) / Grade / Subject / Type
  const TYPE_DIR = { papers: "Past Papers", tutes: "Tutes", notes: "Notes", short: "Short Notes", videos: "Videos", games: "Games", worksheets: "Worksheets" };
  function folderFor() {
    const syl = S.syllabuses.find((x) => x.id === $("iSyllabus").value) || { label: "", mediums: [] };
    const parts = ["files", syl.label];
    if (syl.mediums.length > 1) parts.push($("iMedium").value === "si" ? "Sinhala Medium" : "English Medium");
    parts.push("Grade " + $("iGrade").value, ($("iSubject").value || "").replace(/[\\/:*?"<>|]/g, "-"), TYPE_DIR[$("iType").value]);
    return parts.join("/");
  }
  ["iType", "iGame", "iGrade", "iSyllabus", "iMedium", "iSubject", "iIsPlaylist"].forEach((id) => $(id).addEventListener("input", toggleFields));

  // Choosing a file fills in the path. (The file itself is copied by hand for now.)
  function useFile(file) {
    if (!file) return;
    const name = file.name.toLowerCase().replace(/[^a-z0-9.\-]+/g, "-");
    $("iFile").value = folderFor() + "/" + name;
    if (!$("iTitle").value) $("iTitle").value = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
    toast("Picked " + file.name);
  }
  $("iFileInput").addEventListener("change", (e) => useFile(e.target.files[0]));
  const dz = $("dropZone");
  ["dragenter", "dragover"].forEach((ev) => dz.addEventListener(ev, () => dz.classList.add("over")));
  ["dragleave", "drop"].forEach((ev) => dz.addEventListener(ev, () => dz.classList.remove("over")));

  $("itemForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const t = $("iType").value;
    const title = $("iTitle").value.trim();
    const err = !title ? "Add a title so children know what this is."
      : t === "videos" && $("iIsPlaylist").checked && $("iVideo").value && !/[?&]list=/.test($("iVideo").value) ? "Paste a YouTube playlist link. It contains list=, for example https://www.youtube.com/playlist?list=..."
      : t === "videos" && !$("iIsPlaylist").checked && $("iVideo").value && !/youtu\.?be|\.(mp4|webm|m4v)$/i.test($("iVideo").value) ? "Paste a YouTube link, or a video file path ending in .mp4"
      : null;
    if (err) { $("formError").textContent = err; $("formError").hidden = false; return; }

    const r = {
      id: editingId != null ? editingId : Math.max(0, ...items.map((x) => x.id)) + 1,
      title, type: t,
      grade: Number($("iGrade").value), medium: $("iMedium").value, syllabus: $("iSyllabus").value,
      subject: $("iSubject").value
    };
    if ($("iYear").value) r.year = Number($("iYear").value);
    if ($("iLesson").value && t === "papers" && $("iSyllabus").value === "local") r.term = Number($("iLesson").value);
    else if ($("iLesson").value && (t !== "games" || /^g1-/.test($("iGame").value))) r.lesson = Number($("iLesson").value);
    if (FILE_TYPES.includes(t)) r.file = $("iFile").value.trim();
    if (t === "papers" && $("iAnswers").value.trim()) r.answers = $("iAnswers").value.trim();
    if (t === "videos") { if ($("iIsPlaylist").checked) r.playlist = $("iVideo").value.trim(); else r.video = $("iVideo").value.trim(); }
    if (t === "games") { r.game = $("iGame").value; if (r.game === "balloon-sums") r.level = Number($("iLevel").value); }
    if ($("iAbout").value.trim()) r.about = $("iAbout").value.trim();

    if (editingId != null) {
      const old = items.find((x) => x.id === editingId);
      if (old && old.pairs) r.pairs = old.pairs; // keep custom word pairs
      if (old && old.game && t === "videos") r.game = old.game; // Grade 1 story videos
      items = items.map((x) => (x.id === editingId ? r : x));
    } else items.push(r);
    save();
    toast((editingId != null ? "Saved" : "Added") + " “" + title + "”");
    editingId = null;
    show("content");
  });
  $("cancelEdit").addEventListener("click", () => { editingId = null; show("content"); });

  /* ---------- Publish ---------- */
  const ORDER = ["id", "title", "type", "grade", "medium", "syllabus", "subject", "lesson", "term", "year", "file", "answers", "video", "playlist", "game", "level", "pairs", "about"];
  function buildExport() {
    const line = (r) => "  { " + ORDER.filter((k) => r[k] !== undefined && (r[k] !== "" || k === "playlist"))
      .map((k) => k + ": " + JSON.stringify(r[k])).join(", ") + " }";
    return "/* =====================================================================\n" +
      "   CONTENT  —  every paper, tute, note, video and game on the site\n" +
      "   Made with the Admin panel on " + new Date().toLocaleDateString() + ".\n" +
      "   Fields: id, title, type, grade, medium, syllabus, subject, year,\n" +
      "           file (PDF path), video (YouTube link or .mp4), playlist (YouTube playlist link),\n" +
      "           game, level, about\n" +
      "   ===================================================================== */\n\n" +
      "window.LMS_CONTENT = [\n" + items.slice().sort((a, b) => a.id - b.id).map(line).join(",\n") + "\n];\n";
  }
  $("copyExport").addEventListener("click", () => {
    const text = $("exportBox").value;
    const fallback = () => { $("exportBox").select(); toast("Selected. Press Ctrl+C (or Cmd+C) to copy."); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast("Copied. Paste it into js/content.js"), fallback);
    else fallback();
  });
  $("downloadExport").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([$("exportBox").value], { type: "text/javascript" }));
    a.download = "content.js"; document.body.appendChild(a); a.click(); a.remove();
    toast("If nothing downloaded, use Copy instead.");
  });

  // Reset needs a second tap, so it can't happen by accident
  $("resetZone").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.id === "resetBtn") {
      $("resetZone").innerHTML = '<span class="confirm-text">Undo every change made here?</span><button class="btn btn-small" id="resetYes" type="button">Yes, undo all</button><button class="link-btn" id="resetNo" type="button">Keep</button>';
    } else if (b.id === "resetYes") {
      try { localStorage.removeItem(KEY); } catch (err) { /* ignore */ }
      items = JSON.parse(JSON.stringify(ORIGINAL)); markUnsaved();
      $("exportBox").value = buildExport(); resetButton(); toast("Back to the original content.js");
    } else resetButton();
  });
  function resetButton() { $("resetZone").innerHTML = '<button class="btn" type="button" id="resetBtn">Undo all my changes</button>'; }

  let toastTimer;
  function toast(text) {
    const t = $("toast"); t.textContent = text; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  /* ---------- Start ---------- */
  fillSelects();
  markUnsaved();
  $("siteName").textContent = S.siteName;
  if (signedIn()) showApp();
})();
