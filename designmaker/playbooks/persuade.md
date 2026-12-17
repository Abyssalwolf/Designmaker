# Playbook: Persuade (Landing, Marketing, Campaign, Launch)

> **Target build budget:** Read this playbook + `templates/BRIEF.md`. Only open deep `references/` if you need style lenses (`04-craft/07`), WebGL/shader code (`04-craft/05`), or if `contrast.py` / `shoot.py --audit` flags an error.

---

## 1. Content architecture (before picking visuals)
1. **Audience & awareness (Schwartz / Dunford):** Define who is reading, their Awareness Level (`1 Unaware → 5 Most Aware`), Market Sophistication (`1–5`), and the **real competitive alternative** they use today (spreadsheets, habits, a legacy tool). Match hero framing to awareness:
   - Level 1–2: lead with the painful concrete problem or cost of inaction.
   - Level 3: lead with the specific mechanism that beats their current alternative.
   - Level 4–5: lead with clear differentiation, live proof, and direct action.
2. **Decision-blocking questions:** Write the **3–5 skeptical questions** a real buyer asks before acting, in the exact order doubt arises. Every section on the page must resolve one of those questions — cut template filler (logo walls, vague feature grids, generic testimonials) before wireframing.
3. **Bite / Snack / Meal layering & conciseness budget (NN/g + Redish):**
   - **79% of visitors scan** (Layer-Cake headings + visual anchors) and decide within **10–20 s** whether to stay; **57% of attention** sits above the fold.
   - **Bite:** Headline + lead claim + interactive/visual proof visible in the first viewport (passes the 5-second Billboard Test).
   - **Snack:** Short scannable section headings that carry standalone meaning + concise proof blocks (`1–2` short sentences per point).
   - **Meal:** Tuck deep specs, formats, and edge-case mechanics into native `<details>` disclosures or secondary drawers.
   - **Strict visible word budget:** Aim for **`~550–850` visible words** on default load (verify with `shoot.py --audit`). Bloating past `1,000+` words flattens pacing and buries visual authorship.
4. **Data-to-Form map (Cleveland & McGill / Baymard):** Never dump heterogeneous facts into 3 identical cards. Match data to form:
   - Mechanism/process → **playable interactive demo** or annotated schematic
   - Sequence/timeline → horizontal track or chronological ledger
   - Quantitative specs/comparisons → single-column aligned hairline ledger with `tabular-nums`
   - Before/after or privacy/security claim → live toggle or side-by-side contrast pair
5. **Honesty floor:** Never invent customer quotes, stats, press logos, or awards. Label every simulated product demo right next to the numbers (*"Illustrative data"*), using fictional names/places/coordinates (`XX 42`, *Example Co.*).

---

## 2. World, color & typography selection
1. **Design from the subject's world:** List 10 physical materials, artifacts, instruments, places, and vernacular terms from the subject. Generate **3–5 materially different directions** (expected → strange); disqualify any that break hard constraints; rank the rest; **roll among the top 3** when working autonomously so you never reflexively pick #1.
2. **5-Line Color Selection Test (`02-color/07`):**
   - *Polarity & light:* Pick light vs. dark from where visitors read and how much fine text exists (positive polarity sharpens `12–16px` metadata in daylight; dark works for luminous media, night environments, or scoped dark instrument bays inside a light page).
   - *Dwell & chroma:* Short-dwell `Persuade` surfaces can hold a committed structural color block (`C 0.10–0.18`), balanced by ≥ 60% calm tinted ground (`C ≤ 0.012`) and `< 10%` accent pixels. Never pure `#000`/`#FFF` fields.
   - *Semantic collision check:* Reserve alert/warning/success/error hues first and keep brand primary **≥ 40° clear** of every semantic state. Never use color as the only signal.
   - *Category whitespace (Romaniuk):* Reject the category cliché (leaf green for nature, purple/blue for SaaS, warm cream `#F4F1EA` + terracotta for "tasteful" indie).
   - *World anchor:* Every hue traces to a real material in the subject's world. Run `scripts/ramp.py` for hue-shifted OKLCH ramps (`10–30°` shift, arched chroma) and `scripts/contrast.py` to verify WCAG AA floor + APCA targets (`Lc 75+` body, `Lc 60+` short secondary, `Lc 45+` large; trust APCA on near-black).
