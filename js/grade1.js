/* Grade 1 fun corner: picture activities and animated story videos.
   Data: js/g1/<medium>.js  ->  LMS_G1[medium][Subject][lessonIndex] = { n, i, wl, c: [[emoji, word, hint]], s: sort, q: quiz, st: story } */
(function () {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const COL = ["k-pink", "k-sky", "k-mint", "k-sun", "k-lilac", "k-peach"];
  const TX = {
    en: { pick: "Pick a game!", find: "Find it", findQ: "Find:", memory: "Memory cards", memQ: "Turn two cards. Find the pairs!", pop: "Balloon pop", popQ: "Pop:",
      quiz: "Picture quiz", sort: "Sort it", sortQ: "Where does it go?", great: ["Great job!", "Super!", "Yay!", "Well done!", "Wow!"], tryAgain: "Try again!",
      done: "You did it!", stars: (n) => "You got " + n + " star" + (n > 1 ? "s" : "") + "!", back: "◀ More games", again: "Play again", loading: "Loading...",
      soon: "Coming soon!", play: "▶ Play", pause: "⏸ Pause", listen: "🔊 Listen" },
    si: { pick: "ක්‍රීඩාවක් තෝරන්න!", find: "සොයමු", findQ: "සොයන්න:", memory: "මතක කාඩ්", memQ: "කාඩ් දෙකක් පෙරළන්න. යුගල සොයන්න!", pop: "බැලූන් පුපුරවමු", popQ: "පුපුරවන්න:",
      quiz: "පින්තූර ප්‍රශ්න", sort: "වෙන් කරමු", sortQ: "මෙය යන්නේ කොහෙටද?", great: ["ඉතා හොඳයි!", "නියමයි!", "ෂා!", "හරි!", "අපූරුයි!"], tryAgain: "නැවත උත්සාහ කරන්න!",
      done: "ඔබ දිනුවා!", stars: (n) => "ඔබට තරු " + n + " ක් ලැබුණා!", back: "◀ තවත් ක්‍රීඩා", again: "නැවත සෙල්ලම් කරන්න", loading: "පූරණය වෙමින්...",
      soon: "ළඟදීම!", play: "▶ පෙන්වන්න", pause: "⏸ නවත්වන්න", listen: "🔊 අහන්න" }
  };
  function speak(text, lang) {
    try {
      if (!window.speechSynthesis || !text) return;
      const voices = speechSynthesis.getVoices();
      const v = voices.find((x) => x.lang && x.lang.toLowerCase().startsWith(lang));
      if (!v && lang !== "en") return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/[^\p{L}\p{N}\s.,!?'-]/gu, ""));
      if (v) u.voice = v; u.lang = v ? v.lang : "en-US"; u.rate = 0.85; u.pitch = 1.2;
      speechSynthesis.speak(u);
    } catch (e) { /* no speech on this device */ }
  }
  // Grade 1 data: js/g1/<medium>.js (key "en"); Grade 2 and up: js/g1/<medium>-g<grade>.js (key "en-2")
  const keyOf = (item) => item.medium + (Number(item.grade) > 1 ? "-" + item.grade : "");
  function load(key, cb, fail) {
    if (window.LMS_G1 && window.LMS_G1[key]) return cb();
    const s = document.createElement("script");
    s.src = "js/g1/" + key.replace(/-(\d+)$/, "-g$1") + ".js"; s.onload = cb; s.onerror = fail;
    document.head.appendChild(s);
  }
  function withLesson(box, item, run) {
    const L = TX[item.medium === "si" ? "si" : "en"];
    box.classList.add("g1");
    box.innerHTML = '<p class="k-note">' + L.loading + "</p>";
    let stop = null, gone = false;
    load(keyOf(item), () => {
      if (gone) return;
      const les = ((window.LMS_G1[keyOf(item)] || {})[item.subject] || [])[Number(item.lesson) - 1];
      if (!les) { box.innerHTML = '<p class="k-note">' + L.soon + "</p>"; return; }
      stop = run(les, L);
    }, () => { box.innerHTML = '<p class="k-note">' + L.soon + "</p>"; });
    return () => { gone = true; if (stop) stop(); try { speechSynthesis.cancel(); } catch (e) { /* */ } };
  }

  /* ---------- Activities for one lesson ---------- */
  function g1Play(box, item, api) {
    return withLesson(box, item, (les, L) => {
      let timers = [];
      const later = (fn, ms) => timers.push(setTimeout(fn, ms));
      const clear = () => { timers.forEach(clearTimeout); timers = []; };
      const say = (t) => speak(t, les.wl);
      const cards = les.c;
      const ACTS = [
        { id: "find", name: L.find, icon: "🔍", c: "k-sky" },
        { id: "memory", name: L.memory, icon: "🃏", c: "k-pink" },
        { id: "pop", name: L.pop, icon: "🎈", c: "k-sun" }
      ];
      if (les.q && les.q.length) ACTS.push({ id: "quiz", name: L.quiz, icon: "❓", c: "k-mint" });
      if (les.s) ACTS.push({ id: "sort", name: L.sort, icon: "🧺", c: "k-lilac" });
      const cheer = (el) => { el.textContent = L.great[Math.floor(Math.random() * L.great.length)]; el.className = "k-msg yay"; };
      const oops = (el) => { el.textContent = L.tryAgain; el.className = "k-msg oops"; };
      // Each lesson has its own game style (les.m), so lessons feel different. Old data without les.m shows a menu.
      const RUN = () => ({ find, memory, pop, quiz, sort });
      function menu() {
        clear();
        if (les.m && RUN()[les.m]) return RUN()[les.m]();
        box.innerHTML = '<div class="k-head"><span class="k-big">' + esc(les.i) + '</span><b>' + esc(les.n) + "</b></div>" +
          '<p class="k-note">' + L.pick + '</p><div class="k-acts">' + ACTS.map((a, k) =>
            '<button type="button" class="k-act ' + a.c + '" data-k="' + k + '"><span>' + a.icon + "</span>" + esc(a.name) + "</button>").join("") + "</div>";
        box.querySelectorAll(".k-act").forEach((b) => b.addEventListener("click", () => ({ find, memory, pop, quiz, sort })[ACTS[b.dataset.k].id]()));
      }
      function win(score, total) {
        const stars = score >= total ? 3 : score >= total / 2 ? 2 : 1;
        api.addStars(stars);
        box.innerHTML = '<div class="k-win"><div class="k-confetti">🎉⭐🎈⭐🎉</div><b>' + L.done + "</b><p>" + L.stars(stars) + '</p><div class="k-stars">' + "⭐".repeat(stars) + "</div>" +
          '<button type="button" class="k-btn k-sun">' + (les.m ? "🔁 " + L.again : L.back) + "</button></div>";
        box.querySelector("button").addEventListener("click", menu);
      }
      const top = (title, i, n) => '<div class="k-top">' + (les.m ? '<span class="k-big" style="font-size:2rem">' + esc(les.i) + "</span>" : '<button type="button" class="k-home" aria-label="Back">◀</button>') + "<b>" + title + '</b><span class="k-dots">' +
        Array.from({ length: n }, (_, k) => '<i class="' + (k < i ? "on" : "") + '"></i>').join("") + "</span></div>";
      const bindHome = () => { const h = box.querySelector(".k-home"); if (h) h.addEventListener("click", menu); };

      // 1. Find it: tap the picture for the word
      function find() {
        const rounds = shuffle(cards).slice(0, Math.min(item.grade > 1 ? 10 : 8, cards.length)); let i = 0, score = 0;
        function next() {
          if (i >= rounds.length) return win(score, rounds.length);
          const c = rounds[i]; i++; let first = true;
          const opts = shuffle([c].concat(shuffle(cards.filter((x) => x !== c)).slice(0, 3)));
          box.innerHTML = top(L.find, i - 1, rounds.length) +
            '<div class="k-ask">' + L.findQ + " <b>" + esc(c[1]) + '</b> <button type="button" class="k-say">🔊</button></div>' +
            (c[2] ? '<p class="k-hint">' + esc(c[2]) + "</p>" : "") +
            '<div class="k-tiles">' + opts.map((o, k) => '<button type="button" class="k-tile ' + COL[k] + '" data-k="' + k + '">' + esc(o[0]) + "</button>").join("") +
            '</div><p class="k-msg"></p>';
          bindHome(); say(c[1]);
          box.querySelector(".k-say").addEventListener("click", () => say(c[1]));
          box.querySelectorAll(".k-tile").forEach((b) => b.addEventListener("click", () => {
            const msg = box.querySelector(".k-msg");
            if (opts[b.dataset.k] === c) { if (first) score++; b.classList.add("right"); cheer(msg); later(next, 900); box.querySelectorAll(".k-tile").forEach((x) => (x.disabled = true)); }
            else { first = false; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); oops(msg); }
          }));
        }
        next();
      }
      // 2. Memory cards: flip two, match picture with word
      function memory() {
        const set = shuffle(cards).slice(0, item.grade > 1 ? Math.min(6, cards.length) : 4);
        const deck = shuffle(set.flatMap((c, k) => [{ k, t: c[0], pic: true }, { k, t: c[1] }]));
        let open = [], lock = false, found = 0, moves = 0;
        box.innerHTML = top(L.memory, 0, set.length) + '<p class="k-note">' + L.memQ + '</p><div class="k-mem">' +
          deck.map((d, j) => '<button type="button" class="k-card" data-j="' + j + '"><span class="f">❓</span><span class="b' + (d.pic ? " pic" : "") + '">' + esc(d.t) + "</span></button>").join("") + '</div><p class="k-msg"></p>';
        bindHome();
        box.querySelectorAll(".k-card").forEach((b) => b.addEventListener("click", () => {
          if (lock || b.classList.contains("open")) return;
          const d = deck[b.dataset.j]; b.classList.add("open"); if (!d.pic) say(d.t); open.push({ b, d });
          if (open.length < 2) return;
          moves++; const [x, y] = open; open = [];
          if (x.d.k === y.d.k && x.d.pic !== y.d.pic) {
            found++; [x.b, y.b].forEach((e) => e.classList.add("right")); cheer(box.querySelector(".k-msg"));
            box.querySelectorAll(".k-dots i").forEach((e, k) => e.classList.toggle("on", k < found));
            if (found === set.length) later(() => win(moves <= set.length + 2 ? 4 : moves <= set.length * 2 + 1 ? 2 : 1, 4), 900);
          } else { lock = true; later(() => { x.b.classList.remove("open"); y.b.classList.remove("open"); lock = false; }, 900); }
        }));
      }
      // 3. Balloon pop: pop the balloon with the named picture
      function pop() {
        const rounds = shuffle(cards).slice(0, Math.min(item.grade > 1 ? 8 : 6, cards.length)); let i = 0, score = 0;
        function next() {
          if (i >= rounds.length) return win(score, rounds.length);
          const c = rounds[i]; i++; let first = true, done = false;
          const opts = shuffle([c].concat(shuffle(cards.filter((x) => x !== c)).slice(0, 3)));
          box.innerHTML = top(L.pop, i - 1, rounds.length) + '<div class="k-ask">' + L.popQ + " <b>" + esc(c[1]) + '</b> <button type="button" class="k-say">🔊</button></div>' +
            '<div class="k-air">' + opts.map((o, k) => '<button type="button" class="k-balloon ' + COL[k] + '" style="left:' + (4 + k * 24) + "%;animation-delay:" + (k * 0.3) + 's" data-k="' + k + '"><span>' + esc(o[0]) + "</span></button>").join("") +
            '</div><p class="k-msg"></p>';
          bindHome(); say(c[1]);
          box.querySelector(".k-say").addEventListener("click", () => say(c[1]));
          box.querySelectorAll(".k-balloon").forEach((b) => {
            b.addEventListener("click", () => {
              if (done) return;
              if (opts[b.dataset.k] === c) { done = true; if (first) score++; b.classList.add("popped"); cheer(box.querySelector(".k-msg")); later(next, 800); }
              else { first = false; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); oops(box.querySelector(".k-msg")); }
            });
            b.addEventListener("animationiteration", () => { if (!done && opts[b.dataset.k] === c) b.classList.add("glow"); });
          });
        }
        next();
      }
      // 4. Picture quiz
      function quiz() {
        const qs = shuffle(les.q); let i = 0, score = 0;
        function next() {
          if (i >= qs.length) return win(score, qs.length);
          const q = qs[i]; i++; let first = true;
          const opts = shuffle(q.slice(1));
          box.innerHTML = top(L.quiz, i - 1, qs.length) + '<div class="k-q">' + esc(q[0]) + '</div><div class="k-opts">' +
            opts.map((o, k) => '<button type="button" class="k-opt ' + COL[k] + '">' + esc(o) + "</button>").join("") + '</div><p class="k-msg"></p>';
          bindHome();
          box.querySelectorAll(".k-opt").forEach((b) => b.addEventListener("click", () => {
            if (b.textContent === q[1]) { if (first) score++; b.classList.add("right"); cheer(box.querySelector(".k-msg")); box.querySelectorAll(".k-opt").forEach((x) => (x.disabled = true)); later(next, 900); }
            else { first = false; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); oops(box.querySelector(".k-msg")); }
          }));
        }
        next();
      }
      // 5. Sort it: put each picture in the right basket
      function sort() {
        const s = les.s;
        const items = shuffle(s[1].map((e) => [e, 0]).concat(s[3].map((e) => [e, 1]))); let i = 0, score = 0;
        function next() {
          if (i >= items.length) return win(score, items.length);
          const it = items[i]; i++; let first = true;
          box.innerHTML = top(L.sort, i - 1, items.length) + '<div class="k-q">' + L.sortQ + '</div><div class="k-item">' + esc(it[0]) + "</div>" +
            '<div class="k-baskets"><button type="button" class="k-basket k-mint" data-b="0">🧺 ' + esc(s[0]) + '</button><button type="button" class="k-basket k-peach" data-b="1">🧺 ' + esc(s[2]) + "</button></div>" +
            '<p class="k-msg"></p>';
          bindHome();
          box.querySelectorAll(".k-basket").forEach((b) => b.addEventListener("click", () => {
            if (Number(b.dataset.b) === it[1]) { if (first) score++; b.classList.add("right"); box.querySelector(".k-item").classList.add("drop"); cheer(box.querySelector(".k-msg")); box.querySelectorAll(".k-basket").forEach((x) => (x.disabled = true)); later(next, 900); }
            else { first = false; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); oops(box.querySelector(".k-msg")); }
          }));
        }
        next();
      }
      menu();
      return clear;
    });
  }

  /* ---------- Animated story video for one lesson ---------- */
  function g1Story(box, item, api) {
    return withLesson(box, item, (les, L) => {
      const sc = les.st; let i = 0, playing = true, t = null, rewarded = false;
      const lang = (k) => (k === 0 || k === sc.length - 1) ? (item.medium === "si" ? "si" : "en") : les.wl;
      box.innerHTML = '<div class="k-stage"><div class="k-scene"></div><div class="k-bar"><span></span></div></div>' +
        '<div class="k-ctrl"><button type="button" class="k-btn k-sky" data-a="prev">⏮</button><button type="button" class="k-btn k-sun" data-a="play">' + L.pause +
        '</button><button type="button" class="k-btn k-sky" data-a="next">⏭</button><button type="button" class="k-btn k-mint" data-a="say">' + L.listen + "</button></div>";
      const scene = box.querySelector(".k-scene"), bar = box.querySelector(".k-bar span"), playBtn = box.querySelector('[data-a="play"]');
      const ANIM = ["k-in-pop", "k-in-slide", "k-in-spin", "k-in-drop"];
      function show() {
        const s = sc[i];
        scene.className = "k-scene " + COL[i % COL.length];
        scene.innerHTML = '<div class="k-emoji ' + ANIM[i % ANIM.length] + '">' + esc(s[0]) + '</div><div class="k-word">' + esc(s[1]) + "</div>" +
          (s[2] ? '<div class="k-sub">' + esc(s[2]) + "</div>" : "") + '<div class="k-deco">✨</div>';
        bar.style.width = ((i + 1) * 100 / sc.length) + "%";
        speak(s[1] + (i === 0 || i === sc.length - 1 ? ". " + s[2] : ""), lang(i));
        clearTimeout(t);
        if (i === sc.length - 1 && !rewarded) { rewarded = true; api.addStars(1); }
        if (playing && i < sc.length - 1) t = setTimeout(() => { i++; show(); }, 3800);
        if (i === sc.length - 1) { playing = false; playBtn.textContent = L.play; }
      }
      box.querySelector(".k-ctrl").addEventListener("click", (e) => {
        const a = e.target.dataset.a; if (!a) return;
        if (a === "prev") { i = Math.max(0, i - 1); show(); }
        if (a === "next") { i = Math.min(sc.length - 1, i + 1); show(); }
        if (a === "say") speak(sc[i][1], lang(i));
        if (a === "play") {
          if (!playing && i === sc.length - 1) i = 0;
          playing = !playing; playBtn.textContent = playing ? L.pause : L.play; if (playing) show(); else clearTimeout(t);
        }
      });
      show();
      return () => clearTimeout(t);
    });
  }
  window.LMS_GAMES = window.LMS_GAMES || {};
  window.LMS_GAMES["g1-play"] = g1Play;
  window.LMS_GAMES["g1-story"] = g1Story;
})();
