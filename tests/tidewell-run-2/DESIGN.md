# DESIGN.md: Tidewell

## World
- Subject / metaphor: an app that reads the sea for swimmers. The page is **a nautical chart of one fictional cove that knows the hour**: land buff, shallows blue, the intertidal zone green, hazards magenta, depths in sloping figures, and a tide you can move.
- Feeling (one sentence): the minute on the steps reading the water before you get in: cold, bright, clear-headed.
- Mode(s) by surface: landing page = Persuade.
- Lens(es): technical drawing / chart (working conventions, not costume) × Dieter Rams honesty (the function is the aesthetic; every mark means something).

## Color
Strategy: **material-true** (the chart's own ink set). Light theme only, because charts are read on paper in daylight and the scene of use is early morning outdoors on a phone (no dark theme designed; one dark "ink field" section is a deliberate loud beat, not a theme).
Proportions: paper + shoal water ≈ 70 / land buff + drying green ≈ 18 / ink ≈ 10 / magenta ≤ 2 (hazards only).

### Primitives (OKLCH)
Generated with `scripts/ramp.py`, then hand-picked:
```css
--paper:      oklch(0.975 0.008 220);  /* deep water, the chart paper */
--paper-2:    oklch(0.95 0.018 222);   /* 5–10 m tint */
--shoal-1:    oklch(0.915 0.032 224);  /* 2–5 m tint */
--shoal-2:    oklch(0.875 0.048 226);  /* 0–2 m tint */
--land:       oklch(0.88 0.07 88);     /* land buff */
--land-2:     oklch(0.84 0.075 84);    /* land shade (hills) */
--drying:     oklch(0.80 0.06 135);    /* exposed intertidal */
--ink:        oklch(0.27 0.045 250);   /* chart black-navy: text, linework */
--ink-2:      oklch(0.45 0.05 245);    /* secondary text */
--chart-blue: oklch(0.45 0.10 250);    /* action (buttons, links, waterline) */
--chart-blue-hover: oklch(0.40 0.10 249);
--line:       oklch(0.70 0.05 240);    /* hairlines, decorative only */
--line-strong:oklch(0.55 0.06 242);    /* interactive borders (3:1+) */
--magenta:    oklch(0.55 0.24 345);    /* hazard marks */
--magenta-ink:oklch(0.50 0.22 345);    /* hazard text */
--buoy:       oklch(0.86 0.16 95);     /* special-mark yellow, tiny, canvas only */
```

### Roles
| Token | Light | Use |
|---|---|---|
| --canvas | --paper | page background |
| --surface | oklch(0.99 0.004 220) | panels over the chart (the printed table) |
| --ink | --ink | text, linework |
| --ink-muted | --ink-2 | secondary text (on paper/shoal only; not paragraphs on land) |
| --line | --line / --line-strong | decorative rules / input and control borders |
| --accent | --chart-blue | primary action, focus, links, the waterline |
| --on-accent | --paper | text on accent |
| --hazard | --magenta / --magenta-ink | jellyfish, water quality, tidal diamond. Never decorative, never the CTA |
| --success / --warning / --danger | form only: success = --chart-blue text + check glyph; error = --magenta-ink text + icon + message | |
| --atmosphere-* | land, drying, shoal-1/2, paper-2 | the chart itself |
| --field-ink | --ink as a full-bleed field | the "Your call" section |
| --on-field | oklch(0.95 0.015 220) / muted oklch(0.85 0.03 230) | text on the ink field |

Contrast verified (`python scripts/contrast.py`):
| Pair | WCAG | APCA | Verdict |
|---|---|---|---|
| ink on paper | 14.02 | 97.0 | ships |
| ink-2 on paper | 6.89 | 80.8 | ships (body ok) |
| ink on land | 10.48 | 78.7 | ships |
| ink-2 on land | 5.15 | 62.4 | short secondary only (exception recorded) |
| ink on shoal-2 | 10.92 | 81.1 | ships |
| ink on drying | 8.21 | 65.3 | short labels only, no paragraphs on drying green |
| paper on chart-blue (button) | 6.92 | -85.0 | ships |
| magenta-ink on paper | 6.32 | 76.1 | ships |
| paper on magenta | 5.17 | -75.1 | ships |
| on-field on ink | 13.05 | -94.0 | ships |
| on-field muted oklch(0.85 0.03 230) on ink | see REPORT | | raised from 0.78 because 0.78 was Lc 60.7 (dark bg: trust APCA) |
| line on paper | 2.47 | 46.7 | decorative hairlines only; interactive borders use --line-strong |

## Typography
| Role | Family | Size (clamp) | Weight | Line height | Tracking | Features |
|---|---|---|---|---|---|---|
| display | Instrument Sans, wdth 75 | clamp(3.1rem, 0.9rem + 7vw, 8.75rem) | 700 | 0.88 | -0.025em | balance |
| h2 | Instrument Sans, wdth 75 | clamp(2.4rem, 1rem + 4.4vw, 5.5rem) | 700 | 0.92 | -0.02em | balance |
| h3 | Instrument Sans, wdth 100 | 1.375rem | 600 | 1.2 | -0.005em | |
| body | Instrument Sans, wdth 100 | 1.0625rem (17px) | 400 | 1.55 | 0 | pretty |
| small / label | Instrument Sans, wdth 87 | 0.875rem / 0.8125rem | 500–600 | 1.4 | +0.01em | sentence case, never caps-tracked eyebrows |
| reading / water names | Literata Italic | 1.125–3.25rem | 400–600 | 1 | -0.01em | tnum, lnum, opsz auto |
| soundings (canvas) | Literata Italic | 12–15px | 400 | | | integer + subscript decimal, chart style |

Why: Admiralty charts set land names upright and **hydrographic names and depths in sloping type**. Tidewell copies that split as a rule: anything about the water (place names of water, readings, depths, times on the chart) is Literata Italic; everything else is Instrument Sans. Instrument Sans's width axis gives the condensed chart-title voice and the normal-width reading voice from one family. Rejected: Archivo + Newsreader (the skill's own maritime starter, i.e. the next default), Inter/DM Sans (slop).
Loading: Google Fonts CSS2, `display=swap`, only the axes used (Instrument Sans wdth 75–100, wght 400–700; Literata italic opsz 7–72, wght 400–600), preconnect.

