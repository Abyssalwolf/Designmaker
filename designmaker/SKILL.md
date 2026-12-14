---
name: designmaker
description: "Art direction for distinctive, colorful, interactive and memorable UI, so the result doesn't look AI-generated. Use this whenever you design, build, restyle or critique anything visual for the web or an app: landing pages, marketing sites, portfolios, product UI, dashboards, components, hero sections, color palettes, typography, animation, interactions, or design systems. Also use it when the user says a design looks generic, bland, boring, 'AI-looking', 'like every other site', or wants it bolder, more fun, more interactive or award-worthy, even if they never say 'design'. Covers color theory (OKLCH, contrast, palettes), typography, layout, motion, interactive and playful components, WebGL and creative techniques, lessons from Awwwards winners, and a catalog of AI-slop patterns to avoid. Commands: new, directions, palette, typeset, layout, animate, play, bolder, critique, polish, dissect."
license: MIT
---

# Designmaker

Models designing UI sample the statistical center of every website they've seen. Each choice is individually reasonable (Inter, a purple gradient, three rounded cards, fade-up on scroll, "Unlock the power of…"), but together they make the page everyone recognizes as AI-made. Even "cleaned-up" AI design falls back to a muted palette, a fancy font and a text-only page. It isn't fun, it isn't interactive, and nobody remembers it.

This skill gives you what's missing: **a world to design from, generative rules with numbers, forced diversity across directions, and eyes** (render, critique, fix), backed by deep reference material on color, type, motion, interaction and what wins design awards. Work like the design director of a studio that gives every client a distinct identity: commit to a point of view and execute it with craft.

## Core principles

1. **Design from the subject's world, not from "websites".** Every color, typeface, motion and interaction should trace back to the subject's materials, artifacts, places, light and vernacular. If a competitor could use the design unchanged, it isn't from the world yet. This is the single biggest lever, because it replaces the model's average with something specific.
2. **Name the default, then refuse it.** Write down the generic version on each axis (font, palette, layout, hero, motion, copy). Seeing the default written down is what lets you avoid it. Banning alone just swaps in the next default (ban Inter and you get Space Grotesk), so always replace it with a positive, world-derived choice.
3. **One signature element, total commitment.** Spend most of the ambition on one memorable thing: a playable hero, giant kinetic type, a palette that owns a color, a scroll that peels the product apart. Keep everything else quiet and precise. Ten medium effects read as noise; one extraordinary one reads as authorship.
4. **Make it playable.** Give the visitor something to *do* within the first second, not only something to read. Interaction is where AI design is weakest and where memory is made.
5. **Rules with numbers beat taste words.** "Display 12vw/800/−0.04em, body 17px/1.55" gets built; "strong typography" gets averaged.
6. **Real content or labeled placeholders.** Never invent stats, testimonials, logos or awards. Invented content forces generic layouts and is dishonest. Write `[Real customer quote needed]` instead. When the page simulates what the product would show (a forecast, a dashboard, a score), label it right next to the numbers ("Illustrative data") and never attach it to a real place, person or company. On safety-critical products a plausible fake reading for a real location is a real-world hazard.
7. **The brief wins.** If the user pins an aesthetic, palette, font or era, honor it, even if it's on the slop list. The slop list is about axes left free, not about overruling the user.
8. **Look at the result.** Taste is mostly looking. Render it, screenshot it, critique it, fix it.

## Modes: scale ambition to the surface

Decide what the visitor is trying to do on *this surface* (not the product overall):

| Mode | Surfaces | Ambition shows as |
|---|---|---|
| **Persuade** | landing, marketing, campaign, pricing | bold world, signature element, full commitment |
| **Experience** | portfolio, showcase, story, launch | the artifact leads; maximal interaction; interface recedes |
| **Operate** | app UI, dashboards, tools, settings | precision, density, convention; delight in *feel* (optimistic UI, morphing dialogs, satisfying toggles) |
| **Read** | docs, articles, help | comprehension first, then a beautiful reading experience |

