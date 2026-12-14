# REPORT: Tidewell landing page (designmaker test, run 1)

> Written by the test subagent. The harness blocked it from writing this file itself, so it was saved from the agent's returned text by the parent session.

## 1. World, direction, signature, and what I deliberately did not do

**World.** UK sea swimming as swimmers actually live it: Admiralty charts (buff land, pale-blue shallows, white deep water, magenta notes, dashed depth contours, italic names for water features), printed tide tables and the tide curve, the thermometer at the club hut or lido, storm-overflow notices, jellyfish on the tideline, the Shipping Forecast. Feeling: *the honest, bracing knowledge you have at the water's edge at 7 a.m.*

**Direction: B, "Chart Datum"** (borrowed from another field: nautical charts and tide tables). The page is a chart with the tide drawn on it. The method says to rank by fit, then roll among the top three. The roll first landed on **C, "Red Over Yellow"** (lifeguard flags). I dropped it because using beach-flag meanings as an app verdict implies a lifeguard is watching, which is misleading on a safety product and breaks the brief. I re-rolled between B and D and got B, which was also my top-ranked direction. Full record in directions.md.

**Signature: "Drag the tide."** A tide curve for an unnamed *Example beach* runs across the bottom of the hero. Dragging it, or pressing the arrow keys on its range input:
- moves water drawn on the page against a tide gauge, in metres above chart datum;
- at high water covers the headline; the submerged part turns sea-blue and shifts slightly, as if refracted;
- updates a tide slip: the time, the next high or low water, the verdict (*Good window / Swim with care / Give it a miss*, each with words and its own glyph shape), the reasons, and readings for tide, current, water temperature, waves, jellyfish, water quality and daylight;
- dims the area above the water after sunset.

The page opens at the visitor's real local time. Every sample value is flagged "Illustrative data, not a forecast".

| The default | What I did instead |
|---|---|
| Teal-to-blue ocean gradient, navy with aqua, wellness lavender | Real Admiralty chart colours (paper, shallow blue, buff, navy), with Admiralty magenta used only for actions |
| Inter or Poppins with Playfair or Fraunces | Archivo variable (width 62–125) for everything from tide figures to the condensed headline; Newsreader italic only for names of water features, as on a chart |
| Centred "Dive into safer swims" with a floating iPhone and a pill badge | A left-set question headline that the tide physically covers, and a working model of the product instead of a screenshot |
| Logo strip, three icon cards, testimonials | A chart-key table for the six readings, an example logbook, a safety statement band, and the waitlist set on "land" |
| Fade-up on scroll, hover lifts, wave-shaped dividers | Only the water moves; everything else is still, like print |
| "Join 10,000+ swimmers", invented quotes | Labelled placeholders for data sources, launch date, a founder note or real quote, privacy policy, company details; a notice that the form is a demo |
| Lifeguard flags as verdicts | Neutral glyphs (circle, triangle, cross) with words; "A guide, not a lifeguard." with real UK advice: float, call 999 and ask for the Coastguard |

Accessory removed: a planned grain texture on the water and an opt-in sea sound.

## 2. Script output and fixes

### slop_check.py
First run, on index.html, style.css and tide.js:
```
[high] outline-removed  css/style.css:366  .field input:focus-visible, .field select:focus-visible { outline: none; ...box-shadow ring }
[high] outline-removed  css/style.css:386  .done:focus { outline: none; }
2 finding(s): high 2
```
Fixes: the form fields now get a real 3px magenta outline with a 2px offset (box-shadow rings disappear in high-contrast mode), and the `.done:focus` rule was removed so the page's designed focus style applies. Final run: "No slop tells found."

### contrast.py (full table in DESIGN.md)

| Pair | Before | Fix | After |
|---|---|---|---|
| Orange "swim with care" glyph on paper | 2.62:1, fails for icons | oklch(0.70 0.17 55) → oklch(0.60 0.16 48) | 3.91:1 |
| Green "good window" glyph on paper | 3.25:1, borderline | oklch(0.62 0.11 140) → oklch(0.56 0.12 140) | 4.14:1 |
| Underwater blue for small 12–15px tide-line labels on the deepest water | 3.04:1, fails | labels now use the main ink colour | 6.26:1 |
| Magenta on shallow water | 3.99:1 | magenta is never text on water; only the button fill (white text 5.95:1) and the drag knob | n/a |

Body text passes WCAG AA everywhere: ink on paper 15.4:1, ink on water 10.6:1, ink on buff 11.8:1, buff on the ink band 13.4:1, white on magenta 5.95:1. Accepted: a few secondary 13–15px pairs that pass WCAG but fall just under the APCA Lc 75 body target (muted text at night Lc 70.6, muted text on buff Lc 70.0, magenta "illustrative" flags Lc 73.7).

