# Tidewell: directions

World (from BRIEF.md): Admiralty charts, printed tide tables, the tide curve, lifeguard flags, tow floats, the club-hut thermometer chalkboard, bathing-water notices, jellyfish on the tideline, changing robes and flasks on shingle, the Shipping Forecast.
Feeling: *the honest, bracing knowledge you have at the water's edge at 7 a.m.*

Five directions from most probable to strangest. All colours OKLCH.

---

## A. "Ocean Calm" (THE SLOP ZONE)

**Concept:** the swimming app as a wellness app. **Metaphor:** "find your flow".
- **Palette (category default):** white canvas 70%, teal→ocean-blue gradient 20% `oklch(0.75 0.12 195)` → `oklch(0.5 0.15 250)`, navy ink `oklch(0.3 0.06 255)`, aqua accent `oklch(0.85 0.1 190)`, coral CTA `oklch(0.7 0.15 30)`.
- **Type:** Poppins 600 headings, Inter body. Reason: none; it's the average.
- **Layout:** centred hero with a floating iPhone mockup, pill badge, logo strip, 3 icon cards, alternating screenshots, testimonials, CTA band.
```
+--------------------------------------------------+
|  ~ tidewell          Features  About  [Join]     |
|              ( * Coming soon to the UK )         |
|          Dive into safer, happier swims          |
|     Your all-in-one companion for open water     |
|           [ Join the waitlist  -> ]              |
|                  .----------.                    |
|   ~~~~~ blob ~~~ |  phone   | ~~~~ blob ~~~~     |
|~~~~~~~~~~~~~~~~~~ wave svg divider ~~~~~~~~~~~~~~|
+--------------------------------------------------+
```
- **Signature:** none (looping wave divider).
- **Motion:** fade-up every section, hover-lift cards.
- **Why it's slop:** every swim/surf/weather app could ship it unchanged. Fails the swap test entirely. Rejected by definition.

---

## B. "Chart Datum" (borrowed from another field: Admiralty charts and tide tables) — PICKED

**Concept:** the landing page is a nautical chart with the tide drawn on it, and you can move the tide. **Metaphor:** *the page is the water; the water level is real (sample) data.*
- **Palette strategy:** material-true (actual Admiralty chart colours) with one hot accent; 55 / 25 / 12 / 6 / 2.
  - `--deep` deep-water near-white `oklch(0.975 0.008 225)`: main canvas (55%)
  - `--shallow` shallow-water chart blue `oklch(0.85 0.055 228)`: the tide water, bands (25%)
  - `--land` chart buff `oklch(0.89 0.06 85)`: the "land" strip at the top and the waitlist panel (12%)
  - `--ink` chart navy-black `oklch(0.24 0.05 258)`: text, contours (6%)
  - `--magenta` Admiralty magenta `oklch(0.52 0.22 352)`: CTA, tide handle, focus only (2%)
  - `--drying` drying-height green `oklch(0.78 0.07 135)`: intertidal band, "good" state glyph (support)
- **Type:** *Archivo* variable (width 62–125, weight 100–900) for display, UI and every number: grotesk tide-table figures and condensed harbour-sign caps from one family with real width/weight extremes; tabular numerals. *Newsreader* italic only for names of water features on the chart (Admiralty convention: water features are labelled in italic). Not used as an accent word in headlines.
- **Layout:** a buff land strip on top, then a full-bleed chart where the water fills the lower viewport and rises over the bottom of the headline at high water; below the fold a chart "key" instead of cards, a logbook table, and a waitlist panel on land.
```
+--------------------------------------------------+
| TIDEWELL                  UK first · [Join list] |  <- land (buff)
|..................................................|
|  IS IT A                      | 08:40  Rising    |
|  GOOD DAY                     | Water 11.8 °C    |
|  TO SWIM?                     | Waves 0.4 m  ... |
|~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~| VERDICT: Good    |  <- waterline at tide height
|  ~ ~ (underwater type) ~ ~    +------------------|
|   - - - 5m contour - - - -        Example beach  |
|  0h ----/\-------\/------/\--------- 24h  [o]    |  <- drag the tide
+--------------------------------------------------+
```
- **Signature:** *Drag the tide.* A day-long tide curve across the bottom of the hero; drag (or arrow-key) through the day and the water on the page rises and falls over the headline, while the readout (height, rising/falling, current, temperature, waves, jellyfish, water quality, daylight) and the verdict change with it. Opens at the visitor's real local time.
- **Motion thesis:** only the water moves. A slow surface swell on the waterline, the level eases to the dragged time (cubic-bezier(.16,1,.3,1)); everything else is still, like a printed chart.
- **Risk / cost:** low (SVG + small canvas, no WebGL, < 20 KB JS). Main risk: sample data mistaken for a real forecast → labelled "Example beach · illustrative data, not a forecast" in the readout itself. Buff + navy must not drift toward Tasteful Cream: buff is a saturated chart yellow, never a canvas, and there is no serif display or terracotta.

---

## C. "Red Over Yellow" (industry-adjacent, bold: lifeguard flags)

**Concept:** the page as the beach's flag system. **Metaphor:** "swim between the flags".
- **Palette strategy:** confrontation, ~50/50 field split.
  - flag red `oklch(0.56 0.21 27)` (45%), flag yellow `oklch(0.88 0.17 95)` (45%), shingle grey `oklch(0.62 0.01 80)`, ink `oklch(0.2 0.02 60)`, chequer white `oklch(0.98 0.005 95)`.
