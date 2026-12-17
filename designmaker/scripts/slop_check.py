#!/usr/bin/env python3
"""Heuristic scan of front-end source for common "AI slop" tells.

Usage:
  python slop_check.py <file-or-dir> [...] [--json]
Scans .html .htm .css .scss .js .jsx .ts .tsx .vue .svelte .astro .md/.mdx files.

This is a floor, not a verdict. A clean scan does not mean the design is good, and a
finding the brief explicitly asked for (e.g. Inter as the real brand font) is fine:
judge each one. Exit code: 0 = no findings, 1 = findings.
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from colorlib import parse_color, srgb_to_oklch  # noqa: E402

EXTS = {'.html', '.htm', '.css', '.scss', '.sass', '.less', '.js', '.jsx', '.ts', '.tsx',
        '.vue', '.svelte', '.astro', '.md', '.mdx'}
# The skill's own planning files quote the tells they avoid; scanning them is noise.
SKIP_FILES = {'brief.md', 'design.md', 'directions.md', 'report.md', 'product.md'}
SKIP_DIRS = {'node_modules', '.git', 'dist', 'build', '.next', '.nuxt', '.svelte-kit', 'out',
             'coverage', 'vendor', '.turbo', '.cache'}

# Keep in sync with the canonical list: references/01-ai-design-problem/02-slop-catalog.md (Typography).
OVERUSED_FONTS = ['Inter', 'Roboto', 'Arial', 'Open Sans', 'Lato', 'system-ui',
                  'Space Grotesk', 'Geist', 'Plus Jakarta Sans', 'DM Sans', 'Manrope', 'Outfit',
                  'Poppins', 'Montserrat', 'Fraunces', 'Playfair Display']
PHRASES = ['unlock', 'unleash', 'elevate your', 'empower', 'supercharge', 'seamless',
           'effortless', 'revolutioniz', 'game-changer', 'game changer', 'cutting-edge',
           'next-generation', 'next generation', 'in today\'s fast-paced', 'say goodbye to',
           'all-in-one', 'to the next level', 'built for the future', 'harness the power',
           'delve', 'leverage the']
EMOJI_RE = re.compile('[\U0001F300-\U0001FAFF✨⚡⭐✅❌]')
HEX_RE = re.compile(r'#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b')

RULES = [
    # (id, severity, regex, message)
    ('gradient-text', 'high', re.compile(r'background-clip\s*:\s*text|bg-clip-text|-webkit-text-fill-color\s*:\s*transparent'),
     'Gradient text. Get emphasis from weight, size or placement instead.'),
    ('transition-all', 'low', re.compile(r'transition\s*:\s*all\b|\btransition-all\b'),
     'transition: all. Transition only the specific properties.'),
    ('scale-zero-entrance', 'medium', re.compile(r'scale\(\s*0\s*\)|scale-0\b'),
     'Entrance from scale(0). Start from ~0.95 with opacity.'),
    ('generic-shadow', 'medium', re.compile(r'rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0?\.1\s*\)'),
     'Default soft gray shadow. Tint shadows toward the ambient hue and layer them.'),
    ('rounded-2xl-everywhere', 'low', re.compile(r'\brounded-(2xl|3xl)\b'),
     'rounded-2xl/3xl (flagged if frequent). Use radii by role, not one radius everywhere.'),
    ('glassmorphism', 'medium', re.compile(r'backdrop-filter\s*:\s*blur|backdrop-blur'),
     'Backdrop blur. Is the translucency meaningful (a real overlay), or decoration?'),
    ('outline-removed', 'high', re.compile(r'outline\s*:\s*(none|0)\b|\boutline-none\b'),
     'Focus outline removed. Make sure a designed :focus-visible style replaces it.'),
    ('colored-border-left', 'medium', re.compile(r'border-(left|top)\s*:\s*([3-9]|\d{2,})px\s+solid(?!\s+transparent)|border-[lt]-(4|8)\b|box-shadow\s*:\s*inset\s+([2-9]|\d{2,})px\s+0(px)?\s+0'),
     'Thick colored accent bar (border-left/top or inset box-shadow): the callout/card cliché.'),
    ('tiny-text', 'medium', re.compile(r'font-size\s*:\s*(?:[0-9](?:\.\d+)?|1[01](?:\.\d+)?)px\b|font-size\s*=\s*["\'](?:[0-9](?:\.\d+)?|1[01](?:\.\d+)?)(?:px)?["\']'),
     'Font size below 12px (including SVG labels). Keep readable UI/chart labels >= 12px.'),
    ('eyebrow-label', 'high', re.compile(r'uppercase[^\n]{0,80}tracking-(wide|wider|widest)|tracking-(wide|wider|widest)[^\n]{0,80}uppercase|text-transform\s*:\s*uppercase[^}]{0,120}letter-spacing|letter-spacing[^}]{0,120}text-transform\s*:\s*uppercase'),
     'All-caps tracked label (likely an eyebrow/kicker above a heading). Let the heading speak.'),
    ('pill-badge', 'low', re.compile(r'rounded-full[^\n"\']{0,60}(px-3|px-4)[^\n"\']{0,60}(text-xs|text-sm)'),
     'Pill badge (often the "New ✨" badge above the hero headline).'),
    ('user-scalable-no', 'high', re.compile(r'user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?\b'),
     'Zoom disabled in the viewport meta. Accessibility failure.'),
    ('three-dots', 'low', re.compile(r'[A-Za-z]\.\.\.(?!\w)'),
     'Three periods. Use a real ellipsis (…).'),
]


def is_purple(rgb):
    L, C, H = srgb_to_oklch(*rgb)
    return C > 0.08 and 270 <= H <= 320


def is_warm_cream(rgb):
    L, C, H = srgb_to_oklch(*rgb)
    return 0.93 <= L <= 0.985 and 0.008 <= C <= 0.038 and 70 <= H <= 105


def is_terracotta(rgb):
    L, C, H = srgb_to_oklch(*rgb)
    return 0.48 <= L <= 0.72 and 0.09 <= C <= 0.19 and 25 <= H <= 58


def scan_text(path, text):
    findings = []
    lines = text.splitlines()
    font_re = re.compile(r'(font-family\s*:[^;\n]*|fontFamily[^\n]*|family=[^&"\'\s]*|font-\[[^\]]*\])', re.I)
    counts = {}
    is_markup = path.endswith(('.html', '.htm', '.md', '.mdx', '.vue', '.svelte', '.astro', '.jsx', '.tsx'))
    phrase_re = re.compile(r'\b(?:' + '|'.join(re.escape(p) for p in PHRASES) + r')', re.I)
    cream_lines = []
    terra_lines = []
    has_motion = False
    has_reduced_motion = 'prefers-reduced-motion' in text.lower()
    for n, line in enumerate(lines, 1):
        low = line.lower()
        if re.search(r'@keyframes\b|animation\s*:|transition\s*:', low):
            has_motion = True
        for rid, sev, rx, msg in RULES:
            if rx.search(line):
                counts[rid] = counts.get(rid, 0) + 1
                findings.append((rid, sev, n, msg, line.strip()[:120]))
        # overused fonts declared as a voice (the first family in a stack; fallbacks are fine)
        for m in font_re.finditer(line):
            decl = m.group(0).replace('+', ' ')
            if re.match(r'(font-family|fontFamily)', decl, re.I):
                stack = re.split(r'[:=]', decl, 1)[-1]
                decl = re.split(r',', stack.strip(' \'"{[(`'), 1)[0]
            for f in OVERUSED_FONTS:
                if re.search(r'(?<![\w-])' + re.escape(f) + r'(?![\w-])', decl, re.I):
                    findings.append(('overused-font', 'high', n,
                                     f'Overused font "{f}". Choose a face from the subject\'s world (fine if it truly is the brand font).',
                                     line.strip()[:120]))
                    break
        # purple gradients & OKLCH cream+terracotta detection
        line_rgbs = []
        for h in HEX_RE.findall(line):
            try:
                line_rgbs.append(parse_color(h))
            except ValueError:
                pass
        if 'gradient' in low:
            if any(is_purple(c) for c in line_rgbs) or re.search(r'from-(purple|violet|indigo|fuchsia)-', line):
                findings.append(('purple-gradient', 'high', n,
                                 'Purple/violet gradient, the best-known AI tell.', line.strip()[:120]))
        if any(is_warm_cream(c) for c in line_rgbs):
            cream_lines.append((n, line.strip()[:120]))
        if any(is_terracotta(c) for c in line_rgbs):
            terra_lines.append((n, line.strip()[:120]))
        # emoji in markup/strings (likely used as icons)
        if EMOJI_RE.search(line):
            findings.append(('emoji-icon', 'high', n, 'Emoji in UI source (emoji as icons?). Use a real icon set.',
                             line.strip()[:120]))
        # phrasebook copy (markup/prose only; skip pure .js/.ts/.css to avoid matching code identifiers like unlock())
        if is_markup and not line.strip().startswith(('//', '/*', '*', 'const ', 'let ', 'var ', 'function ')):
            pm = phrase_re.search(line)
            if pm:
                findings.append(('ai-phrasebook', 'medium', n, f'AI phrasebook copy: "{pm.group(0).lower()}". Write something only this product could say.',
                                 line.strip()[:120]))
    if cream_lines and terra_lines:
        n, snippet = cream_lines[0]
        findings.append(('tasteful-cream', 'medium', n,
                         'Warm cream + terracotta OKLCH pairing (the "Tasteful Cream" AI look).', snippet))
    if path.endswith(('.css', '.scss', '.html', '.htm')) and has_motion and not has_reduced_motion:
        findings.append(('missing-reduced-motion', 'high', 1,
                         'Animations/transitions declared without a @media (prefers-reduced-motion: reduce) fallback.', path))
    # CSS triangles (zero-size box drawn with borders) aren't accent bars
    def is_triangle(n):
        ctx = ' '.join(lines[max(0, n - 4):n + 3]).lower()
        return 'transparent' in ctx and re.search(r'(width|height)\s*:\s*0\b', ctx)
    findings = [f for f in findings if not (f[0] == 'colored-border-left' and is_triangle(f[2]))]
    # rounded-2xl is only a tell when frequent
    if counts.get('rounded-2xl-everywhere', 0) < 5:
        findings = [f for f in findings if f[0] != 'rounded-2xl-everywhere']
    # three-dots in code files is noisy (spread operators); keep only in markup/text
    if not path.endswith(('.html', '.htm', '.md', '.mdx', '.vue', '.svelte', '.astro', '.jsx', '.tsx')):
        findings = [f for f in findings if f[0] != 'three-dots']
    else:
        findings = [f for f in findings if not (f[0] == 'three-dots' and re.search(r'\.\.\.[a-zA-Z_({\[]', f[4]))]
    return findings


def iter_files(paths):
    for p in paths:
        if os.path.isfile(p):
            yield p
        for root, dirs, files in os.walk(p):
            dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
            for f in files:
                if os.path.splitext(f)[1].lower() in EXTS and not f.endswith('.min.js') \
                        and f.lower() not in SKIP_FILES:
                    yield os.path.join(root, f)


def main(argv):
    try:  # Windows consoles default to cp1252 and choke on emoji in findings
        sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    except AttributeError:
        pass
    as_json = '--json' in argv
    paths = [a for a in argv if a != '--json']
    if not paths:
        print(__doc__)
        return 2
    results = []
    for path in iter_files(paths):
        try:
            with open(path, encoding='utf-8', errors='ignore') as fh:
                text = fh.read()
        except OSError:
            continue
        for rid, sev, line, msg, src in scan_text(path, text):
            results.append({'file': path, 'line': line, 'rule': rid, 'severity': sev, 'message': msg, 'source': src})
    if as_json:
        print(json.dumps(results, indent=2))
    else:
        order = {'high': 0, 'medium': 1, 'low': 2}
        for r in sorted(results, key=lambda r: (order[r['severity']], r['file'], r['line'])):
            print(f"[{r['severity']:<6}] {r['rule']:<22} {r['file']}:{r['line']}\n         {r['message']}\n         > {r['source']}")
        by = {}
        for r in results:
            by[r['severity']] = by.get(r['severity'], 0) + 1
        print(f"\n{len(results)} finding(s): " + ', '.join(f'{k} {v}' for k, v in sorted(by.items(), key=lambda kv: order[kv[0]])) if results else 'No slop tells found. (This is a floor, not proof of good design.)')
    return 1 if results else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
