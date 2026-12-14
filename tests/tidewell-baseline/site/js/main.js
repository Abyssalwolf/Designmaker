(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var params = new URLSearchParams(location.search);
  var shot = params.get("shot");

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById("navtoggle");
  var links = document.getElementById("navlinks");
  function setNav(open) {
    toggle.setAttribute("aria-expanded", String(open));
    links.classList.toggle("open", open);
  }
  toggle.addEventListener("click", function () { setNav(toggle.getAttribute("aria-expanded") !== "true"); });
  links.addEventListener("click", function (e) { if (e.target.closest("a")) setNav(false); });

  /* ---------- canvas sea ---------- */
  function sea(canvas, layers) {
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var w, h, dpr;
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      layers.forEach(function (L, i) {
        ctx.beginPath();
        var base = h * L.y;
        ctx.moveTo(0, h);
        for (var x = 0; x <= w; x += 8) {
          var y = base
            + Math.sin(x * L.f + t * L.s + i) * L.a
            + Math.sin(x * L.f * 2.3 - t * L.s * 1.4) * L.a * 0.35;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h); ctx.closePath();
        ctx.fillStyle = L.c; ctx.fill();
        if (L.stroke) {
          ctx.strokeStyle = L.stroke; ctx.lineWidth = 1.2;
          ctx.beginPath();
          for (var x2 = 0; x2 <= w; x2 += 8) {
            var y2 = base + Math.sin(x2 * L.f + t * L.s + i) * L.a + Math.sin(x2 * L.f * 2.3 - t * L.s * 1.4) * L.a * 0.35;
            x2 === 0 ? ctx.moveTo(x2, y2) : ctx.lineTo(x2, y2);
          }
          ctx.stroke();
        }
      });
    }
    size();
    window.addEventListener("resize", size);
    var start = performance.now();
    function loop(now) { draw((now - start) / 1000); if (!reduce) requestAnimationFrame(loop); }
    requestAnimationFrame(loop);
  }
  sea(document.getElementById("sea"), [
    { y: 0.38, a: 14, f: 0.006, s: 0.5, c: "rgba(47,127,134,0.16)", stroke: "rgba(127,211,203,0.35)" },
    { y: 0.55, a: 11, f: 0.008, s: 0.7, c: "rgba(47,127,134,0.22)", stroke: "rgba(127,211,203,0.25)" },
    { y: 0.72, a: 9, f: 0.011, s: 0.9, c: "rgba(18,56,72,0.9)" },
    { y: 0.86, a: 6, f: 0.014, s: 1.1, c: "#0f3140" }
  ]);
  sea(document.getElementById("sea2"), [
    { y: 0.35, a: 12, f: 0.007, s: 0.5, c: "rgba(47,127,134,0.14)", stroke: "rgba(127,211,203,0.3)" },
    { y: 0.6, a: 9, f: 0.01, s: 0.8, c: "rgba(18,56,72,0.8)" }
  ]);

  /* ---------- tide planner (invented model) ---------- */
  var PERIOD = 12.42, HW = 9.2;               // high water ~09:12, made up
  function tide(t) { return 2.7 + 2.2 * Math.cos(2 * Math.PI * (t - HW) / PERIOD); }
  function rate(t) { return -2.2 * (2 * Math.PI / PERIOD) * Math.sin(2 * Math.PI * (t - HW) / PERIOD); } // m/h
  function waves(t) { return 0.3 + 0.55 / (1 + Math.exp(-(t - 15) / 1.6)); }
  function wind(t) { return Math.round(6 + 12 / (1 + Math.exp(-(t - 14.5) / 2))); }
  function temp(t) { return 12.4 + 0.6 * Math.sin((t - 9) / 24 * 2 * Math.PI); }
  function current(t) { return Math.abs(rate(t)) * 0.75; }    // knots, illustrative
  function assess(t) {
    var h = tide(t), c = current(t), wv = waves(t), wd = wind(t), light = t >= 7.5 && t <= 16.5;
    var issues = [], score = 0;
    if (h < 1.2) { issues.push("Low water exposes rocks at this spot"); score += 2; }
    else if (h < 2) { issues.push("Shallow over the reef"); score += 1; }
    if (c > 1.1) { issues.push("Strong tidal flow along the shore"); score += 2; }
    else if (c > 0.7) { issues.push("Noticeable tidal flow"); score += 1; }
    if (wv > 0.75) { issues.push("Building swell"); score += 2; }
    else if (wv > 0.55) { issues.push("Choppy at the entry"); score += 1; }
    if (!light) { issues.push("Dark, so harder to be seen"); score += 2; }
    var level = score === 0 ? "go" : score === 1 ? "think" : "no";
    var why;
    if (level === "go") why = (rate(t) > 0 ? "Rising tide" : "Falling tide") + " with gentle flow. Calm, clear entry.";
    else why = issues.slice(0, 2).join(". ") + ".";
    return { level: level, why: why };
  }
  function fmt(t) { var hh = Math.floor(t), mm = Math.round((t - hh) * 60); return String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0"); }

  var svg = document.getElementById("tidechart");
  var slider = document.getElementById("time");
  if (svg && slider) {
    var W, H, top = 24, bot, cursor, dot;
    var X = function (t) { return t / 24 * W; };
    var Y = function (h) { return bot - (h / 5.4) * (bot - top); };
    function render() {
    W = Math.max(svg.clientWidth, 280); H = Math.max(svg.clientHeight, 180); bot = H - 30;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var html = "";
    // windows
    var step = 0.25, cur = null, s0 = 0;
    var col = { go: "#3aa57a", think: "#e3a52c", no: "#d6453a" };
    for (var t = 0; t <= 24.001; t += step) {
      var lv = t >= 24 ? null : assess(t).level;
      if (lv !== cur) {
        if (cur) html += '<rect x="' + X(s0) + '" y="' + (bot + 6) + '" width="' + (X(t) - X(s0)) + '" height="10" rx="2" fill="' + col[cur] + '"/>' +
          (cur === "go" ? '<rect x="' + X(s0) + '" y="' + top + '" width="' + (X(t) - X(s0)) + '" height="' + (bot - top) + '" fill="#3aa57a" opacity=".13"/>' : "");
        cur = lv; s0 = t;
      }
    }
    // grid
    for (var g = 0; g <= 24; g += 3) html += '<line x1="' + X(g) + '" x2="' + X(g) + '" y1="' + top + '" y2="' + bot + '" stroke="rgba(255,255,255,.07)"/>';
    [1, 2, 3, 4, 5].forEach(function (m) {
      html += '<line x1="0" x2="' + W + '" y1="' + Y(m) + '" y2="' + Y(m) + '" stroke="rgba(255,255,255,.06)" stroke-dasharray="3 5"/>' +
        '<text x="6" y="' + (Y(m) - 5) + '" fill="rgba(255,255,255,.4)" font-family="JetBrains Mono" font-size="11">' + m + ' m</text>';
    });
    var d = "", t2;
    for (t2 = 0; t2 <= 24; t2 += 0.1) d += (t2 === 0 ? "M" : "L") + X(t2).toFixed(1) + " " + Y(tide(t2)).toFixed(1);
    html += '<defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb3ae" stop-opacity=".45"/><stop offset="1" stop-color="#4fb3ae" stop-opacity="0"/></linearGradient></defs>';
    html += '<path d="' + d + " L" + W + " " + bot + " L0 " + bot + 'Z" fill="url(#tg)"/>';
    html += '<path d="' + d + '" fill="none" stroke="#7fd3cb" stroke-width="2.5" vector-effect="non-scaling-stroke"/>';
    // HW / LW labels
    [HW - PERIOD, HW, HW + PERIOD].forEach(function (hw) {
      if (hw > 0.5 && hw < 23.5) html += '<text x="' + X(hw) + '" y="' + (Y(tide(hw)) - 10) + '" text-anchor="middle" fill="rgba(255,255,255,.7)" font-family="JetBrains Mono" font-size="11">HW ' + fmt(hw) + "</text>";
      var lw = hw + PERIOD / 2;
      if (lw > 0.5 && lw < 23.5) html += '<text x="' + X(lw) + '" y="' + (Y(tide(lw)) + 20) + '" text-anchor="middle" fill="rgba(255,255,255,.55)" font-family="JetBrains Mono" font-size="11">LW ' + fmt(lw) + "</text>";
    });
    html += '<line id="cursor" y1="' + top + '" y2="' + bot + '" stroke="#ff6a3d" stroke-width="2" vector-effect="non-scaling-stroke"/>';
    html += '<circle id="cdot" r="8" fill="#ff6a3d" stroke="#fff" stroke-width="3"/>';
    svg.innerHTML = html;
    cursor = svg.querySelector("#cursor"); dot = svg.querySelector("#cdot");
    }
    render();

    var el = function (id) { return document.getElementById(id); };
    var labels = { go: "Good to swim", think: "Think twice", no: "Not now" };
    function update() {
      var t = parseFloat(slider.value);
      cursor.setAttribute("x1", X(t)); cursor.setAttribute("x2", X(t));
      dot.setAttribute("cx", X(t)); dot.setAttribute("cy", Y(tide(t)));
      var a = assess(t), r = rate(t);
      el("p-time").textContent = fmt(t);
      el("p-verdict").className = "verdict verdict--" + a.level;
      el("p-tag").textContent = labels[a.level];
      el("p-why").textContent = a.why;
      el("p-tide").textContent = tide(t).toFixed(1) + " m";
      el("p-flow").textContent = Math.abs(r) < 0.25 ? "Near slack" : r > 0 ? "Flooding ↑" : "Ebbing ↓";
      el("p-curr").textContent = current(t).toFixed(1) + " kn";
      el("p-wave").textContent = waves(t).toFixed(1) + " m";
      el("p-wind").textContent = wind(t) + " mph SW";
      el("p-temp").textContent = temp(t).toFixed(1) + "°C";
      slider.setAttribute("aria-valuetext", fmt(t) + ", " + labels[a.level]);
    }
    slider.addEventListener("input", update);
    // click/drag directly on chart
    var dragging = false;
    function fromEvent(e) {
      var r = svg.getBoundingClientRect();
      var x = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 0.9999);
      slider.value = (Math.round(x * 24 * 4) / 4).toString(); update();
    }
    svg.addEventListener("pointerdown", function (e) { dragging = true; svg.setPointerCapture(e.pointerId); fromEvent(e); });
    svg.addEventListener("pointermove", function (e) { if (dragging) fromEvent(e); });
    svg.addEventListener("pointerup", function () { dragging = false; });
    svg.style.cursor = "ew-resize";
    if (shot === "demo") slider.value = "16.5";
    update();
    var rt; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { render(); update(); }, 120); });
  }

  /* ---------- season heat strip (placeholder pattern) ---------- */
  var season = document.getElementById("season");
  if (season) {
    var n = window.innerWidth < 760 ? 72 : 104, out = "";
    for (var i = 0; i < n; i++) {
      var v = (Math.sin(i * 1.7) + Math.sin(i * 0.31) + 1.2) / 3.2;
      var cls = v > 0.72 ? "l3" : v > 0.5 ? "l2" : v > 0.3 ? "l1" : "";
      out += '<i class="' + cls + '"></i>';
    }
    season.innerHTML = out;
  }

  /* ---------- waitlist forms ---------- */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function success(form, email) {
    if (form.classList.contains("bigform")) {
      form.innerHTML = '<div class="success" role="status">' +
        '<svg viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="36" fill="#d8efe4"/><path d="M14 44c5 0 5-6 10-6s5 6 10 6 5-6 10-6 5 6 10 6 5-6 8-6" stroke="#2f7f86" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M27 27l7 7 14-14" stroke="#1f7653" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        "<h3>You're on the list.</h3><p>We'll email <b></b> when Tidewell reaches your water. Until then, swim safe.</p>" +
        '<p class="proto">Prototype: saved in this browser only.</p></div>';
      form.querySelector("b").textContent = email;
    } else {
      var msg = form.querySelector(".form-msg");
      msg.className = "form-msg is-ok";
      msg.textContent = "You're on the list. We'll be in touch when we launch near you.";
      form.querySelector("input").value = "";
    }
  }
  document.querySelectorAll("[data-waitlist]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type=email]');
      var msg = form.querySelector(".form-msg");
      var email = input.value.trim();
      if (!EMAIL.test(email)) {
        input.setAttribute("aria-invalid", "true");
        msg.className = "form-msg is-error";
        msg.textContent = email ? "That email doesn't look quite right." : "Add your email to join.";
        input.focus();
        return;
      }
      input.removeAttribute("aria-invalid");
      var data = { email: email, at: new Date().toISOString() };
      var region = form.querySelector("select"), freq = form.querySelector("input[name=freq]:checked");
      if (region) data.region = region.value;
      if (freq) data.freq = freq.value;
      try {
        var list = JSON.parse(localStorage.getItem("tidewell-waitlist") || "[]");
        list.push(data); localStorage.setItem("tidewell-waitlist", JSON.stringify(list));
      } catch (err) { /* storage unavailable on file:// in some browsers; fine for a prototype */ }
      success(form, email);
    });
    var inp = form.querySelector('input[type=email]');
    inp.addEventListener("input", function () { inp.removeAttribute("aria-invalid"); var m = form.querySelector(".form-msg"); if (m && m.classList.contains("is-error")) { m.textContent = ""; m.className = "form-msg"; } });
  });

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".section-head, .planner, .card, .logcard, .log__copy, .safety__inner, .bigform, .faq__list");
  if (!reduce && "IntersectionObserver" in window && !shot) {
    revealEls.forEach(function (e) { e.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (e) { io.observe(e); });
  }

  /* ---------- screenshot states: ?shot=demo|features|log|waitlist|success|error|menu|faq ---------- */
  if (shot) {
    document.documentElement.style.scrollBehavior = "auto";
    // Headless --screenshot always captures from the top, so for capture states we hide the sections above the target instead of scrolling.
    var go = function (id) {
      var n = document.getElementById(id); if (!n || id === "top") return;
      var sec = document.querySelector("main").firstElementChild;
      while (sec && sec !== n) { sec.style.display = "none"; sec = sec.nextElementSibling; }
      window.scrollTo(0, 0);
    };
    var big = document.querySelector(".bigform");
    if (shot === "success") { big.querySelector("input[type=email]").value = "swimmer@example.com"; big.querySelector("input[value=weekly]").checked = true; big.requestSubmit(); go("waitlist"); }
    else if (shot === "error") { big.querySelector("input[type=email]").value = "swimmer@"; big.querySelector("select").selectedIndex = 1; big.requestSubmit(); go("waitlist"); }
    else if (shot === "menu") setNav(true);
    else go(shot);
  }
})();