- **Type:** *Anton*-class condensed poster sans for flag-height headlines + *Public Sans* body (signage plainness).
- **Layout:** the viewport split diagonally red/yellow like the flag; content travels down the pole.
```
+--------------------------------------------------+
|######## RED ########|                            |
|#####################|  SWIM                      |
|######## (flag) #####|  BETWEEN                   |
|/////// YELLOW //////|  THE DATA.                 |
|/////////////////////|  [ Join the waitlist ]     |
|        |  pole      |                            |
+--------------------------------------------------+
```
- **Signature:** a giant canvas cloth flag that flutters with the sample wind speed and changes flag as conditions change.
- **Motion thesis:** cloth physics; wind drives everything.
- **Risk:** **safety semantics.** Real beach flags mean lifeguard supervision; using them as an app's verdict implies supervision Tidewell can't give, and red/yellow sits close to RNLI's identity. Confrontation red/yellow is also fatiguing on a long page.

---

## D. "Waterline" (award-winner lens: immersive camera, Igloo-style)

**Concept:** you are standing waist-deep; the screen is split by a live water surface. **Metaphor:** "the descent".
- **Palette strategy:** analogous glow by depth: air `oklch(0.93 0.02 220)` → surface `oklch(0.7 0.08 200)` → 5 m `oklch(0.45 0.08 215)` → 15 m `oklch(0.25 0.05 240)`, tow-float orange accent `oklch(0.72 0.19 50)`.
- **Type:** *Bricolage Grotesque*-class display that refracts below the surface (WebGL), *Atkinson Hyperlegible* body for wet-finger reading.
- **Layout:** fixed half-submerged camera; scrolling lowers you, the temperature readout drops, sections are depths.
```
+--------------------------------------------------+
|   air                          12:00  14 °C air  |
|        Tidewell                                  |
|~~~~~~~~~~~~~ WebGL water surface ~~~~~~~~~~~~~~~~|
|   (refracted type)              11.8 °C  -0.5 m  |
|        tide · current · waves                    |
|                                     [ orange ]   |
+--------------------------------------------------+
```
- **Signature:** the WebGL refracting waterline that you scroll down through.
- **Motion thesis:** scroll = depth; everything bends below the line.
- **Risk:** heavy (WebGL, refraction shader, scroll-jacked camera), weaker on low-end phones, and "immersive ocean" sits nearer the surf-brand default. Says "the sea is beautiful" more than "here's what the sea is doing".

---

## E. "Fisher, German Bight" (wildcard: Shipping Forecast × Paula Scher kinetic type)

**Concept:** conditions read out as a calm, rhythmic broadcast in enormous type. **Metaphor:** "the forecast at 00:48".
- **Palette strategy:** monochrome + jewel: night-radio blue-black `oklch(0.2 0.03 260)` 90%, dial-glow amber `oklch(0.8 0.13 75)` 8%, paper `oklch(0.95 0.01 90)` 2%.
- **Type:** wide grotesk at 14vw for sea-area names, small serif for the readout.
- **Layout:** one sentence at a time, full screen, scroll advances the broadcast.
```
+--------------------------------------------------+
|                                                  |
|   EXAMPLE BAY.                                   |
|   SOUTH-WESTERLY 3.                              |
|   SEA 11 DEGREES. RISING.                        |
|   GOOD.                       ( ) sound off      |
+--------------------------------------------------+
```
- **Signature:** kinetic broadcast with opt-in generated sea sound.
- **Risk:** leans on BBC cultural property; dark radio-night lands near Terminal Noir; hard to scan for the practical swimmer.

---

## Ranking and pick

**Ranking by fit to the world** (practical, exact, honest, UK coastal vernacular, safety-adjacent):
1. **B Chart Datum**: the chart and tide table *are* the swimmer's existing tools; the signature is the product's core idea made playable; cheap and robust.
2. **D Waterline**: strong feeling, but heavier and more "beautiful sea" than "useful sea".
3. **C Red Over Yellow**: bold and very British-beach, but see safety risk.
4. E Fisher, German Bight: memorable, least usable, borrows a broadcaster's identity.
5. A Ocean Calm: slop zone, excluded.

**How the pick was made (no human available).** The skill's method says: rank by fit, then roll among the top three. I rolled (Python `random`, seed 1797240448) and it landed on **C**. On writing C out fully, it breaks a hard brief constraint: using lifeguard flags as an app verdict implies lifeguard supervision, which is misleading on a safety product, and the brief says a safety product must not be cute or confusing about danger. So C was **disqualified** and I re-rolled between B and D (seed + 1): **B, Chart Datum.** (In hindsight C shouldn't have been in the top three; I'd vet constraints before rolling.)

**Rejected, so later passes don't drift back:**
- A: wave dividers, teal gradients, phone mockups, icon cards, "dive in" copy.
- C: flag colours or flag symbols as verdicts. No red/yellow pairing anywhere.
- D: WebGL refraction, scroll-jacked descent. (B keeps only a light echo: type under the water line is tinted, not refracted.)
- E: broadcast cadence as the main voice; dark night theme. (One line of forecast-style shorthand is allowed in the readout, nothing more.)
