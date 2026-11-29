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

  function winScreen(box, title, line, stars, again) {
    box.innerHTML =
      '<div class="win">' + trophy + "<b>" + title + "</b><p>" + line + "</p>" +
      "<p>You earned <strong>" + stars + " star" + (stars > 1 ? "s" : "") + "</strong></p>" +
      '<button class="btn btn-primary" type="button">Play again</button></div>';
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
     pairs: [["Cat","පූසා"], ["Dog","බල්ලා"]]                       */
  const DEFAULT_PAIRS = [
    ["Cat", "පූසා"], ["Dog", "බල්ලා"], ["Sun", "හිරු"],
    ["Tree", "ගස"], ["Book", "පොත"], ["Fish", "මාළුවා"]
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
  window.LMS_GAMES = {
    "balloon-sums": balloonSums,
    "word-match": wordMatch
  };
})();