### Render rounds (headless Chrome)
- **Round 1:** high water didn't reach the headline on desktop, so the water mapping was raised; the tide state read "near low water" at high water (bug fixed); high/low-water labels sat on the curve; headless Chrome won't lay out below ~500px, so mobile shots use a 390px iframe wrapper; scrolled shots came out blank, so a `?go=<id>` parameter hides the sections above the target.
- **Round 2:** contrast fixes; curly apostrophes throughout; the success panel's clipped left border fixed; tide-mark heights hidden on phones.
- **Round 3:** at 2560px the content split to the far edges, so hero content is capped at 1640px while the water stays full-width; on phones the water now maps to the area above the tide line so high water reaches the headline; rechecked at 390, 768, 1440 and 2560px.

Screenshots: desktop, mobile, desktop-scrub-lowwater (14:00), desktop-dusk and mobile-dusk (16:40, storm-overflow alert, "Give it a miss", night sky), tablet-768, ultrawide-2560, desktop-key, desktop-log, desktop-waitlist, desktop-error, desktop-done, mobile-key.

**Not done or not verified:** no 1024px screenshot; dragging tested only through URL presets that run the same code path, not a real pointer drag; no page-speed measurement (about 13 KB JS, 20 KB CSS, no images, two font families); no screen-reader pass; no waitlist backend (the page says so).

## 3. Self-assessment

- **Floor: mostly passes.** Proper landmarks and labelled fields; the tide control is a real range input whose spoken value includes the verdict; errors say how to fix the problem; designed focus styles; a reduced-motion version; content and a static water band show without JS; touch targets ≥ 44px; the verdict never relies on colour alone. Weak spots: high/low-water labels can collide with the cursor or the curve at some times; performance not measured.
- **Distinct: passes.** Clean slop scan; none of the five AI looks; fonts and palette from the swimmers' world; hierarchy by extremes (17px body vs 168px headline, weight 400 vs 860); no card grid; browser details styled; a surf or weather app couldn't use this unchanged.
- **Memorable.** Memory test: "the swimming app where you drag the tide and the sea covers the headline." The page reacts to local time and darkens after sunset.

| Criterion | Weight | Score | Notes |
|---|---|---|---|
| Design | 40% | 7.5 | Coherent chart system, strong type, disciplined palette; the sections below the hero are quieter; the six-readings section has empty space under its intro |
| Usability | 30% | 7.0 | The tide control works with keyboard and touch, clear form states, fast; some tide labels collide; no screen-reader or real-phone test |
| Creativity | 20% | 8.0 | The product's own logic is the hero; the headline is literally submerged |
| Content | 10% | 7.0 | Honest, specific British copy; good safety framing; all proof is placeholders |
| **Weighted** | | **7.4** | Roughly Honourable Mention level. Site of the Day would need a stronger second act and a real phone performance pass |

**What the user should supply:** data providers and attribution, a launch date, a waitlist service and privacy policy, company details, a founder note or a real swimmer's quote with permission, and app-store availability.

## 4. Feedback on the skill

**Read:** SKILL.md; 05-process/01, 02, 03; 01-ai-design-problem/02-slop-catalog; 04-craft/07-style-lenses; 02-color/05-palette-strategies; templates/BRIEF.md and DESIGN.md. **Not read:** typography, layout, motion, interactive components, creative techniques, techniques-that-fix, although step 3 of the method links them.

**Unclear or contradictory**
1. Picking without a human: SKILL.md says "don't automatically take the safest"; the method says "roll among the top three". The roll picked a direction that breaks the brief, and nothing says to check directions against hard constraints first or whether a re-roll is allowed. Suggested: "Disqualify directions that break a brief constraint, then roll among the top three that remain; record the roll."
2. Two copies of each template (templates/ vs references/05-process) that differ slightly.
3. Step numbers differ between SKILL.md (1–11) and the method file (0–11).
4. The font ban lists differ between SKILL.md and the slop catalog, and neither suggests good fonts. Worked pairings per world would help.
5. APCA vs WCAG: it's unclear whether a pair the script marks "WCAG only" is OK to ship.

**Missing**
6. A screenshot recipe: headless Chrome on Windows won't go below ~500px, and scrolled shots come out blank. A small shoot script (iframe wrapper plus a `?state=` convention) would save rounds.
7. Honesty guidance for simulated product output: label simulated data where it's displayed, and never attach it to a real place.
8. A standard no-human mode: "If there's no human, decide, and record the decision and the rejected alternatives in BRIEF.md."

**Too long or hard to follow**
9. Step 3 of the method links seven references; with "read only what the task needs", the minimum reading is unclear. A table of minimum reads per command would help.

**Helped most:** writing the slop zone next to ten things from the world (it produced the chart idea); direction cards with ASCII wireframes; ramp.py, contrast.py and slop_check.py (it caught two removed focus outlines); "one signature, total commitment".
**Helped least:** the self-scored juror scorecard has no calibration examples; the award-site material was mostly unneeded for one landing page.
