#!/usr/bin/env python3
"""Screenshot a page with headless Chrome or Edge at several sizes and scroll positions.

Solves the usual headless-Chrome problems:
  * widths below Chrome's ~500px window minimum: the page renders in a frame of the
    exact size, then the screenshot is cropped to it;
  * scrolled screenshots coming out blank or always at the top: for local files the
    frame is scrolled after load (pixels or '#section-id');
  * states: --query appends URL parameters your page can read (e.g. ?state=dusk).

Usage:
  python shoot.py <page.html | file:// URL | http(s) URL> --out <dir>
                  [--sizes 390x844,768x1024,1440x900,2560x1440]
                  [--scroll 0,900,#pricing,.footer,pricing] [--query state=dusk]
                  [--click '#open-menu'] [--eval "document.querySelector('#email').value='bad@'"]
                  [--wait 6000] [--name prefix] [--chrome <path>]
Output files: <name>-<W>x<H>[-<scroll>].png

--eval runs first, then each --click, then the scroll: enough to capture form errors,
open menus and signature states (e.g. --eval "document.querySelector('#range').value=12;
document.querySelector('#range').dispatchEvent(new Event('input'))").
If the page animates into a state on load (e.g. flows to the current time), that animation
can override --eval; give such pages a URL state parameter and use --query instead.

Scrolling, clicks and eval need a local file (http pages can't be scripted from the wrapper; use --query
with a state your page understands instead). WebGL renders through SwiftShader (software),
so heavy 3D may look worse than on a real GPU: judge composition there, not frame rate.
"""
import argparse
import json
import os
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import urllib.parse
import zlib

CHROME_CANDIDATES = [
    os.environ.get('CHROME_PATH', ''),
    r'C:\Program Files\Google\Chrome\Application\chrome.exe',
    r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
    os.path.expandvars(r'%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe'),
    r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    r'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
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


# ---------- wrapper page ----------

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


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('target')
    ap.add_argument('--out', required=True)
    ap.add_argument('--sizes', default='390x844,768x1024,1440x900')
    ap.add_argument('--scroll', default='0',
                    help='comma list: pixel offsets, #id, .class, [attr], or a bare id')
    ap.add_argument('--click', action='append', default=[],
                    help='CSS selector to click after load (repeatable; runs before scrolling)')
    ap.add_argument('--eval', default='', help='JavaScript to run in the page after load, before clicks')
    ap.add_argument('--query', default='')
    ap.add_argument('--wait', type=int, default=6000, help='virtual time budget in ms')
    ap.add_argument('--name', default='shot')
    ap.add_argument('--chrome', default='')
    a = ap.parse_args()

    chrome = find_chrome(a.chrome)
    url = to_url(a.target, a.query)
    os.makedirs(a.out, exist_ok=True)
    scrolls = [s.strip() for s in a.scroll.split(',') if s.strip()] or ['0']
    if not url.startswith('file:'):
        if any(s != '0' for s in scrolls) or a.click or a.eval:
            print('note: --scroll, --click and --eval only work for local files; '
                  'for URLs, give the page a state parameter and use --query')
        scrolls, a.click, a.eval = ['0'], [], ''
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
        for size in a.sizes.split(','):
            w, h = (int(v) for v in size.lower().split('x'))
            for s in scrolls:
                tag = '' if s == '0' else '-' + re.sub(r'[^a-z0-9]+', '', s.lower())
                path = os.path.abspath(os.path.join(a.out, f'{a.name}-{w}x{h}{tag}.png'))
                status = shoot(chrome, url, w, h, s, path, a.wait, tmp, a.click, a.eval)
                print(f'{status:<6} {path}')


if __name__ == '__main__':
    main()
