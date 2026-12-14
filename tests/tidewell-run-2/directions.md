# Tidewell: directions

Five directions, from most expected to strangest. No human was available, so the pick follows the skill's no-human procedure (disqualify → rank → roll → record), recorded at the bottom.

Hard constraints every card is checked against (from BRIEF.md): **S** never imply guaranteed safety or a watcher (no lifeguard flags, no go/no-go verdict); **H** no invented proof, simulated readings labeled "Illustrative" and tied only to a fictional spot; **A** WCAG 2.2 AA, keyboard/touch/reduced-motion paths; **T** static, no build, no WebGL required.

---

## 1. "Ocean Calm" (the slop zone)
- **Concept / metaphor:** a calm wellness app. The sea as a mood.
- **Palette (gradient wash):** white `oklch(0.99 0 0)` 60%, teal `oklch(0.70 0.12 195)` → blue `oklch(0.55 0.15 250)` gradient 30%, navy ink `oklch(0.25 0.05 255)`, aqua accent `oklch(0.85 0.12 190)`.
- **Type:** Fraunces display + Inter body. Chosen because "it's what calm apps use", which is the problem.
- **Layout:** centered headline, pill CTA, angled phone mockup, wave SVG divider; then 3 icon cards (Tides / Temperature / Alerts), alternating screenshot rows, testimonials, FAQ.
```
+--------------------------------------------------+
|  logo                         Features  Join     |
|        ( Now in beta for UK swimmers )           |
|           Swim smarter. Swim safer.              |
|        [ Join the waitlist ]   [ Learn more ]    |
|                  [ phone mockup ]                |
|~~~~~~~~~~~~~~~~~~ wave svg ~~~~~~~~~~~~~~~~~~~~~~|
```
- **Signature:** none (a looping wave).
- **Motion:** fade-up on every section; wave loop.
- **Strains:** H (the "trusted by thousands" strip it invites), S ("swim safer").
- **Verdict:** the slop zone. Written down so it can be refused on every axis.

---

## 2. "Harbour Gauge" (industry-adjacent, bold)
- **Concept / metaphor:** the painted tide-gauge board on a harbour wall, the oldest way coastal people read the sea. The page is the wall; the sea rises up it.
- **Palette (material-true, split by the waterline):** wall concrete `oklch(0.86 0.012 160)` 45% (above the line), North-Sea water `oklch(0.42 0.06 195)` 40% (below), gauge black `oklch(0.20 0.02 230)` ink, gauge-paint white `oklch(0.97 0.008 100)`, tow-float orange `oklch(0.70 0.19 45)` ≤ 4% (the CTA only), weed green `oklch(0.55 0.08 140)` texture on the low numbers.
- **Type:** Big Shoulders Stencil Display for gauge numerals and headline (painted-stencil marks), Atkinson Hyperlegible Next for body and Atkinson Hyperlegible Mono for readings (legible on a wet phone at dawn).
- **Layout:** a giant vertical gauge on the right edge, headline on the wall, the water as a full-width field that covers the lower part of the viewport.
```
+--------------------------------------------------+
| TIDEWELL                                  |=5=|  |
|                                           |   |  |
|  Read the water                           |=4=|  |
|  before you get in.                       |   |  |
|  [ Join the waitlist ]                    |=3=|  |
|~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~|=2=|~~|
|  water  11.4°  waves 0.4 m  (illustrative)|   |  |
```
- **Signature:** drag the waterline up and down the wall; the sea floods over the headline and the gauge, readings update.
- **Motion:** slow sinusoidal water level, surface wobble; nothing else moves.
- **Strains:** none outright. Risk: dragging a single "height" undersells everything else the app reads (temperature, jellyfish, quality).

---

## 3. "Pocket Tide Table" (borrowed from another field: print ephemera / timetables)
- **Concept / metaphor:** the yellow-covered tide-table booklet sold in every harbour shop, made into a page that reads like a timetable.
- **Palette (committed colour field + ink):** booklet-cover yellow `oklch(0.88 0.15 95)` 55%, timetable paper `oklch(0.97 0.01 95)` 30%, ink navy `oklch(0.27 0.06 255)`, spring-tide red `oklch(0.58 0.20 28)` ≤ 5%, rule grey-blue `oklch(0.75 0.03 240)`.
- **Type:** Overpass (signage/timetable lineage) display, Public Sans body, IBM Plex Mono for times.
- **Layout:** a month grid of days, each cell a tiny tide curve; dense columns; a big cover-style title block.
```
+--------------------------------------------------+
| TIDEWELL  tide tables for swimmers        DEC    |
|--------------------------------------------------|
| Mo  01  ∿ 06:12 4.1  12:30 1.2 ...               |
| Tu  02  ∿ 06:58 4.3  13:14 1.0 ...               |
| [ Join the waitlist ]                            |
```
- **Signature:** hover/tap any day to "open" its swim window, the tide curve redrawing with temperature and alerts.
- **Motion:** page-turn and line-draw; almost static otherwise.
- **Strains:** H mildly (a month of plausible numbers looks like a real table; must be fictional). Risk of Broadsheet density; low first-second playability.

