#!/usr/bin/env python3
"""Screenshot and runtime-audit a page with headless Chrome or Edge.

Solves the usual headless-Chrome problems:
  * widths below Chrome's ~500px window minimum: the page renders in a frame of the
    exact size, then the screenshot is cropped to it (or emulated natively via CDP);
  * scrolled screenshots coming out blank or always at the top: for local files the
    frame is scrolled after load (pixels or '#section-id');
  * states: --query appends URL parameters your page can read (e.g. ?state=dusk);
  * --audit: runs a live headless-Chrome DOM, a11y, contrast (WCAG + APCA), target-size,
    font-load, nested-card, overflow, media, and console/network error check via CDP
    using stdlib Python only (serves local files over ephemeral 127.0.0.1 HTTP).

Usage:
  python shoot.py <page.html | file:// URL | http(s) URL> [--out <dir>] [--audit]
                  [--sizes 390x844,768x1024,1440x900,2560x1440]
                  [--scroll 0,900,#pricing,.footer,pricing] [--query state=dusk]
                  [--click '#open-menu'] [--eval "document.querySelector('#email').value='bad@'"]
                  [--wait 6000] [--name prefix] [--chrome <path>]
                  [--json] [--audit-json <path>] [--fail-on error|warn]
Output files (when --out is set): <name>-<W>x<H>[-<scroll>].png
"""
import argparse
import base64
import functools
import hashlib
import http.server
import json
import os
import re
import shutil
import socket
import struct
import subprocess
import sys
import tempfile
import threading
import time
import urllib.parse
import urllib.request
import zlib

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from colorlib import apca_lc, srgb_to_oklch, to_hex, wcag_ratio  # noqa: E402

CHROME_CANDIDATES = [
    os.environ.get('CHROME_PATH', ''),
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
    os.path.expandvars(r'%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe'),
    r'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    'google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge',
]
MIN_WINDOW_W = 520  # Chrome headless refuses to lay out narrower windows reliably


def find_chrome(explicit):
    for c in ([explicit] if explicit else []) + CHROME_CANDIDATES:
        if not c:
            continue
        if os.path.isfile(c):
            return c
        found = shutil.which(c)
        if found:
            return found
    sys.exit('No Chrome/Edge found. Pass --chrome <path> or set CHROME_PATH.')


def to_url(target, query):
    if re.match(r'^[a-z]+://', target, re.I):
        url = target
    else:
        url = 'file:///' + os.path.abspath(target).replace('\\', '/').lstrip('/')
    if query:
        url += ('&' if '?' in url else '?') + query
    return url


# ---------- minimal PNG crop (stdlib only) ----------

def _paeth(a, b, c):
    p = a + b - c
    pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
    return a if pa <= pb and pa <= pc else (b if pb <= pc else c)


def crop_png(path, w, h):
    data = open(path, 'rb').read()
    pos, chunks = 8, []
    while pos < len(data):
        ln, = struct.unpack('>I', data[pos:pos + 4])
        typ = data[pos + 4:pos + 8]
        chunks.append((typ, data[pos + 8:pos + 8 + ln]))
        pos += 12 + ln
    ihdr = dict(chunks)[b'IHDR']
    W, H, depth, ctype, _, _, interlace = struct.unpack('>IIBBBBB', ihdr)
    if depth != 8 or ctype not in (2, 6) or interlace:
        return False  # unexpected format: leave uncropped
    bpp = 3 if ctype == 2 else 4
    raw = zlib.decompress(b''.join(d for t, d in chunks if t == b'IDAT'))
    stride = W * bpp
    rows, prev, i = [], bytearray(stride), 0
    for _ in range(H):
        ft = raw[i]
        line = bytearray(raw[i + 1:i + 1 + stride])
        i += 1 + stride
        for x in range(stride):
            a = line[x - bpp] if x >= bpp else 0
            b = prev[x]
            c = prev[x - bpp] if x >= bpp else 0
            if ft == 1:
                line[x] = (line[x] + a) & 255
            elif ft == 2:
                line[x] = (line[x] + b) & 255
            elif ft == 3:
                line[x] = (line[x] + ((a + b) >> 1)) & 255
            elif ft == 4:
                line[x] = (line[x] + _paeth(a, b, c)) & 255
        rows.append(bytes(line))
        prev = line
    w, h = min(w, W), min(h, H)
    out = b''.join(b'\x00' + r[:w * bpp] for r in rows[:h])

    def chunk(t, d):
        return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    png = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, ctype, 0, 0, 0)) \
        + chunk(b'IDAT', zlib.compress(out, 6)) + chunk(b'IEND', b'')
    open(path, 'wb').write(png)
    return True


# ---------- wrapper page (screenshot mode) ----------