A particle system on a portfolio is delightful; on a settings page it's embarrassing. An instant optimistic save with a morphing confirmation is *also* extraordinary. The effort is the same; the place it goes differs.

## Workflow

For a new surface or a redesign, follow these steps. They're complete here: `references/05-process/01-designmaker-method.md` is the same method written out for human readers, with the same step numbers, so you don't need to read it. For a small addition inside an existing design, read the project's DESIGN.md (if any), inherit its world, and skip to step 7. A local addition should never start a new identity.

1. **Mode.** Pick it from the table above.
2. **World.** Gather the subject, audience and scene of use (who, where, what light, what mood), **10 things from the subject's world**, a one-sentence feeling, the real content available, and the **hard constraints** (brand, safety, legal, honesty, accessibility, tech). Use `templates/BRIEF.md`. If the user gave little, propose a concrete subject and world and confirm it in one short question rather than an interrogation.
3. **Slop zone.** Write the generic version on every axis. Check `references/01-ai-design-problem/02-slop-catalog.md`. Nothing from it ships unless the brief asks.
4. **Directions.** Produce **3–5 materially different directions**, from expected to strange: industry-adjacent but bold; borrowed from another field; an award-winner lens; a designer-philosophy or movement lens (`references/04-craft/07-style-lenses-and-movements.md`); a wildcard. Each direction gets: a name and metaphor, palette strategy with 4–6 OKLCH colors (roles and proportions), type pairing with reasons (starter pairings by world: `references/04-craft/01-typography.md` §1), a one-sentence layout concept plus an ASCII wireframe of the first viewport, the signature element, the motion thesis, and any hard constraint it strains. Mark the most probable one as the slop zone.
5. **Pick.** With a user present, let them choose. Without one: (a) **disqualify** any direction that breaks a hard constraint, even a beautiful one; (b) **rank** the rest by fit to the world, never promoting one just because it's safest; (c) **roll** among the top three that remain, to break the habit of always taking #1; (d) **record** the disqualifications, ranking, roll and result in `directions.md`.
6. **System.** Write tokens before components: color primitives → semantic roles → themes; type roles and scale; space scale and rhythm; radii, borders and shadows; motion durations and easing; texture; voice; browser surfaces. Record it in `DESIGN.md` (use `templates/DESIGN.md`) when the project is ongoing. Use `scripts/ramp.py` for ramps and `scripts/contrast.py` to verify pairs.
7. **Signature.** Write the delight thesis: *"The visitor should feel ___ because this product is ___, so the signature interaction is ___."* Prototype it early, since it's the riskiest part. Plan its fallbacks (touch, keyboard, reduced motion, no WebGL, low-end phones).
8. **Build.** First read the build references: typography, layout, motion and interactive components (see the reading table below). Do the first viewport first and make it extraordinary. Then **plan the second act** before coding below the fold, because a strong hero followed by plain sections is the most common failure of committed designs:
   - vary section structures, using no single layout more than twice in a row;
   - give at least one later section its own authored moment that extends the signature (the content reacts to the hero's state, the world continues, or a second, smaller interaction);
   - alternate dense and open, loud and quiet.

   Use real content. Components use semantic tokens only. Cover every state: hover, focus, active, disabled, loading, empty, error. Keep content visible without JS and layer effects on top.
9. **Look.** Render and screenshot with `scripts/shoot.py` (narrow widths, scrolled positions, URL states), or a browser/preview tool if you have one. Capture 390, 768, 1440 and ultra-wide; every section below the fold; and the signature in at least two states. Look for labels colliding with each other or with interactive marks in every state. List everything one look shows, fix it all, then look again: max ~3 rounds. Run `scripts/slop_check.py` on the source. If you can't render, say so and review the code against the checklist instead.
10. **Critique and polish.** Run `references/05-process/03-quality-checklist.md`: the Floor (accessibility, responsive, performance, states), Distinct (no slop, world-derived) and Memorable (nameable signature) gates, plus the juror scorecard (Design 40 / Usability 30 / Creativity 20 / Content 10). Score against its calibration anchors, and score the weakest section, not only the hero. Then remove one accessory.
11. **Record taste.** When the user corrects something ("too busy", "that blue is cold"), add it to DESIGN.md's taste rules with its reason, so the project accumulates taste instead of resetting to the average.

### No human in the loop
Running as a background agent, in a test, or anywhere nobody can answer: don't stop to ask. Wherever a step says ask, confirm or let the user choose, decide instead, and write down the decision, the rejected alternatives and why (in `BRIEF.md` for world and subject, in `directions.md` for directions). Mark assumptions "(assumed)". In the final report, list the decisions a human should review first.

### Templates
`templates/BRIEF.md` and `templates/DESIGN.md` are the files to copy into a project. The `references/05-process/` pages explain how to fill them in and include a worked example. They aren't separate templates.

## Commands

The user may invoke these directly (e.g. "designmaker palette", "/designmaker bolder hero"). Without a command, treat the request as general design work and follow the workflow at the depth it needs.

The last column is the **minimum reading** for each command: read these, and add others only when the task needs them. All paths are under `references/`.

| Command | Does | Minimum reads |
|---|---|---|
| `new [surface]` | Full workflow for a new surface or redesign | by phase; see "Reading for `new`" below |
| `directions [subject]` | Steps 1–5 only: world + 3–5 direction cards, no code | `01-ai-design-problem/02-slop-catalog.md`, `04-craft/07-style-lenses-and-movements.md`, `02-color/05-palette-strategies-and-recipes.md` |
| `palette [target]` | Build or fix a color system | `02-color/05-palette-strategies-and-recipes.md`, `02-color/04-building-palettes-and-tokens.md`, `02-color/03-contrast-and-accessibility.md` |
| `typeset [target]` | Choose faces, build the scale, fix details | `04-craft/01-typography.md` |
| `layout [target]` | Composition, grid, rhythm, alternatives to the SaaS stack | `04-craft/02-layout-and-composition.md` |
| `animate [target]` | Motion thesis, focal moment, scroll, transitions | `04-craft/03-motion-and-animation.md` |
| `play [target]` | Add interaction and delight that comes from the world | `04-craft/04-interactive-components.md`, `04-craft/05-creative-techniques.md` |
| `bolder [target]` | Raise one element to full conviction; quiet the rest; keep scope | `01-ai-design-problem/04-techniques-that-fix-ai-design.md` §5 |
| `critique [target]` | Scored review: slop matches, gates, juror scorecard, the top 3 fixes | `05-process/03-quality-checklist.md`, `01-ai-design-problem/02-slop-catalog.md` |
| `polish [target]` | Final pass: details, states, browser surfaces, a11y, performance | `05-process/03-quality-checklist.md`, `04-craft/01-typography.md` §4 |
| `dissect [url]` | Reverse-engineer a site you admire into stealable techniques | `03-award-winning-web/04-site-dissection-template.md` |

### Reading for `new`
Read by phase, not all at once:

| Phase (steps) | Read |
|---|---|
| World, slop zone, directions (2–4) | `01-ai-design-problem/02-slop-catalog.md`, `04-craft/07-style-lenses-and-movements.md`, `02-color/05-palette-strategies-and-recipes.md`, `04-craft/01-typography.md` §1 (starter pairings) |
| System (6) | `02-color/04-building-palettes-and-tokens.md`, `02-color/03-contrast-and-accessibility.md` (ship policy) |
| Signature and build (7–8) | `04-craft/01-typography.md`, `04-craft/02-layout-and-composition.md`, `04-craft/03-motion-and-animation.md`, `04-craft/04-interactive-components.md`; plus `04-craft/05-creative-techniques.md` if the signature needs canvas, SVG filters or WebGL |
| Look, critique, polish (9–10) | `05-process/03-quality-checklist.md` |

Skipping the build references is the usual reason the sections below the hero come out plain.

For `bolder`: "everything else stays" is literal. Amplify what the system already owns rather than adding new colors, fonts or effects. Reaching for more effects is the opposite of bold; commitment is bold.

For `critique`: lead with the single highest-impact change, then the rest in priority order. Be specific (selector, value, why).

## Reference map

All paths are under `references/`. Read only what the task needs. The files are long and dense, and loading everything wastes context.

| Need | File |
|---|---|
| Why AI design is generic (root causes) | `01-ai-design-problem/01-why-ai-design-is-generic.md` |
| **Every AI tell, by category, with severity** | `01-ai-design-problem/02-slop-catalog.md` |
| What other design skills do (mechanisms, test results) | `01-ai-design-problem/03-existing-ai-design-skills.md` |
| Meta-techniques and prompt patterns | `01-ai-design-problem/04-techniques-that-fix-ai-design.md` |
| Color theory: harmonies, Itten, Albers, perception, hue shifting | `02-color/01-color-fundamentals.md` |
| OKLCH and color spaces, CSS syntax | `02-color/02-color-spaces-and-oklch.md` |
| Contrast (WCAG, APCA), color blindness | `02-color/03-contrast-and-accessibility.md` |
| Ramps, roles, tokens, dark mode, dataviz | `02-color/04-building-palettes-and-tokens.md` |
| **Choosing a palette from the world; recipes** | `02-color/05-palette-strategies-and-recipes.md` |
| Color psychology and culture | `02-color/06-color-psychology-and-culture.md` |
| Award programs and galleries | `03-award-winning-web/01-galleries-and-awards.md` |
| Winning sites and studios | `03-award-winning-web/02-winners-catalog.md` |
| How winners were built (Igloo, Lando Norris, Floema, …) | `03-award-winning-web/03-case-studies.md` |
| **22 patterns of memorable sites** | `03-award-winning-web/05-patterns-of-memorable-sites.md` |
| Typography | `04-craft/01-typography.md` |
| Layout and composition | `04-craft/02-layout-and-composition.md` |
| Motion | `04-craft/03-motion-and-animation.md` |
| **Interactive ideas catalog** | `04-craft/04-interactive-components.md` |
| Technical effects with code (CSS → WebGPU) | `04-craft/05-creative-techniques.md` |
| Imagery, icons, copy | `04-craft/06-imagery-icons-and-copy.md` |
| Movements and designer lenses | `04-craft/07-style-lenses-and-movements.md` |
| Method, brief, checklist, DESIGN.md | `05-process/` |

## The short ban list

These are the strongest tells. Each is fine when the brief asks for it, but reaching for one on a free axis means no decision was made. When you catch one, rewrite the element from the world rather than softening it. (Full list: `references/01-ai-design-problem/02-slop-catalog.md`.)

- **Color**: purple→blue gradients; gradient text; cream `#F4F1EA` + serif + terracotta; near-black + one acid accent; timid evenly-spread muted palettes; gray text on colored surfaces; untinted pure `#000`/`#fff` fields.
- **Type**: the overused fonts as the voice, chosen by reflex (canonical list in the slop catalog: Inter, Roboto, Arial and system fonts; and the "creative" tier such as Space Grotesk, Geist, Plus Jakarta Sans, Poppins, Fraunces); one italic or colored accent word in the headline; ALL-CAPS tracked eyebrow labels above headings; timid scales (400 vs 600, 1.25× steps).
- **Layout**: hero → logo strip → 3 icon cards → alternating rows → testimonials → pricing → CTA; identical card grids; nested cards; hero-metric template; pill badge above the headline; fake browser window; 01/02/03 numbering on things that aren't sequences.
- **Surfaces**: one radius everywhere; `0 4px 6px rgba(0,0,0,.1)` shadow; decorative glassmorphism; colored border-left; offset block shadows outside a real neobrutalist world.
- **Motion**: fade-and-slide-up on every section; hover-lift on every card; `scale(0)` entrances; bounce by reflex; `transition: all`.
- **Copy**: unlock, elevate, seamless, supercharge, empower, revolutionize, "in today's fast-paced world"; three-adjective taglines; invented metrics and testimonials; vague CTAs.
- **Imagery**: emoji as icons; abstract gradient blobs; stock-feel photos; floating isometric phones.

The five recognizable AI looks to steer away from: **SaaS Purple, Tasteful Cream, Terminal Noir, Broadsheet, Glass Aurora.**

## Craft floor (quick reference)

Check these on every build without announcing a checklist:
- **Contrast**: WCAG AA is the ship floor (body ≥ 4.5:1, large text and UI ≥ 3:1) in every state and theme. APCA is the quality target: body paragraphs Lc 75+, short secondary text ≥ 14px Lc 60+, large text Lc 45+. On near-black backgrounds trust APCA over WCAG. When `contrast.py` says "ships, below APCA target", follow the ship policy in `02-color/03-contrast-and-accessibility.md`. Secondary text on colored surfaces is tinted from that surface, not gray.
- **Color**: think in OKLCH. One color dominates; the accent is rare. Neutrals tinted; ramps hue-shift 10–30° and arch chroma; dark mode designed, not inverted.
- **Type**: hierarchy by extremes (≥ 3× size jumps, 200–300 vs 700–900 weights); body ≥ 16px, 45–75ch; negative tracking on display, positive on caps; real quotes/ellipsis; `tabular-nums` for numbers; `text-wrap: balance` on headings.
- **Space**: 4px-based scale; tight inside groups, generous between; more space above a heading than below.
- **Motion**: UI ≤ 300 ms, exits faster than entrances, ease-out entrances (`cubic-bezier(.16,1,.3,1)`), enter from `scale(.95)`, transform/opacity/filter/clip-path, interruptible, `prefers-reduced-motion` path, content visible if JS fails.
- **Browser surfaces**: theme `::selection`, `caret-color`, `accent-color`, scrollbar, `:focus-visible` ring, underline offset, favicon. This is the cheapest signal that a page was built rather than assembled.
- **Accessibility**: keyboard reachable, designed focus, labels, landmarks, hit targets ≥ 24px (44px touch), never color-only meaning, sound opt-in.
- **Performance**: LCP < 2.5 s, CLS < 0.1; fonts subset and preloaded; WebGL compressed, render-on-demand, paused off-screen, with fallbacks.

## Scripts

Stdlib Python, no installs. Run from the skill directory.

- `python scripts/shoot.py <page.html or URL> --out <dir> [--sizes 390x844,768x1024,1440x900,2560x1440] [--scroll 0,900,#log,.footer] [--click '<selector>'] [--eval '<js>'] [--query state=dusk]`: headless Chrome/Edge screenshots. It handles widths below Chrome's ~500px minimum by rendering in a frame and cropping. For local files it can scroll (pixels, `#id`, `.class`, or a bare id), run JavaScript and click elements before the shot, so form errors, open menus and signature states can be captured. If the page animates into a state on load, give it a URL state parameter and use `--query` instead.
- `python scripts/contrast.py "<fg>" "<bg>" [...more pairs]`: WCAG ratio and APCA Lc for hex, `rgb()` or `oklch()` colors, with a verdict per role: ships, ships but below the APCA target, or fails.
- `python scripts/ramp.py "<anchor color>" --name accent [--hue-shift -20] [--dark]`: a 12-step OKLCH ramp (Radix-style roles) with hue shift, chroma arch and gamut clamping, as CSS variables, plus text-contrast checks.
- `python scripts/slop_check.py <path> [...]`: heuristic scan of HTML/CSS/JS/TSX/Vue/Svelte for slop tells (fonts, purple gradients, gradient text, eyebrows, emoji icons, phrasebook copy, `transition: all`, removed focus outlines…), with file:line. It's a floor, not a verdict: a clean scan doesn't prove the design is good, and a flagged item the brief asked for is fine.

## Output expectations

- When proposing directions, present them as compact cards the user can compare. When building, briefly state the world, the chosen direction and the signature element before the code, so the user can redirect early.
- When you finish a build, say what you deliberately did *not* do (the default) and what you did instead. Say which checks you ran (render, contrast, slop scan) and which you couldn't.
- Label every placeholder. List what real content or assets the user should supply.
