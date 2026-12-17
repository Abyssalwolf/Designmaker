# Designmaker

**A knowledge base for making AI design beautiful, specific, interactive and memorable.**

AI-generated design converges on the statistical average: Inter, a purple gradient, three rounded cards, fade-up on scroll, "Unlock the power of…". Even "cleaned-up" AI design falls back to a muted palette, a fancy font and a text-only page. Designmaker collects what models lack: color theory, typographic and motion craft, a study of award-winning sites, a catalog of AI tells, and a process that forces a point of view.

> **The thesis:** AI design gets better when the model gets **a subject-specific world** to draw from, **generative rules with numbers**, **forced diversity** across directions, and **eyes** (render → critique → fix). It also needs the deep craft knowledge in this repo.

---

## Map

### 01 · The AI design problem
| File | What's in it |
|---|---|
| [01-why-ai-design-is-generic.md](01-ai-design-problem/01-why-ai-design-is-generic.md) | Root causes: distributional convergence, template gravity, whack-a-mole bans, no eyes, text-first thinking |
| [02-slop-catalog.md](01-ai-design-problem/02-slop-catalog.md) | Exhaustive list of AI tells by category, with severity, plus the five recognizable "AI looks" |
| [03-existing-ai-design-skills.md](01-ai-design-problem/03-existing-ai-design-skills.md) | Survey of frontend-design, Impeccable, Taste Skill, UI UX Pro Max, Emil Kowalski, Hallmark, Vercel guidelines and others: mechanisms, test results, gaps |
| [04-techniques-that-fix-ai-design.md](01-ai-design-problem/04-techniques-that-fix-ai-design.md) | The meta-playbook: world-building, naming defaults, direction spreads, numeric rules, signature elements, rendered critique, prompt patterns |

### 02 · Color
| File | What's in it |
|---|---|
| [01-color-fundamentals.md](02-color/01-color-fundamentals.md) | Hue/value/chroma, harmonies with angles, proportion, Itten's 7 contrasts, Albers, perceptual effects (Helmholtz–Kohlrausch, Bezold–Brücke, Abney, Hunt), hue shifting, light, diagnosis table |
| [02-color-spaces-and-oklch.md](02-color/02-color-spaces-and-oklch.md) | Why HSL lies, Oklab/OKLCH, hue anchors, CSS relative colors, gradients, P3, tools |
| [03-contrast-and-accessibility.md](02-color/03-contrast-and-accessibility.md) | WCAG 2 vs APCA (Lc table), OKLCH contrast rules of thumb, color vision deficiency, checklist |
| [04-building-palettes-and-tokens.md](02-color/04-building-palettes-and-tokens.md) | Role-based palettes, the Radix 12-step model, generating ramps in OKLCH, neutrals, semantics, dark mode, dataviz, token architecture |
| [05-palette-strategies-and-recipes.md](02-color/05-palette-strategies-and-recipes.md) | Deriving color from the world, 10 palette strategies, proportions, 5 worked OKLCH recipes, gradients, texture, color in motion |
| [06-color-psychology-and-culture.md](02-color/06-color-psychology-and-culture.md) | What's evidenced vs folklore, cultural meanings, mood → L/C/temperature levers |
| [07-choosing-color-for-an-application.md](02-color/07-choosing-color-for-an-application.md) | Selection judgment: light/dark polarity ergonomics (Piepenbrock/Buchner/Mayr), dwell chroma budget, semantic collision avoidance, category whitespace (Romaniuk) |

### 03 · Award-winning web
| File | What's in it |
|---|---|
| [01-galleries-and-awards.md](03-award-winning-web/01-galleries-and-awards.md) | Awwwards (criteria 40/30/20/10), FWA, CSSDA, Webby, Godly, Siteinspire, Httpster and others, and how to *study* a gallery |
| [02-winners-catalog.md](03-award-winning-web/02-winners-catalog.md) | Awwwards SOTY 2017–2025, SOTM 2024–2026, repeat-winning studios and their signatures |
| [03-case-studies.md](03-award-winning-web/03-case-studies.md) | How Igloo Inc, Lando Norris, Aether 1, Floema, Bruno Simon and Studiogusto were built |
| [04-site-dissection-template.md](03-award-winning-web/04-site-dissection-template.md) | Template + DevTools cheat sheet for reverse-engineering any site |
| [05-patterns-of-memorable-sites.md](03-award-winning-web/05-patterns-of-memorable-sites.md) | 22 patterns winners share, what juries reward, award-level craft without WebGL |

