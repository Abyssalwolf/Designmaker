# Building palettes, scales, and color tokens

> Turn a few chosen colors into a complete, role-based system that works across states, themes and components.

## 1. Roles, not swatches

A palette is a set of **jobs**, not a bag of pretty colors. Every UI needs:

| Role | Examples |
|---|---|
| Canvas | page background, app background |
| Surfaces | raised (cards, popovers), sunken (inputs, wells), overlay (modals) |
| Ink | primary text, secondary text, tertiary/disabled, inverse text |
| Lines | subtle separators, interactive borders, strong borders |
| Accent / action | primary button, links, selection, focus ring, on-accent text |
| Semantic | success, warning, danger, info (each with bg / border / text variants) |
| Data | categorical series, sequential and diverging scales |
| Atmosphere | brand fields, illustration, gradients, texture: the *world* colors |

The **atmosphere** role is what AI palettes lack. Functional roles make a UI work; atmosphere makes it *this* brand.

## 2. The 12-step scale (Radix model)

Radix Colors defines a scale where each step has a job. It's the clearest public model for UI ramps:

| Step | Job |
|---|---|
| 1 | App background |
| 2 | Subtle background (cards, sidebars, striped rows) |
| 3 | UI element background |
| 4 | Hovered UI element background |
| 5 | Active / selected UI element background |
| 6 | Subtle borders and separators (non-interactive) |
| 7 | UI element border, focus rings |
| 8 | Hovered UI element border, stronger borders |
| 9 | Solid backgrounds: the purest, highest-chroma step (buttons, badges) |
| 10 | Hovered solid background |
| 11 | Low-contrast text (≈ Lc 60 on step 2) |
| 12 | High-contrast text (≈ Lc 90 on step 2) |

Design each scale twice: once for light, once for dark (not inverted). Use a matching tinted gray scale (Radix pairs Mauve with purples, Sage with greens, Olive with limes, Sand with yellows, Slate with blues). **Neutrals tinted toward the accent hue make the whole UI feel related.**

## 3. Generating a ramp in OKLCH

Recipe for a 10–12 step ramp from one chosen brand color:
1. Fix your **anchor** (the brand color) at its natural L, usually step 9 (L ≈ 0.55–0.7).
2. Spread **L** from ~0.98 (step 1) to ~0.20 (step 12). Use smaller steps near white, where the eye is sensitive to tint differences, and larger in the middle.
3. Shape **C** as an arch: low near white (0.01–0.03), peak at the anchor, falling toward dark (but not to 0, or the darks go gray and lifeless).
4. **Hue-shift** 5–25° across the ramp (see fundamentals §7): warmer/yellower in tints for warm hues, cooler/bluer in shades.
5. Check gamut; clamp C where needed.
6. Verify text steps (11, 12) against backgrounds (1, 2) for contrast.

```js
// sketch with culori
import { formatCss, clampChroma } from 'culori';
const L = [0.985,0.96,0.93,0.89,0.84,0.78,0.70,0.62,0.58,0.53,0.45,0.25]; // steps 1–12
const C_PEAK = 0.17;   // chroma at the anchor
const ANCHOR = 8;      // index of step 9 (0-based)
const H_TINT = 50;     // hue at the lightest step
const H_SHADE = 30;    // hue at the darkest step (hue shift of −20°)

const ramp = L.map((l, i) => {
  const t = i / (L.length - 1);
  // chroma arch: rises to the anchor, then falls to ~45% of peak at the darkest step
  const c = i <= ANCHOR
    ? C_PEAK * Math.sin((Math.PI / 2) * ((i + 1) / (ANCHOR + 1)))
    : C_PEAK * (1 - 0.55 * ((i - ANCHOR) / (L.length - 1 - ANCHOR)));
  const h = H_TINT + (H_SHADE - H_TINT) * t;
  return formatCss(clampChroma({ mode: 'oklch', l, c, h }, 'oklch'));
});
```
(Tune by eye. Generated ramps are a starting point; designers always hand-adjust a few steps.)

Tools: Radix custom palette generator, Adobe Leonardo (contrast-targeted ramps), Huetone, Tailwind v4 palette as reference values.

## 4. Neutrals that aren't boring

