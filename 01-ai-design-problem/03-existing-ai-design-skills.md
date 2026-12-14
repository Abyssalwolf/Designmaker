# Existing AI design skills: landscape survey (Dec 2026)

> What others have built to fix AI design, how each works, and what independent testers found. Use this to steal the best mechanisms and avoid the known failure modes. Star counts and rankings shift weekly; verify repos before installing.

## Summary table

| Skill | Author / repo | Mechanism | Best at | Known weaknesses |
|---|---|---|---|---|
| **frontend-design** | Anthropic, [anthropics/skills](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | ~1,500-word single file of art direction; plan tokens → critique plan vs generic → build → screenshot self-critique | New pages; reliably moves Claude off its default look | No tools or checks; thin on mobile; doesn't look for an existing design system; still invents copy/stats |
| **Impeccable** | Paul Bakaus, [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 24 slash commands + deterministic 60+-rule detector (no LLM) + PRODUCT.md/DESIGN.md context + live variant mode | Improving existing UI (`/audit`, `/polish`, `/critique`); native iOS/Android | More moving parts (hooks, binary, `.impeccable/`); slower; new pages are the harder case |
| **Taste Skill** | Leonxlnx, [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | "Deals" palette, fonts and hero from curated libraries (don't choose by taste); history so builds don't repeat; headless-Chrome checker at 5 widths vs 100+ rules | Marketing / company websites | Heavy (~36 MB, ~140 KB of instructions); "stock-photo feel"; not for dashboards; minor contrast misses |
| **UI UX Pro Max** | nextlevelbuilder, [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | BM25 search over CSVs: ~80 styles, ~190 palettes, 74 font pairings, 34 landing patterns, industry rules; outputs MASTER.md design system | Accessible, systematic starting point | Called "the most conventional page" in Paralect's test; treats glassmorphism as a normal style; no visual check; own README admits no evidence it reduces sameness |
| **Emil Kowalski skills** | [emilkowalski/skills](https://github.com/emilkowalski/skills) | Reasoned motion/polish rules ("why" + number); prototype-variants switcher; `break-ui`, `interrupt-ui`, `learn-taste` (turns corrections into DESIGN.md rules) | Motion, interaction feel, polish | Doesn't set color/type/layout |
| **Hallmark** | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | 21 themes, 57 slop rules, remembers past layouts | Honest content ("sample data" labels, no invented stats) | Its cream/serif/accent-word output is close to what frontend-design bans |
| **huashu-design** | [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | Always 3 directions: a random web style, an award-winning site, a designer's philosophy | Most original results in Paralect's test | Most expensive (~4× cost, ~8.5 min) |
| **designer-skills** | [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills) | 270+ skills, mostly specs and critique | Critique (16 prioritized issues; contrast numbers matched Impeccable) | Install only what you need |
| **Web Interface Guidelines** | Vercel, [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) | Living checklist (~100 rules) for AGENTS.md or a review command | Review pass: a11y, forms, motion, copy details | Guidance only; some rules Vercel-specific (e.g. Title Case) |
| **baseline-ui** | ibelick, [ibelick/ui-skills](https://github.com/ibelick/ui-skills) | ~85-line MUST/SHOULD/NEVER list | Lightweight baseline | Bans animation unless asked, so it conflicts with motion skills |
| Others | Addy Osmani `frontend-ui-engineering` (AI-tells table), Jakub Krehel `better-ui`, Damola Akinleye `interface-design` (dashboards), wshobson `interaction-design`, Raphael Salaja `motion` | | | |

## Mechanisms worth stealing

### 1. Plan-then-critique-the-plan (Anthropic frontend-design)
Before code, write a compact token system: **4–6 named hex colors, typefaces with roles, a one-sentence layout concept plus ASCII wireframes, and the principles that make this page unique**. Then compare the plan with "the generic default you'd produce for any similar page". If any part matches the default, revise it and say what changed. Only then build.

Other notable frontend-design rules:
- Act as the design lead at a studio that gives each client a distinct identity.
- If the subject isn't named, propose one: concrete subject, audience, primary job.
- Visual choices come from the subject's industry, materials, vernacular. A toy for girls aged 8–11 should look nothing like a financial dashboard.
- The hero opens with the *most characteristic element* of the subject's world: headline, image, animation, live demo, or interaction.
- Concentrate boldness in **one memorable element**; keep the rest quiet. Chanel's rule: remove one accessory before leaving.
- One orchestrated motion moment beats scattered effects.
- Borders, numbering, eyebrows, dividers and labels must *encode information*, not decorate.
- Typography per *The Elements of Typographic Style*; line length < 80ch.
- Keep notes on what's been tried so later passes don't repeat it.

Anthropic's earlier ~400-token `frontend_aesthetics` prompt adds: weights at extremes (100/200 vs 800/900), size jumps of 3× or more, pairings like display + mono or serif + geometric sans, dominant colors with sharp accents, atmospheric backgrounds instead of flat fills, and a closing "think outside the box" against whack-a-mole substitution.

### 2. Deterministic slop detection (Impeccable)
A rule-based detector (no model call) runs as a hook after every UI file edit and in CI (`npx impeccable detect src/`; exit 2 = findings). Rules include `gradient-text`, `overused-font`, nested cards, colored border-left, eyebrow labels, contrast, skipped heading levels. Findings are cheap and repeatable, unlike asking a model "does this look generic?". Ignores are per value (e.g. allow Inter if it's truly the brand font).

### 3. Durable context files (Impeccable, UI UX Pro Max, Emil)
- **PRODUCT.md**: who it's for, what it must do, the brand's voice, the constraints.
- **DESIGN.md**: the committed visual world: tokens, type, motion, rules. Written *from what shipped*, not from intentions.
- **learn-taste** (Emil): every correction the human makes becomes a rule in DESIGN.md, so taste accumulates.

### 4. Modes (Impeccable)
The ambition level depends on what the visitor is trying to do on this surface:
- **Persuade** (landing, marketing, pricing): design is the product; full commitment.
- **Operate** (app UI, dashboards, settings): scanability and convention outrank expression; brand lives in precise details.
- **Read** (docs, articles): structure for comprehension, then make reading pleasant.
- **Experience** (portfolio, showcase): the artifact leads; the interface recedes.

### 5. Dealing instead of choosing (Taste Skill)
"Deal, never choose by taste": the agent draws palette, type pairing and hero layout (from 11) at random from curated libraries, filtered by business type, and records history so the next build differs. Randomness from a *curated* pool beats the model's own (center-seeking) preference.

### 6. Multi-direction generation
- huashu-design: always 3 directions (random style / award-winner / designer philosophy).
- Impeccable `concept-seed`: derive 5–7 structures ranked by resonance, then **dice** pick which 3 reach the user, which breaks the "always pick #1" rut.
- A frontend-design variant: generate 5 directions from most-probable to least-probable, and treat the top 1–2 as "the slop zone".
- Emil `prototype`: build several versions behind a switcher.

### 7. Dials
Taste Skill: three 1–10 dials (experimentality, motion, density). UI UX Pro Max: `--density 8 --motion 3 --variance 4`. Impeccable live mode: `--p-color-amount`, `--p-density` CSS variables. Dials let a human steer quickly without rewriting the brief.

### 8. Rendered verification
Taste Skill renders headless Chrome at 1440, 1024, 820, 768, 390 px and checks 100+ rules, with a 3-round cap. Impeccable scans URLs at 1280×800. Frontend-design self-critiques screenshots. **Every effective system has eyes.**

### 9. Honest content
Impeccable's `/polish` refused to invent testimonials ("needs your input"). Hallmark labels "sample data". Invented proof is both a slop tell and an ethics problem.

## Lessons from side-by-side tests

- **Use one direction skill at a time.** Stacked skills conflict (baseline-ui bans animation; motion skills add it; Vercel wants Title Case; frontend-design wants sentence case).
- **Creation vs refinement vs review are different jobs.** A good stack: one for creating (frontend-design or Taste), one for refining (Impeccable), one for review (Vercel guidelines).
- **Agents sometimes skip installed skills.** Make the trigger explicit.
- **Design-system skills cut code** (BoardUI: ~35% fewer lines) but homogenize: every card used Inter.
- **Bans move the default.** Every skill's own output has a recognizable look after enough runs (Hallmark → cream/serif; Taste → stock-photo; UUPM → conventional). Rotate and diversify.
- **Check security audits** before installing third-party skills (Snyk/skills.sh flagged several).

## What none of them does well (Designmaker's opening)

1. **Deep color theory.** Most give palettes; few teach *why* (OKLCH lightness, hue shifting, proportion, simultaneous contrast, temperature). → `02-color/`
2. **Interactive, playful, memorable components.** Nearly all focus on removing slop rather than *adding* delight: cursor play, physics, generative art, scroll narratives, sound, Easter eggs. → `04-craft/04-interactive-components.md`, `04-craft/05-creative-techniques.md`
3. **Learning from award winners.** None ships a structured study of what wins SOTD/SOTY. → `03-award-winning-web/`
4. **A world-building step.** Frontend-design gestures at it ("subject's vernacular"); Designmaker makes it a required, structured step. → `05-process/01-designmaker-method.md`
