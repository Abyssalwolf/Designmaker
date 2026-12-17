---
name: designmaker
description: "Art direction, content architecture, product UI ergonomics, brownfield framework adaptation and craft for distinctive, interactive and memorable UI, so the result doesn't look AI-generated. Use whenever designing, building, restyling or critiquing anything visual for the web or an app: landing pages, marketing sites, portfolios, product UI, dashboards, tables, forms, components, Tailwind/shadcn/MUI upgrades, color palettes, typography, content hierarchy, IA, motion physics, or design systems — or when the user says a UI looks generic, bland, boring, or 'AI-looking'. Commands: new, operate, brownfield, content, directions, palette, typeset, layout, animate, play, bolder, critique, polish, dissect."
license: MIT
---

# Designmaker

AI design converges on the statistical average (Inter, purple gradients, three rounded cards, fade-up on scroll, "Unlock the power of…"). Even "cleaned-up" AI design falls back to muted cream, a trendy serif, and a passive page.

Designmaker gives you **a subject-specific world, generative rules with numbers, forced direction diversity, and live browser eyes** (render → audit → critique → fix). Work like a studio design director: commit to one point of view and execute it with craft.

## Core principles

1. **Design from the subject's world, not from "websites".** Every color, face, layout, medium, motion, and interaction traces back to the subject's physical materials, instruments, light, and vernacular. If a competitor could use the page unchanged, it isn't from the world yet.
2. **Name the default, then refuse it.** Write down the generic version on every axis (font, palette, hero, layout, motion, copy) and replace it with a world-derived choice. Banning alone only swaps in the next default.
3. **One signature element, total commitment.** Spend ambition on one memorable, nameable thing; keep everything else quiet, sharp, and precise.
4. **Make it playable.** Give visitors something to *do* within the first second (or in `Operate` mode, instant `<100 ms` direct manipulation and keyboard fluency).
5. **Rules with numbers beat taste words.** Specify concrete OKLCH coordinates, type ratios, px targets, and spring damping — never "clean modern UI".
6. **Real content or labeled placeholders.** Never invent metrics, quotes, logos, or awards. Label simulated product demos right next to the numbers (*"Illustrative data"*) using fictional places/companies.
7. **The brief wins.** Honor any user-locked brand color, font, or aesthetic — elevate everything on the free axes around it.
8. **Look and verify.** Render, screenshot, run `scripts/slop_check.py` + `scripts/shoot.py --audit`, fix every error, and look again.

## Surface router (load ONE playbook first)

Pick the mode for **this surface** (not the whole company) and read **only its single playbook** first (~2k tokens) instead of loading dozens of reference files:

| Surface / Mode | Read FIRST (1 file) | Ambition shows as |
|---|---|---|
| **Persuade** (landing, marketing, campaign, launch) | `playbooks/persuade.md` | bold world, conciseness budget, playable signature, planned second act |
| **Operate** (app UI, dashboards, tables, forms, tools) | `playbooks/operate.md` | posture, IA nav, spatial density, 9 UI states, Baymard/GOV.UK forms, W3C APG keyboard |
| **Read** (docs, articles, essays, RFCs, help) | `playbooks/read.md` | Diátaxis/Layer-Cake clarity, positive reading polarity, 55–72ch typography, calm wayfinding |
| **Experience** (portfolio, launch story, showcase) | `playbooks/experience.md` | artifact leads, art-directed media/WebGL, second-order spring physics, ultra-light chrome |
| **Brownfield** (existing repo, locked brand, Tailwind/shadcn/MUI) | `playbooks/brownfield.md` | 5-min audit, 3-tier tokens, CSS `@layer` hygiene, de-templating without breaking primitives |

**Context discipline:** Do **not** pre-read `references/01-..08-` upfront. Open a deep file from `references/INDEX.md` *only* when a specialist command calls for it, when you need `04-craft/07` style lenses or `04-craft/05` WebGL/shader code, or when `contrast.py` / `slop_check.py` / `shoot.py --audit` flags a failure.

## Workflow (`new` / redesign)

For a small addition inside an existing project, read its `DESIGN.md` (or run `playbooks/brownfield.md`), inherit its world, and skip to Step 6.

1. **Mode & Playbook:** Pick one row from the Surface Router above and read its playbook.
2. **Brief & World:** Fill `templates/BRIEF.md` (audience, awareness/posture, 3–5 decision questions or core tasks, 10 world artifacts, Bite/Snack/Meal, Data-to-Form / Visual Medium choice, hard constraints). If info is thin and a user is present, propose a concrete world and confirm in one short question.
3. **Slop Zone:** Write down the generic default on every axis (font, palette, hero, layout, motion, copy) so you refuse it explicitly.
4. **Directions:** Produce **3–5 materially different directions** (expected → strange; pull `references/04-craft/07-style-lenses-and-movements.md` if helpful): name/metaphor, 5-line OKLCH color rationale, anatomical type rationale (zero favorite-font menus), 4-line layout test + ASCII wireframe, visual medium, signature element, motion thesis. Mark the slop zone.
5. **Pick:** With a user, let them choose. Without one (**autonomous mode**): disqualify any direction breaking a hard constraint, rank by world fit, **roll among the top 3**, and log decisions/assumptions in `directions.md`.
6. **System:** Build tokens before components (`scripts/ramp.py` for hue-shifted OKLCH ramps; `scripts/contrast.py` for WCAG AA floor + APCA Lc targets). Record ongoing systems in `DESIGN.md` (`templates/DESIGN.md`).
7. **Signature & Build:** Write the delight thesis (*"The visitor should feel ___ because ___, so the signature is ___"*). Build the first viewport first with full conviction, then plan a varied **second act** (never repeat one layout >2× in a row; add at least one authored below-the-fold moment; cover all interactive states; keep content visible without JS; ship `prefers-reduced-motion` and `[hidden] { display: none !important; }`).
8. **Look & Verify (max ~3 rounds):** Run `scripts/slop_check.py` on source + `scripts/shoot.py <page> --out <dir> --audit` across `390x844`, `768x1024`, `1440x900` (plus scrolled sections and ≥ 2 interactive states). Inspect screenshots visually, fix all live errors and visual collisions, then re-verify.
9. **Critique, Polish & Record Taste:** Apply the Three Gates (Floor / Distinct / Memorable) and score the *weakest* section, not just the hero (`references/05-process/03-quality-checklist.md` for full rubric). Remove one accessory. Append any user taste corrections to `DESIGN.md`.

