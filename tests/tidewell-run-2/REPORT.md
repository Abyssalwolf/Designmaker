# REPORT: Tidewell landing page (designmaker run 2)

> Written by the test subagent. The harness blocked it from writing this file, so the parent session saved it from the agent's returned text (lightly condensed).

Open `site/index.html`. Add `?t=12.4` (any hour 0–24) to pin the chart to an hour; otherwise the tide floods in to the visitor's local time.

## 1. World, direction, signature, second act, what I didn't do

**World.** UK sea swimming as practised: harbour tide gauges, the pocket tide-table booklet, a thermometer on a string and "11.4° at the steps" in the group chat, tow floats, slipways vanishing as the tide comes in, jellyfish sightings, pollution-risk signs, flat silver early light. Feeling: the minute on the steps reading the water before you get in.

**Direction: "Admiralty Chart"**, via the no-human procedure (directions.md):
- Five cards: Ocean Calm (slop zone), Harbour Gauge, Pocket Tide Table, Admiralty Chart, Go/No-Go Signal.
- Go/No-Go disqualified: a green "go" reads as permission to swim.
- Ranked Harbour Gauge > Pocket Tide Table > Admiralty Chart; a d3 roll (Python SystemRandom) gave 3, so the Chart won. Mitigations were written for its risks (Broadsheet/Blueprint costume, the skill's maritime pairing becoming the default, implied navigational authority).

**Palette:** the chart ink set: deep-water paper, shallow-water blue tints, land buff, intertidal green, chart ink. Magenta only for hazards (jellyfish, water quality, the tidal diamond). CTA in chart blue.

**Type:** Instrument Sans condensed (width 75, weight 700) for the chart-title voice and at normal width for body; Literata Italic for anything about the water (names, readings, soundings), the chart convention of sloping hydrographic lettering used as a system. Rejected Archivo + Newsreader (the skill's own maritime starter pairing).

**Signature: scrub the tide.** The whole first viewport is a Canvas 2D chart built from a height field: coastline, depth contours, chart-style soundings, an intertidal zone that turns green when exposed, a live waterline, a rock ledge that dries at low water, a swim route to a buoy, stream arrows (flood feathered, ebb plain, length by rate), a tidal diamond, and hazard marks that appear from when they were reported (moon jellyfish 07:10; pollution notice lifted 14:00). Drag the rail (native range input), drag across the chart, or press "Run the day". Every panel reading updates. On load the tide floods in over 1.6 s to the visitor's local hour.

Delight thesis: the visitor should feel the cove change under their hand, because Tidewell is a chart that knows the hour.

**Second act (as built):**

| # | Section | Structure and beat | Authored moment |
|---|---|---|---|
| 1 | Hero chart | full-bleed canvas, docked panel and rail; loud, dense | the signature |
| 2 | "The tide is only one of six things." | sticky heading, chart-key list with chart symbols; quiet, dense | each row shows the reading at the hero's hour |
| 3 | "Pick your limit. See the hours that fit it." | full-bleed shallow-water band, tide and stream curve; loud, open | stream-limit slider shades hours inside your limit; marker follows the hero's hour; result written as a sentence |
| 4 | Swim log | season strip + log table; dense | season strip (height = minutes, colour = water temp), hover/focus/arrow keys |
| 5 | "Tidewell reads the water. Whether you get in is still your call." | full-bleed dark field, giant type; loud, open | the honesty beat |
| 6 | Waitlist, "Notice to swimmers No. 1" | land-buff field entered across a drawn shoreline; quiet | you arrive on land |
| 7 | Footer | chart title block with a graduated border | "Not for navigation" |

**Didn't do:** teal→blue gradient and wave dividers; Fraunces + Inter; centred "Swim smarter. Swim safer." with a phone mockup; three icon cards; testimonials or counts; a "safe" verdict or green tick (descriptive conditions and "not a verdict that it is safe to swim" instead); fade-ups (no scroll reveals); pills, one radius, glass. Removed accessory: the hourly stream table in the hero panel.

## 2. Scripts and fixes

- **ramp.py:** generated chart-blue, magenta and shoal ramps; steps hand-picked because on the dark anchor step 11 came out darker than step 9.
- **contrast.py:** all text pairs ship at WCAG AA. Hairline colour on paper 2.47:1 → decoration only; input borders use a stronger line (4.48:1). Muted text on the dark field went WCAG 7.58 / Lc 60.7 (FIX, dark bg) → oklch 0.85 (Lc 73.8, still FIX) → oklch 0.89 (10.87:1, Lc 81.6, ships). Recorded exceptions: secondary text on buff (Lc 62.4, short text only); ink on intertidal green (Lc 65.3, labels only).
- **slop_check.py:** first run flagged one `colored-border-left` (dead CSS triangle, deleted). Final: no tells. Caught by eye and fixed: an `inset 3px 0 0 magenta` left bar on the email error state.
- **shoot.py:** 7 rounds (screenshots/rounds/):
  - r1: coast through the paragraph, labels colliding with the panel, clipped legend, blotchy land → rebuilt the cove geometry, flat land, collision-aware label placement (DOM exclusion boxes, claimed-box registry, candidate offsets).
  - r2–r3: buoy behind the panel, narrow sea → marks placed inside the free rectangle; panel docked bottom-right; hourly table removed.
  - r4–r5: jellyfish label never placed (offsets overlapped its own claim) → fixed; panel height jump → reserved line heights; coastline positioned from the note text.
  - r6–r7: window-chart key collided with "now" → key moved to HTML; knots axis and labelled dark bands; window chart scrolls sideways below 760px; "Run the day" no longer wraps; waitlist became a land field over a drawn shoreline; key got live readings; ultra-wide sounding density and depth scaled.
- **Interaction checks** (custom DevTools Protocol script, since shoot.py can't click or type): rail updates panel, key lines, `aria-valuetext` and hazards; limit slider recomputes windows; form error/invalid/success states; 62 example swims render; no horizontal overflow at 1440 or 390.

Not checked: real phone (frame rate, touch drag), screen reader, Windows High Contrast, Lighthouse.

## 3. Self-assessment

- **Floor:** contrast passes; keyboard works (native range, buttons, roving tabindex, skip link); landmarks and labels; reduced motion stops the flood and autoplay; content readable without JS. Known gap: season-strip targets are 10px wide (below the 24px floor), mitigated by arrow keys and the readout.
- **Distinct:** zero scanner tells; none of the five AI looks; every hairline is a working chart convention.
- **Memorable:** "the landing page where you drag the tide and the cove floods and drains, the jellyfish turn up at 07:10 and the rocks dry at low water."

| Criterion | Weight | Score | Notes |
|---|---|---|---|
| Design | 40% | 7.5 | coherent chart world hero to footer; the key and log sections are conventional in structure |
| Usability | 30% | 6.5 | small season targets; window chart scrolls sideways on phones; no device or screen-reader test |
| Creativity | 20% | 8 | chart conventions as working UI; hazards timed to their report |
| Content | 10% | 7.5 | honest labels, specific swimmer voice; sources/launch/company are placeholders |
| **Weighted** | | **7.3** | calibration band 6.5–7 reaching 7.5; honest overall about **7.1** |

**For a human to review first:** copy never declares water "safe" though the brief said "safe to swim" (needs legal sign-off); assumed audience; the wordmark (half-full tidal diamond); the illustrative spring-day story; waitlist fields (no backend); the direction came from a die roll (Harbour Gauge ranked first).

## 4. Feedback on the skill

**Read:** SKILL.md; templates; 05-process 01–03; 01-ai-design-problem 02, 04; 02-color 03–05; 04-craft 01–07 (05 tiers 1–3). **Not read:** colour fundamentals, OKLCH, psychology, award-web folder, SOURCES.

**Helped most:** the disqualify/rank/roll/record pick procedure; hard-constraint checks; the second-act rules and cap; "look for labels colliding in every state"; the slop catalog; contrast.py's role verdicts.

**Problems:**
1. Worked examples leak this test's answers (lifeguard flags for a swim-forecast app, "the tide keeps rising", "A guide, not a lifeguard", maritime first in the pairing table). Use unrelated subjects.
2. Starter pairings become the new default; add "if your world has a row in this table, treat that row as slop zone".
3. shoot.py: crashes on scroll values that aren't numbers or `#ids`; can't click, type or submit; suggest `--eval` / `--click` and documenting `.class` targets.
4. No guidance on dense data viz vs the 24px hit-target floor.
5. SKILL.md and the method file repeat each other heavily.
6. ramp.py steps out of order for anchors far from L 0.5–0.7; warn.
7. slop_check false positive on a zero-width CSS triangle; misses the `inset 3px 0 0` box-shadow left bar.
8. Missing: a recipe for canvas label collision (DOM exclusion rects, claimed boxes, candidate offsets).
