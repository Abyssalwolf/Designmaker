/* Tidewell: panel readings, the limit window, the season strip and the waitlist form.
   All numbers are illustrative (see model.js). */
(function () {
  'use strict';
  var TW = window.TW;
  if (!TW) return;
  function $(s, r) { return (r || document).querySelector(s); }
  function out(name) { return document.querySelector('[data-out="' + name + '"]'); }
  function live(name, v) { document.querySelectorAll('[data-live="' + name + '"]').forEach(function (e) { if (e.textContent !== v) e.textContent = v; }); }
  function set(name, v) { var el = out(name); if (el && el.textContent !== v) el.textContent = v; }

  /* ---------- 1. the readings panel follows the hero's hour ---------- */
  var input = document.getElementById('tide-time');
  var rowsEl = out('rows');
  var lastHW = null;

  function streamWord(t) {
    var r = TW.rate(t);
    if (r < 0.25) return 'slack';
    return r.toFixed(1) + ' kn ' + (TW.flow(t) > 0 ? 'in' : 'out');
  }
  function buildRows(hw, t) {
    var html = '';
    var nowIdx = Math.round(t - hw);
    for (var k = -6; k <= 6; k++) {
      var tt = hw + k;
      var lab = k === 0 ? 'HW' : 'HW' + (k > 0 ? '+' : '−') + Math.abs(k);
      var cls = k === nowIdx ? 'is-now' : (Math.abs(k - nowIdx) <= 2 ? 'near' : '');
      html += '<tr class="' + cls + '"><th scope="row">' + lab + '</th><td>' + TW.clock(tt) + '</td><td>' + TW.tide(tt).toFixed(1) + ' m</td><td>' + streamWord(tt) + '</td></tr>';
    }
    rowsEl.innerHTML = html;
  }
  function markRow(hw, t) {
    var nowIdx = Math.round(t - hw);
    Array.prototype.forEach.call(rowsEl.rows, function (tr, i) {
      var k = i - 6;
      tr.className = k === nowIdx ? 'is-now' : (Math.abs(k - nowIdx) <= 2 ? 'near' : '');
    });
  }

  function updatePanel(t) {
    var h = TW.tide(t), fl = TW.flow(t), r = TW.rate(t);
    set('clock', TW.clock(t));
    var st = TW.state(t);
    set('state', st);
    set('height', h.toFixed(1));
    set('trend', Math.abs(fl) < 0.18 ? 'standing' : fl > 0 ? 'rising' : 'falling');
    set('temp', TW.temp(t).toFixed(1));
    set('tempnote', t > 11.5 && t < 16.5 ? 'warmer over the sand' : 'at the buoy');
    set('rate', r < 0.25 ? '0.1' : r.toFixed(1));
    set('dir', r < 0.25 ? 'slack water' : fl > 0 ? 'into the cove' : 'out of the cove');
    set('waves', TW.waves(t).toFixed(1));
    set('period', TW.period(t) + ' s apart');
    set('jelly', TW.jelly(t));
    set('wq', TW.wq(t));
    var j = $('[data-hz="jelly"]'), w = $('[data-hz="wq"]');
    if (j) j.classList.toggle('is-clear', t < TW.JELLY_AT);
    if (w) w.classList.toggle('is-clear', t >= TW.WQ_UNTIL);
    var hw = TW.nearestHW(t);
    if (rowsEl) {
      if (hw !== lastHW) { buildRows(hw, t); lastHW = hw; set('hwname', 'high water ' + TW.clock(hw)); }
      else markRow(hw, t);
    }
    live('clock', TW.clock(t)); live('height', h.toFixed(1) + ' m'); live('trend', Math.abs(fl) < 0.18 ? 'standing' : fl > 0 ? 'rising' : 'falling');
    live('temp', TW.temp(t).toFixed(1) + ' \u00b0C'); live('tempnote', t > 11.5 && t < 16.5 ? 'warmer over the sand' : 'at the buoy');
    live('rate', (r < 0.25 ? '0.1' : r.toFixed(1)) + ' kn'); live('dir', r < 0.25 ? 'slack water' : fl > 0 ? 'into the cove' : 'out of the cove');
    live('waves', TW.waves(t).toFixed(1) + ' m'); live('period', TW.period(t) + ' s apart');
    live('jelly', TW.jelly(t)); live('wq', TW.wq(t));
    if (input) input.setAttribute('aria-valuetext', TW.clock(t) + ', ' + st + ', tide ' + h.toFixed(1) + ' metres. Illustrative.');
  }
  TW.on(updatePanel);
  updatePanel(TW.now);

  /* ---------- 2. the window: your limit against the day ---------- */
  var svg = $('.window__svg');
  var limitEl = document.getElementById('limit');
  var NS = 'http://www.w3.org/2000/svg';
  var VW = 1200, VH = 360, PADL = 56, PADR = 64, TOP = 40, BOT = 300;
  function X(t) { return PADL + t / 24 * (VW - PADL - PADR); }
  function Yh(h) { return BOT - (h / 5) * (BOT - TOP); }
  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(e);
    return e;
  }
  var bandsG, nowG;
  function windows(limit) {
    var res = [], inside = false, start = 0;
    for (var m = 0; m <= 1440; m += 5) {
      var t = m / 60, ok = 1.3 * Math.abs(TW.flow(t)) <= limit + 1e-6;
      if (ok && !inside) { inside = true; start = t; }
      if ((!ok || m === 1440) && inside) { inside = false; res.push([start, ok ? t : t - 5 / 60]); }
    }
    return res;
  }
  function drawWindowStatic() {
    if (!svg) return;
    // night, before sunrise and after sunset (illustrative spring day)
    el('rect', { x: X(0), y: TOP - 20, width: X(TW.SUNRISE) - X(0), height: BOT - TOP + 20, class: 'w-night' });
    el('rect', { x: X(TW.SUNSET), y: TOP - 20, width: X(24) - X(TW.SUNSET), height: BOT - TOP + 20, class: 'w-night' });
    bandsG = el('g', {});
    // grid
    for (var h = 0; h <= 5; h++) {
      el('line', { x1: PADL, x2: VW - PADR, y1: Yh(h), y2: Yh(h), class: h === 0 ? 'w-datum' : 'w-grid' });
      var tx = el('text', { x: PADL - 10, y: Yh(h) + 4, 'text-anchor': 'end', class: 'w-axis' }); tx.textContent = h + (h === 5 ? ' m' : '');
      if (h > 0 && h < 5) { var tk = el('text', { x: VW - PADR + 8, y: Yh(h) + 4, 'text-anchor': 'start', class: 'w-axis w-axis--kn' }); tk.textContent = (h / 2).toFixed(1) + ' kn'; }
    }
    for (var t = 0; t <= 24; t += 3) {
      var ax = el('text', { x: X(t), y: BOT + 24, 'text-anchor': t === 0 ? 'start' : t === 24 ? 'end' : 'middle', class: 'w-axis' });
      ax.textContent = (t < 10 ? '0' : '') + t + ':00';
    }
    // tide curve and stream curve
    var d = '', dr = '';
    for (var i = 0; i <= 288; i++) {
      var tt = i / 12;
      d += (i ? 'L' : 'M') + X(tt).toFixed(1) + ' ' + Yh(TW.tide(tt)).toFixed(1);
      dr += (i ? 'L' : 'M') + X(tt).toFixed(1) + ' ' + Yh(1.3 * Math.abs(TW.flow(tt)) * 2).toFixed(1);
    }
    el('path', { d: dr, class: 'w-rate' });
    el('path', { d: d, class: 'w-tide' });
    // HW / LW labels
    TW.highs.forEach(function (hw) {
      var tx2 = el('text', { x: X(hw), y: Yh(TW.tide(hw)) - 12, 'text-anchor': 'middle', class: 'w-label' }); tx2.textContent = 'HW ' + TW.clock(hw) + ', ' + TW.tide(hw).toFixed(1) + ' m';
    });
    var lw = TW.lows[1];
    var tl = el('text', { x: X(lw), y: Yh(TW.tide(lw)) + 26, 'text-anchor': 'middle', class: 'w-label' }); tl.textContent = 'LW ' + TW.clock(lw) + ', ' + TW.tide(lw).toFixed(1) + ' m';
    // key
    var dk = el('text', { x: X(TW.SUNRISE / 2), y: BOT - 10, 'text-anchor': 'middle', class: 'w-axis' }); dk.textContent = 'Dark';
    var dk2 = el('text', { x: X((TW.SUNSET + 24) / 2), y: BOT - 10, 'text-anchor': 'middle', class: 'w-axis' }); dk2.textContent = 'Dark';
    nowG = el('g', {});
  }
  function drawBands(limit) {
    if (!bandsG) return;
    while (bandsG.firstChild) bandsG.removeChild(bandsG.firstChild);
    var ws = windows(limit);
    ws.forEach(function (w) {
      el('rect', { x: X(w[0]), y: TOP - 20, width: Math.max(1, X(w[1]) - X(w[0])), height: BOT - TOP + 20, class: 'w-band' }, bandsG);
      el('line', { x1: X(w[0]), x2: X(w[0]), y1: TOP - 20, y2: BOT, class: 'w-band-edge' }, bandsG);
      el('line', { x1: X(w[1]), x2: X(w[1]), y1: TOP - 20, y2: BOT, class: 'w-band-edge' }, bandsG);
    });
    // the limit line on the stream curve
    el('line', { x1: PADL, x2: VW - PADR, y1: Yh(limit * 2), y2: Yh(limit * 2), class: 'w-band-edge' }, bandsG);
    var daylight = ws.map(function (w) { return [Math.max(w[0], TW.SUNRISE), Math.min(w[1], TW.SUNSET)]; }).filter(function (w) { return w[1] - w[0] > 0.2; });
    var txt;
    if (!ws.length) txt = 'With a ' + limit.toFixed(1) + ' kn limit, the stream along the route is never inside it on this day.';
    else if (ws.length === 1 && ws[0][1] - ws[0][0] > 23) txt = 'With a ' + limit.toFixed(1) + ' kn limit, the stream along the route stays inside it all day.';
    else {
      txt = 'With a ' + limit.toFixed(1) + ' kn limit, the daylight hours inside it are ' +
        daylight.map(function (w) { return TW.clock(w[0]) + '–' + TW.clock(w[1]); }).join(', ').replace(/, ([^,]*)$/, ' and $1') + '.';
      if (!daylight.length) txt = 'With a ' + limit.toFixed(1) + ' kn limit, the stream is only inside it in the dark on this day.';
    }
    set('windows', txt);
  }
  function drawNow(t) {
    if (!nowG) return;
    while (nowG.firstChild) nowG.removeChild(nowG.firstChild);
    var x = X(t), y = Yh(TW.tide(t));
    el('line', { x1: x, x2: x, y1: TOP - 22, y2: BOT, class: 'w-now' }, nowG);
    el('circle', { cx: x, cy: y, r: 6, class: 'w-now-dot' }, nowG);
    var right = t < 19;
    var lab = el('text', { x: x + (right ? 8 : -8), y: TOP - 8, 'text-anchor': right ? 'start' : 'end', class: 'w-now-label' }, nowG);
    lab.textContent = 'Chart above: ' + TW.clock(t);
  }
  if (svg) {
    drawWindowStatic();
    var lim = function () {
      var v = parseFloat(limitEl.value);
      out('limit').innerHTML = '<i>' + v.toFixed(1) + '</i>  kn';
      drawBands(v);
    };
    limitEl.addEventListener('input', lim);
    lim();
    TW.on(function (t) { drawNow(t); });
    drawNow(TW.now);
    // on small screens, start the sideways-scrolling chart at the hero's hour
    var sc = $('.window__scroll');
    if (sc && sc.scrollWidth > sc.clientWidth) sc.scrollLeft = Math.max(0, (X(TW.now) / VW) * sc.scrollWidth - sc.clientWidth / 2);
  }

  /* ---------- 3. the season strip (example entries) ---------- */
  var strip = $('[data-season]');
  if (strip) {
    var swims = [];
    // deterministic pseudo-random example season: more swims in summer, some through winter
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    for (var day = 3; day < 365; day += 1) {
      var month = day / 30.4;
      var p = 0.08 + 0.22 * Math.max(0, Math.sin((day - 80) / 365 * Math.PI * 2 - 0.2)) + 0.05;
      if (rnd() < p) {
        var temp = 10.5 + 5.5 * Math.sin((day - 125) / 365 * Math.PI * 2) + (rnd() - 0.5) * 0.8;
        var mins = Math.round(Math.max(8, Math.min(70, (temp - 4) * 3.2 + (rnd() - 0.5) * 14)));
        swims.push({ day: day, temp: Math.round(temp * 10) / 10, mins: mins });
      }
    }
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    function dateOf(d) { var dt = new Date(2026, 0, 1 + d); return dt.getDate() + ' ' + months[dt.getMonth()]; }
    function colour(t) {
      // sequential: cold = deep chart blue, warmer = pale shoal (monotonic lightness)
      var k = Math.max(0, Math.min(1, (t - 5) / 12));
      var L = 0.38 + k * 0.42, Cc = 0.11 - k * 0.05, h = 255 - k * 45;
      return 'oklch(' + L.toFixed(3) + ' ' + Cc.toFixed(3) + ' ' + h.toFixed(1) + ')';
    }
    var readout = out('swim');
    var frag = document.createDocumentFragment();
    swims.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'season__swim';
      b.setAttribute('role', 'listitem');
      b.style.left = (s.day / 365 * 100).toFixed(2) + '%';
      b.style.setProperty('--h', Math.round(14 + s.mins / 70 * 100) + 'px');
      b.style.setProperty('--c', colour(s.temp));
      var label = dateOf(s.day) + ': ' + s.mins + ' min in water at ' + s.temp.toFixed(1) + ' °C (example)';
      b.setAttribute('aria-label', label);
      b.dataset.label = label;
      frag.appendChild(b);
    });
    strip.appendChild(frag);
    var on = null;
    function show(b) {
      if (on) on.classList.remove('is-on');
      on = b; b.classList.add('is-on');
      readout.innerHTML = '<i>' + b.dataset.label.replace(' (example)', '') + '</i> <span class="tag">Example entry</span>';
    }
    strip.addEventListener('pointerover', function (e) { if (e.target.classList.contains('season__swim')) show(e.target); });
    strip.addEventListener('focusin', function (e) { if (e.target.classList.contains('season__swim')) show(e.target); });
    strip.addEventListener('click', function (e) { if (e.target.classList.contains('season__swim')) show(e.target); });
    // roving: arrow keys move between swims
    strip.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var all = Array.prototype.slice.call(strip.children);
      var i = all.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      var n = all[Math.max(0, Math.min(all.length - 1, i + (e.key === 'ArrowRight' ? 1 : -1)))];
      n.focus();
    });
    Array.prototype.forEach.call(strip.children, function (b, i) { b.tabIndex = i === 0 ? 0 : -1; });
    strip.addEventListener('focusin', function (e) {
      Array.prototype.forEach.call(strip.children, function (b) { b.tabIndex = -1; });
      e.target.tabIndex = 0;
    });
  }

  /* ---------- 4. waitlist form (front end only; no endpoint yet) ---------- */
  var form = $('[data-form]');
  if (form) {
    var email = form.querySelector('#email'), msg = form.querySelector('[data-msg]');
    var btn = form.querySelector('[data-submit]'), done = form.querySelector('[data-done]');
    function invalid(text) {
      email.setAttribute('aria-invalid', 'true');
      msg.textContent = text;
      email.focus();
    }
    email.addEventListener('input', function () {
      if (email.getAttribute('aria-invalid') === 'true' && email.validity.valid && email.value.trim()) {
        email.removeAttribute('aria-invalid'); msg.textContent = '';
      }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = email.value.trim();
      if (!v) return invalid('Add your email so we can write when Tidewell launches.');
      if (!email.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return invalid('That email doesn’t look right. Check for a missing @ or a typo.');
      email.removeAttribute('aria-invalid'); msg.textContent = '';
      btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
      btn.querySelector('span').textContent = 'Adding you…';
      // [Form endpoint needed] Nothing is sent. Simulated latency only.
      setTimeout(function () {
        var spot = form.querySelector('#spot').value.trim();
        set('where', spot ? spot : 'you');
        done.hidden = false;
        done.focus();
      }, 700);
    });
  }
})();