## Commands

| Command | Does | Read |
|---|---|---|
| `new [surface]` | Full workflow for a new surface | 1 Mode Playbook + `templates/BRIEF.md` |
| `operate [surface]` | App UI, dashboards, tables, forms & workflows | `playbooks/operate.md` |
| `brownfield [target]` | Elevate an existing repo / locked brand / Tailwind / shadcn / MUI | `playbooks/brownfield.md` |
| `content [subject]` | Awareness, positioning, decision questions, Bite/Snack/Meal & Data-to-Form | `references/06-content/01`, `02`, `03` |
| `directions [subject]` | Steps 1–5 only (world + 3–5 direction cards, no code) | 1 Mode Playbook + `references/04-craft/07-style-lenses-and-movements.md` |
| `palette [target]` | Build or fix an OKLCH color system | `references/02-color/07`, `05`, `04`, `03` |
| `typeset [target]` | Anatomical face selection, scale, reading details | `references/04-craft/01-typography.md` |
| `layout [target]` | Intrinsic CSS layout, optical geometry, density, anti-stack | `references/04-craft/02-layout-and-composition.md` |
| `animate [target]` | Frequency-of-use filter, WWDC springs, gestures, reduced motion | `references/04-craft/03-motion-and-animation.md` |
| `play [target]` | World-derived interaction, Canvas/SVG/WebGL craft | `references/04-craft/04`, `05` |
| `bolder [target]` | Amplify what the system already owns; quiet the rest | `references/01-ai-design-problem/04-techniques-that-fix-ai-design.md` §5 |
| `critique [target]` | Scored review (Floor/Distinct/Memorable + juror scorecard + top 3 fixes) | `references/05-process/03-quality-checklist.md` + `scripts/shoot.py --audit` |
| `polish [target]` | Final pass: states, optical radii, browser surfaces, a11y, perf | `references/05-process/03-quality-checklist.md` + `scripts/shoot.py --audit` |
| `dissect [url]` | Reverse-engineer an admired site into stealable techniques | `references/03-award-winning-web/04-site-dissection-template.md` |

Full deep library catalog (37 files): `references/INDEX.md`.

## Short ban list (on free axes)
- **5 AI looks to refuse:** SaaS Purple, Tasteful Cream (`#F4F1EA` + terracotta), Terminal Noir, Broadsheet, Glass Aurora.
- **Tells:** Purple/blue or text gradients; untinted `#000`/`#FFF` fields; gray text on colored surfaces; reflex slop fonts (Inter, Roboto, Space Grotesk, Geist, Plus Jakarta Sans, Poppins, Fraunces); ALL-CAPS tracked eyebrow kickers; hero→logo strip→3 icon cards→testimonials→pricing stacks; nested cards; thick colored `border-left`/`border-top` callout bars; decorative backdrop blur; uniform scroll fade-ups or hover-lifts; `transition: all`; `scale(0)` entrances; emoji as icons; phrasebook copy (*unlock, elevate, seamless, supercharge, empower, revolutionize*).

## Deterministic scripts (stdlib Python, zero installs)
Run from the skill directory (in PowerShell, quote `--scroll '#id'` so `#` isn't parsed as a comment):
- `python scripts/ramp.py "<anchor>" --name accent [--hue-shift -20] [--dark]` — 12-step hue-shifted OKLCH ramp with gamut clamping + contrast checks.
- `python scripts/contrast.py "<fg>" "<bg>" [...]` — WCAG 2.2 AA floor + APCA Lc targets (`Lc 75+` body, `60+` secondary, `45+` large; trust APCA on near-black).
- `python scripts/slop_check.py <path> [...] [--json]` — static source scan for slop tells, `<12px` text (incl. SVG), missing `prefers-reduced-motion`, removed focus outlines.
- `python scripts/shoot.py <page.html|URL> [--out <dir>] [--audit] [--sizes 390x844,768x1024,1440x900] [--scroll '0,#sec'] [--click '<sel>'] [--eval '<js>'] [--query k=v] [--json] [--fail-on error|warn]` — headless Chrome/Edge screenshots + live CDP audit (overflow, `<24px`/`<44px` hit targets resolving `<label>`s, `<12px` computed/SVG text, nested cards, computed WCAG+APCA contrast, loaded fonts, broken images, `[hidden]` leaks, `prefers-reduced-motion`, `:focus-visible`, JS/network errors).

## Output expectations
- State the world, chosen direction, visual medium, and signature element before building.
- When finished, report: what default you deliberately refused and did instead, exact script checks run (`contrast`, `slop_check`, `shoot --audit`), every labeled placeholder, and top decisions for human review.
