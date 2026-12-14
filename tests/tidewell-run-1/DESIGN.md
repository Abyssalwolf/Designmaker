# DESIGN.md: Tidewell

## World
- **Subject / metaphor:** an app that tells UK sea and open-water swimmers when and where it's safe and good to swim. *The page is a chart with the tide on it*; the water level on the page is (sample) tide data, and the visitor moves it.
- **Feeling:** the honest, bracing knowledge you have at the water's edge at 7 a.m.: cold, bright, exact, and on your side.
- **Mode:** Persuade (landing page, waitlist).
- **Lenses:** Admiralty chart and tide-table conventions (technical-drawing / scientific-specimen family) × Dieter Rams honesty (the product's function, a tide-aware verdict, *is* the hero).

## Color
**Strategy:** material-true (Admiralty chart colours) with one hot accent.
**Proportions:** 55 deep-water paper / 25 shallow-water blue / 12 land buff / 6 ink / 2 magenta.

### Primitives (OKLCH)
```
--p-paper        oklch(0.975 0.008 225)   deep water on a chart (near-white, cool-tinted)
--p-paper-night  oklch(0.905 0.024 252)   hero "air" before sunrise / after sunset
--p-shallow      oklch(0.85 0.055 228)    shallow-water tint: the water, the log section
--p-shallow-3    oklch(0.70 0.075 236)    bottom of the water gradient
--p-buff         oklch(0.89 0.06 85)      chart land: header strip, waitlist
--p-ink          oklch(0.24 0.05 258)     chart navy-black
--p-ink-2        oklch(0.42 0.05 250)     muted ink on paper
--p-ink-under    oklch(0.43 0.11 240)     headline below the waterline
--p-buff-ink     oklch(0.40 0.05 70)      muted ink on land
--p-magenta      oklch(0.52 0.215 352)    Admiralty magenta (accent)
--p-magenta-hover oklch(0.47 0.195 351)
--p-on-magenta   oklch(0.985 0.008 359)
--p-drying       oklch(0.56 0.12 140)     drying-height green: "good" glyph
--p-float        oklch(0.60 0.16 48)      tow-float orange: "care" glyph
--p-night-buff   oklch(0.93 0.035 85)     text on the ink band
```
Magenta ramp from `scripts/ramp.py "oklch(0.52 0.22 352)" --name magenta --hue-shift -10` (anchor step 9 = `#bb0076`, white text Lc 84); the sea ramp from `ramp.py "oklch(0.55 0.08 240)" --hue-shift 15` informed the water tints.

### Roles
| Token | Value | Use |
|---|---|---|
| --canvas | paper | page, slips, inputs |
| --air | paper / paper-night | hero above the water; shifts at night |
| --water / --water-deep | shallow / shallow-3 | canvas water, log band |
| --land | buff | header, waitlist |
| --ink | ink | all text and rules |
| --ink-muted | ink-2 | secondary text on paper |
| --ink-under | ink-under | the submerged copy of the headline only |
| --line | ink @ 22% | dashed contour rules |
| --accent | magenta | CTA, tide cursor, focus ring, "illustrative" flags. Nothing else. |
| --on-accent | on-magenta | text on CTA |
| --good / --care / --miss | drying / float / magenta | verdict glyph, always with words and a distinct shape (circle / triangle / cross) |
| --danger | oklch(0.50 0.19 25) | form errors, water-quality alert value |

### Contrast verified (`scripts/contrast.py`)
| Pair | WCAG | APCA | Use |
|---|---|---|---|
| ink on paper | 15.36 | 98.4 | body |
| ink on shallow | 10.56 | 75.4 | body on water |
| ink on shallow-3 (deepest water) | 6.26 | 50.1 | small labels at the bottom of the hero (WCAG pass) |
| ink-muted on paper | 7.86 | 84.1 | secondary |
| ink-muted on paper-night | 6.36 | 70.6 | secondary at night |
| ink-under on shallow | 5.13 | 59.2 | submerged headline (display size) |
| on-magenta on magenta | 5.95 | -80.3 | CTA |
| magenta on paper | 5.80 | 73.7 | small flags |
| ink on buff | 11.83 | 81.9 | header, waitlist |
| buff-ink on buff | 6.68 | 70.0 | muted on land |
| night-buff on ink | 13.40 | -90.6 | stance band |
| danger on buff / paper | 4.76 / 6.18 | 59 / 76 | errors |
| drying / float glyph on paper | 4.14 / 3.91 | 66 / 63 | UI icons (≥ 3:1) |

## Typography
| Role | Family | Size | Weight | LH | Tracking | Features |
|---|---|---|---|---|---|---|
| display (h1) | Archivo, wdth 72 | clamp(3.4rem, 9.2vw, 10.5rem) | 860 | .86 | -0.035em | — |
| h2 | Archivo, wdth 72 | clamp(2.6rem, 5.4vw, 5.25rem) | 850 | .9 | -0.03em | balance |
| slip time | Archivo, wdth 66 | 64px (52 mobile) | 820 | 1 | -0.02em | tnum |
| verdict | Archivo, wdth 88 | 28px | 780 | 1.1 | -0.01em | — |
| legend name | Archivo, wdth 85 | 24px | 750 | 1.1 | -0.01em | — |
| body | Archivo, wdth 100 | 17px (lede 17–20) | 400 | 1.55 | 0 | pretty |
| small / labels | Archivo | 13–15px | 600–700 | 1.35 | 0 | tnum |
| gauge / tide marks | Archivo, wdth 70–75 | 11–13px | 600–700 | 1.1 | 0 | tnum |
| water names | Newsreader italic | 17–22px | 400 | — | — | Admiralty convention: water features in italic. Only for place names. |

Why: one variable grotesk gives tide-table figures, condensed harbour-sign display and plain body from a single family, with real width and weight extremes (400 vs 860; 17px vs 168px ≈ 10×). Loading: Google Fonts CSS2, `display=swap`, preconnect.

## Space and layout
- Scale: 4 8 12 16 24 32 48 64 96 128. Gutter clamp(20px, 4vw, 56px).
- Rhythm: tight inside the slip (7px row padding), generous between sections (128px desktop / 96px mobile).
- Hero: grid `1fr | 320–380px`, tide line spanning full width; content capped to 1640px on ultra-wide while the water stays full-bleed. Left tide gauge (metres above chart datum) is a real scale for the water.
- Sections are colour-blocked by "depth": paper (key) → water (log) → ink (stance) → land (waitlist). No card grids; the six readings are a chart key table.
- Breakpoints: 960 (stack), 560 (phone tweaks).

## Shape and depth
- Radii: 3px for printed slips, inputs and buttons; 2px for the tide knob and placeholders. No pills.
- Borders: 1.5px solid ink for printed things; 1px dashed ink @22% for contour rules.
- No shadows. Depth is the water: paper above, blue gradient below, dashed depth contours.
- Texture: the water surface line, a faint wash line, dashed contours. No grain or blobs.

## Motion
- Easing: `cubic-bezier(.16,1,.3,1)` for everything.
- Durations: UI 180 ms, state 260 ms, success flood 900 ms (clip-path from the bottom up, like water filling).
- Focal moment: the water level easing to the dragged time; a slow two-sine swell on the surface (±4.5 px).
- Everything else is still. No scroll reveals, no hover lifts.
- Reduced motion: no swell, level jumps straight to the target, smooth scroll off. Canvas paused when the hero is off-screen.

## Signature
**Delight thesis:** The visitor should feel *in control of the sea for a moment* because Tidewell is *the tide, the conditions and a verdict read for the hour you'll swim*, so the signature interaction is *dragging the tide through the day and watching the water rise over the headline while the verdict changes.*
- Implementation: native `<input type="range">` (0–1435 min, step 5) layered invisibly over an SVG tide curve; a canvas draws the water; the headline is duplicated (aria-hidden) and the two copies are clipped at the waterline (`--cut`). Opens at the visitor's local time.
- Fallbacks: keyboard arrows (range input); touch (`touch-action: pan-y` so vertical scrolling still works); reduced motion (static water); no JS (static water band via CSS gradient, default 08:40 readout in the HTML).
- On ≤960px the water maps to the area above the tide line, so high water still reaches the headline on a phone.

## Imagery and icons
- No photos, no phone mockups. The hero is the product's idea drawn live.
- Icons: custom 40px line symbols, 2px stroke, round caps, chart-like (magenta tidal diamond for Tide, thermometer, feathered current arrow, wave, jellyfish, water drop).
- Wordmark: magenta tidal diamond with a "T" + Archivo wdth 118 800.

## Voice
- Tone: plain, exact, a little dry, British. Times in 24 h, metres, °C.
- Banned: dive in, make waves, unlock, seamless, elevate, "your ocean companion", any invented number of swimmers.
- CTA verb: "Join the waitlist" (every time, same words).
- Safety copy is never cute: "A guide, not a lifeguard."

## Browser surfaces
`::selection` magenta / on-magenta; `caret-color` and `accent-color` magenta; `scrollbar-color` shallow-3 on paper; `:focus-visible` 3px magenta ring, 3px offset (ink ring around the magenta knob); link underline offset .2em; SVG favicon = magenta tidal diamond. Theme-color meta = paper.

## Taste rules (append-only)
- 2026-12-14: Magenta is for action and for "this is illustrative" only. Why: on a chart magenta means "important note"; spreading it dilutes the CTA.
- 2026-12-14: No lifeguard-flag red/yellow anywhere. Why: implies supervision the app can't provide (direction C rejected on safety grounds).
- 2026-12-14: Every sample number sits next to the words "Example" or "illustrative". Why: safety-adjacent product; a sample must never read as a forecast.
