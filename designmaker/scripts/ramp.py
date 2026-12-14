#!/usr/bin/env python3
"""Generate a perceptual OKLCH color ramp (Radix-style 12 steps) from one anchor color.

The anchor lands on step 9 (solid fill). Lightness steps are spaced for UI roles,
chroma arches (low near white/black, peak at the anchor), hue shifts across the ramp,
and every step is clamped into sRGB by reducing chroma only.

Usage:
  python ramp.py "<anchor color>" [--name accent] [--hue-shift -20] [--dark]
Examples:
  python ramp.py "oklch(0.64 0.16 42)" --name clay
  python ramp.py "#2f6f4e" --name moss --hue-shift 25 --dark

Hue shift: degrees rotated from the lightest to the darkest step. Negative moves the
shades toward lower hue angles. A warm ramp usually reads best with tints toward yellow
and shades toward red/magenta; a green ramp with shades toward blue (positive shift).
"""
import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from colorlib import (apca_lc, clamp_chroma, fmt_oklch, oklch_to_srgb, parse_color,  # noqa: E402
                      srgb_to_oklch, to_hex, wcag_ratio)

ROLES = ['app bg', 'subtle bg', 'element bg', 'hover bg', 'active bg', 'subtle border',
         'border / focus', 'strong border', 'SOLID (anchor)', 'solid hover', 'low-contrast text',
         'high-contrast text']

# Lightness targets per step (light theme / dark theme). Step 9 is replaced by the anchor.
L_LIGHT = [0.985, 0.965, 0.935, 0.905, 0.870, 0.825, 0.765, 0.690, None, None, 0.470, 0.260]
L_DARK = [0.170, 0.205, 0.250, 0.285, 0.320, 0.365, 0.425, 0.505, None, None, 0.780, 0.935]
# Chroma as a fraction of the anchor's chroma per step.
C_FRAC = [0.06, 0.12, 0.25, 0.35, 0.45, 0.55, 0.65, 0.80, 1.00, 1.00, 0.85, 0.45]
C_FRAC_DARK = [0.18, 0.22, 0.32, 0.40, 0.48, 0.56, 0.66, 0.80, 1.00, 1.00, 0.75, 0.30]


def build(anchor, hue_shift, dark):
    La, Ca, Ha = srgb_to_oklch(*anchor)
    Ls = list(L_DARK if dark else L_LIGHT)
    notes = []
    if dark and La < Ls[7] + 0.05:
        # On dark surfaces the solid fill must sit above the strong border, so lift it.
        notes.append(f'anchor lifted from L {La:.3f} to {Ls[7] + 0.07:.3f} so the solid reads above the borders on dark')
        La = Ls[7] + 0.07
    if not dark and La > Ls[7]:
        notes.append(f'anchor L {La:.3f} is lighter than the strong border (step 8). Normal for yellows/limes; use dark text on step 9')
    Ls[8] = La
    if not dark:
        Ls[9] = max(0.0, La - 0.05)
        # Text steps must stay darker than the solid fill, even for dark anchors.
        if Ls[10] > La - 0.10:
            Ls[10] = max(0.14, La - 0.12)
            Ls[11] = max(0.10, min(Ls[11], Ls[10] - 0.14))
            notes.append(f'anchor L {La:.3f} is dark: text steps 11-12 pushed darker to stay below the solid')
        if not 0.45 <= La <= 0.75:
            notes.append('anchor lightness is outside 0.45-0.75: check the ramp by eye and consider a mid-tone anchor')
    else:
        Ls[9] = min(1.0, La + 0.05)
        # Text steps must stay lighter than the solid fill on dark.
        if Ls[10] < La + 0.12:
            Ls[10] = min(0.95, La + 0.15)
            Ls[11] = min(0.98, max(Ls[11], Ls[10] + 0.12))
            notes.append(f'anchor L {La:.3f} is light for dark mode: text steps 11-12 pushed lighter')
    build.notes = notes
    frac = C_FRAC_DARK if dark else C_FRAC
    steps = []
    for i, L in enumerate(Ls):
        t = i / (len(Ls) - 1)
        H = (Ha + hue_shift * (t - 8 / 11)) % 360  # anchor keeps its own hue
        C = clamp_chroma(L, Ca * frac[i], H)
        steps.append((L, C, H))
    return steps


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('anchor')
    ap.add_argument('--name', default='accent')
    ap.add_argument('--hue-shift', type=float, default=-15.0)
    ap.add_argument('--dark', action='store_true', help='generate the dark-theme ramp')
    a = ap.parse_args()

    steps = build(parse_color(a.anchor), a.hue_shift, a.dark)
    theme = 'dark' if a.dark else 'light'
    print(f'/* {a.name} ramp ({theme}) from {a.anchor}, hue shift {a.hue_shift:+g} deg */')
    print(':root {' if not a.dark else '[data-theme="dark"] {')
    for i, (L, C, H) in enumerate(steps, 1):
        rgb = oklch_to_srgb(L, C, H)
        print(f'  --{a.name}-{i}: {fmt_oklch(L, C, H)}; /* {to_hex(rgb)}  {ROLES[i - 1]} */')
    print('}')

    rgb = [oklch_to_srgb(*s) for s in steps]
    print('\n/* checks */')
    for t, b, need in ((11, 2, 'Lc 60'), (12, 2, 'Lc 90'), (12, 1, 'Lc 90')):
        r, lc = wcag_ratio(rgb[t - 1], rgb[b - 1]), apca_lc(rgb[t - 1], rgb[b - 1])
        print(f'/* step {t} on step {b}: WCAG {r:.2f}:1, APCA Lc {lc:+.1f} (target ~{need}) */')
    white, black = (1, 1, 1), (0, 0, 0)
    on_w, on_b = abs(apca_lc(white, rgb[8])), abs(apca_lc(black, rgb[8]))
    best = 'white' if on_w >= on_b else 'near-black'
    print(f'/* text on solid step 9: white Lc {on_w:.0f}, black Lc {on_b:.0f} -> use {best} text */')
    for n in build.notes:
        print(f'/* note: {n} */')


if __name__ == '__main__':
    main()
