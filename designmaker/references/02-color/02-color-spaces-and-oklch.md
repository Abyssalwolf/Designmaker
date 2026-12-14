# Color spaces for the web: why OKLCH

> Pick colors in a space that matches human perception, or your palette math lies to you.

## The problem with HSL and hex

HSL looks intuitive but its "L" is not perceived lightness. `hsl(60 100% 50%)` (yellow) and `hsl(240 100% 50%)` (blue) both claim 50% lightness. The yellow looks dramatically lighter (Josh Comeau). HSL stretches every hue to the same maximum saturation, so:

- Adding "+10% lightness" produces different perceived changes per hue.
- **Swapping hue can silently break text contrast**, because a "same-lightness" palette isn't.
- Generated palettes look uneven: yellow, cyan and magenta steps jump out; blue and red sink.

Ottosson's measurements: chroma prediction RMS error ≈ 3.38 for HSV, 1.84 for CIELAB, 0.81 for Oklab.

## Oklab and OKLCH

**Oklab** (Björn Ottosson, 2020) is a perceptual color space: L (lightness), a (green↔red), b (blue↔yellow). **OKLCH** is its polar form: Lightness, Chroma, Hue. It matches the far more complex CAM16 model closely for lightness and chroma, is numerically simple, and fixes CIELAB's famous blue→purple hue bend (LCH shifts blues around hue 270–330 toward purple as chroma changes; OKLCH doesn't).

```css
color: oklch(L C H / alpha);
/* L: 0–1 (or 0–100%)   perceived lightness
   C: 0 → ~0.37         chroma (0 = gray); practical sRGB max is usually < 0.25 and varies by hue
   H: 0–360°            hue angle */
```

Approximate OKLCH hue anchors: **red ≈ 25, orange ≈ 55, yellow ≈ 95, lime ≈ 125, green ≈ 145, teal ≈ 185, cyan ≈ 205, blue ≈ 255, indigo ≈ 275, violet ≈ 300, magenta ≈ 330, pink ≈ 350.**

Note: `oklch(1 0.2 100)` is white because any hue at L=1 is white. Max chroma depends on hue and lightness: yellow peaks at high L (~0.9), blue peaks at low L (~0.45). This is why "same L, same C, different H" palettes are perceptually even, and why some combinations fall outside sRGB.

### Why it matters for design
- **Same L = same perceived lightness across hues.** Build a categorical palette (tags, charts, avatars) at one L and C, vary only H, and every color has equal weight and equal contrast.
- **Predictable ramps.** Step L linearly and the ramp looks even.
- **Contrast survives hue changes.** Re-theming (swap H) keeps accessibility roughly intact.
- **Wide gamut.** OKLCH can express Display-P3 colors that hex can't, so you get more vivid accents on modern screens.
- **Better gradients.** CSS interpolates in OKLab by default in many contexts (Tailwind v4 does), which avoids the gray "dead zone" midpoints of sRGB gradients. Use `in oklch` for vivid rainbow-ish sweeps between distant hues and `in oklab` for clean two-color blends.

## Practical CSS

```css
:root {
  /* primitives */
  --hue: 35;
  --accent: oklch(0.68 0.19 var(--hue));
  --accent-hover: oklch(from var(--accent) calc(l - 0.06) c h);
  --accent-soft: oklch(from var(--accent) 0.94 calc(c * 0.25) h);
  --ink: oklch(0.22 0.02 var(--hue));          /* tinted near-black */
  --canvas: oklch(0.975 0.008 var(--hue));     /* tinted near-white */
}

/* gradient interpolation */
.hero { background: linear-gradient(in oklch longer hue, oklch(0.8 0.15 30), oklch(0.8 0.15 300)); }
.btn  { background: linear-gradient(in oklab, var(--accent), oklch(0.6 0.2 10)); }

/* mixing */
.border { border-color: color-mix(in oklab, var(--ink) 12%, transparent); }

/* P3 progressive enhancement */
.cta { background: oklch(0.65 0.2 30); }
@media (color-gamut: p3) { .cta { background: oklch(0.65 0.27 30); } }
```

Notes:
- Relative color syntax: `oklch(from var(--x) calc(l - 0.1) c h)`. Use `0.1`, not `10%`, inside `calc()`.
- Rule of thumb (Evil Martians): backgrounds with **L ≥ 0.87** have good contrast with black text.
- Browsers clip out-of-gamut colors, which can shift hue. Keep chroma within gamut for sRGB fallbacks, and lint with `stylelint-gamut`.
- Tailwind v4 ships its whole default palette in OKLCH, e.g. `--color-avocado-500: oklch(0.84 0.18 117.33)`.

## Other spaces worth knowing

| Space | Use |
|---|---|
| **sRGB / hex** | Delivery format, legacy. Never design ramps in it. |
| **HSL** | Fine for quick tweaks within a single hue; bad for multi-hue systems. |
| **CIELAB / LCH** | Print and color-management standard; blue→purple bend. |
| **CAM16 / HCT** | Google Material 3 uses HCT (CAM16 hue and chroma + CIELAB L* as "tone") for dynamic color. Excellent for algorithmic theming. |
| **Display-P3** | ~25% larger gamut than sRGB; most modern Apple and many Android screens. |
| **OKHSL / OKHSV** | Ottosson's perceptual versions of HSL/HSV, nice for color pickers. |

## Tools
- [oklch.com](https://oklch.com) (Evil Martians picker with gamut display)
- Huetone, Leonardo (Adobe; contrast-based ramp generation), Radix Colors, Tailwind v4 palette
- [apcacontrast.com](https://apcacontrast.com) for APCA contrast
- `culori` (JS library) for conversions, gamut mapping and interpolation in scripts