## Space and layout
Scale: 4 8 12 16 24 32 48 64 96 128 192
Rhythm rules: inside a group 8–16; between groups 32–48; between sections 128–192 (96 on phones). More space above a heading than below.
Grid: 12 columns, gutter 24, page margin clamp(20px, 5vw, 80px), max content 1440 (the chart bleeds on ultra-wide; text caps at 1440).
Breakpoints: 700 (chart re-orients: land on top in portrait), 1100 (hero panel docks over the chart).

## Shape and depth
Radii by role: 2px (panels, table, inputs, buttons: printed-plate corners), 50% only for true circles (buoys, markers). No pills.
Borders: 1px --line for decorative rules, 1.5px --ink for panel frames (the chart's neat line), 1px --line-strong for inputs.
Shadows: one tinted layered shadow for the panel that floats over the chart: `0 1px 0 oklch(0.27 0.045 250 / .12), 0 18px 40px -18px oklch(0.27 0.045 250 / .35)`. Nothing else has shadows.
Texture / grain / light: SVG fractal-noise paper grain at 5% multiply over the chart; no gradients except the depth tints, which are real data bands.

## Motion
Easing family: tide = sine in-out `cubic-bezier(0.37, 0, 0.63, 1)`; UI = ease-out `cubic-bezier(0.16, 1, 0.3, 1)`.
Durations: UI 120–240 ms; panel number changes are instant (they update continuously while dragging); focal load moment 1600 ms.
Focal moment: on load the tide floods in from low water to the visitor's current local hour (the chart starts "now").
Scroll behavior: native scroll. No scroll reveals, no fade-ups.
Autoplay: "Run the day" plays 24 h in 24 s, pause control always visible, stops when the hero is off-screen or the tab hidden.
Reduced-motion policy: no load flood, no autoplay; the rail still updates the chart instantly (meaning preserved, movement removed); waterline dash animation off.

## Signature
Delight thesis: The visitor should feel **the cove change under their hand** because Tidewell is **a chart that knows the hour**, so the signature interaction is **scrubbing the tide: the drying line crawls across the chart, streams turn, hazards appear when they were reported, and every reading updates**.
Implementation: Canvas 2D. Height field (metres above chart datum) built once per resize at a 3 px grid; per tide change the fill is classified (land / drying / depth bands) into ImageData, the waterline is traced with marching squares at the tide level, stream arrows (flood feathered, ebb plain) and hazard marks are drawn on top. Static layers (coastline, isobaths, soundings, labels) cached.
Fallbacks: no JS → static CSS chart background, readings and hourly table are real HTML pre-filled for 07:00; keyboard → the rail is a native `input[type=range]` (arrows step 5 min, PgUp/PgDn 1 h) with `aria-valuetext`; touch → rail only (chart drag uses `touch-action: pan-y` so it never traps scroll); reduced motion → no flood/autoplay; low-end → grid step grows to 4–5 px on small screens.
Collisions: soundings and labels skip exclusion rects measured from the headline, the panel and the rail.

## Imagery and icons
Photo direction: none (no stock). All imagery is the chart, drawn.
Illustration style: chart linework, 1–1.5 px ink, Literata italic labels.
Icon set: custom chart symbols (tidal diamond, flood/ebb arrows, jellyfish mark, water-quality notice, buoy, thermometer tick, wave), 1.5 px stroke, drawn as inline SVG and canvas paths.

## Voice
Tone: a careful swimmer who knows the water, talking to another swimmer on the steps. Short, concrete, British English.
Banned words: unlock, dive into, make a splash, seamless, ultimate, safe (as a verdict), guaranteed, "swim smarter".
CTA verbs: "Join the waitlist"; secondary "Run the day", "Pause".
Honesty: every simulated number sits next to "Illustrative"; the spot is fictional ("Example Cove"); "Not for navigation" on the chart.

## Browser surfaces
Selection: shoal-2 background, ink text. Caret + accent-color: chart blue. Scrollbar: line-strong on paper. Focus ring: 2px chart blue + 2px paper offset (two-tone, works on every chart color). Links: underline offset .2em, thickness .07em. Favicon: inline SVG tidal diamond, half full. `theme-color` paper.

## Taste rules (append-only)
- 2026-12-14: Magenta means "pay attention" and nothing else. Why: chart convention; if the CTA or decoration uses it, hazards stop reading as hazards.
- 2026-12-14: No verdict words ("safe", "go", green ticks). Why: safety constraint; conditions are information, not permission.
- 2026-12-14: Italic = water. Why: chart convention; it must stay a system, never a headline accent.
