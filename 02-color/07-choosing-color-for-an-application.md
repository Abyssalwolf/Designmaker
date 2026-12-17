# Choosing color for an application (selection judgment)

> **Quick-Reference Decision Card (5-Line Color Selection Test)**
> 1. **Polarity & light:** Positive light canvas for daylight, reading, and dense small text (Piepenbrock et al.); dark only for low-light settings or scoped dark media/instrument bays.
> 2. **Dwell chroma cap:** Long-dwell apps need ≥ 85% low-chroma ground (`C ≤ 0.012`); short-dwell `Persuade` surfaces can hold one committed structural color block (`C 0.10–0.18`).
> 3. **Semantic reservations first:** Reserve Error/Warning/Success hues and keep brand primary **≥ 40° clear** of all system alerts; never use color alone.
> 4. **Category whitespace (Romaniuk):** Refuse category clichés (nature green, SaaS purple, cream+terracotta); claim distinct thumbnail territory.
> 5. **World anchor:** Every hue traces to a real physical material in the subject's world; verify with `scripts/ramp.py` and `scripts/contrast.py`.

> Color theory tells you which colors *harmonize*. It does not tell you which colors *belong* on this specific application, in this viewing environment, for this session length, against these competitors. That is selection judgment.

## 1. Polarity & viewing physics (Light vs. Dark)

Polarity is an ergonomic decision before an aesthetic one. Human-factors research by **Cosima Piepenbrock, Susanne Mayr & Axel Buchner (2009, 2013, 2014)** establishes the physiological baseline:

- **Positive polarity (dark ink on light ground)** produces higher visual acuity, faster reading, and fewer proofreading errors for both younger and older adults. Higher overall screen luminance constricts the pupil (*miosis*), increasing depth of field and reducing optical blur.
- **The small-text interaction (Piepenbrock et al., 2014):** The legibility advantage of light grounds **increases linearly as character size shrinks**. Dense tables, small mobile metadata (`12–15px`), forms, and heavy reading suffer disproportionately in forced dark mode.
- **Glare and halation:** In daylight, outdoors, or bright offices, dark canvases turn glossy glass into a mirror and bright white text on near-black triggers **halation** (glowing blur for astigmatic readers).
- **When dark polarity wins:** Low-ambient-light or night environments (night shifts, cockpits, studios, cinemas), OLED power-constrained instruments, or scoped dark bays housing luminous data/media (photo editing, spectrograms, video timelines, 3D viewers) where a bright surround would wash out the artifact.

| Viewing environment & task | Default polarity | Why |
|---|---|---|
| Outdoors / daylight / bright office / long reading / dense forms | **Light (positive)** | Pupil constriction sharpens fine type; resists ambient screen glare |
| Dim room / night-time use / dark-adapted workspace | **Dark (negative)** | Prevents glare and preserves dark adaptation; avoid pure `#000`/`#fff` |
| Mixed light + luminous visual artifact (chart, waveform, photo, 3D) | **Light canvas + scoped dark instrument bay** | Best of both: crisp readable chrome and high-contrast luminous data |
| Long-session app used across day and night | **Light default + designed dark theme** | Respects ergonomics without trapping daytime users in dark mode |

---

## 2. Session duration & chroma budget

How long the visitor spends staring at the screen dictates how much saturation (`C` in OKLCH) the interface can carry:

- **Short dwell (15 s – 3 min · `Persuade` / `Experience`):** Can commit to a saturated color field (`C 0.12–0.20`), a 50/50 split, or section color-blocking. High chroma builds immediate memory without time to fatigue the eye.
- **Sustained dwell (30 min – 8 hr · `Operate` / `Read`):** Keep **≥ 90% of viewport pixels at `C ≤ 0.025`** (tinted near-neutrals). Reserve `C > 0.12` strictly for active focus, primary actions, and real status changes. Saturated panels behind long-session data cause rapid visual fatigue and bury real alerts.

---

## 3. Semantic collision avoidance (Brand vs. System State)

Before choosing a brand accent, reserve the **functional status hues** the application actually needs (e.g., destructive/error/danger in red, warning/caution in amber, success/live/safe in green, informational/link in blue):

- **Never reuse the exact same hue + lightness band for both brand chrome and a critical warning/danger state.** If a user sees your primary CTA or hero wall in the exact red reserved for "Delete / Hazard / Restricted", brand equity collides with alarm reflex—and real warnings lose salience.
- **De-couple brand tokens from semantic tokens:** Keep `--brand-*` strictly separate from `--status-error`, `--status-warn`, `--status-ok`.
- **When a brand's heritage color *is* red, amber or green:**
  - Use the brand hue on identity/editorial surfaces, *not* routine UI errors/successes, OR
  - Deliberately shift hue and lightness (e.g., deep terracotta/oxblood brand ink vs. vivid crimson system error; muted pine/sage brand surface vs. distinct emerald/teal live indicator), and **always pair status states with explicit icons and labels**.

---

## 4. Category whitespace & distinctive assets (Jenni Romaniuk)

Drawing on **Jenni Romaniuk** (Ehrenberg-Bass Institute, *Building Distinctive Brand Assets*), color operates as a cognitive memory cue evaluated on **Fame** (recognition) and **Uniqueness** (linking only to *this* brand, not rivals):

1. **Map the category's clichés before choosing:** Write down the 2–3 colors 80% of competitors already occupy (e.g., finance → corporate navy, climate/nature → leaf green, AI tools → violet/near-black, wellness → sage/lavender).
2. **Claim unclaimed chromatic whitespace:** From your 10 world materials (`BRIEF.md`), favor the materials whose hue sits *outside* the category cliché—so the product is recognizable from a thumbnail even without its logo.
3. **Protect existing brand equity on redesigns:** If an established product already has high-fame brand color equity, do not discard it for novelty—keep the core brand token immutable and differentiate through neutral tint, proportion, surface materiality, and secondary accents.

---

## 5. Five-line color selection test (run before `ramp.py`)

Before generating OKLCH ramps, verify you can answer all five lines concretely for *this* application (not generically):

1. **Polarity & environment:** Light / Dark / Light+Dark-Bay — *because the user meets this in [ambient light / task density]*.
2. **Dwell & chroma cap:** Short burst or long session — *so [X%] of surfaces stay at C ≤ [limit]*.
3. **Semantic reservations:** Which status/safety hues exist in this product — *and how the primary accent stays distinct from them*.
4. **Category whitespace:** What hues competitors default to — *and what unclaimed region this palette owns*.
5. **World anchor:** Which physical material/light from `BRIEF.md` fixes the exact hue, lightness and temperature.

If any line reads like *"because it looks clean and modern"*, the color has not been chosen yet.
