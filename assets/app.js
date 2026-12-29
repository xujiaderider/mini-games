/* 天依的游戏匣 — gallery interactions */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- twinkling stars + rare shooting stars ---------- */
  var canvas = document.getElementById("stars");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var stars = [], shooting = [], W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * DPR; canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      stars = [];
      var n = Math.min(150, Math.round(W * H / 12000));
      for (var i = 0; i < n; i++) {
        stars.push({
          x: Math.random() * W, y: Math.random() * H,
          r: Math.random() * 1.2 + 0.35, p: Math.random() * Math.PI * 2,
          s: 0.008 + Math.random() * 0.02,
          c: Math.random() < 0.35 ? "168,228,255" : "235,246,255"
        });
      }
    }
    function spawnShooting() {
      shooting.push({ x: W * (0.25 + Math.random() * 0.6), y: Math.random() * H * 0.3, vx: 6.5 + Math.random() * 3, vy: 2.6 + Math.random() * 1.8, life: 1 });
    }
    var lastShot = 0;
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var a = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(s.p + t * s.s));
        ctx.beginPath();
        ctx.fillStyle = "rgba(" + s.c + "," + a.toFixed(3) + ")";
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) {
        if (t - lastShot > 5200 && Math.random() < 0.016) { spawnShooting(); lastShot = t; }
        for (var j = shooting.length - 1; j >= 0; j--) {
          var m = shooting[j];
          m.x += m.vx; m.y += m.vy; m.life -= 0.016;
          if (m.life <= 0) { shooting.splice(j, 1); continue; }
          var g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 16, m.y - m.vy * 16);
          g.addColorStop(0, "rgba(220,242,255," + m.life.toFixed(2) + ")");
          g.addColorStop(1, "rgba(102,204,255,0)");
          ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 16, m.y - m.vy * 16); ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(draw);
  }

  /* ---------- nav state ---------- */
  var nav = document.getElementById("nav");
  if (nav) {
    var onScroll = function () { nav.classList.toggle("solid", window.scrollY > 40); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- cards: filter + search ---------- */
  var grid = document.getElementById("grid");
  var cards = grid ? Array.prototype.slice.call(grid.querySelectorAll(".card")) : [];
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip[data-filter]"));
  var search = document.getElementById("searchInput");
  var note = document.getElementById("resultNote");
  var empty = document.getElementById("emptyState");
  var current = "all";

  function apply() {
    var q = (search && search.value || "").trim().toLowerCase();
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var okCat = current === "all" || c.getAttribute("data-cat") === current;
      var hay = (c.getAttribute("data-search") || "").toLowerCase();
      var okQ = !q || hay.indexOf(q) !== -1;
      var ok = okCat && okQ;
      c.classList.toggle("hide", !ok);
      if (ok) { shown++; c.classList.add("in"); }
    }
    if (note) note.textContent = "TRACK " + (shown < 10 ? "0" : "") + shown + " / " + cards.length;
    if (empty) empty.classList.toggle("show", shown === 0);
  }
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("active"); c.setAttribute("aria-pressed", "false"); });
      chip.classList.add("active"); chip.setAttribute("aria-pressed", "true");
      current = chip.getAttribute("data-filter");
      apply();
    });
  });
  if (search) {
    search.addEventListener("input", apply);
    search.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { search.value = ""; apply(); search.blur(); }
    });
  }

  /* ---------- hash deep link ( #cat=act ) ---------- */
  function fromHash() {
    var h = location.hash.replace(/^#/, "");
    if (h.indexOf("cat=") === 0) {
      var cat = h.slice(4);
      var chip = chips.filter(function (c) { return c.getAttribute("data-filter") === cat; })[0];
      if (chip) chip.click();
    }
  }
  window.addEventListener("hashchange", fromHash);
  apply();
  fromHash();

  /* ---------- reveal on scroll ---------- */
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -36px 0px", threshold: 0.05 });
    cards.forEach(function (c, i) { c.style.transitionDelay = ((i % 3) * 60) + "ms"; io.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add("in"); });
  }

  /* ---------- random track ---------- */
  var randomBtns = Array.prototype.slice.call(document.querySelectorAll("#randomBtn, #randomBtn2, .btn-random"));
  randomBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var pool = cards.filter(function (c) { return !c.classList.contains("hide"); });
      if (!pool.length) pool = cards;
      var pick = pool[Math.floor(Math.random() * pool.length)];
      var href = pick.getAttribute("data-href");
      if (href) window.open(href, "_blank", "noopener");
    });
  });

  /* ---------- back to top ---------- */
  var fab = document.getElementById("toTop");
  if (fab) {
    window.addEventListener("scroll", function () { fab.classList.toggle("show", window.scrollY > 700); }, { passive: true });
    fab.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }
})();