### 04 · Craft
| File | What's in it |
|---|---|
| [01-typography.md](04-craft/01-typography.md) | Selection by workload & anatomy (Kupferschmid matrix, Beier legibility, Spiekermann occasion), foundries, pairing, scale, reading text, details, expressive/kinetic type, loading |
| [02-layout-and-composition.md](04-craft/02-layout-and-composition.md) | Layout & spatial density selection, *Every Layout* intrinsic CSS primitives (Stack/Sidebar/Switcher/Cluster), Müller-Brockmann modular grids, Shestopalov optical effects (concentric radii, visual weight), alternatives to the SaaS stack, responsive recomposition |
| [03-motion-and-animation.md](04-craft/03-motion-and-animation.md) | Motion thesis, physics selection by world & frequency of use, WWDC/Comeau second-order spring conversion, `0.998` momentum projection, rubber-banding, gesture dismiss rules, choreography, scroll-linked motion, view transitions, reduced motion |
| [04-interactive-components.md](04-craft/04-interactive-components.md) | Catalog of cursor, scroll, play, game, sensory and functional-delight interactions + guardrails |
| [05-creative-techniques.md](04-craft/05-creative-techniques.md) | Technical toolkit with snippets: CSS → SVG → Canvas → WebGL → WebGPU, audio, performance rules |
| [06-imagery-icons-and-copy.md](04-craft/06-imagery-icons-and-copy.md) | Visual medium selection matrix, print-to-web art direction, OKLCH raster integration (`feColorMatrix` duotone, `mix-blend-mode`), style-locked AI image sheets, `<picture>` responsive crops, zero-CLS self-hosted `.woff2` (`size-adjust`), icons & UX copy |
| [07-style-lenses-and-movements.md](04-craft/07-style-lenses-and-movements.md) | 22 design movements and 13 designer philosophies as lenses for generating directions |

### 05 · Process
| File | What's in it |
|---|---|
| [01-designmaker-method.md](05-process/01-designmaker-method.md) | The 11-step method: mode → world & content → slop zone → directions → pick → system → signature → build (with a planned second act) → look → critique and polish → record taste; plus a no-human mode |
| [02-design-brief-template.md](05-process/02-design-brief-template.md) | Brief template with a worked example |
| [03-quality-checklist.md](05-process/03-quality-checklist.md) | Three gates (Floor / Distinct / Memorable) + an Awwwards-style juror scorecard |
| [04-design-md-template.md](05-process/04-design-md-template.md) | Durable design-system record with append-only taste rules |

### 06 · Content & information architecture
| File | What's in it |
|---|---|
| [01-how-people-read-and-attend.md](06-content/01-how-people-read-and-attend.md) | Eye-tracking & attention economics (NN/g scanning patterns, +124% usability rule, 10–20s window, 57% above-fold), Information Foraging/Scent, Sweller's Cognitive Load Theory, Krug's Billboard/Trunk tests |
| [02-audience-awareness-and-persuasion.md](06-content/02-audience-awareness-and-persuasion.md) | Positioning before copy (Dunford), 5 Levels of Awareness & 5 Stages of Market Sophistication (Schwartz), VoC & Rule of One (Copyhackers), Pyramid Principle & SCQA (Minto), decision-question mapping |
| [03-information-architecture-and-data.md](06-content/03-information-architecture-and-data.md) | IA foundations (Polar Bear Book, Wurman LATCH, Covert), Bite/Snack/Meal (Redish), GOV.UK Content Design, Diátaxis, Baymard spec hierarchy, Cleveland & McGill / Munzner / Tufte / Few data encoding + Data-to-Form map |
| [04-acclaimed-content-sites.md](06-content/04-acclaimed-content-sites.md) | Dissections & stealable content mechanics from GOV.UK, Stripe, The Pudding, Bartosz Ciechanowski, Bret Victor, Nicky Case, Josh Comeau and Wirecutter |

### 07 · Product UI (`Operate` mode)
| File | What's in it |
|---|---|
| [01-application-architecture-and-navigation.md](07-product-ui/01-application-architecture-and-navigation.md) | Sovereign vs. Transient posture (Cooper), navigation selection matrix (NN/g, Apple HIG), spatial density economics (Ström), surface elevation without card soup |
| [02-ui-states-forms-and-data-workflows.md](07-product-ui/02-ui-states-forms-and-data-workflows.md) | The 9 UI states (Hurff), perceived performance thresholds (Nielsen 0.1s/1s/10s), form ergonomics & validation timing (Wroblewski, Baymard, GOV.UK), Undo vs. Confirmation, data tables |
| [03-keyboard-focus-and-acclaimed-apps.md](07-product-ui/03-keyboard-focus-and-acclaimed-apps.md) | W3C APG focus traps, roving `tabindex`, live regions, keyboard-first shortcut grammar & acclaimed app benchmarks (Linear, Stripe, GOV.UK, Figma, Raycast) |

### 08 · Brownfield & framework adaptation
| File | What's in it |
|---|---|
| [01-brownfield-audits-and-brand-locks.md](08-brownfield-and-systems/01-brownfield-audits-and-brand-locks.md) | 5-minute repo audit, Brad Frost bottom-up adoption, W3C DTCG / Nathan Curtis 3-tier tokens, elevating locked brand colors in OKLCH, high-leverage 20% elevation ladder |
| [02-framework-detemplating-and-cascade.md](08-brownfield-and-systems/02-framework-detemplating-and-cascade.md) | CSS `@layer` cascade hygiene (zero `!important` wars), the 7 default shadcn/Tailwind tells + fixes, Tailwind v4 `@theme inline` OKLCH blueprint, MUI/Chakra adaptation & `@fontsource` |

### [SOURCES.md](SOURCES.md)

---

## The skill