- **Never pure gray.** Tint neutrals toward the brand hue (C 0.005–0.02) or toward a deliberate temperature.
- **Never pure black/white for large areas.** Near-black `oklch(0.18–0.24 0.01–0.03 H)`, near-white `oklch(0.97–0.99 0.005–0.015 H)`.
- **Colored "neutrals"**: a world can use a strongly colored canvas (deep forest green, ink-blue, oxblood, butter yellow) as its neutral. This is one of the fastest ways to escape the white/black/cream trio of AI design.
- **Secondary text on colored surfaces**: derive it from the surface hue (same H, lower C, ΔL for contrast), never a generic gray.

## 5. Semantic colors

- Keep conventions (red = danger, green = success, amber = warning, blue = info), but **tune them to the world**. A warm, earthy brand gets a terracotta-ish danger and an olive success. Don't paste Tailwind's red-500 into a pastel world.
- Each semantic needs: subtle bg, border, solid, text-on-subtle, text-on-solid.
- Equalize semantic colors in L so none shouts louder than intended; pair them with icons for CVD.
- If the brand accent *is* red or green, move danger/success away from it in hue or L so a primary button doesn't look like an error.

## 6. Dark mode (designed, not inverted)

- **Surfaces get lighter as they elevate** (in light mode, shadows show elevation; in dark mode, lightness does). E.g. canvas L 0.16 → card 0.20 → popover 0.24.
- **Avoid pure black canvas** for reading UIs (halation, smearing on OLED scroll). L ≈ 0.14–0.20 tinted. True black is OK for cinematic, image-led, or OLED-art pages.
- **Reduce chroma for large fields**, keep or slightly raise chroma for small accents (Hunt + Helmholtz–Kohlrausch: saturated colors glow on dark).
- **Text**: near-white at L 0.92–0.96, not 1.0. Secondary at L ~0.70–0.75.
- **Re-pick the accent.** The light-mode accent is often too dark or too saturated on dark backgrounds. Usually raise L by 0.05–0.15.
- **Shadows barely work on dark.** Use borders (`oklch(1 0 0 / 0.08)`), lightness elevation, or inner highlights (`inset 0 1px 0 oklch(1 0 0 / .06)`).
- **Images**: consider dimming slightly (`filter: brightness(.9)`) to avoid glare.
- Choose the default theme from the **use scene** (who, where, what light), not from the product category.

## 7. Data visualization color

- **Categorical**: equal L and C, distinct H (OKLCH makes this easy); ≤ 6–8 categories; CVD-check; direct labels.
- **Sequential**: single hue (or hue-shifted) ramp, monotonic L. Viridis, cividis and similar are perceptually uniform and CVD-safe.
- **Diverging**: two hues meeting at a neutral midpoint of equal L at both ends (blue ↔ neutral ↔ orange is CVD-safer than red ↔ green).
- Highlight-and-mute: gray everything, color the one series that matters. This is the most effective dataviz color technique.

## 8. Token architecture

```css
/* 1. primitives: raw values, never used directly in components */
:root {
  --moss-1: oklch(0.985 0.01 120); /* … */ --moss-12: oklch(0.25 0.05 165);
  --clay-9: oklch(0.64 0.16 42);
  --sand-1: oklch(0.985 0.006 85); /* … */ --sand-12: oklch(0.22 0.015 70);
}
/* 2. semantic roles: what components use */
:root {
  --canvas: var(--sand-1);
  --surface: var(--sand-2);
  --ink: var(--sand-12);
  --ink-muted: var(--sand-11);
  --line: var(--sand-6);
  --accent: var(--clay-9);
  --on-accent: oklch(0.99 0.01 60);
  --focus: var(--clay-8);
  --atmosphere: var(--moss-9);
}
/* 3. theme = remap roles, not components */
[data-theme="dark"] { --canvas: var(--sand-dark-1); /* … */ }
```

Components use **only** semantic roles. A theme change remaps roles. W3C Design Tokens (DTCG) JSON is the interchange format if tokens need to flow to Figma or native.

## 9. Palette QA

- [ ] Every color has a role or a stated atmospheric purpose
- [ ] One color clearly dominates; the accent is rare
- [ ] Grayscale: hierarchy holds
- [ ] All text pairs pass contrast in all states and both themes
- [ ] CVD simulation: status and data readable
- [ ] Neutrals tinted; no pure `#000`/`#fff` for large areas
- [ ] Ramps hue-shift and arch chroma; no neon tints
- [ ] Dark theme designed separately
- [ ] Palette doesn't match one of the five slop looks
