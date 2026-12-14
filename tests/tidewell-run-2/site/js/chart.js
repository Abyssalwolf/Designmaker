/* Tidewell hero: a chart of a fictional cove that knows the hour.
   Canvas 2D. Height field (metres above chart datum) -> static layer (coast, isobaths,
   soundings, names) + per-tide layer (intertidal fill, waterline, streams, hazards). */
(function () {
  'use strict';
  var TW = window.TW;
  var stage = document.querySelector('.hero__stage');
  var canvas = document.querySelector('.hero__chart');
  var input = document.getElementById('tide-time');
  if (!TW || !stage || !canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;
  document.documentElement.classList.add('has-chart');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- colour: oklch -> sRGB bytes (for ImageData) ---------- */
  function oklch(L, C, h) {
    var a = C * Math.cos(h * Math.PI / 180), b = C * Math.sin(h * Math.PI / 180);
    var l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    var m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    var s_ = L - 0.0894841775 * a - 1.2914855480 * b;
    var l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
    var r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    var g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    var bl = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
    function enc(x) { x = Math.max(0, Math.min(1, x)); return Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055)); }
    return [enc(r), enc(g), enc(bl)];
  }
  function css(rgb, a) { return 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + (a == null ? 1 : a) + ')'; }
  var C = {
    paper: oklch(0.975, 0.008, 220), deep: oklch(0.95, 0.018, 222),
    shoal1: oklch(0.915, 0.032, 224), shoal2: oklch(0.875, 0.048, 226),
    covered: oklch(0.895, 0.045, 214),
    land: oklch(0.88, 0.07, 88), land2: oklch(0.855, 0.075, 85),
    drying: oklch(0.80, 0.06, 135), drying2: oklch(0.77, 0.065, 132),
    ink: oklch(0.27, 0.045, 250), ink2: oklch(0.45, 0.05, 245),
    blue: oklch(0.45, 0.10, 250), line: oklch(0.62, 0.06, 240),
    magenta: oklch(0.55, 0.24, 345), magentaInk: oklch(0.50, 0.22, 345),
    buoy: oklch(0.86, 0.16, 95), white: oklch(0.99, 0.004, 220)
  };

  /* ---------- noise ---------- */
  function hash(x, y) {
    var h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967295;
  }
  function vnoise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    var a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function fbm(x, y) { return 0.55 * vnoise(x, y) + 0.3 * vnoise(x * 2.1 + 5.2, y * 2.1 + 3.1) + 0.15 * vnoise(x * 4.3 + 9.7, y * 4.3 + 1.3); }
  function smooth(e0, e1, x) { var t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); }

  /* ---------- geometry (all in CSS px) ---------- */
  var COAST = 5.4;        // charted coastline (MHWS), metres above datum
  var W = 0, H = 0, dpr = 1, GS = 3, gw = 0, gh = 0;
  var field = null, img = null, off = null, offCtx = null, staticLayer = null;
  var geo = null, excl = [], portrait = false;

  function smin(a, b, k) { var h = Math.max(0, Math.min(1, 0.5 + 0.5 * (b - a) / k)); return b + (a - b) * h - k * h * (1 - h); }
  function rel(el) {
    var sr = stage.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { l: r.left - sr.left, t: r.top - sr.top, r: r.right - sr.left, b: r.bottom - sr.top };
  }
  function config() {
    portrait = W < 1100;
    var copy = stage.querySelector('.hero__copy');
    var cr = rel(copy);
    if (portrait) {
      var Y0 = Math.min(H * 0.7, cr.b + 26);
      return {
        Y0: Y0, beach: 46, slope: 0.05,
        ledge: [W * 0.24, Y0 + (H - Y0) * 0.62, 26, 18],
        buoy: [W * 0.6, Y0 + (H - Y0) * 0.42],
        target: [W * 0.3, Y0 - 40]
      };
    }
    var lede = rel(copy.querySelector('.lede')), cta = rel(copy.querySelector('.hero__note'));
    var panel = rel(document.querySelector('.panel')), rail = rel(document.querySelector('.rail'));
    var X0 = Math.min(W * 0.42, Math.max(lede.r, cta.r) + 72);
    var Y0 = Math.max(110, H * 0.15);
    var rx0 = X0 + 110, rx1 = panel.l - 40, ry0 = Y0 + 90, ry1 = rail.t - 30;
    return {
      X0: X0, Y0: Y0, tip: panel.l + 60, beach: 60, slope: 0.04 * Math.min(1, 1440 / W),
      ledge: [rx0 + (rx1 - rx0) * 0.3, ry0 + (ry1 - ry0) * 0.78, 30, 22],
      buoy: [rx0 + (rx1 - rx0) * 0.72, ry0 + (ry1 - ry0) * 0.34],
      target: [X0 + 30, Y0 - 30]
    };
  }
  // signed distance-ish to the coastline: negative on land, positive at sea (px)
  function shoreDist(x, y) {
    if (portrait) {
      var top = geo.Y0 + 14 * Math.sin(x / 60) + 8 * Math.sin(x / 23 + 1);
      var dT = y - top;
      var ew = W * 0.3 * (1 - smooth(geo.Y0 + H * 0.02, geo.Y0 + H * 0.2, y)) + 8 * Math.sin(y / 30);
      var dE = (W - ew) - x;
      return smin(dT, dE, 50);
    }
    var cw = geo.X0 + 18 * Math.sin(y / 90) + 10 * Math.sin(y / 37 + 2);
    var dW = x - cw;
    var ch = geo.Y0 * (1 - smooth(geo.tip - 120, geo.tip + 30, x)) + 12 * Math.sin(x / 70) + 6 * Math.sin(x / 21);
    var dN = y - ch;
    return smin(dW, dN, 70);
  }
  function heightAt(px, py) {
    var d = shoreDist(px, py) + (fbm(px / 150 + 3, py / 150 + 8) - 0.5) * 70, B = geo.beach, h;
    if (d < 0) h = COAST + 0.15 + (-d) * 0.06;
    else if (d < B) h = COAST + 0.15 - (d / B) * 6.6;
    else h = -1.05 - (d - B) * geo.slope;
    var n = fbm(px / 230 + 11, py / 230 + 7) - 0.5;
    h += n * (d < 0 ? 3 : d < B * 1.5 ? 1.4 : 4.4);
    // the ledge: rocks offshore that dry at low water
    var L = geo.ledge, lx = (px - L[0]) / L[2], ly = (py - L[1]) / L[3];
    var r2 = lx * lx + ly * ly;
    if (r2 < 9) h = Math.max(h, 3.4 - 1.6 * r2 + 0.9 * (vnoise(px / 14, py / 14) - 0.5));
    return h;
  }

  /* ---------- marching squares ---------- */
  function contour(level, cb) {
    var f = field;
    for (var j = 0; j < gh - 1; j++) {
      for (var i = 0; i < gw - 1; i++) {
        var k = j * gw + i;
        var v0 = f[k], v1 = f[k + 1], v2 = f[k + gw + 1], v3 = f[k + gw];
        var c = (v0 > level ? 8 : 0) | (v1 > level ? 4 : 0) | (v2 > level ? 2 : 0) | (v3 > level ? 1 : 0);
        if (c === 0 || c === 15) continue;
        var x = i * GS, y = j * GS;
        var top = [x + GS * (level - v0) / (v1 - v0), y];
        var right = [x + GS, y + GS * (level - v1) / (v2 - v1)];
        var bottom = [x + GS * (level - v3) / (v2 - v3), y + GS];
        var left = [x, y + GS * (level - v0) / (v3 - v0)];
        switch (c) {
          case 1: case 14: cb(left, bottom); break;
          case 2: case 13: cb(bottom, right); break;
          case 3: case 12: cb(left, right); break;
          case 4: case 11: cb(top, right); break;
          case 5: cb(left, top); cb(bottom, right); break;
          case 6: case 9: cb(top, bottom); break;
          case 7: case 8: cb(left, top); break;
          case 10: cb(left, bottom); cb(top, right); break;
        }
      }
    }
  }
  function strokeContour(c2d, level, style, width, dash) {
    c2d.beginPath();
    contour(level, function (p, q) { c2d.moveTo(p[0], p[1]); c2d.lineTo(q[0], q[1]); });
    c2d.strokeStyle = style; c2d.lineWidth = width; c2d.setLineDash(dash || []);
    c2d.stroke(); c2d.setLineDash([]);
  }

  /* ---------- exclusion (labels never sit under copy, panel or rail) ---------- */
  var placed = [];
  function measureExcl() {
    excl = [];
    ['.hero__copy h1', '.hero__copy .lede', '.hero__cta', '.hero__legend', '.panel', '.rail', '.top'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (!el) return;
      var r = rel(el);
      if (r.r - r.l < 1 || r.t > H) return;
      excl.push([r.l - 12, r.t - 8, r.r + 12, r.b + 8]);
    });
  }
  function free(b) {
    if (b[0] < 4 || b[1] < 4 || b[2] > W - 4 || b[3] > H - 4) return false;
    var all = excl.concat(placed);
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (b[2] > e[0] && b[0] < e[2] && b[3] > e[1] && b[1] < e[3]) return false;
    }
    return true;
  }
  function claim(b) { if (!free(b)) return false; placed.push(b); return true; }
  // try a label at several offsets around an anchor; returns [x, baselineY] or null
  function placeText(c2d, text, font, ax, ay, offsets, size) {
    c2d.font = font;
    var w = c2d.measureText(text).width, h = size || 14;
    for (var i = 0; i < offsets.length; i++) {
      var o = offsets[i];
      var x = o[2] === 'end' ? ax + o[0] - w : o[2] === 'mid' ? ax + o[0] - w / 2 : ax + o[0];
      var y = ay + o[1];
      var box = [x - 4, y - h, x + w + 4, y + 5];
      if (claim(box)) return [x, y, w];
    }
    return null;
  }
  var AROUND = [[14, 5], [-14, 5, 'end'], [0, -14, 'mid'], [0, 24, 'mid'], [14, -10], [-14, -10, 'end'], [14, 20], [-14, 20, 'end']];

  /* ---------- static layer ---------- */
  function sample(px, py) {
    var i = Math.max(0, Math.min(gw - 1, Math.round(px / GS))), j = Math.max(0, Math.min(gh - 1, Math.round(py / GS)));
    return field[j * gw + i];
  }
  function waterFont(size, weight) { return 'italic ' + (weight || 400) + ' ' + size + 'px Literata, Georgia, serif'; }
  function sansFont(size, weight) { return (weight || 600) + ' ' + size + 'px "Instrument Sans", Arial, sans-serif'; }

  function soundingText(depth) {
    var v = Math.abs(depth), whole = Math.floor(v), dec = Math.round((v - whole) * 10);
    if (dec === 10) { whole += 1; dec = 0; }
    return [String(whole), dec ? String(dec) : ''];
  }
  function drawSounding(c2d, x, y, depth, force) {
    var parts = soundingText(depth), dries = depth < 0;
    c2d.font = waterFont(14, 450); var wB = c2d.measureText(parts[0]).width;
    c2d.font = waterFont(10, 450); var wD = parts[1] ? c2d.measureText(parts[1]).width : 0;
    var tw = wB + wD, x0 = x - tw / 2;
    var box = [x0 - 7, y - 15, x0 + tw + 7, y + 9];
    if (force ? !free(box) && false : !claim(box)) return;
    if (force) placed.push(box);
    c2d.fillStyle = css(dries ? C.ink : C.ink2);
    c2d.font = waterFont(14, 450); c2d.fillText(parts[0], x0, y);
    if (parts[1]) { c2d.font = waterFont(10, 450); c2d.fillText(parts[1], x0 + wB, y + 4); }
    if (dries) c2d.fillRect(x0, y + 4, wB, 1);
  }

  var M = {};   // mark positions, computed once per size
  function layoutMarks() {
    placed = [];
    var b = geo.buoy, t = geo.target;
    // walk from the buoy towards the land until we reach the middle of the beach
    var e = b.slice(), steps = 400;
    for (var i = 0; i <= steps; i++) {
      var k = i / steps, x = b[0] + (t[0] - b[0]) * k, y = b[1] + (t[1] - b[1]) * k;
      if (heightAt(x, y) > 2.8) { e = [x, y]; break; }
    }
    M.entry = e; M.buoy = b;
    var mx = (e[0] + b[0]) / 2, my = (e[1] + b[1]) / 2;
    var nx = -(b[1] - e[1]), ny = (b[0] - e[0]), nl = Math.hypot(nx, ny) || 1;
    M.ctrl = [mx + nx / nl * 36, my + ny / nl * 36];
    M.into = Math.atan2(e[1] - b[1], e[0] - b[0]);            // direction towards the land
    // reserve the route corridor
    for (var s = 0; s <= 1.0001; s += 0.1) { var p = routePoint(s); placed.push([p[0] - 10, p[1] - 10, p[0] + 10, p[1] + 10]); }
    placed.push([b[0] - 12, b[1] - 12, b[0] + 12, b[1] + 12]);
    // stream arrows: three stations either side of the route, room reserved for the longest arrow
    M.arrows = [];
    [[0.3, 1], [0.62, -1], [0.9, 1]].forEach(function (st, idx) {
      var p = routePoint(st[0]);
      for (var dist = 52; dist <= 120; dist += 17) {
        var c = [p[0] + nx / nl * dist * st[1], p[1] + ny / nl * dist * st[1]];
        var box = [c[0] - 40, c[1] - 26, c[0] + 40, c[1] + 26];
        if (sample(c[0], c[1]) < -0.5 && claim(box)) { M.arrows.push({ c: c, label: idx === 1 }); break; }
      }
    });
    // tidal diamond near the middle of the route, either side
    M.diamond = null;
    var dp = routePoint(0.45);
    for (var dd = 36; dd <= 140 && !M.diamond; dd += 14) {
      [1, -1].some(function (sg) {
        var cc = [dp[0] + nx / nl * dd * sg, dp[1] + ny / nl * dd * sg];
        if (sample(cc[0], cc[1]) < -0.5 && claim([cc[0] - 12, cc[1] - 12, cc[0] + 12, cc[1] + 12])) { M.diamond = cc; return true; }
        return false;
      });
    }
    // jellyfish report circle near the buoy
    M.jelly = null;
    var jc = [[44, -44], [-44, -44], [44, 44], [-44, 44], [70, 0], [-70, 0]];
    for (var j = 0; j < jc.length; j++) {
      var q = [b[0] + jc[j][0], b[1] + jc[j][1]];
      if (sample(q[0], q[1]) < 0 && claim([q[0] - 30, q[1] - 30, q[0] + 30, q[1] + 30])) { M.jelly = q; break; }
    }
    // pollution notice on the land behind the entry (first free spot)
    M.notice = null;
    for (var nd = 60; nd <= 200 && !M.notice; nd += 20) {
      [0, 0.5, -0.5, 1, -1].some(function (da) {
        var q = [e[0] + Math.cos(M.into + da) * nd, e[1] + Math.sin(M.into + da) * nd];
        if (heightAt(q[0], q[1]) > COAST && claim([q[0] - 12, q[1] - 26, q[0] + 12, q[1] + 4])) { M.notice = q; return true; }
        return false;
      });
    }
  }

  function buildStatic() {
    staticLayer = document.createElement('canvas');
    staticLayer.width = Math.round(W * dpr); staticLayer.height = Math.round(H * dpr);
    var s = staticLayer.getContext('2d');
    s.setTransform(dpr, 0, 0, dpr, 0, 0);
    layoutMarks();

    // isobaths (charted depth contours), datum and the coastline
    [-20, -10, -5, -2].forEach(function (lv) { strokeContour(s, lv, css(C.line, 0.7), lv === -10 ? 1 : 0.8, lv === -20 ? [6, 4] : null); });
    strokeContour(s, 0, css(C.ink2, 0.55), 0.8, [1.5, 2.5]);
    strokeContour(s, COAST, css(C.ink), 1.4);

    // labels that belong to the chart, placed before the soundings so they win
    M.labels = {};
    M.labels.route = placeText(s, 'Swim route, 600 m', sansFont(12, 600), routePoint(0.5)[0], routePoint(0.5)[1], [[16, 16], [-16, 16, 'end'], [16, -12], [-16, -12, 'end'], [0, 30, 'mid']], 13);
    M.labels.jelly = M.jelly ? placeText(s, 'Moon jellyfish, 07:10', waterFont(13, 500), M.jelly[0], M.jelly[1], [[38, 5], [38, -10], [38, 18], [-38, 5, 'end'], [-38, -10, 'end'], [0, -40, 'mid'], [0, 52, 'mid'], [-38, 20, 'end']], 13) : null;
    M.labels.notice = M.notice && placeText(s, 'Pollution risk', waterFont(13, 500), M.notice[0], M.notice[1] - 11, [[16, 0], [-16, 0, 'end'], [0, -18, 'mid'], [0, 30, 'mid']], 13);
    M.labels.steps = placeText(s, 'Steps', sansFont(12, 600), M.entry[0], M.entry[1], [[0, -16, 'mid'], [14, 5], [-14, 5, 'end'], [0, 24, 'mid'], [16, -12], [-16, -12, 'end'], [18, 20], [-18, 20, 'end']], 12);
    if (M.labels.steps) { s.fillStyle = css(C.ink); s.font = sansFont(12, 600); s.fillText('Steps', M.labels.steps[0], M.labels.steps[1]); }
    M.labels.ledge = placeText(s, 'The Ledge', waterFont(14, 500), geo.ledge[0], geo.ledge[1], [[geo.ledge[2] + 10, 5], [-geo.ledge[2] - 10, 5, 'end'], [0, -geo.ledge[3] - 12, 'mid'], [0, geo.ledge[3] + 22, 'mid']], 14);
    if (M.labels.ledge) { s.fillStyle = css(C.ink); s.font = waterFont(14, 500); s.fillText('The Ledge', M.labels.ledge[0], M.labels.ledge[1]); }
    // drying height on the ledge (underlined, as charts do)
    var top = sample(geo.ledge[0], geo.ledge[1]);
    if (top > 0.3) drawSounding(s, geo.ledge[0], geo.ledge[1] + 5, -top);

    // name of the water: italic and letter-spaced
    var nm = portrait ? 'E x a m p l e   C o v e' : 'E x a m p l e    C o v e';
    var cands = portrait
      ? [[W * 0.5, geo.Y0 + (H - geo.Y0) * 0.22], [W * 0.55, geo.Y0 + (H - geo.Y0) * 0.86], [W * 0.5, geo.Y0 + (H - geo.Y0) * 0.7]]
      : [[(M.entry[0] + M.buoy[0]) / 2 + 40, geo.Y0 + 70], [geo.X0 + (W - geo.X0) * 0.3, H * 0.56], [geo.X0 + (W - geo.X0) * 0.55, H * 0.3]];
    for (var c = 0; c < cands.length; c++) {
      var pos = placeText(s, nm, waterFont(portrait ? 17 : 22, 500), cands[c][0], cands[c][1], [[0, 0, 'mid']], 22);
      if (pos) { s.fillStyle = css(C.blue); s.font = waterFont(portrait ? 17 : 22, 500); s.fillText(nm, pos[0], pos[1]); break; }
    }

    // soundings on a jittered grid, only where it never dries
    var step = (portrait ? 62 : 74) * Math.max(1, W / 1440);
    for (var y = step * 0.6; y < H; y += step) {
      for (var x = step * 0.5; x < W; x += step) {
        var jx = x + (hash(Math.round(x), Math.round(y)) - 0.5) * step * 0.7;
        var jy = y + (hash(Math.round(y), Math.round(x) + 3) - 0.5) * step * 0.7;
        var h = sample(jx, jy);
        if (h > -0.6) continue;
        drawSounding(s, jx, jy, -h);
      }
    }
    // isobath labels, set into a gap in the line
    [-5, -10].forEach(function (lv) {
      var cand = [];
      contour(lv, function (p) { if (hash(Math.round(p[0]), Math.round(p[1]) + lv) < 0.02) cand.push(p); });
      for (var i = 0; i < cand.length; i++) {
        var f = cand[i];
        s.font = waterFont(12, 500);
        var t = String(-lv), w = s.measureText(t).width;
        if (claim([f[0] - w / 2 - 4, f[1] - 9, f[0] + w / 2 + 4, f[1] + 6])) {
          s.fillStyle = css(sample(f[0], f[1] - 2) > -5 ? C.shoal1 : C.deep); s.fillRect(f[0] - w / 2 - 2, f[1] - 8, w + 4, 12);
          s.fillStyle = css(C.ink2); s.fillText(t, f[0] - w / 2, f[1] + 3);
          break;
        }
      }
    });
  }

  /* ---------- marks ---------- */
  function routePoint(t) {
    var e = M.entry, b = M.buoy, c = M.ctrl, u = 1 - t;
    return [u * u * e[0] + 2 * u * t * c[0] + t * t * b[0], u * u * e[1] + 2 * u * t * c[1] + t * t * b[1]];
  }
  function labelBg(c2d, pos, h) { c2d.fillStyle = css(C.paper, 0.82); c2d.fillRect(pos[0] - 3, pos[1] - (h || 13) + 1, pos[2] + 6, (h || 13) + 4); }

  function arrow(c2d, x, y, ang, len, flood) {
    c2d.save();
    c2d.translate(x, y); c2d.rotate(ang);
    c2d.strokeStyle = css(C.ink); c2d.fillStyle = css(C.ink); c2d.lineWidth = 1.6; c2d.lineCap = 'round';
    c2d.beginPath(); c2d.moveTo(-len / 2, 0); c2d.lineTo(len / 2 - 4, 0); c2d.stroke();
    c2d.beginPath(); c2d.moveTo(len / 2 + 2, 0); c2d.lineTo(len / 2 - 8, -4.5); c2d.lineTo(len / 2 - 8, 4.5); c2d.closePath(); c2d.fill();
    if (flood) {
      c2d.lineWidth = 1.2;
      for (var i = 0; i < 3; i++) { var fx = -len / 2 + i * 5; c2d.beginPath(); c2d.moveTo(fx, 0); c2d.lineTo(fx - 5, -6); c2d.stroke(); }
    }
    c2d.restore();
  }
  function jellyMark(c2d, x, y, alpha) {
    c2d.save(); c2d.globalAlpha = alpha;
    c2d.strokeStyle = css(C.magenta); c2d.lineWidth = 1.5;
    c2d.setLineDash([3, 3]); c2d.beginPath(); c2d.arc(x, y, 24, 0, Math.PI * 2); c2d.stroke(); c2d.setLineDash([]);
    c2d.beginPath(); c2d.arc(x, y - 1, 8, Math.PI, 0); c2d.closePath(); c2d.stroke();
    for (var i = -1.5; i <= 1.5; i += 1) { c2d.beginPath(); c2d.moveTo(x + i * 4, y - 1); c2d.quadraticCurveTo(x + i * 4 + 2, y + 4, x + i * 4, y + 9); c2d.stroke(); }
    var L = M.labels.jelly;
    if (L) { labelBg(c2d, L); c2d.font = waterFont(13, 500); c2d.fillStyle = css(C.magentaInk); c2d.fillText('Moon jellyfish, 07:10', L[0], L[1]); }
    c2d.restore();
  }
  function noticeMark(c2d, x, y) {
    c2d.save();
    c2d.strokeStyle = css(C.magenta); c2d.fillStyle = css(C.white); c2d.lineWidth = 1.5;
    c2d.fillRect(x - 9, y - 22, 18, 13); c2d.strokeRect(x - 9, y - 22, 18, 13);
    c2d.beginPath(); c2d.moveTo(x, y - 9); c2d.lineTo(x, y); c2d.stroke();
    c2d.fillStyle = css(C.magenta); c2d.fillRect(x - 0.8, y - 20, 1.6, 6); c2d.fillRect(x - 0.8, y - 12.5, 1.6, 1.6);
    var L = M.labels.notice;
    if (L) { labelBg(c2d, L); c2d.font = waterFont(13, 500); c2d.fillStyle = css(C.magentaInk); c2d.fillText('Pollution risk', L[0], L[1]); }
    c2d.restore();
  }

  /* ---------- per-tide render ---------- */
  var T = TW.now;
  function render() {
    if (!field) return;
    var level = TW.tide(T);
    var d = img.data, f = field;
    for (var k = 0, p = 0; k < f.length; k++, p += 4) {
      var h = f[k], col;
      if (h > COAST) col = C.land;
      else if (h > level) col = (h > level + 1.4) ? C.drying2 : C.drying;
      else if (h > 0) col = C.covered;
      else if (h > -2) col = C.shoal2;
      else if (h > -5) col = C.shoal1;
      else if (h > -10) col = C.deep;
      else col = C.paper;
      d[p] = col[0]; d[p + 1] = col[1]; d[p + 2] = col[2]; d[p + 3] = 255;
    }
    offCtx.putImageData(img, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, 0, 0, gw * GS, gh * GS);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(staticLayer, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // the waterline: where the sea meets the land right now
    strokeContour(ctx, level, css(C.blue), 2.2);

    // swim route + label
    var e = M.entry, b = M.buoy, c = M.ctrl;
    ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.quadraticCurveTo(c[0], c[1], b[0], b[1]);
    ctx.strokeStyle = css(C.ink); ctx.lineWidth = 1.6; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
    var RL = M.labels.route;
    if (RL) { labelBg(ctx, RL); ctx.font = sansFont(12, 600); ctx.fillStyle = css(C.ink); ctx.fillText('Swim route, 600 m', RL[0], RL[1]); }
    // buoy (special mark, yellow)
    ctx.beginPath(); ctx.arc(b[0], b[1], 6.5, 0, Math.PI * 2);
    ctx.fillStyle = css(C.buoy); ctx.fill(); ctx.strokeStyle = css(C.ink); ctx.lineWidth = 1.4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(b[0] - 4.5, b[1] - 4.5); ctx.lineTo(b[0] + 4.5, b[1] + 4.5); ctx.moveTo(b[0] + 4.5, b[1] - 4.5); ctx.lineTo(b[0] - 4.5, b[1] + 4.5); ctx.lineWidth = 1.1; ctx.stroke();

    // tidal streams: flood feathered, ebb plain, length by rate
    var fl = TW.flow(T), rate = 1.3 * Math.abs(fl);
    var ang = fl > 0 ? M.into : M.into + Math.PI;
    M.arrows.forEach(function (a) {
      var x = a.c[0], y = a.c[1];
      if (rate < 0.22) {
        ctx.strokeStyle = css(C.ink); ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.stroke();
        if (a.label) { ctx.font = waterFont(13, 500); ctx.fillStyle = css(C.ink); ctx.fillText('slack', x + 10, y + 4); }
        return;
      }
      arrow(ctx, x, y, ang, 26 + rate * 30, fl > 0);
      if (a.label) {
        var t = rate.toFixed(1) + ' kn';
        ctx.font = waterFont(13, 500);
        var w = ctx.measureText(t).width;
        var lp = [x - w / 2, y + 20, w];
        labelBg(ctx, lp); ctx.fillStyle = css(C.ink); ctx.fillText(t, lp[0], lp[1]);
      }
    });

    // tidal diamond A
    if (M.diamond) {
      ctx.save(); ctx.translate(M.diamond[0], M.diamond[1]);
      ctx.strokeStyle = css(C.magenta); ctx.lineWidth = 1.5; ctx.fillStyle = css(C.white, 0.9);
      ctx.beginPath(); ctx.moveTo(0, -9); ctx.lineTo(9, 0); ctx.lineTo(0, 9); ctx.lineTo(-9, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.font = sansFont(9, 700); ctx.fillStyle = css(C.magentaInk); ctx.textAlign = 'center'; ctx.fillText('A', 0, 3.4);
      ctx.restore();
    }

    // hazards, shown from when they were reported
    if (M.jelly && T >= TW.JELLY_AT) jellyMark(ctx, M.jelly[0], M.jelly[1], Math.min(1, (T - TW.JELLY_AT) * 6 + 0.35));
    if (M.notice && T < TW.WQ_UNTIL) noticeMark(ctx, M.notice[0], M.notice[1]);
  }

  /* ---------- size ---------- */
  function resize() {
    var r = stage.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    GS = W < 700 ? 4 : 3;
    gw = Math.ceil(W / GS) + 1; gh = Math.ceil(H / GS) + 1;
    geo = config();
    field = new Float32Array(gw * gh);
    for (var j = 0; j < gh; j++) for (var i = 0; i < gw; i++) field[j * gw + i] = heightAt(i * GS, j * GS);
    off = document.createElement('canvas'); off.width = gw; off.height = gh;
    offCtx = off.getContext('2d');
    img = offCtx.createImageData(gw, gh);
    measureExcl();
    buildStatic();
    render();
  }

  /* ---------- time control ---------- */
  var raf = 0;
  function setTime(t, fromInput) {
    T = Math.max(0, Math.min(23.99, t));
    if (!fromInput) input.value = String(Math.round(T * 60 / 5) * 5);
    TW.set(T);
    if (!raf) raf = requestAnimationFrame(function () { raf = 0; render(); });
  }
  input.addEventListener('input', function () { stopPlay(); setTime(+input.value / 60, true); });

  // drag on the chart itself (horizontal; vertical scroll stays native)
  var drag = null;
  canvas.addEventListener('pointerdown', function (e) {
    drag = { x: e.clientX, t: T, id: e.pointerId };
    stopPlay();
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x;
    if (Math.abs(dx) > 3) { try { canvas.setPointerCapture(drag.id); } catch (err) {} }
    setTime(drag.t + dx / Math.max(320, W * 0.85) * 24, false);
  });
  window.addEventListener('pointerup', function () { drag = null; });
  window.addEventListener('pointercancel', function () { drag = null; });

  // run the day (autoplay, with pause; stops off-screen)
  var playBtn = document.querySelector('[data-play]');
  var playing = false, last = 0, visible = true;
  function tick(ts) {
    if (!playing) return;
    if (last) setTime((T + (ts - last) / 1000) % 24, false);
    last = ts;
    if (visible && !document.hidden) requestAnimationFrame(tick); else stopPlay();
  }
  function startPlay() { playing = true; last = 0; playBtn.setAttribute('aria-pressed', 'true'); playBtn.querySelector('span').textContent = 'Pause'; requestAnimationFrame(tick); }
  function stopPlay() { if (!playing) return; playing = false; playBtn.setAttribute('aria-pressed', 'false'); playBtn.querySelector('span').textContent = 'Run the day'; }
  if (playBtn) playBtn.addEventListener('click', function () { playing ? stopPlay() : startPlay(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(stage);
  }

  // rail: the day's tide curve behind the slider
  (function railCurve() {
    var path = document.querySelector('.rail__curve path');
    if (!path) return;
    var dd = 'M0 40';
    for (var i = 0; i <= 200; i++) {
      var t = i / 200 * 24;
      dd += ' L' + (i * 5).toFixed(1) + ' ' + (38 - (TW.tide(t) - 0.4) / 4.4 * 34).toFixed(1);
    }
    path.setAttribute('d', dd + ' L1000 40 Z');
  })();

  /* ---------- start: the tide flows in to the visitor's own hour ---------- */
  var params = new URLSearchParams(location.search);
  var now = new Date();
  var startT = params.has('t') ? parseFloat(params.get('t')) : now.getHours() + now.getMinutes() / 60;
  if (!isFinite(startT)) startT = TW.now;
  var ro;
  function boot() {
    resize();
    if ('ResizeObserver' in window) {
      var pw = W, ph = H;
      ro = new ResizeObserver(function () {
        var r = stage.getBoundingClientRect();
        if (Math.abs(r.width - pw) > 2 || Math.abs(r.height - ph) > 40) { pw = r.width; ph = r.height; resize(); }
      });
      ro.observe(stage);
    }
    if (reduce.matches || params.has('t')) { setTime(startT, false); return; }
    var from = startT - 2.6, t0 = performance.now(), D = 1600;
    (function flood(ts) {
      var k = Math.min(1, (ts - t0) / D);
      var e = 1 - Math.pow(1 - k, 3);
      setTime(from + (startT - from) * e, false);
      if (k < 1) requestAnimationFrame(flood);
    })(t0);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(boot); else boot();
  window.TWChart = { setTime: setTime, render: render };
})();