3. **Menu-free anatomical typography (`04-craft/01` §1):**
   - Never pick from a favorite-font grab bag. Diagnose workload (hero display voice + daylight/dark reading + tabular telemetry/codes), choose Kupferschmid form model × flesh (Dynamic/Humanist, Rational/Transitional, Geometric), verify Beier legibility traits (open apertures `c, e, s`, balanced x-height, clear `Il1`/`0O`), and write a 1-sentence anatomical rationale for each face.
   - **Scale by extremes:** ≥ 3× display-to-body jump; strong weight contrast (`300/400` vs `700/800`); body ≥ 16px (`45–75ch`); **all readable labels including SVG annotations ≥ 12px**; negative tracking on display (`-0.02` to `-0.04em`); `text-wrap: balance` on headings; `tabular-nums` on numbers. Prefer self-hosted `.woff2` (`@fontsource` or local subset + `size-adjust`/`ascent-override`).

---

## 3. Visual medium, layout, signature & motion
1. **Visual medium decision (`04-craft/06`):** Don't default to a Canvas widget on every prompt. Pick the medium that proves the subject best:
   - Physical places/craft/people → art-directed photography (`<picture>` viewport crops + `object-position` + `fetchpriority="high"` on hero)
   - Invisible science/publishing/editorial → bespoke editorial/botanical/technical plate (`mix-blend-mode: multiply` on light paper, `screen` on dark, or SVG `<feColorMatrix>` brand duotone)
   - Software → real cropped UI workflow (never a tilted fake browser or floating isometric phone)
   - Live mechanism/instrument → interactive Canvas/SVG/WebGL workbench
2. **4-Line Layout Test & Optical Geometry (`04-craft/02`):**
   - Pick structure from job (narrative vs. comparison vs. manipulation) and content variance (mixed lengths disqualify equal card grids).
   - Use asymmetric grids (`5/7`, `3/9`), *Every Layout* intrinsic primitives (Stack, Sidebar, Switcher, Cluster), `subgrid`, `@container`, and **one deliberate grid break**.
   - Enforce concentric border radii ($R_{\text{inner}} = \max(0, R_{\text{outer}} - \text{padding})$), optical overshoot on circles/triangles, and **zero nested cards**.
3. **Signature & Planned Second Act:**
   - Commit to **one nameable playable signature** in the first viewport (responds within 1 second; keyboard + touch + reduced-motion fallbacks; opt-in sound only).
   - Below the fold: vary section layouts (never repeat one layout more than twice in a row), alternate dense/open and loud/quiet, and give at least one later section its own **authored moment** that extends or syncs with the hero signature.
4. **Motion physics (`04-craft/03`):** One focal moment, one easing family. High-frequency UI controls stay `0–150 ms` crisp ease-out; exits ~20% faster than entries; spatial motion uses interruptible springs ($\zeta = 0.80–1.0$), effects (opacity/color) never overshoot. No universal scroll fade-ups or card hover-lifts. Keep content visible without JS; ship `prefers-reduced-motion` and `[hidden] { display: none !important; }`.

---

## 4. Verification gates (mandatory before finishing)
1. Theme browser surfaces (`::selection`, `caret-color`, `accent-color`, `:focus-visible`, custom SVG favicon).
2. Run `python scripts/slop_check.py <src>` → **0 unexplained tells**.
3. Run `python scripts/shoot.py <page> --out <dir> --audit --sizes 390x844,768x1024,1440x900` (plus scrolled sections & 2+ signature states) → inspect screenshots visually, fix all live errors (contrast, overflow, `<24px` targets, `<12px` text, nested cards, `[hidden]` leaks, console errors), then remove one accessory (Chanel test).
