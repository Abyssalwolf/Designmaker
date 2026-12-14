/* Tidewell: the tide board.
   Illustrative sample model for an unnamed "Example beach". Not a forecast.
   Semi-diurnal tide: HW 07:42, period 12 h 25 min, mean 3.0 m, amplitude 2.2 m above chart datum. */
(() => {
  'use strict';

  const HW = 7.7, PERIOD = 12.42, MEAN = 3.0, AMP = 2.2;
  const SUNRISE = 481, SUNSET = 954;            // minutes: 08:01, 15:54 (mid-December, southern England, approx.)
  const OVERFLOW_FROM = 930;                    // 15:30 sample storm-overflow alert
  const MAX_H = 6;

  const tideAt = (min) => MEAN + AMP * Math.cos(2 * Math.PI * (min / 60 - HW) / PERIOD);
  const rateAt = (min) => -AMP * (2 * Math.PI / PERIOD) * Math.sin(2 * Math.PI * (min / 60 - HW) / PERIOD); // m per hour
  const pad = (n) => String(n).padStart(2, '0');
  const hhmm = (min) => `${pad(Math.floor(min / 60) % 24)}:${pad(Math.round(min % 60))}`;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // High and low waters for the day
  const turns = [];
  for (let k = -1; k <= 2; k++) {
    const hw = (HW + k * PERIOD) * 60, lw = (HW + k * PERIOD + PERIOD / 2) * 60;
    if (hw >= 0 && hw < 1440) turns.push({ type: 'hw', min: hw, h: MEAN + AMP });
    if (lw >= 0 && lw < 1440) turns.push({ type: 'lw', min: lw, h: MEAN - AMP });
  }
  turns.sort((a, b) => a.min - b.min);

  function conditions(min) {
    const h = tideAt(min), r = rateAt(min);
    const speed = Math.abs(r) / (AMP * 2 * Math.PI / PERIOD) * 0.9;   // knots, peaks mid-tide
    const rising = r > 0;
    const waves = min < 660 ? 0.3 : min < 960 ? lerp(0.3, 1.1, (min - 660) / 300) : 1.1;
    const temp = 10.9 + 0.2 * Math.max(0, Math.sin(Math.PI * (min - 600) / 480));
    const dark = min < SUNRISE || min > SUNSET;
    const overflow = min >= OVERFLOW_FROM;
    const next = turns.find((t) => t.min > min);

    const care = [], miss = [], fine = [];
    if (overflow) miss.push('storm-overflow alert up the coast');
    if (waves > 1.0) miss.push('waves over a metre');
    else if (waves > 0.7) care.push('waves building');
    if (speed > 0.6) care.push('strong current');
    if (dark) care.push(min < SUNRISE ? `still dark (sunrise ${hhmm(SUNRISE)})` : `dark (sunset was ${hhmm(SUNSET)})`);
    if (h < 1.4) care.push('low water, long wade over the flats');

    let state = 'good', verdict = 'Good window';
    if (miss.length) { state = 'miss'; verdict = 'Give it a miss'; }
    else if (care.length) { state = 'care'; verdict = 'Swim with care'; }

    let why;
    if (state === 'good') {
      fine.push(`${rising ? 'rising' : 'falling'} tide`, speed < 0.3 ? 'weak current' : 'moderate current', waves < 0.5 ? 'small waves' : 'some chop', 'no water-quality alerts');
      why = cap(fine.join(', ')) + '.';
    } else {
      why = cap([...miss, ...care].join(', ')) + '.';
    }

    return {
      h, rising, state, verdict, why,
      tide: `${h.toFixed(1)} m, ${Math.abs(r) < 0.12 ? (h > MEAN ? 'near high water' : 'near low water') : rising ? 'rising' : 'falling'}`,
      current: `${speed < 0.3 ? 'Weak' : speed < 0.6 ? 'Moderate' : 'Strong'}, setting ${rising ? 'east' : 'west'}`,
      temp: `${temp.toFixed(1)} °C`,
      waves: `${waves.toFixed(1)} m${min >= 660 && min < 960 ? ', wind rising' : ''}`,
      jelly: '1 moon jelly reported yesterday',
      quality: overflow ? 'Storm-overflow alert, 2 km east' : 'No alerts',
      qualityAlert: overflow,
      light: min < SUNRISE ? `Dark until ${hhmm(SUNRISE)}` : min > SUNSET ? `Dark since ${hhmm(SUNSET)}` : `Daylight until ${hhmm(SUNSET)}`,
      next: next ? `${next.type === 'hw' ? 'High' : 'Low'} water ${hhmm(next.min)}` : '',
      dark,
    };
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  // ---------- DOM ----------
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const canvas = hero.querySelector('.water');
  const ctx = canvas.getContext('2d');
  const gauge = hero.querySelector('.gauge');
  const wrap = hero.querySelector('.headline-wrap');
  const input = document.getElementById('tide-time');
  const cursor = hero.querySelector('.cursor');
  const verdictEl = hero.querySelector('.verdict');
  const out = (k) => document.querySelector(`[data-out="${k}"]`);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // tide curve
  const svgFill = hero.querySelector('.curve-fill');
  const svgLine = hero.querySelector('.curve-line');
  const yOf = (h) => 110 - (h / MAX_H) * 100;
  let d = '';
  for (let m = 0; m <= 1440; m += 10) d += `${m ? 'L' : 'M'}${(m / 1440 * 1000).toFixed(1)} ${yOf(tideAt(m)).toFixed(1)}`;
  svgLine.setAttribute('d', d);
  svgFill.setAttribute('d', `${d}L1000 120L0 120Z`);
  const marks = hero.querySelector('.marks');
  marks.innerHTML = turns.map((t) =>
    `<span class="${t.type}" style="left:${(t.min / 1440 * 100).toFixed(2)}%">${t.type === 'hw' ? 'HW' : 'LW'} ${hhmm(t.min)}<span class="mh"><br>${t.h.toFixed(1)} m</span></span>`).join('');

  // the water level on the page
  const narrow = () => innerWidth <= 960;
  // On wide screens the whole hero is the tide board; on narrow ones only the part above the tide line is,
  // so high water still reaches the headline on a phone.
  const frac = (h) => narrow() ? 0.06 + (h / MAX_H) * 0.92 : 0.2 + (h / MAX_H) * 0.56;
  let W = 0, H = 0, span = 0, dpr = 1, hlTop = 0, colors = {};
  const yAt = (h) => span * (1 - frac(h));
  const tidelineEl = hero.querySelector('.tideline');

  function measure() {
    const r = hero.getBoundingClientRect();
    W = r.width; H = r.height;
    span = narrow() ? tidelineEl.getBoundingClientRect().bottom - r.top : H;
    dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    hlTop = wrap.getBoundingClientRect().top - r.top;
    const cs = getComputedStyle(document.documentElement);
    colors = {
      water: cs.getPropertyValue('--p-shallow').trim() || '#bcd9ea',
      deep: cs.getPropertyValue('--p-shallow-3').trim() || '#86aac6',
      ink: cs.getPropertyValue('--p-ink').trim() || '#1b2639',
    };
    // gauge: a tide board, metres above chart datum
    let g = '';
    for (let m = 0; m <= MAX_H; m += 0.5) {
      const y = yAt(m);
      const whole = m % 1 === 0;
      g += `<span class="tick ${whole ? 'm' : 'h'}" style="top:${y.toFixed(1)}px"></span>`;
      if (whole) g += `<span class="lab" style="top:${y.toFixed(1)}px">${m}${m === MAX_H ? ' m' : ''}</span>`;
    }
    gauge.innerHTML = g;
  }

  let level = null, target = 0, t0 = performance.now(), running = false, visible = true;

  function draw(now) {
    const t = (now - t0) / 1000;
    const surf = yAt(level);
    const A = reduce.matches ? 0 : 4.5;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const grad = ctx.createLinearGradient(0, surf, 0, H);
    grad.addColorStop(0, colors.water);
    grad.addColorStop(1, colors.deep);

    ctx.beginPath();
    ctx.moveTo(0, H);
    const ys = [];
    for (let x = 0; x <= W + 8; x += 8) {
      const y = surf + A * (0.6 * Math.sin(x * 0.011 + t * 0.8) + 0.4 * Math.sin(x * 0.029 - t * 1.25));
      ys.push([x, y]);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H); ctx.closePath();
    ctx.fillStyle = grad; ctx.fill();

    // depth contours below the surface (dashed, like a chart)
    ctx.save();
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 1;
    ctx.strokeStyle = colors.ink; ctx.globalAlpha = 0.22;
    for (let m = 0; m <= MAX_H; m++) {
      const y = yAt(m);
      if (y > surf + 10) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    }
    ctx.restore();

    // the waterline
    ctx.beginPath();
    ys.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.lineWidth = 2; ctx.strokeStyle = colors.ink; ctx.globalAlpha = 1; ctx.stroke();
    // a fainter wash line just below it
    ctx.beginPath();
    ys.forEach(([x, y], i) => (i ? ctx.lineTo(x, y + 7 + A * 0.4 * Math.sin(x * 0.02 + t)) : ctx.moveTo(x, y + 7)));
    ctx.lineWidth = 1; ctx.globalAlpha = 0.28; ctx.stroke(); ctx.globalAlpha = 1;

    hero.style.setProperty('--cut', `${(surf - hlTop).toFixed(1)}px`);
  }

  function loop(now) {
    if (!running) return;
    const settle = reduce.matches ? 1 : 0.12;
    level += (target - level) * settle;
    draw(now);
    const still = Math.abs(target - level) < 0.001;
    if (reduce.matches && still) { running = false; return; }
    if (!visible) { running = false; return; }
    requestAnimationFrame(loop);
  }
  function kick() { if (!running) { running = true; requestAnimationFrame(loop); } }

  function setTime(min) {
    const c = conditions(min);
    target = c.h;
    if (level === null) level = c.h;
    cursor.style.left = `${(min / 1435 * 100).toFixed(3)}%`;
    out('time').textContent = hhmm(min);
    out('day').textContent = c.next;
    out('verdict').textContent = c.verdict;
    verdictEl.dataset.state = c.state;
    out('why').textContent = c.why;
    out('tide').textContent = c.tide;
    out('current').textContent = c.current;
    out('temp').textContent = c.temp;
    out('waves').textContent = c.waves;
    out('jelly').textContent = c.jelly;
    out('quality').textContent = c.quality;
    out('quality').classList.toggle('alert', c.qualityAlert);
    out('light').textContent = c.light;
    input.setAttribute('aria-valuetext', `${hhmm(min)}, ${c.verdict}. Tide ${c.tide}.`);
    hero.toggleAttribute('data-night', c.dark);
    kick();
  }

  input.addEventListener('input', () => setTime(+input.value));

  // start at the visitor's local time (or a ?shot= / ?t= override for screenshots)
  const q = new URLSearchParams(location.search);
  const now = new Date();
  let start = Math.round((now.getHours() * 60 + now.getMinutes()) / 5) * 5;
  const presets = { hw: 465, lw: 840, dusk: 1000, morning: 520 };
  if (q.get('t') && /^\d{1,2}:\d{2}$/.test(q.get('t'))) { const [a, b] = q.get('t').split(':'); start = +a * 60 + +b; }
  if (presets[q.get('shot')]) start = presets[q.get('shot')];
  start = clamp(start, 0, 1435);
  input.value = start;
  const nowEl = out('now'); if (nowEl) nowEl.textContent = hhmm(now.getHours() * 60 + now.getMinutes());

  measure();
  setTime(start);
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { measure(); kick(); }, 120); });
  document.fonts && document.fonts.ready.then(() => { measure(); kick(); });
  reduce.addEventListener && reduce.addEventListener('change', kick);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }).observe(hero);

  // ---------- waitlist ----------
  const form = document.querySelector('.wl-form');
  if (form) {
    const email = form.querySelector('#email'), err = form.querySelector('#email-err');
    const btn = form.querySelector('button'), label = btn.querySelector('.btn-label'), done = form.querySelector('.done');
    const valid = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    email.addEventListener('input', () => { if (email.getAttribute('aria-invalid') === 'true' && valid(email.value.trim())) { email.removeAttribute('aria-invalid'); err.textContent = ''; } });
    const succeed = () => {
      const where = form.querySelector('#spot').value.trim() || form.querySelector('#region').value;
      out('done-where').textContent = where || 'your water';
      done.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => done.classList.add('in')));
      done.focus({ preventScroll: true });
    };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = email.value.trim();
      if (!v) { email.setAttribute('aria-invalid', 'true'); err.textContent = 'Enter your email address so we can tell you when we launch.'; email.focus(); return; }
      if (!valid(v)) { email.setAttribute('aria-invalid', 'true'); err.textContent = 'That doesn’t look like an email address. Check for a missing @ or a typo, like name@example.com.'; email.focus(); return; }
      btn.disabled = true; form.classList.add('is-loading'); label.textContent = 'Adding you';
      // Demo only: no waitlist service is connected. Replace with a real POST.
      setTimeout(() => { form.classList.remove('is-loading'); label.textContent = 'Join the waitlist'; btn.disabled = false; succeed(); }, 900);
    });
    if (q.get('shot') === 'done') { email.value = 'you@example.com'; form.querySelector('#region').value = 'Wales'; succeed(); }
    if (q.get('shot') === 'error') { email.value = 'you@example'; form.requestSubmit(); requestAnimationFrame(() => scrollTo(0, 0)); }
  }
  const go = q.get('go');
  // Screenshot helper: ?go=<id> shows the page from that section down (headless Chrome won't paint a scrolled viewport reliably).
  if (go) { const el = document.getElementById(go); const sec = el && el.closest('section, footer'); if (sec) { let p = sec.previousElementSibling; while (p) { p.style.display = 'none'; p = p.previousElementSibling; } } }
})();