WRAPPER = """<!doctype html><html><head><meta charset="utf-8"><style>
html,body{{margin:0;padding:0;background:#777;overflow:hidden}}
iframe{{border:0;display:block;width:{w}px;height:{h}px;background:#fff}}
</style></head><body><iframe id="f" src="{src}"></iframe><script>
var f=document.getElementById('f'), target={target}, clicks={clicks}, code={code}, settle={settle};
function scrollNow(win, doc) {{
  var y = target;
  if (typeof target === 'string') {{
    var el = doc.querySelector(target);
    y = el ? el.getBoundingClientRect().top + win.scrollY : 0;
  }}
  doc.documentElement.style.scrollBehavior = 'auto';
  if (win.lenis && win.lenis.scrollTo) win.lenis.scrollTo(y, {{immediate: true}});
  win.scrollTo(0, y);
  win.dispatchEvent(new Event('scroll'));
}}
f.addEventListener('load', function() {{
  setTimeout(function() {{
    try {{
      var win = f.contentWindow, doc = f.contentDocument;
      if (code) win.eval(code);
      clicks.forEach(function(sel) {{ var el = doc.querySelector(sel); if (el) el.click(); }});
      setTimeout(function() {{ try {{ scrollNow(win, doc); }} catch (e) {{}} }}, (code || clicks.length) ? settle : 0);
    }} catch (e) {{ document.title = 'wrapper-failed: ' + e.message; }}
  }}, settle);
}});
</script></body></html>"""


def normalize_scroll(s):
    """'0'/'900' -> pixel offset; '#id', '.class', '[attr]' -> selector; bare word -> '#word'."""
    s = str(s).strip()
    if re.fullmatch(r'-?\d+', s):
        return int(s)
    if s[:1] in ('#', '.', '['):
        return s
    return '#' + s