[`designmaker/`](designmaker/SKILL.md) packages this knowledge base as one agent skill with progressive disclosure:

```
designmaker/
  SKILL.md        lean router (~2.7k tokens): principles, 5-surface router, workflow, commands, ban list, script gates
  playbooks/      5 compact Mode Playbooks (~1.5–2.2k tokens each): persuade, operate, read, experience, brownfield
  references/     generated on-demand deep library (01–08 + INDEX.md + SOURCES.md — do not edit here)
  templates/      BRIEF.md, DESIGN.md
  scripts/        shoot.py (headless screenshots + live CDP --audit), contrast.py (WCAG floor + APCA target), ramp.py (OKLCH 12-step ramps), slop_check.py (heuristic tell scanner), colorlib.py
```

Commands: `new`, `operate`, `brownfield`, `content`, `directions`, `palette`, `typeset`, `layout`, `animate`, `play`, `bolder`, `critique`, `polish`, `dissect`.

## Install

The skill is the `designmaker/` folder. Everything it needs is inside it. In the commands below, replace `OWNER/REPO` with this repository's GitHub path.

**Requirements for the scripts:** Python 3.8+ (standard library only, nothing to install). `shoot.py` also needs Google Chrome, Microsoft Edge or Chromium; set `CHROME_PATH` if it isn't found automatically. The skill works without the scripts, minus those checks.

### Claude Code
Copy the folder into your personal skills directory (available in every project):

```bash
# macOS / Linux
git clone https://github.com/OWNER/REPO.git
mkdir -p ~/.claude/skills && cp -r REPO/designmaker ~/.claude/skills/designmaker
```

```powershell
# Windows (PowerShell)
git clone https://github.com/OWNER/REPO.git
Copy-Item -Recurse REPO\designmaker "$env:USERPROFILE\.claude\skills\designmaker"
```

For one project only, copy it to `.claude/skills/designmaker` inside that project instead. Start a new session and the skill appears in Claude's skill list. Claude uses it for design work automatically, or you can ask for it by name ("use designmaker to…").

Alternatively, with the third-party [skills CLI](https://skills.sh): `npx skills add OWNER/REPO`.

### Claude apps (claude.ai, desktop, mobile)
Download `designmaker.skill` from this repository's Releases page and upload it where you manage skills in Claude's settings. A `.skill` file is a zip of the `designmaker/` folder; to build one yourself:

```bash
zip -r designmaker.skill designmaker -x "*/__pycache__/*"
```

```powershell
Compress-Archive -Path designmaker -DestinationPath designmaker.zip; Rename-Item designmaker.zip designmaker.skill
```

### Other agents (Codex, Cursor, Copilot, Gemini CLI, …)
- **Agents that support SKILL.md skills:** copy `designmaker/` into that agent's skills directory (see its documentation).
- **Agents without skill support:** keep `designmaker/` in your project and add a line to your agent instructions file (`AGENTS.md`, `.cursor/rules`, `CLAUDE.md`, etc.): *"For any UI or visual design work, read and follow `designmaker/SKILL.md`."*
- **Plain chat (no file access):** paste `designmaker/SKILL.md`, then the reference files it names for your task.

## Contributing / editing

The knowledge files in `01-…08-` and `SOURCES.md` are the source of truth. `designmaker/references/` is a generated copy, so don't edit it directly. After changing the knowledge files, re-sync from the repository root:

```powershell
powershell -ExecutionPolicy Bypass -File tools/sync-skill.ps1
```

```bash
# macOS / Linux equivalent
rm -rf designmaker/references && mkdir designmaker/references && cp -r 0[1-8]-* SOURCES.md designmaker/references/
```

If you installed the skill by copying, copy it again after re-syncing.

## Test runs

[`tests/`](tests/README.md) holds an A/B test: the same landing-page request built by an agent without the skill and twice with it, including the sites, the agents' reports and key screenshots.

## How to use it

**As a human designer or developer working with AI:** fill the [brief](05-process/02-design-brief-template.md), follow the [method](05-process/01-designmaker-method.md), and gate the result with the [checklist](05-process/03-quality-checklist.md).

**As AI context:** load the method + slop catalog + the relevant craft file for the task. The files are written as direct instructions with numbers, so they can be pasted into a prompt or packaged as a skill.

**Reading order for depth:** 01-ai-design-problem → 02-color → 03-award-winning-web → 04-craft → 05-process.

## Ten commandments (if you read nothing else)

1. **Design from the subject's world**, never from "websites in general".
2. **Name the default, then refuse it** on every axis.
3. **Generate several directions**; the most probable one is the slop zone.
4. **One color dominates; the accent is rare.** Think in OKLCH lightness, not hex.
5. **Hierarchy uses extremes**: weights 200 vs 800, sizes ≥ 3× apart.
6. **One signature element**, from the world, carried with total commitment. Everything else quiet and precise.
7. **Motion has a thesis**: one focal moment, one easing family, everything else fast.
8. **Make it playable**: give the visitor something to *do*, not just read.
9. **Real content or labeled placeholders.** Never invented proof.
10. **Render, look, critique, fix.** Taste is looking. Record every lesson.
