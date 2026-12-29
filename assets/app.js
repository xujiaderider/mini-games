/* 星屑游戏收藏馆 — gallery interactions */
(function () {
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- twinkling stars + shooting stars ---------- */
  var canvas = document.getElementById("stars");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var stars = [], shooting = [], W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * DPR; canvas.height = H * DPR;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      stars = [];
      var n = Math.min(190, Math.round(W * H / 9000));
      for (var i = 0; i < n; i++) {
        stars.push({
          x: Math.random() * W, y: Math.random() * H,
          r: Math.random() * 1.5 + 0.4, p: Math.random() * Math.PI * 2,
          s: 0.012 + Math.random() * 0.03,
          c: Math.random() < 0.22 ? "255,214,240" : (Math.random() < 0.3 ? "160,225,255" : "255,255,255")
        });
      }
    }
    function spawnShooting() {
      var sx = Math.random() * W * 0.7 + W * 0.15, sy = Math.random() * H * 0.35;
      shooting.push({ x: sx, y: sy, vx: 7 + Math.random() * 4, vy: 3 + Math.random() * 2.4, life: 1 });
    }
    var lastShot = 0;
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.p + t * s.s));
        ctx.beginPath();
        ctx.fillStyle = "rgba(" + s.c + "," + a.toFixed(3) + ")";
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.25 && a > 0.8) {
          ctx.strokeStyle = "rgba(" + s.c + ",0.35)";
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(s.x - s.r * 3.4, s.y); ctx.lineTo(s.x + s.r * 3.4, s.y);
          ctx.moveTo(s.x, s.y - s.r * 3.4); ctx.lineTo(s.x, s.y + s.r * 3.4);
          ctx.stroke();
        }
      }
      if (!reduce) {
        if (t - lastShot > 3200 && Math.random() < 0.02) { spawnShooting(); lastShot = t; }
        for (var j = shooting.length - 1; j >= 0; j--) {
          var m = shooting[j];
          m.x += m.vx; m.y += m.vy; m.life -= 0.018;
          if (m.life <= 0) { shooting.splice(j, 1); continue; }
          var g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14);
          g.addColorStop(0, "rgba(255,255,255," + m.life.toFixed(2) + ")");
          g.addColorStop(1, "rgba(255,150,220,0)");
          ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14); ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(draw);
  }

  /* ---------- sakura petals ---------- */
  var petals = document.getElementById("petals");
  if (petals && !reduce) {
    var count = window.innerWidth < 700 ? 12 : 22;
    for (var i = 0; i < count; i++) {
      var p = document.createElement("span");
      p.className = "petal";
      var size = 0.55 + Math.random() * 0.9;
      p.style.left = (Math.random() * 100) + "vw";
      p.style.animationDuration = (11 + Math.random() * 14) + "s";
      p.style.animationDelay = (-Math.random() * 22) + "s";
      p.style.setProperty("--dx", (Math.random() * 220 - 110) + "px");
      p.style.transform = "scale(" + size.toFixed(2) + ")";
      p.style.opacity = (0.4 + Math.random() * 0.5).toFixed(2);
      var inner = document.createElement("i");
      inner.style.animationDuration = (1.6 + Math.random() * 1.8) + "s";
      p.appendChild(inner);
      petals.appendChild(p);
    }
  }

  /* ---------- typewriter ---------- */
  var typeEl = document.getElementById("typeLine");
  if (typeEl) {
    var lines = (typeEl.getAttribute("data-lines") || "").split("|").filter(Boolean);
    var li = 0, ci = 0, del = false;
    if (reduce) { typeEl.textContent = lines[0] || ""; }
    else {
      (function tick() {
        var cur = lines[li] || "";
        if (!del) {
          ci++; typeEl.textContent = cur.slice(0, ci);
          if (ci >= cur.length) { del = true; return setTimeout(tick, 1900); }
          setTimeout(tick, 58 + Math.random() * 40);
        } else {
          ci -= 2; if (ci < 0) ci = 0;
          typeEl.textContent = cur.slice(0, ci);
          if (ci <= 0) { del = false; li = (li + 1) % lines.length; return setTimeout(tick, 320); }
          setTimeout(tick, 26);
        }
      })();
    }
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
    if (note) note.textContent = "SHOWING " + shown + " / " + cards.length + " GAMES";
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
  if (search) search.addEventListener("input", apply);

  /* ---------- hash deep link: #cat=act / #g=INKFALL ---------- */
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
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.06 });
    cards.forEach(function (c, i) { c.style.transitionDelay = ((i % 4) * 55) + "ms"; io.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add("in"); });
  }

  /* ---------- random game ---------- */
  var randomBtn = document.getElementById("randomBtn");
  if (randomBtn) {
    randomBtn.addEventListener("click", function () {
      var pool = cards.filter(function (c) { return !c.classList.contains("hide"); });
      if (!pool.length) pool = cards;
      var pick = pool[Math.floor(Math.random() * pool.length)];
      var href = pick.getAttribute("data-href");
      if (href) window.open(href, "_blank", "noopener");
    });
  }

  /* ---------- back to top ---------- */
  var fab = document.getElementById("toTop");
  if (fab) {
    window.addEventListener("scroll", function () {
      fab.classList.toggle("show", window.scrollY > 600);
    }, { passive: true });
    fab.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }
})();
