#!/usr/bin/env python3
"""Check text/background contrast with WCAG 2 and APCA.

Usage:
  python contrast.py "<fg>" "<bg>" ["<fg2>" "<bg2>" ...]
Colors: #hex, rgb(r g b), or oklch(L C H).
Example:
  python contrast.py "oklch(0.25 0.04 60)" "#f5efe2" "#ffffff" "oklch(0.65 0.19 35)"
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from colorlib import apca_lc, parse_color, srgb_to_oklch, to_hex, wcag_ratio, fmt_oklch  # noqa: E402

# Ship policy (references/02-color/03-contrast-and-accessibility.md):
# WCAG AA is the floor; APCA is the quality target per role.
# (label, WCAG minimum, APCA |Lc| target)
USES = [
    ('body paragraphs', 4.5, 75),
    ('secondary text >= 14px', 4.5, 60),
    ('large text / UI / icons', 3.0, 45),
    ('placeholder / disabled', 3.0, 30),
]


def verdict(w_ok, a_ok, dark_bg=False):
    if w_ok and a_ok:
        return 'SHIPS'
    if w_ok:
        # WCAG overstates contrast near black, so APCA decides there.
        return 'FIX (dark bg: trust APCA)' if dark_bg else 'ships, below APCA target'
    if a_ok:
        return 'FAILS WCAG floor'
    return 'FAILS'


def check(fg_s, bg_s):
    fg, bg = parse_color(fg_s), parse_color(bg_s)
    ratio, lc = wcag_ratio(fg, bg), apca_lc(fg, bg)
    print(f'\n{fg_s}  on  {bg_s}')
    print(f'  fg {to_hex(fg)} {fmt_oklch(*srgb_to_oklch(*fg))}   bg {to_hex(bg)} {fmt_oklch(*srgb_to_oklch(*bg))}')
    print(f'  WCAG {ratio:.2f}:1    APCA Lc {lc:+.1f}')
    dark_bg = srgb_to_oklch(*bg)[0] < 0.30
    for label, w_min, a_min in USES:
        mark = verdict(ratio >= w_min, abs(lc) >= a_min, dark_bg)
        print(f'  {label:<24} {mark:<25} (WCAG floor {w_min}:1, APCA target Lc {a_min})')
    if ratio >= 4.5 and abs(lc) < 75 and not dark_bg:
        print('  note: fine for short secondary text if Lc >= 60; fix it for paragraphs. On near-black backgrounds trust APCA.')
    return ratio >= 4.5


def main(argv):
    if len(argv) < 2 or len(argv) % 2:
        print(__doc__)
        return 2
    ok = True
    for i in range(0, len(argv), 2):
        ok = check(argv[i], argv[i + 1]) and ok
    return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