def shoot(chrome, url, w, h, scroll, out_path, wait, tmp, clicks=(), code=''):
    local = url.startswith('file:')
    scroll = normalize_scroll(scroll)
    acts = bool(clicks or code)
    needs_wrapper = w < MIN_WINDOW_W or (local and (scroll != 0 or acts))
    win_w = max(w, MIN_WINDOW_W)
    target_url = url
    if needs_wrapper:
        html = WRAPPER.format(w=w, h=h, src=url.replace('"', '%22'), target=json.dumps(scroll),
                              clicks=json.dumps(list(clicks)), code=json.dumps(code),
                              settle=max(300, wait // 4))
        wrapper = os.path.join(tmp, f'wrap-{w}x{h}-{abs(hash((str(scroll), tuple(clicks), code)))}.html')
        open(wrapper, 'w', encoding='utf-8').write(html)
        target_url = 'file:///' + wrapper.replace('\\', '/').lstrip('/')
    cmd = [chrome, '--headless=new', '--hide-scrollbars', '--disable-gpu-sandbox',
           '--enable-unsafe-swiftshader', '--allow-file-access-from-files',
           '--force-device-scale-factor=1', f'--window-size={win_w},{h}',
           f'--virtual-time-budget={wait}', f'--screenshot={out_path}', target_url]
    if os.path.isfile(out_path):
        os.remove(out_path)
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=120)
    if not os.path.isfile(out_path):
        return 'FAILED'
    if win_w != w:
        crop_png(out_path, w, h)
    return 'ok'


# ---------- minimal stdlib CDP WebSocket client (audit mode) ----------

class _CDPClient:
    """Tiny RFC 6455 WebSocket client for Chrome DevTools Protocol (stdlib only)."""

    def __init__(self, ws_url, timeout=30.0):
        u = urllib.parse.urlparse(ws_url)
        host = u.hostname or '127.0.0.1'
        port = u.port or 80
        path = u.path + (f'?{u.query}' if u.query else '')
        self.sock = socket.create_connection((host, port), timeout=timeout)
        self.sock.settimeout(timeout)
        key = base64.b64encode(os.urandom(16)).decode('ascii')
        req = (
            f'GET {path} HTTP/1.1\r\n'
            f'Host: {host}:{port}\r\n'
            f'Upgrade: websocket\r\n'
            f'Connection: Upgrade\r\n'
            f'Sec-WebSocket-Key: {key}\r\n'
            f'Sec-WebSocket-Version: 13\r\n\r\n'
        )
        self.sock.sendall(req.encode('ascii'))
        buf = b''
        while b'\r\n\r\n' not in buf:
            chunk = self.sock.recv(4096)
            if not chunk:
                raise RuntimeError('CDP WebSocket handshake closed')
            buf += chunk
        header, rest = buf.split(b'\r\n\r\n', 1)
        if b'101 ' not in header.split(b'\r\n', 1)[0]:
            raise RuntimeError(f'CDP WebSocket rejected: {header[:120]!r}')
        self._buf = bytearray(rest)
        self._id = 0
        self.events = []

    def _recv_exact(self, n):
        while len(self._buf) < n:
            chunk = self.sock.recv(max(4096, n - len(self._buf)))
            if not chunk:
                raise EOFError('CDP WebSocket closed')
            self._buf.extend(chunk)
        out = bytes(self._buf[:n])
        del self._buf[:n]
        return out

    def _send_frame(self, payload_bytes, opcode=0x1):
        mask = os.urandom(4)
        length = len(payload_bytes)
        header = bytearray([0x80 | opcode])
        if length < 126:
            header.append(0x80 | length)
        elif length < 65536:
            header.append(0x80 | 126)
            header.extend(struct.pack('!H', length))
        else:
            header.append(0x80 | 127)
            header.extend(struct.pack('!Q', length))
        header.extend(mask)
        masked = bytes(b ^ mask[i & 3] for i, b in enumerate(payload_bytes))
        self.sock.sendall(bytes(header) + masked)

    def _recv_message(self):
        chunks = []
        while True:
            b0, b1 = self._recv_exact(2)
            fin = bool(b0 & 0x80)
            opcode = b0 & 0x0F
            masked = bool(b1 & 0x80)
            length = b1 & 0x7F
            if length == 126:
                length, = struct.unpack('!H', self._recv_exact(2))
            elif length == 127:
                length, = struct.unpack('!Q', self._recv_exact(8))
            mask = self._recv_exact(4) if masked else None
            data = self._recv_exact(length) if length else b''
            if mask:
                data = bytes(b ^ mask[i & 3] for i, b in enumerate(data))
            if opcode == 0x9:  # ping -> pong
                self._send_frame(data, opcode=0xA)
                continue
            if opcode == 0x8:  # close
                raise EOFError('CDP WebSocket closed by browser')
            if opcode in (0x1, 0x2, 0x0):
                chunks.append(data)
                if fin:
                    return b''.join(chunks).decode('utf-8', errors='replace')

    def call(self, method, params=None):
        self._id += 1
        cid = self._id
        msg = json.dumps({'id': cid, 'method': method, 'params': params or {}}).encode('utf-8')
        self._send_frame(msg)
        while True:
            raw = self._recv_message()
            obj = json.loads(raw)
            if obj.get('id') == cid:
                if 'error' in obj:
                    raise RuntimeError(f"CDP {method} failed: {obj['error']}")
                return obj.get('result', {})
            self.events.append(obj)

    def wait_for_event(self, method, timeout=10.0):
        deadline = time.time() + timeout
        for i, ev in enumerate(self.events):
            if ev.get('method') == method:
                return self.events.pop(i)
        old_to = self.sock.gettimeout()
        try:
            while time.time() < deadline:
                rem = max(0.05, deadline - time.time())
                self.sock.settimeout(rem)
                try:
                    obj = json.loads(self._recv_message())
                except socket.timeout:
                    return None
                if obj.get('method') == method:
                    return obj
                self.events.append(obj)
        finally:
            self.sock.settimeout(old_to)
        return None

    def drain(self, duration=0.4):
        end = time.time() + duration
        old_to = self.sock.gettimeout()
        try:
            while time.time() < end:
                self.sock.settimeout(max(0.05, end - time.time()))
                try:
                    self.events.append(json.loads(self._recv_message()))
                except socket.timeout:
                    break
        finally:
            self.sock.settimeout(old_to)

    def close(self):
        try:
            self.sock.close()
        except OSError:
            pass


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


class _QuietHTTPServer(http.server.ThreadingHTTPServer):
    daemon_threads = True

    def handle_error(self, request, client_address):
        _, exc, _ = sys.exc_info()
        if isinstance(exc, (ConnectionResetError, ConnectionAbortedError, BrokenPipeError, OSError)):
            return
        super().handle_error(request, client_address)


def _start_local_server(file_path):
    abs_path = os.path.abspath(file_path)
    directory = os.path.dirname(abs_path)
    filename = urllib.parse.quote(os.path.basename(abs_path))
    handler = functools.partial(_QuietHandler, directory=directory)
    server = _QuietHTTPServer(('127.0.0.1', 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, f'http://127.0.0.1:{port}/{filename}'


def _free_port():
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(('127.0.0.1', 0))
        return s.getsockname()[1]


# ---------- live DOM / a11y / craft probe ----------

AUDIT_JS = r"""
(() => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const selOf = (el) => {
    if (!el || !el.tagName) return '';
    let s = el.tagName.toLowerCase();
    if (el.id) s += '#' + el.id;
    const cls = typeof el.className === 'string'
      ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 2)
      : (el.className && el.className.baseVal ? el.className.baseVal.trim().split(/\s+/).filter(Boolean).slice(0, 2) : []);
    if (cls.length) s += '.' + cls.join('.');
    return s;
  };
  const isVisible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return false;
    if (cs.clip === 'rect(0px, 0px, 0px, 0px)' || cs.clipPath === 'inset(50%)') return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 2 && r.height <= 2 && cs.overflow === 'hidden') return false;
    return r.width > 0.5 && r.height > 0.5;
  };

  // Resolve any CSS color (including oklch, color-mix, display-p3) to [r,g,b,a] via canvas
  const cv = document.createElement('canvas');
  cv.width = 1; cv.height = 1;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  const colorCache = new Map();
  const toRGBA = (str) => {
    if (!str || str === 'transparent' || str === 'rgba(0, 0, 0, 0)') return [0, 0, 0, 0];
    if (colorCache.has(str)) return colorCache.get(str);
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = str;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    const res = [d[0], d[1], d[2], d[3] / 255];
    colorCache.set(str, res);
    return res;
  };
  const blendOver = (fg, bg) => {
    const a = fg[3];
    if (a >= 0.999) return [fg[0], fg[1], fg[2], 1];
    const oa = a + bg[3] * (1 - a);
    if (oa <= 0) return [255, 255, 255, 1];
    return [
      Math.round((fg[0] * a + bg[0] * bg[3] * (1 - a)) / oa),
      Math.round((fg[1] * a + bg[1] * bg[3] * (1 - a)) / oa),
      Math.round((fg[2] * a + bg[2] * bg[3] * (1 - a)) / oa),
      oa,
    ];
  };

  // 1. Horizontal overflow
  const docScrollW = document.documentElement.scrollWidth;
  const docScrollH = document.documentElement.scrollHeight;
  const overflowPx = Math.max(0, Math.round(docScrollW - vw));
  const overflowEls = [];
  if (overflowPx > 1) {
    for (const el of document.querySelectorAll('body *')) {
      if (!isVisible(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1.5 && r.width > 1) {
        overflowEls.push({ selector: selOf(el), right: Math.round(r.right), width: Math.round(r.width) });
        if (overflowEls.length >= 5) break;
      }
    }
  }

  // 2. Visible word count & landmarks
  const visibleText = (document.body.innerText || '').trim();
  const wordCount = visibleText ? visibleText.split(/\s+/).length : 0;
  const h1Count = document.querySelectorAll('h1').length;
  const hasMain = Boolean(document.querySelector('main, [role="main"]'));
  const viewportMeta = document.querySelector('meta[name="viewport"]')?.getAttribute('content') || '';
  const zoomDisabled = /user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?(\D|$)/i.test(viewportMeta);

  // 3. Broken images
  const brokenImages = [];
  for (const img of document.querySelectorAll('img')) {
    if (img.complete && img.naturalWidth === 0) {
      brokenImages.push({ selector: selOf(img), src: img.getAttribute('src') || '' });
    }
  }

  // 4. [hidden] attribute overridden by CSS display
  const leakedHidden = [];
  for (const el of document.querySelectorAll('[hidden]')) {
    const cs = getComputedStyle(el);
    if (cs.display !== 'none') {
      leakedHidden.push({ selector: selOf(el), display: cs.display });
    }
  }

  // 5. Effective interactive target sizes (WCAG 2.5.8, resolving enclosing/for labels & skipping inline prose links)
  const smallTargets = [];
  const INTERACTIVE = 'a[href],button,input:not([type="hidden"]),select,textarea,summary,[role="button"],[role="slider"],[role="tab"],[role="switch"],[role="checkbox"],[role="radio"]';
  const isInlineProseLink = (el) => {
    if (el.tagName !== 'A') return false;
    const cs = getComputedStyle(el);
    if (cs.display !== 'inline') return false;
    return Boolean(el.closest('p, li, td, blockquote, dd, figcaption'));
  };
  for (const el of document.querySelectorAll(INTERACTIVE)) {
    if (!isVisible(el)) continue;
    if (el.disabled || el.getAttribute('aria-disabled') === 'true') continue;
    if (isInlineProseLink(el)) continue;
    let rect = el.getBoundingClientRect();
    if (el.tagName === 'INPUT' && (el.type === 'checkbox' || el.type === 'radio')) {
      const lbl = el.closest('label') || (el.id ? document.querySelector(`label[for="${CSS.escape(el.id)}"]`) : null);
      if (lbl && isVisible(lbl)) {
        const lr = lbl.getBoundingClientRect();
        if (Math.min(lr.width, lr.height) > Math.min(rect.width, rect.height)) rect = lr;
      }
    }
    const minDim = Math.min(rect.width, rect.height);
    const threshold = vw <= 480 ? 44 : 24;
    if (minDim < threshold - 0.5) {
      smallTargets.push({
        selector: selOf(el),
        text: (el.innerText || el.getAttribute('aria-label') || el.value || '').trim().slice(0, 40),
        w: Math.round(rect.width),
        h: Math.round(rect.height),
        severe: minDim < 23.5,
      });
    }
  }

  // 6. Tiny computed text (< 12px) across HTML and SVG text elements
  const tinyTexts = [];
  const seenTiny = new Set();
  for (const el of document.querySelectorAll('body *')) {
    if (!isVisible(el)) continue;
    const tag = el.tagName.toLowerCase();
    const isSvgText = tag === 'text' || tag === 'tspan';
    let hasDirectText = false;
    if (isSvgText) {
      hasDirectText = (el.textContent || '').trim().length > 0;
    } else {
      for (const n of el.childNodes) {
        if (n.nodeType === 3 && n.textContent.trim().length > 0) { hasDirectText = true; break; }
      }
    }
    if (!hasDirectText) continue;
    const cs = getComputedStyle(el);
    const fs = parseFloat(cs.fontSize);
    if (fs > 0 && fs < 11.9) {
      const key = `${selOf(el)}@${fs.toFixed(1)}`;
      if (!seenTiny.has(key)) {
        seenTiny.add(key);
        tinyTexts.push({
          selector: selOf(el),
          fontSize: Number(fs.toFixed(1)),
          sample: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40),
        });
      }
    }
  }

  // 7. Nested cards (bordered or visually boxed container inside another bordered/boxed container)
  const isCardLike = (el) => {
    const tag = el.tagName.toLowerCase();
    if (['body','html','main','header','footer','nav','form','table','thead','tbody','tr','td','th','ul','ol','dl','button','a','input','select','textarea','label','svg','canvas','img','summary','fieldset'].includes(tag)) return false;
    if (el.closest('svg')) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 120 || r.height < 48 || r.width >= vw - 2) return false;
    const cs = getComputedStyle(el);
    const bw = ['Top','Right','Bottom','Left'].filter(s => parseFloat(cs['border' + s + 'Width']) >= 0.75 && toRGBA(cs['border' + s + 'Color'])[3] > 0.08).length;
    const hasAllBorder = bw >= 4;
    const hasShadow = cs.boxShadow && cs.boxShadow !== 'none' && !cs.boxShadow.includes('inset');
    const bg = toRGBA(cs.backgroundColor);
    const pad = Math.min(parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom), parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight));
    return (hasAllBorder || hasShadow) && (pad >= 8 || bg[3] > 0.05);
  };
  const nestedCards = [];
  const cardEls = [];
  for (const el of document.querySelectorAll('body *')) {
    if (isVisible(el) && isCardLike(el)) cardEls.push(el);
  }
  const cardSet = new Set(cardEls);
  for (const el of cardEls) {
    let p = el.parentElement;
    while (p && p !== document.body) {
      if (cardSet.has(p)) {
        nestedCards.push({ child: selOf(el), parent: selOf(p) });
        break;
      }
      p = p.parentElement;
    }
  }

  // 8. Computed text contrast samples (walk ancestor backgrounds; skip gradient/image/canvas/svg overlays)
  const contrastSamples = [];
  let contrastSkippedMedia = 0;
  const seenContrast = new Set();
  const resolveBg = (el) => {
    const layers = [];
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const cs = getComputedStyle(cur);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return null;
      const rgba = toRGBA(cs.backgroundColor);
      if (rgba[3] > 0.01) layers.push(rgba);
      if (rgba[3] >= 0.999) break;
      cur = cur.parentElement;
    }
    let acc = [255, 255, 255, 1];
    for (let i = layers.length - 1; i >= 0; i--) {
      acc = blendOver(layers[i], acc);
    }
    return acc;
  };
  for (const el of document.querySelectorAll('body *')) {
    if (!isVisible(el)) continue;
    if (el.closest('svg, canvas, [aria-hidden="true"]')) continue;
    let hasDirectText = false;
    for (const n of el.childNodes) {
      if (n.nodeType === 3 && n.textContent.trim().length > 0) { hasDirectText = true; break; }
    }
    if (!hasDirectText) continue;
    const cs = getComputedStyle(el);
    if (cs.webkitTextFillColor === 'rgba(0, 0, 0, 0)' || cs.color === 'rgba(0, 0, 0, 0)') continue;
    const bg = resolveBg(el);
    if (!bg) { contrastSkippedMedia++; continue; }
    const fgRaw = toRGBA(cs.color);
    const fg = blendOver(fgRaw, bg);
    const fs = parseFloat(cs.fontSize);
    const fw = parseInt(cs.fontWeight, 10) || 400;
    const isLarge = fs >= 24 || (fs >= 18.66 && fw >= 700);
    const key = `${fg.slice(0,3).join(',')}|${bg.slice(0,3).join(',')}|${isLarge ? 'L' : 'S'}`;
    if (seenContrast.has(key)) continue;
    seenContrast.add(key);
    contrastSamples.push({
      selector: selOf(el),
      sample: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 36),
      fg: fg.slice(0, 3),
      bg: bg.slice(0, 3),
      fontSize: Number(fs.toFixed(1)),
      fontWeight: fw,
      isLarge,
    });
    if (contrastSamples.length >= 120) break;
  }

  // 9. Stylesheet checks (prefers-reduced-motion & font faces)
  let hasMotionRule = false;
  let hasReducedMotionRule = false;
  let hasFocusVisibleRule = false;
  for (const sheet of document.styleSheets) {
    let rules;
    try { rules = sheet.cssRules; } catch { continue; }
    const walk = (list) => {
      for (const r of list) {
        if (r.type === CSSRule.MEDIA_RULE) {
          if (/prefers-reduced-motion/i.test(r.conditionText || r.media.mediaText || '')) hasReducedMotionRule = true;
          walk(r.cssRules);
        } else if (r.type === CSSRule.KEYFRAMES_RULE) {
          hasMotionRule = true;
        } else if (r.type === CSSRule.STYLE_RULE) {
          if (/:focus-visible/.test(r.selectorText || '')) hasFocusVisibleRule = true;
          if (r.style && (r.style.animationName || (r.style.transitionProperty && r.style.transitionProperty !== 'none'))) {
            hasMotionRule = true;
          }
        }
      }
    };
    walk(rules);
  }
  const fontsLoaded = [];
  const fontsFailed = [];
  if (document.fonts) {
    for (const f of document.fonts) {
      const fam = f.family.replace(/^["']|["']$/g, '');
      if (f.status === 'loaded' && !fontsLoaded.includes(fam)) fontsLoaded.push(fam);
      if (f.status === 'error' && !fontsFailed.includes(fam)) fontsFailed.push(fam);
    }
  }

  return {
    viewport: { w: vw, h: vh },
    docHeight: docScrollH,
    overflowPx,
    overflowEls,
    wordCount,
    h1Count,
    hasMain,
    zoomDisabled,
    brokenImages,
    leakedHidden,
    smallTargets,
    tinyTexts,
    nestedCards,
    contrastSamples,
    contrastSkippedMedia,
    hasMotionRule,
    hasReducedMotionRule,
    hasFocusVisibleRule,
    fontsLoaded,
    fontsFailed,
  };
})()
"""


def _evaluate_findings(raw, console_errors, page_errors, failed_requests):
    findings = []

    def add(sev, rule, msg, detail=''):
        findings.append({'severity': sev, 'rule': rule, 'message': msg, 'detail': detail})

    for err in page_errors:
        add('error', 'page-exception', 'Uncaught JavaScript exception during load.', err[:140])
    for err in console_errors:
        add('error', 'console-error', 'Console error logged by page.', err[:140])
    for req in failed_requests:
        is_local = req['url'].startswith(('http://127.0.0.1', 'http://localhost', 'file://'))
        add('error' if is_local else 'warn', 'network-failed',
            f"Failed to load {'local' if is_local else 'external'} asset: {req['error']}", req['url'][:140])

    if raw['overflowPx'] > 1:
        culprits = ', '.join(f"{e['selector']} (right {e['right']}px)" for e in raw['overflowEls'][:3])
        add('error', 'horizontal-overflow',
            f"Horizontal overflow of {raw['overflowPx']}px at {raw['viewport']['w']}px viewport.", culprits)

    if raw['wordCount'] < 5:
        add('error', 'empty-render', f"Rendered page has only {raw['wordCount']} visible words.")

    if raw['zoomDisabled']:
        add('error', 'zoom-disabled', 'Viewport meta disables pinch-zoom (user-scalable=no or maximum-scale=1).')

    if raw['h1Count'] == 0:
        add('warn', 'missing-h1', 'No <h1> heading found on the page.')
    elif raw['h1Count'] > 1:
        add('warn', 'multiple-h1', f"Found {raw['h1Count']} <h1> elements (prefer one primary document heading).")
    if not raw['hasMain']:
        add('warn', 'missing-main', 'No <main> landmark found.')

    for img in raw['brokenImages']:
        add('error', 'broken-image', f"Image failed to load ({img['selector']}).", img['src'])

    for h in raw['leakedHidden']:
        add('error', 'hidden-leaked',
            f"Element with [hidden] rendered with display:{h['display']}. Add [hidden] {{ display: none !important; }}.",
            h['selector'])

    severe_targets = [t for t in raw['smallTargets'] if t['severe']]
    touch_targets = [t for t in raw['smallTargets'] if not t['severe']]
    for t in severe_targets[:8]:
        add('error', 'small-target',
            f"Interactive target below 24px WCAG 2.5.8 floor ({t['w']}x{t['h']}px).",
            f"{t['selector']} ({t['text']})")
    if len(severe_targets) > 8:
        add('error', 'small-target', f"...and {len(severe_targets) - 8} more targets below 24px.")
    if touch_targets:
        sample = ', '.join(f"{t['selector']} ({t['w']}x{t['h']})" for t in touch_targets[:4])
        add('warn', 'touch-target-44',
            f"{len(touch_targets)} mobile control(s) between 24px and 44px touch comfort target.", sample)

    for tt in raw['tinyTexts'][:6]:
        add('warn', 'tiny-text',
            f"Computed text below 12px ({tt['fontSize']}px): keep readable labels/SVG annotations >= 12px.",
            f"{tt['selector']} \"{tt['sample']}\"")
    if len(raw['tinyTexts']) > 6:
        add('warn', 'tiny-text', f"...and {len(raw['tinyTexts']) - 6} more elements below 12px.")

    for nc in raw['nestedCards'][:5]:
        add('warn', 'nested-cards',
            'Bordered/elevated card container nested inside another card container.',
            f"{nc['child']} inside {nc['parent']}")
    if len(raw['nestedCards']) > 5:
        add('warn', 'nested-cards', f"...and {len(raw['nestedCards']) - 5} more nested card pair(s).")

    # Computed contrast via colorlib (WCAG 2.2 AA floor + dark-bg APCA check)
    contrast_fails = []
    for cs in raw['contrastSamples']:
        fg = tuple(c / 255.0 for c in cs['fg'])
        bg = tuple(c / 255.0 for c in cs['bg'])
        ratio = wcag_ratio(fg, bg)
        lc = apca_lc(fg, bg)
        w_min = 3.0 if cs['isLarge'] else 4.5
        dark_bg = srgb_to_oklch(*bg)[0] < 0.30
        apca_min = 45.0 if cs['isLarge'] else 60.0
        if ratio < w_min - 0.05:
            contrast_fails.append((
                'error',
                f"WCAG contrast {ratio:.2f}:1 < {w_min}:1 (APCA Lc {lc:+.1f}) on {to_hex(fg)}/{to_hex(bg)}",
                f"{cs['selector']} ({cs['fontSize']}px) \"{cs['sample']}\""
            ))
        elif dark_bg and abs(lc) < apca_min - 1.0:
            contrast_fails.append((
                'warn',
                f"Dark-surface APCA Lc {lc:+.1f} below {apca_min:.0f} (WCAG {ratio:.2f}:1) on {to_hex(fg)}/{to_hex(bg)}",
                f"{cs['selector']} ({cs['fontSize']}px) \"{cs['sample']}\""
            ))
    for sev, msg, det in contrast_fails[:8]:
        add(sev, 'low-contrast', msg, det)
    if len(contrast_fails) > 8:
        add('warn', 'low-contrast', f"...and {len(contrast_fails) - 8} more contrast pair(s).")

    if raw['hasMotionRule'] and not raw['hasReducedMotionRule']:
        add('error', 'missing-reduced-motion',
            'CSS transitions/animations declared with no @media (prefers-reduced-motion) rule.')
    if not raw['hasFocusVisibleRule']:
        add('warn', 'missing-focus-visible', 'No explicit :focus-visible style rule detected in stylesheets.')
    for fam in raw['fontsFailed']:
        add('warn', 'font-failed', f'Web font failed to load: {fam}')

    return findings


def run_audit(chrome, target, query, sizes, wait_ms, clicks=(), code=''):
    server = None
    is_url = bool(re.match(r'^https?://', target, re.I))
    if is_url:
        url = target
    elif target.lower().startswith('file:'):
        local_path = urllib.parse.unquote(urllib.parse.urlparse(target).path)
        if os.name == 'nt' and local_path.startswith('/') and len(local_path) > 2 and local_path[2] == ':':
            local_path = local_path[1:]
        server, url = _start_local_server(local_path)
    else:
        server, url = _start_local_server(target)
    if query:
        url += ('&' if '?' in url else '?') + query

    port = _free_port()
    profile_dir = tempfile.mkdtemp(prefix='dm-audit-')
    proc = None
    cdp = None
    try:
        cmd = [
            chrome, '--headless=new', f'--remote-debugging-port={port}',
            f'--user-data-dir={profile_dir}', '--no-first-run', '--no-default-browser-check',
            '--disable-gpu-sandbox', '--enable-unsafe-swiftshader', '--disable-extensions',
            'about:blank',
        ]
        proc = subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        ws_url = None
        deadline = time.time() + 15.0
        while time.time() < deadline:
            try:
                with urllib.request.urlopen(f'http://127.0.0.1:{port}/json/list', timeout=1.5) as resp:
                    targets = json.loads(resp.read().decode('utf-8'))
                for t in targets:
                    if t.get('type') == 'page' and t.get('webSocketDebuggerUrl'):
                        ws_url = t['webSocketDebuggerUrl']
                        break
                if ws_url:
                    break
            except Exception:
                time.sleep(0.15)
        if not ws_url:
            raise RuntimeError('Headless Chrome did not expose a CDP page target in time.')

        cdp = _CDPClient(ws_url, timeout=30.0)
        cdp.call('Page.enable')
        cdp.call('Runtime.enable')
        cdp.call('Network.enable')

        settle_s = min(2.5, max(0.5, wait_ms / 4000.0))
        viewport_reports = []

        for w, h in sizes:
            cdp.events.clear()
            cdp.call('Emulation.setDeviceMetricsOverride', {
                'width': w, 'height': h, 'deviceScaleFactor': 1, 'mobile': w <= 480,
            })
            cdp.call('Page.navigate', {'url': url})
            cdp.wait_for_event('Page.loadEventFired', timeout=max(10.0, wait_ms / 1000.0))
            cdp.drain(settle_s)
            # Wait for web fonts to settle (bounded)
            cdp.call('Runtime.evaluate', {
                'expression': 'Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1800))])',
                'awaitPromise': True,
            })
            if code:
                cdp.call('Runtime.evaluate', {'expression': code, 'awaitPromise': True})
            for sel in clicks:
                cdp.call('Runtime.evaluate', {
                    'expression': f'(() => {{ const el = document.querySelector({json.dumps(sel)}); if (el) el.click(); }})()'
                })
            if code or clicks:
                cdp.drain(0.35)

            eval_res = cdp.call('Runtime.evaluate', {'expression': AUDIT_JS, 'returnByValue': True})
            raw = eval_res.get('result', {}).get('value')
            if not isinstance(raw, dict):
                raise RuntimeError(f'Audit script returned unexpected result: {eval_res}')

            console_errors, page_errors, failed_requests = [], [], []
            req_urls = {}
            for ev in cdp.events:
                m = ev.get('method')
                p = ev.get('params', {})
                if m == 'Network.requestWillBeSent':
                    req_urls[p.get('requestId')] = p.get('request', {}).get('url', '')
                elif m == 'Network.loadingFailed':
                    if p.get('canceled'):
                        continue
                    failed_requests.append({
                        'url': req_urls.get(p.get('requestId'), ''),
                        'error': p.get('errorText', 'failed'),
                    })
                elif m == 'Runtime.exceptionThrown':
                    det = p.get('exceptionDetails', {})
                    txt = det.get('exception', {}).get('description') or det.get('text', 'exception')
                    page_errors.append(str(txt))
                elif m == 'Runtime.consoleAPICalled' and p.get('type') == 'error':
                    parts = [a.get('value') or a.get('description') or '' for a in p.get('args', [])]
                    console_errors.append(' '.join(str(x) for x in parts).strip())

            findings = _evaluate_findings(raw, console_errors, page_errors, failed_requests)
            viewport_reports.append({
                'size': f'{w}x{h}',
                'metrics': {
                    'docHeight': raw['docHeight'],
                    'overflowPx': raw['overflowPx'],
                    'wordCount': raw['wordCount'],
                    'fontsLoaded': raw['fontsLoaded'],
                    'contrastSamplesChecked': len(raw['contrastSamples']),
                    'contrastSkippedMedia': raw['contrastSkippedMedia'],
                },
                'findings': findings,
            })

        return {'target': target, 'url': url, 'viewports': viewport_reports}
    finally:
        if cdp:
            cdp.close()
        if proc:
            try:
                proc.terminate()
                proc.wait(timeout=5)
            except Exception:
                try:
                    proc.kill()
                except Exception:
                    pass
        if server:
            server.shutdown()
            server.server_close()
        for _ in range(5):
            try:
                shutil.rmtree(profile_dir)
                break
            except OSError:
                time.sleep(0.15)


def print_audit(report):
    total_err, total_warn = 0, 0
    for vp in report['viewports']:
        m = vp['metrics']
        fonts = ', '.join(m['fontsLoaded']) if m['fontsLoaded'] else 'system/none'
        print(f"\n=== Runtime Audit @ {vp['size']} ===")
        print(f"  height: {m['docHeight']}px | words: {m['wordCount']} | overflow: {m['overflowPx']}px | "
              f"contrast pairs: {m['contrastSamplesChecked']} (skipped media/grad: {m['contrastSkippedMedia']})")
        print(f"  loaded fonts: {fonts}")
        errs = [f for f in vp['findings'] if f['severity'] == 'error']
        warns = [f for f in vp['findings'] if f['severity'] == 'warn']
        total_err += len(errs)
        total_warn += len(warns)
        if not vp['findings']:
            print('  PASS: 0 errors, 0 warnings.')
            continue
        for f in errs + warns:
            det = f" -> {f['detail']}" if f['detail'] else ''
            print(f"  [{f['severity'].upper():<5}] {f['rule']:<22} {f['message']}{det}")
    print(f"\nAudit summary: {total_err} error(s), {total_warn} warning(s) across {len(report['viewports'])} viewport(s).")
    return total_err, total_warn


def main():
    try:
        sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    except AttributeError:
        pass
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('target')
    ap.add_argument('--out', default='', help='directory for PNG screenshots (optional when --audit is set)')
    ap.add_argument('--sizes', default='', help='comma list of WxH viewports (default: 390x844,768x1024,1440x900; or 390x844,1440x900 for --audit alone)')
    ap.add_argument('--scroll', default='0',
                    help='comma list: pixel offsets, #id, .class, [attr], or a bare id')
    ap.add_argument('--click', action='append', default=[],
                    help='CSS selector to click after load (repeatable; runs before scrolling)')
    ap.add_argument('--eval', default='', help='JavaScript to run in the page after load, before clicks')
    ap.add_argument('--query', default='')
    ap.add_argument('--wait', type=int, default=6000, help='virtual time budget in ms')
    ap.add_argument('--name', default='shot')
    ap.add_argument('--chrome', default='')
    ap.add_argument('--audit', action='store_true',
                    help='run live headless-Chrome DOM/a11y/contrast/font/error audit via CDP')
    ap.add_argument('--json', action='store_true', help='print --audit report as JSON to stdout')
    ap.add_argument('--audit-json', default='', help='write --audit report JSON to file')
    ap.add_argument('--fail-on', choices=['none', 'error', 'warn'], default='none',
                    help='exit non-zero if --audit finds errors (or warnings)')
    a = ap.parse_args()

    if not a.out and not a.audit:
        ap.error('Provide --out <dir> for screenshots, --audit for live verification, or both.')

    sizes_str = a.sizes or ('390x844,1440x900' if (a.audit and not a.out) else '390x844,768x1024,1440x900')
    sizes = [tuple(int(v) for v in s.strip().lower().split('x')) for s in sizes_str.split(',') if s.strip()]
    chrome = find_chrome(a.chrome)

    if a.out:
        url = to_url(a.target, a.query)
        os.makedirs(a.out, exist_ok=True)
        scrolls = [s.strip() for s in a.scroll.split(',') if s.strip()] or ['0']
        clicks, eval_code = list(a.click), a.eval
        if not url.startswith('file:'):
            if any(s != '0' for s in scrolls) or clicks or eval_code:
                print('note: --scroll, --click and --eval only work for local files; '
                      'for URLs, give the page a state parameter and use --query')
            scrolls, clicks, eval_code = ['0'], [], ''
        else:
            src_path = urllib.parse.unquote(urllib.parse.urlparse(url).path).lstrip('/')
            try:
                html = open(src_path, encoding='utf-8', errors='ignore').read()
            except OSError:
                html = ''
            for s in scrolls:
                t = normalize_scroll(s)
                if isinstance(t, str) and t.startswith('#') and html and \
                        not re.search(r'id=["\']' + re.escape(t[1:]) + r'["\']', html):
                    print(f'warning: no element with id="{t[1:]}" in the page source; that shot will show the top '
                          '(ids added by JS are fine)')
        with tempfile.TemporaryDirectory() as tmp:
            for w, h in sizes:
                for s in scrolls:
                    tag = '' if s == '0' else '-' + re.sub(r'[^a-z0-9]+', '', s.lower())
                    path = os.path.abspath(os.path.join(a.out, f'{a.name}-{w}x{h}{tag}.png'))
                    status = shoot(chrome, url, w, h, s, path, a.wait, tmp, clicks, eval_code)
                    print(f'{status:<6} {path}')

    if a.audit:
        report = run_audit(chrome, a.target, a.query, sizes, a.wait, a.click, a.eval)
        if a.audit_json:
            os.makedirs(os.path.dirname(os.path.abspath(a.audit_json)), exist_ok=True)
            with open(a.audit_json, 'w', encoding='utf-8') as fh:
                json.dump(report, fh, indent=2)
        if a.json:
            print(json.dumps(report, indent=2))
            total_err = sum(1 for vp in report['viewports'] for f in vp['findings'] if f['severity'] == 'error')
            total_warn = sum(1 for vp in report['viewports'] for f in vp['findings'] if f['severity'] == 'warn')
        else:
            total_err, total_warn = print_audit(report)
        if a.fail_on == 'error' and total_err > 0:
            sys.exit(1)
        if a.fail_on == 'warn' and (total_err > 0 or total_warn > 0):
            sys.exit(1)


if __name__ == '__main__':
    main()
