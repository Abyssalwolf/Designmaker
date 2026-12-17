# Playbook: Read (Docs, Articles, Essays, RFCs, Help Centers)

> **Target build budget:** Read this playbook + `templates/BRIEF.md`. Open `references/06-content/03` or `04-craft/01` only if you need deep IA tables or complex typographic micro-details.

---

## 1. Comprehension-first IA & writing structure
1. **Separate content by user intent (Diátaxis framework):** Never blend all four into one muddy page:
   - **Tutorial** (learning-oriented: guided hands-on steps to a safe result)
   - **How-to guide** (task-oriented: concise recipe to solve one concrete problem)
   - **Reference** (information-oriented: terse, uniform, scannable specs/APIs/parameters)
   - **Explanation** (understanding-oriented: architecture, trade-offs, why it works)
2. **Front-load answers & scent (Minto Pyramid + Pirolli & Card + GOV.UK):**
   - Put the conclusion, direct answer, or copyable code snippet **first** — then supporting rationale, edge cases, and references.
   - Write **Layer-Cake headings** (`<h2>`, `<h3>`) that work as standalone summaries so a scanner jumping down the page understands the structure without reading every paragraph.
   - Keep link text specific and high-scent (*"Configure OKLCH dark-mode tokens"* instead of *"Learn more"* or *"Click here"*).
3. **Bite / Snack / Meal scannability (Redish + NN/g `+124%` rule):**
   - Short paragraphs (`2–4` lines max), active verbs, concrete nouns, parallel bullet lists, bold lead-ins where helpful, and callouts reserved strictly for genuinely consequential warnings or constraints.
   - Put deep appendices, raw schemas, or tangential proofs into native `<details>` disclosures or linked subpages so the main reading rail stays calm.

---

## 2. Reading polarity, color & long-form typography
1. **Positive polarity default (`02-color/07` — Piepenbrock et al.):** Dark ink on a calm tinted light paper ground (`L 0.96–0.985`, `C 0.004–0.012` — never glaring `#FFFFFF` or dead gray) measurably improves sustained reading accuracy, visual acuity, and proofreading stamina. If supporting a dark reading theme (optional toggle), keep ground around `L 0.15–0.18` and ink around `L 0.87–0.91` (`APCA Lc -75` to `-85`, avoiding harsh halation).
2. **Restrained semantic color:** 90%+ paper and ink. Reserve one crisp accent for links, active TOC state, and interactive controls; isolate callout hues (`Note`, `Warning`, `Danger`) with explicit icons + labels (never colored `border-left: 4px` callout card clichés — use subtle surface tint + crisp typographic label or hairline rule).
3. **Optimal reading typography (`04-craft/01`):**
   - **Measure:** Strict **`55–72ch`** reading column (`max-width: 66ch`) — never stretch prose across 1440px.
   - **Body size & leading:** `17–19px` for editorial essays, `15.5–17px` for technical documentation; line-height **`1.55–1.75`**; more vertical space above headings (`2.2–3em`) than below (`0.5–0.75em`) so headings bind to their own section.
   - **Anatomical face selection:** Choose optical-size text serifs (e.g., *Newsreader*, *Literata*, *Source Serif 4*) or open-aperture humanist sans for long prose; pair with an unambiguous monospace (slashed `0`, clear `Il1`) for code blocks and `tabular-nums` for data tables.
   - **Micro-craft:** Real typographic quotes (`“ ”`), en/em dashes, ellipses (`…`), `text-wrap: pretty` on paragraphs, `text-wrap: balance` on headings, clean `text-underline-offset: 0.18em` on links, and `font-size ≥ 12px` on all footnotes, captions, and SVG labels.
   - Self-host `.woff2` (`@fontsource` or local subset + `size-adjust`/`ascent-override`) for zero-CLS swaps.

---

## 3. Reading rail, wayfinding & explorable visuals
1. **Layout architecture (`04-craft/02`):**
   - **Docs / Reference:** 3-zone desktop rail (collapsible left section tree + centered `65ch` prose/code rail + sticky right *On this page* TOC highlighting the active heading) — collapsing cleanly on mobile (`390px`) into a single reading column with an explicit top drawer/jump menu.
   - **Long-form editorial / RFC:** Single anchored reading rail with optional margin sidenotes (Tufte-style) on wide desktop screens that fold inline on narrow viewports.
   - **Code & tables:** Horizontal scroll inside code blocks/wide tables only (never overflowing the page viewport!), paired with 1-click Copy buttons that morph cleanly to *Copied* (`aria-live="polite"`).
2. **Visuals & explorable explanations (Tufte + Ciechanowski + Cleveland & McGill):**
   - Use diagrams, small multiples, and direct labels (avoid detached legends) whenever a spatial or quantitative relationship takes 3 paragraphs to describe.
   - Integrate editorial/technical plates cleanly into the paper canvas (`mix-blend-mode: multiply` on light paper, explicit `width`/`height`, `<picture>` crops).
   - If a complex concept benefits from direct manipulation (e.g., an interactive parameter slider or live API playground), embed **one focused inline interactive explainer** right where the doubt occurs.
3. **Near-stillness motion (`04-craft/03`):** Readers hate moving pages. Keep motion minimal (`120–180 ms` opacity/color feedback on links, TOC highlights, copy confirmation, `<details>` transitions). Zero parallax, zero scroll-triggered fade-ins, zero hover-lifts. Honor `prefers-reduced-motion` and provide a clean `@media print` stylesheet.

---

## 4. Verification gates
1. Verify all headings follow strict outline order (`h1 → h2 → h3`, no skips), landmarks (`<nav>`, `<main>`, `<aside>`), skip-to-content link, and keyboard-operable code copy / TOC / disclosures.
2. Run `python scripts/slop_check.py <src>` → 0 unexplained tells.
3. Run `python scripts/shoot.py <page> --out <dir> --audit --sizes 390x844,768x1024,1440x900` → 0 errors, 0 horizontal overflow (especially around code blocks & tables!), WCAG ≥ 4.5:1 & APCA Lc ≥ 75 on body prose, and readable `≥ 12px` captions/SVG labels.
