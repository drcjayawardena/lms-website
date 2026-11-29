/* =====================================================================
   GAMES  —  the mini learning games
   ---------------------------------------------------------------------
   Each game is a function:  (box, item, api) => stopFunction
     box   the area to draw the game in
     item  the content.js entry (has level, pairs, etc.)
     api   { addStars(n) }  gives the child stars
   To add a new game, write a new function and add it to LMS_GAMES at
   the bottom, then use its name in content.js  (game: "my-game").
   ===================================================================== */

(function () {
  "use strict";

  const COLOURS = ["c-rose", "c-sky", "c-mint", "c-butter", "c-lilac", "c-peach"];
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const trophy =
    '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 8h24v14a12 12 0 0 1-24 0z" fill="var(--butter)" stroke="var(--ink)" stroke-width="3"/>' +
    '<path d="M20 12h-8a8 8 0 0 0 8 12M44 12h8a8 8 0 0 1-8 12" fill="none" stroke="var(--ink)" stroke-width="3"/>' +
    '<path d="M32 34v10M22 54h20l-3-10H25z" fill="var(--peach)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/></svg>';

  function winScreen(box, title, line, stars, again, si) {
    box.innerHTML =
      '<div class="win">' + trophy + "<b>" + title + "</b><p>" + line + "</p>" +
      (si ? "<p>ඔබට තරු <strong>" + stars + "</strong> ක් ලැබුණා</p>" : "<p>You earned <strong>" + stars + " star" + (stars > 1 ? "s" : "") + "</strong></p>") +
      '<button class="btn btn-primary" type="button">' + (si ? "නැවත සෙල්ලම් කරන්න" : "Play again") + "</button></div>";
    box.querySelector("button").addEventListener("click", again);
  }

  /* ---------- 1. Balloon Sums ----------
     level 1: add up to 10   level 2: add up to 20
     level 3: add/subtract up to 50   level 4: times tables      */
  function balloonSums(box, item, api) {
    const level = item.level || 1;
    const ROUNDS = 8;
    let round = 0, score = 0, timer = null, stopped = false;

    function makeQuestion() {
      let a, b;
      if (level === 1) { a = rand(0, 5); b = rand(0, 5); return { text: a + " + " + b, ans: a + b }; }
      if (level === 2) { a = rand(2, 12); b = rand(1, 8); return { text: a + " + " + b, ans: a + b }; }
      if (level === 3) {
        a = rand(10, 40); b = rand(1, 10);
        return Math.random() < .5 ? { text: a + " + " + b, ans: a + b } : { text: a + " − " + b, ans: a - b };
      }
      a = rand(2, 12); b = rand(2, 10); return { text: a + " × " + b, ans: a * b };
    }

    function next() {
      if (stopped) return;
      if (round >= ROUNDS) return finish();
      round++;
      const q = makeQuestion();
      const opts = new Set([q.ans]);
      while (opts.size < 4) { const d = q.ans + rand(-5, 5); if (d >= 0) opts.add(d); }

      box.innerHTML =
        '<div class="game-top"><div class="question">' + q.text + ' = ?</div>' +
        '<span class="score">Round ' + round + " of " + ROUNDS + " · Score " + score + "</span></div>" +
        '<div class="sky-arena"></div><p class="note">Tap the balloon with the right answer before it flies away.</p>';
      const arena = box.querySelector(".sky-arena");
      let answered = false;

      shuffle([...opts]).forEach((value, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "g-balloon " + COLOURS[i % COLOURS.length];
        b.style.left = (4 + i * 24) + "%";
        b.style.animationDuration = (8 - level * .6 + Math.random() * 1.5) + "s";
        b.style.animationDelay = (i * .3) + "s";
        b.setAttribute("aria-label", "Answer " + value);
        b.innerHTML = '<span class="b">' + value + '</span><span class="s"></span>';
        b.addEventListener("click", () => {
          if (answered) return;
          if (value === q.ans) {
            answered = true; score++;
            b.classList.add("popped");
            timer = setTimeout(next, 550);
          } else {
            b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong");
          }
        });
        // If the right balloon escapes, move on to the next sum
        b.addEventListener("animationend", (e) => {
          if (e.animationName === "rise" && value === q.ans && !answered) { answered = true; next(); }
        });
        arena.appendChild(b);
      });
    }

    function finish() {
      const stars = score >= ROUNDS - 1 ? 3 : score >= ROUNDS / 2 ? 2 : 1;
      api.addStars(stars);
      winScreen(box, score + " out of " + ROUNDS + "!", score >= ROUNDS - 1 ? "Super popping!" : "Good try. Play again to beat your score.", stars,
        () => { round = 0; score = 0; next(); });
    }

    next();
    return () => { stopped = true; clearTimeout(timer); };
  }

  /* ---------- 2. Word Match (memory cards) ----------
     Add your own pairs in content.js:
     pairs: [["Hot","Cold"], ["Big","Small"]]                       */
  const DEFAULT_PAIRS = [
    ["Hot", "Cold"], ["Big", "Small"], ["Day", "Night"],
    ["Happy", "Sad"], ["Fast", "Slow"], ["Up", "Down"]
  ];

  function wordMatch(box, item, api) {
    const pairs = (item.pairs && item.pairs.length) ? item.pairs.slice(0, 8) : DEFAULT_PAIRS;
    let open = [], matched = 0, moves = 0, lock = false, timer = null;

    function start() {
      open = []; matched = 0; moves = 0; lock = false;
      const cards = shuffle(pairs.flatMap((p, i) => [{ text: p[0], pair: i }, { text: p[1], pair: i, si: true }]));
      box.innerHTML =
        '<div class="game-top"><div class="question" style="font-size:1.4rem">Find the matching words</div>' +
        '<span class="score">Moves: <span class="mv">0</span></span></div><div class="memory"></div>';
      const grid = box.querySelector(".memory");
      cards.forEach((c) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "mcard " + COLOURS[c.pair % COLOURS.length];
        el.innerHTML = '<span class="' + (c.si ? "si" : "") + '">' + c.text + "</span>";
        el.setAttribute("aria-label", "Hidden card");
        el.addEventListener("click", () => flip(el, c));
        grid.appendChild(el);
      });
    }

    function flip(el, c) {
      if (lock || el.classList.contains("open") || el.classList.contains("matched")) return;
      el.classList.add("open"); el.setAttribute("aria-label", c.text);
      open.push({ el, c });
      if (open.length < 2) return;
      moves++; box.querySelector(".mv").textContent = moves;
      const [a, b] = open;
      if (a.c.pair === b.c.pair) {
        a.el.classList.add("matched"); b.el.classList.add("matched"); open = []; matched++;
        if (matched === pairs.length) timer = setTimeout(finish, 500);
      } else {
        lock = true;
        timer = setTimeout(() => {
          a.el.classList.remove("open"); b.el.classList.remove("open");
          a.el.setAttribute("aria-label", "Hidden card"); b.el.setAttribute("aria-label", "Hidden card");
          open = []; lock = false;
        }, 900);
      }
    }

    function finish() {
      const stars = moves <= pairs.length + 3 ? 3 : moves <= pairs.length * 2 ? 2 : 1;
      api.addStars(stars);
      winScreen(box, "All matched!", "You used " + moves + " moves.", stars, start);
    }

    start();
    return () => clearTimeout(timer);
  }

  /* ---------- List of games (name used in content.js) ---------- */

  /* ---------- 3. Maths Quest (lesson games) ----------
     Questions live in js/maths-quiz.js: LMS_MATHS_QUIZ[grade][lesson].
     Each lesson plays as a different kind of game so it stays fun:
     Quiz Cards, Balloon Pop, True or False, Match It, Treasure Path, Speed Run. */
  const BASE_MODES = [
    { id: "quiz", name: "Quiz Cards", icon: "🃏" },
    { id: "balloon", name: "Balloon Pop", icon: "🎈" },
    { id: "tf", name: "True or False", icon: "✅" },
    { id: "match", name: "Match It", icon: "🧩" },
    { id: "path", name: "Treasure Path", icon: "🗺️" },
    { id: "speed", name: "Speed Run", icon: "⚡" }
  ];
  // Words used inside the quest games, in English and Sinhala
  const QT = {
    en: { modes: ["Quiz Cards", "Balloon Pop", "True or False", "Match It", "Treasure Path", "Speed Run"],
      each: (n, u) => n + " " + u + " · 25 questions each", pick: (u) => "Every " + u + " is a different game. Pick one!",
      outOf: (s, t) => s + " out of " + t + "!", star: "Superstar!", tryAgain: "Good try. Play again to beat your score.",
      q: (i, n, s) => "Question " + i + " of " + n + " · Score " + s, yes: "Yes! Well done 🎉", oops: "Oops! ", timeUp: "Time's up! ",
      isAns: (a) => "The answer is " + a + ".", balloon: (i, n, s) => "Balloon " + i + " of " + n + " · Popped " + s,
      popHint: "Pop the right balloon before it flies away!", away: (a) => "It got away! The answer was " + a + ".",
      card: (i, n, s) => "Card " + i + " of " + n + " · Score " + s, answer: "Answer: ", tru: "✔ True", fal: "✘ False",
      correct: "Correct! 🎉", notQuite: (a) => "Not quite. The answer is " + a + ".",
      board: (b, n, s) => "Board " + b + " of " + n + " · Matched " + s, tapHint: "Tap a question, then tap its answer.",
      matched: "Matched! ✨", again: "Try again!", step: (s, n, i) => "Step " + s + " of " + n + " · Question " + i, sail: "Sail on! ⛵",
      fast: (s) => "Fast and right! 🔥 Score " + s },
    si: { modes: ["ප්‍රශ්න කාඩ්", "බැලූන් පුපුරවමු", "හරි ද වැරදි ද", "ගළපමු", "නිධන් මාවත", "වේග තරගය"],
      each: (n) => "මාතෘකා " + n + " · එකකට ප්‍රශ්න 25", pick: () => "සෑම මාතෘකාවක්ම වෙනස් ක්‍රීඩාවක්. එකක් තෝරන්න!",
      outOf: (s, t) => t + " න් " + s + " යි!", star: "සුපිරි තරුව!", tryAgain: "හොඳ උත්සාහයක්. ලකුණු වැඩි කරගන්න නැවත සෙල්ලම් කරන්න.",
      q: (i, n, s) => "ප්‍රශ්නය " + i + " / " + n + " · ලකුණු " + s, yes: "ඔව්! ඉතා හොඳයි 🎉", oops: "අපොයි! ", timeUp: "කාලය ඉවරයි! ",
      isAns: (a) => "නිවැරදි පිළිතුර: " + a, balloon: (i, n, s) => "බැලූනය " + i + " / " + n + " · පුපුරවපු " + s,
      popHint: "පියාඹා යන්න කලින් නිවැරදි බැලූනය පුපුරවන්න!", away: (a) => "එය පියාඹා ගියා! නිවැරදි පිළිතුර: " + a,
      card: (i, n, s) => "කාඩ්පත " + i + " / " + n + " · ලකුණු " + s, answer: "පිළිතුර: ", tru: "✔ හරි", fal: "✘ වැරදි",
      correct: "නිවැරදියි! 🎉", notQuite: (a) => "නැහැ. නිවැරදි පිළිතුර: " + a,
      board: (b, n, s) => "පුවරුව " + b + " / " + n + " · ගැළපූ " + s, tapHint: "ප්‍රශ්නයක් තට්ටු කර, එහි පිළිතුර තට්ටු කරන්න.",
      matched: "ගැළපුණා! ✨", again: "නැවත උත්සාහ කරන්න!", step: (s, n, i) => "පියවර " + s + " / " + n + " · ප්‍රශ්නය " + i, sail: "ඉදිරියට යමු! ⛵",
      fast: (s) => "වේගවත් සහ නිවැරදියි! 🔥 ලකුණු " + s }
  };

  function mathsQuest(box, item, api) {
    const g = item.grade;
    return questGame(box, api, {
      bank: ((window.LMS_MATHS_QUIZ || {})[g]) || {},
      lessons: ((((window.LMS_LESSONS || {}).local || {}).en || {})[g] || {}).Mathematics || [],
      heading: "Grade " + g + " Maths Quest", unit: "lessons", si: false, offset: 0, secs: 12
    });
  }

  /* ---------- 4. Subject Quest (Grades 1 to 5, every subject) ----------
     Questions live in js/primary/<medium>-g<grade>.js:
     LMS_PRIMARY_QUIZ["<medium>-<grade>-<Subject>"] = { name, topics: [...], q: { 1: [[q, answer, wrong...], ...25], ... } } */
  function subjectQuest(box, item, api) {
    const key = item.medium + "-" + item.grade + "-" + item.subject;
    const si = item.medium === "si";
    let stop = null, gone = false;
    const go = () => {
      const d = (window.LMS_PRIMARY_QUIZ || {})[key];
      if (!d) { box.innerHTML = '<p class="note">' + (si ? "මෙම ක්‍රීඩාව ළඟදීම." : "This game is coming soon.") + "</p>"; return; }
      stop = questGame(box, api, { bank: d.q, lessons: d.topics, heading: d.name, unit: "topics", si, offset: item.grade, secs: item.grade <= 2 ? 25 : 18 });
    };
    if ((window.LMS_PRIMARY_QUIZ || {})[key]) go();
    else {
      box.innerHTML = '<p class="note">' + (si ? "පූරණය වෙමින්..." : "Loading...") + "</p>";
      const sc = document.createElement("script");
      sc.src = "js/primary/" + item.medium + "-g" + item.grade + ".js";
      sc.onload = () => { if (!gone) go(); };
      sc.onerror = () => { box.innerHTML = '<p class="note">' + (si ? "ක්‍රීඩාව පූරණය කළ නොහැක." : "Could not load the game.") + "</p>"; };
      document.head.appendChild(sc);
    }
    return () => { gone = true; if (stop) stop(); };
  }

  /* ---------- 5. MCQ Quest (a unit's MCQs as a game) ----------
     Questions live in js/mcq-<key>.js: LMS_MCQ[key] = { names: [...units], q: { 1: [[q, right, wrong, wrong, wrong], ...] } }.
     Grade 11 Entrepreneurship Studies uses key "ent-11". The game style changes from unit to unit. */
  function mcqQuest(box, item, api) {
    const key = item.mcq || "ent-11";
    let stop = null, gone = false;
    const go = () => {
      const d = (window.LMS_MCQ || {})[key]; const l = Number(item.lesson);
      if (!d || !d.q[l]) { box.innerHTML = '<p class="note">This quiz is coming soon.</p>'; return; }
      const bank = {}; bank[l] = d.q[l];
      stop = questGame(box, api, { bank, lessons: d.names, heading: "Unit " + l + " MCQ Quiz", unit: "units", si: false, offset: 0, secs: 25 });
      const b = box.querySelector('.mq-pick[data-l="' + l + '"]'); if (b) b.click();
    };
    if ((window.LMS_MCQ || {})[key]) go();
    else {
      box.innerHTML = '<p class="note">Loading...</p>';
      const sc = document.createElement("script"); sc.src = "js/mcq-" + key.replace("-", "") + ".js";
      sc.onload = () => { if (!gone) go(); }; sc.onerror = () => { box.innerHTML = '<p class="note">Could not load the quiz.</p>'; };
      document.head.appendChild(sc);
    }
    return () => { gone = true; if (stop) stop(); };
  }

  function questGame(box, api, cfg) {
    const bank = cfg.bank, lessons = cfg.lessons, si = cfg.si, L = QT[si ? "si" : "en"];
    const MODES = BASE_MODES.map((m, k) => Object.assign({}, m, { name: L.modes[k] }));
    const modeOf = (l) => MODES[(l - 1 + cfg.offset) % MODES.length];
    let timer = null, stopped = false;
    const later = (fn, ms) => { clearTimeout(timer); timer = setTimeout(() => { if (!stopped) fn(); }, ms); };
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

    function menu() {
      clearTimeout(timer);
      box.innerHTML =
        '<div class="game-top"><div class="question' + (si ? " si" : "") + '">' + esc(cfg.heading) + "</div>" +
        '<span class="score">' + L.each(lessons.length, cfg.unit) + "</span></div>" +
        '<p class="note">' + L.pick(cfg.unit.replace(/s$/, "")) + "</p>" +
        '<div class="mq-lessons">' + lessons.map((n, i) => {
          const m = modeOf(i + 1);
          return bank[i + 1] ? '<button type="button" class="mq-pick" data-l="' + (i + 1) + '"><b>' + (i + 1) + "</b> " + esc(n) +
            '<span class="mq-mode">' + m.icon + " " + m.name + "</span></button>" : "";
        }).join("") + "</div>";
      box.querySelectorAll(".mq-pick").forEach((b) => b.addEventListener("click", () => play(Number(b.dataset.l))));
    }

    function play(l) {
      const qs = shuffle(bank[l]);
      const mode = modeOf(l).id;
      const title = l + ". " + (lessons[l - 1] || "");
      const done = (score, total) => {
        const stars = score >= total * 0.9 ? 3 : score >= total / 2 ? 2 : 1;
        api.addStars(stars);
        winScreen(box, L.outOf(score, total), score >= total * 0.9 ? L.star : L.tryAgain, stars, menu, si);
      };
      ({ quiz: quizMode, balloon: balloonMode, tf: tfMode, match: matchMode, path: pathMode, speed: speedMode })[mode](qs, title, done);
    }

    const top = (title, left) => '<div class="game-top"><span class="score">' + left + '</span><span class="score mq-lesson">' + esc(title) + "</span></div>";
    const options = (q) => shuffle(q.slice(1));

    // 1. Quiz Cards: four coloured answer cards
    function quizMode(qs, title, done, extra) {
      let i = 0, score = 0;
      const ex = extra || {};
      function next() {
        if (i >= qs.length) return done(score, qs.length);
        const q = qs[i]; i++;
        box.innerHTML = top(title, (ex.label ? ex.label(i, score) : L.q(i, qs.length, score))) +
          (ex.header ? ex.header(i - 1, score) : "") +
          '<div class="mq-q">' + esc(q[0]) + "</div>" +
          '<div class="mq-opts">' + options(q).map((o, k) => '<button type="button" class="mq-opt ' + COLOURS[k % COLOURS.length] + '">' + esc(o) + "</button>").join("") + "</div>" +
          '<p class="note mq-msg" aria-live="polite"></p>';
        if (ex.onShow) ex.onShow(answer);
        let answered = false;
        function answer(btn) {
          if (answered) return; answered = true;
          if (ex.onAnswer) ex.onAnswer();
          const right = btn && btn.textContent === q[1];
          if (right) { score++; btn.classList.add("right"); box.querySelector(".mq-msg").textContent = ex.praise ? ex.praise(score) : L.yes; }
          else {
            if (btn) btn.classList.add("wrong");
            box.querySelectorAll(".mq-opt").forEach((x) => { if (x.textContent === q[1]) x.classList.add("right"); });
            box.querySelector(".mq-msg").textContent = (btn ? L.oops : L.timeUp) + L.isAns(q[1]);
          }
          later(next, right ? 800 : 1700);
        }
        box.querySelectorAll(".mq-opt").forEach((b) => b.addEventListener("click", () => answer(b)));
      }
      next();
    }

    // 2. Balloon Pop: tap the balloon with the right answer
    function balloonMode(qs, title, done) {
      let i = 0, score = 0;
      function next() {
        if (i >= qs.length) return done(score, qs.length);
        const q = qs[i]; i++;
        box.innerHTML = top(title, L.balloon(i, qs.length, score)) +
          '<div class="mq-q">' + esc(q[0]) + '</div><div class="sky-arena mq-sky"></div><p class="note mq-msg">' + L.popHint + "</p>";
        const arena = box.querySelector(".sky-arena"); let answered = false;
        options(q).forEach((v, k) => {
          const b = document.createElement("button");
          b.type = "button"; b.className = "g-balloon mq-balloon " + COLOURS[k % COLOURS.length];
          b.style.left = (3 + k * 25) + "%"; b.style.animationDuration = (9 + Math.random() * 2) + "s"; b.style.animationDelay = (k * .25) + "s";
          b.innerHTML = '<span class="b">' + esc(v) + '</span><span class="s"></span>';
          b.addEventListener("click", () => {
            if (answered) return;
            if (v === q[1]) { answered = true; score++; b.classList.add("popped"); later(next, 600); }
            else { b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong"); }
          });
          b.addEventListener("animationend", (e) => {
            if (e.animationName === "rise" && v === q[1] && !answered) { answered = true; box.querySelector(".mq-msg").textContent = L.away(q[1]); later(next, 1400); }
          });
          arena.appendChild(b);
        });
      }
      next();
    }

    // 3. True or False: is the shown answer right?
    function tfMode(qs, title, done) {
      let i = 0, score = 0;
      function next() {
        if (i >= qs.length) return done(score, qs.length);
        const q = qs[i]; i++;
        const truth = Math.random() < .5 || q.length < 3;
        const shown = truth ? q[1] : q[2 + Math.floor(Math.random() * (q.length - 2))];
        box.innerHTML = top(title, L.card(i, qs.length, score)) +
          '<div class="mq-tf"><div class="mq-q">' + esc(q[0]) + '</div><div class="mq-claim">' + L.answer + "<b>" + esc(shown) + "</b></div></div>" +
          '<div class="mq-tf-btns"><button type="button" class="mq-opt c-mint" data-v="1">' + L.tru + '</button><button type="button" class="mq-opt c-rose" data-v="0">' + L.fal + "</button></div>" +
          '<p class="note mq-msg" aria-live="polite"></p>';
        let answered = false;
        box.querySelectorAll(".mq-tf-btns button").forEach((b) => b.addEventListener("click", () => {
          if (answered) return; answered = true;
          const right = (b.dataset.v === "1") === truth;
          if (right) score++;
          b.classList.add(right ? "right" : "wrong");
          box.querySelector(".mq-msg").textContent = right ? L.correct : L.notQuite(q[1]);
          later(next, right ? 800 : 1700);
        }));
      }
      next();
    }

    // 4. Match It: match 5 questions to their answers, 5 boards
    function matchMode(qs, title, done) {
      let b = 0, score = 0; const boards = [];
      for (let k = 0; k < qs.length; k += 5) boards.push(qs.slice(k, k + 5));
      function board() {
        if (b >= boards.length) return done(score, qs.length);
        const set = boards[b]; b++;
        const ans = shuffle(set.map((q, k) => ({ k, a: q[1] })));
        box.innerHTML = top(title, L.board(b, boards.length, score)) +
          '<p class="note">' + L.tapHint + '</p><div class="mq-match"><div class="mq-col">' +
          set.map((q, k) => '<button type="button" class="mq-card mq-left" data-k="' + k + '">' + esc(q[0]) + "</button>").join("") +
          '</div><div class="mq-col">' + ans.map((x, k) => '<button type="button" class="mq-card mq-right ' + COLOURS[k % COLOURS.length] + '" data-k="' + x.k + '">' + esc(x.a) + "</button>").join("") +
          '</div></div><p class="note mq-msg" aria-live="polite"></p>';
        let pick = null, left = set.length;
        box.querySelectorAll(".mq-left").forEach((el) => el.addEventListener("click", () => {
          if (el.disabled) return;
          box.querySelectorAll(".mq-left").forEach((x) => x.classList.remove("sel")); el.classList.add("sel"); pick = el;
        }));
        box.querySelectorAll(".mq-right").forEach((el) => el.addEventListener("click", () => {
          if (!pick || el.disabled) return;
          const sameAns = set[Number(pick.dataset.k)][1] === el.textContent;
          if (el.dataset.k === pick.dataset.k || sameAns) {
            score++; left--; [pick, el].forEach((x) => { x.disabled = true; x.classList.add("right"); x.classList.remove("sel"); }); pick = null;
            box.querySelector(".mq-msg").textContent = L.matched;
            if (!left) later(board, 900);
          } else { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); box.querySelector(".mq-msg").textContent = L.again; }
        }));
      }
      board();
    }

    // 5. Treasure Path: each right answer moves the boat one step to the island
    function pathMode(qs, title, done) {
      let pos = 0;
      const steps = qs.length;
      const header = (i, score) => '<div class="mq-path">' + Array.from({ length: steps }, (_, k) =>
        '<span class="' + (k < score ? "on" : "") + '">' + (k === score ? "⛵" : "") + "</span>").join("") + '<span class="isle">🏝️</span></div>';
      void pos;
      quizMode(qs, title, done, { header, label: (i, s) => L.step(s, steps, i), praise: () => L.sail });
    }

    // 6. Speed Run: 12 seconds per question
    function speedMode(qs, title, done) {
      let t = null;
      quizMode(qs, title, (s, n) => { clearInterval(t); done(s, n); }, {
        header: () => '<div class="mq-timer"><span></span></div>',
        label: (i, s) => "⚡ " + L.q(i, qs.length, s),
        onShow: (answer) => {
          clearInterval(t); const full = cfg.secs * 10; let left = full; const bar = box.querySelector(".mq-timer span");
          t = setInterval(() => { left--; if (bar) bar.style.width = (left * 100 / full) + "%"; if (left <= 0) { clearInterval(t); answer(null); } }, 100);
        },
        onAnswer: () => clearInterval(t),
        praise: (s) => L.fast(s)
      });
    }

    menu();
    return () => { stopped = true; clearTimeout(timer); };
  }

  window.LMS_GAMES = {
    "balloon-sums": balloonSums,
    "word-match": wordMatch,
    "maths-quest": mathsQuest,
    "subject-quest": subjectQuest,
    "mcq-quest": mcqQuest
  };
})();