---

## 4. "Admiralty Chart" (award-winner lens: data-as-landscape, via the technical-drawing lens)
- **Concept / metaphor:** a nautical chart of one fictional cove, living. On real Admiralty charts land is buff, shallow water blue, the intertidal zone green, hazards magenta, depths in sloping figures. Tidewell is a chart that knows the hour.
- **Palette (material-true: the chart's own ink set):** deep-water paper `oklch(0.975 0.008 220)` 50%, shallow-water tint `oklch(0.89 0.04 225)` 20%, land buff `oklch(0.88 0.07 88)` 12%, drying green `oklch(0.80 0.06 135)` 6%, chart ink `oklch(0.27 0.04 250)` for text and linework, magenta `oklch(0.55 0.24 345)` ≤ 3% and only for hazards (jellyfish, water quality).
- **Type:** Instrument Sans (variable width) for display, condensed and heavy like chart title blocks, and for body; Literata Italic for every water name and every reading, because charts set hydrographic names and soundings in sloping type. The italic is a system, never a headline accent.
- **Layout:** the first viewport *is* the chart: full-bleed canvas of contours, a tidal-stream table docked like the chart's tidal-diamond table, the headline set as the chart title.
```
+--------------------------------------------------+
| Tidewell                         [ Join waitlist ]|
|  .-~~~-.    ___ contours ___         +----------+ |
| ( LAND  )  /  5  /  10 /             | ◇A table | |
|  `-._.-'  /  ~~~~ drying ~~~ ->>      | HW-2 ... | |
|  Know the water                       | now ▶    | |
|  before you get in.                   +----------+ |
| [HW-6 ======●================ HW+6] drag the tide |
```
- **Signature:** scrub the tide. Drag the time rail (or the chart) and the cove floods and drains: the drying line moves across the chart, tidal-stream arrows turn and lengthen, the swim route opens and closes, the tidal-stream table highlights the hour, all readings (illustrative) update.
- **Motion:** tide-paced: sine easing, no bounce; one load moment where the tide flows in from low water to "now".
- **Strains:** Broadsheet/Blueprint costume risk (must be a *chart*, with chart logic, not hairlines for flavour); the starter maritime pairing (Archivo + Newsreader) is the next default, so avoid it. Charts imply navigational authority, so the page must say "Illustrative chart. Not for navigation."

---

## 5. "Go / No-Go Signal" (wildcard: borrowed from rail signalling and aviation)
- **Concept / metaphor:** a big signal lamp. The app gives you a light: green, amber, red.
- **Palette (confrontation):** signal black `oklch(0.18 0.01 250)` 60%, lamp green `oklch(0.75 0.2 150)`, amber `oklch(0.80 0.16 75)`, red `oklch(0.60 0.22 28)`, lens white `oklch(0.96 0.01 90)`.
- **Type:** Overpass heavy for the signal words, Atkinson Hyperlegible Next body.
- **Layout:** a single giant lamp in the hero that changes as you scrub the time.
```
+--------------------------------------------------+
|                 (  ●  )   GO                      |
|        "Good to swim at 07:40"                    |
|              [ Join the waitlist ]                |
```
- **Signature:** the lamp switching between go and no-go.
- **Strains:** **S, broken.** A green light reads as permission, which a nervous beginner may trust over their own eyes; same failure as lifeguard flags. Also near-black + acid accent (Terminal Noir).

---

## How the pick was made (no human available)

1. **Disqualified:** #5 "Go / No-Go Signal" breaks hard constraint S (a green "go" verdict implies permission and stands in for judgement). #1 "Ocean Calm" is the slop zone and is not eligible.
2. **Ranked by fit to the world** (ranking fixed before the roll):
   1. Harbour Gauge (most direct object from the world; strong single gesture)
   2. Pocket Tide Table (very true to the world, but the weakest first-second interaction)
   3. Admiralty Chart (the richest container for *all* the conditions, not only height; highest costume risk)
3. **Roll:** d3 via `random.SystemRandom().randint(1,3)` → **3**.
4. **Result: #4 "Admiralty Chart".**

What carries over from the others, deliberately: the waterline idea from Harbour Gauge survives as the moving drying line on the chart; the timetable density from Pocket Tide Table becomes the tidal-stream table in the hero. What was rejected: tow-float orange (not a chart ink; it would compete with magenta), the stencil gauge numerals, any verdict word.

Mitigations for the risks the roll brought in:
- Costume risk: every visual device must be a working chart convention (drying heights, tidal diamonds, flood/ebb arrows, magenta hazards, title block with datum), not hairlines and zero radius for "editorial" flavour.
- Default-pairing risk: not Archivo + Newsreader; Instrument Sans (width axis) + Literata Italic, chosen for the chart's roman/sloping split.
- Authority risk: "Illustrative chart of a fictional cove. Not for navigation." next to the chart, and the safety line in its own section.
