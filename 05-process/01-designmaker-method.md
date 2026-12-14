# The Designmaker method

> A step-by-step process for an AI (or a human working with one) to produce design that's specific, beautiful, interactive and memorable. Each step names the knowledge file it draws on. The step numbers match the workflow in the designmaker skill's SKILL.md.

```
1. Mode ─► 2. World ─► 3. Slop zone ─► 4. Directions ─► 5. Pick ─► 6. System ─►
7. Signature ─► 8. Build ─► 9. Look ─► 10. Critique and polish ─► 11. Record taste
```

---

## 1. Decide the mode
What does the visitor need to succeed on *this surface*?
- **Persuade** (landing, campaign, pricing): full creative commitment.
- **Experience** (portfolio, showcase, story): the artifact leads; maximal ambition.
- **Operate** (app, dashboard, tool): clarity, density, convention; delight in feel and details.
- **Read** (docs, articles): comprehension first, then a beautiful reading experience.

The mode sets the ambition budget for every later step.

## 2. Build the world
Fill the brief template (the skill's `templates/BRIEF.md`; a worked example is in [02-design-brief-template.md](02-design-brief-template.md)). Minimum:
- Subject, audience, scene of use (who, where, what light, what mood)
- **10 materials/artifacts/places/sounds/words** from the subject's world
- One-sentence feeling
- Real content and assets available (or labeled placeholders)
- **Hard constraints**: brand, safety, legal, tech, performance, accessibility, deadline. Write them as a list, because step 5 checks every direction against them.

*If the brief doesn't name a subject, propose one and confirm it. With no human to confirm, choose and record it (see "No human in the loop" below).*

## 3. Name the slop zone
Write the generic version of this page on every axis (font, palette, layout, hero, motion, copy, imagery). Mark it **the slop zone**. Check against [the slop catalog](../01-ai-design-problem/02-slop-catalog.md). Nothing from this list may appear unless the brief demands it.

## 4. Generate directions
Produce **3–5 materially different directions** across the probability range ([techniques §3](../01-ai-design-problem/04-techniques-that-fix-ai-design.md)): industry-adjacent bold, borrowed from another field, award-winner lens, designer-philosophy lens ([style lenses](../04-craft/07-style-lenses-and-movements.md)), wildcard.

Each direction is a short card:
- Name + one-line concept + the metaphor
- Palette strategy + 4–6 OKLCH colors with roles and proportions ([palette recipes](../02-color/05-palette-strategies-and-recipes.md))
- Type pairing with reasons (pairings by world: [typography §1](../04-craft/01-typography.md))
- Layout concept sentence + ASCII wireframe of the first viewport
- Signature element
- Motion thesis
- Risk / cost / performance notes, and **any hard constraint it strains**

At this stage the cards only need the palette and typography references. Layout, motion and interaction are read in full at step 8.

## 5. Pick
**With a human:** present the cards and let them choose.

**Without a human**, in this order:
1. **Disqualify** every direction that breaks a hard constraint from step 2. Safety, honesty and accessibility constraints count even when the direction is beautiful. (Example: for a budgeting app whose brief rules out anything that glamorizes risk, a slot-machine "jackpot" direction is out, however fun it looks.)
2. **Rank** the rest by fit to the world. Don't promote a direction because it's the safest.
3. **Roll** among the top three that remain (or take the top one if fewer than three survive). The roll exists to break the habit of always taking #1.
4. **Record** the disqualifications, the ranking, the roll and the result in `directions.md`, so later passes don't drift back.

## 6. Write the system (DESIGN.md)
Before components (use the skill's `templates/DESIGN.md`):
- **Color**: primitives (ramps) → semantic roles → themes ([tokens](../02-color/04-building-palettes-and-tokens.md)). Contrast verified ([policy](../02-color/03-contrast-and-accessibility.md)).
- **Type**: families, roles, scale, tracking, line heights, features.
- **Space**: scale + rhythm rules.
- **Shape**: radii (several, by role, concentric), borders, shadows (tinted, layered) or no shadows.
- **Motion**: durations, easing family, focal moment, reduced-motion policy.
- **Texture/atmosphere**: grain, light, gradient logic.
- **Voice**: copy rules and banned phrases.
- **Browser surfaces**: selection, caret, scrollbar, focus, favicon.

## 7. Design the signature
Spend ~60% of the ambition on **one** memorable element. Write the delight thesis: *"The visitor should feel ___ because ___, so ___."* Prototype it first; it's the riskiest part. Plan its fallback (no-WebGL, reduced-motion, touch, low-end).

## 8. Build
Read before building: [typography](../04-craft/01-typography.md), [layout](../04-craft/02-layout-and-composition.md), [motion](../04-craft/03-motion-and-animation.md), [interactive components](../04-craft/04-interactive-components.md). Add [creative techniques](../04-craft/05-creative-techniques.md) when the signature needs canvas, SVG filters or WebGL.

- First viewport first: get it extraordinary before the rest.
- **Then plan the second act.** A strong hero followed by plain sections is the most common failure of committed designs. Write a section-by-section rhythm before coding below the fold:
  - Vary the structure. No single section layout (e.g. "big headline left, content right") more than twice in a row.
  - Give at least one later section its own authored moment that extends the signature: the data reacts to the hero's state, the world continues (the recipe keeps cooking, the map keeps unfolding), or a second, smaller interaction.
  - Alternate density and pace: dense, then open; loud, then quiet.
- Real content; labeled placeholders where missing.
- Components consume only semantic tokens.
- All states: hover, focus, active, disabled, loading, empty, error.
- Progressive enhancement: content visible without JS; effects layered on.

## 9. Look (render and screenshot)
Render at 390, 768, 1440 and ultra-wide (the skill's `scripts/shoot.py` handles narrow widths and scrolled positions). Screenshot the first viewport, every section below it, the signature interaction in two or more states, and dark mode if present. **Batch**: list everything wrong from one look, fix it all, then look again. Max 3 rounds before asking the human.

Check specifically:
- labels, captions and tooltips colliding with each other or with interactive marks, in every state of the signature;
- the sections below the fold against the second-act plan.

## 10. Critique and polish
Score like an Awwwards juror (Design 40 / Usability 30 / Creativity 20 / Content 10), using the calibration anchors in the [quality checklist](03-quality-checklist.md), and run its three gates. Ask:
- **Squint**: is hierarchy clear?
- **Thumbnail**: is it recognizable at 200px?
- **Swap**: could a competitor use this unchanged?
- **Slop**: any catalog matches?
- **Memory**: what will they remember tomorrow?
- **Remove one accessory** (Chanel): what can go?

Then polish, the last 10% that separates craft from competence: optical alignment (~1px), concentric radii, type details (quotes, numerals, wraps), browser surfaces themed, focus states designed, motion timings tuned, performance (LCP, CLS, 60 fps), accessibility (contrast, keyboard, screen reader, reduced motion), meta/OG image/favicon designed.

## 11. Record taste
Write every human correction and every hard-won decision into DESIGN.md as a rule with its reason. Next session starts from accumulated taste, not from the model's center.

---

## No human in the loop
When running as a background agent or in a test, nobody can answer questions. Don't stop and don't ask. At every point where a step says "confirm", "ask" or "let the user choose":
- decide;
- write the decision, the alternatives you rejected, and why, into `BRIEF.md` (world and subject decisions) or `directions.md` (direction decisions);
- list in your final report the decisions a human should review first.

## Fast path (small tasks)
For a component or small section inside an existing design: skip steps 2–5; read DESIGN.md; inherit the world; do 7 (if it deserves a signature), 8, 9 and 10. **Never turn a local addition into a new identity.**

## Refinement vs redesign
- **Refinement** keeps the identity; changes only what's in scope.
- **Redesign** keeps product truth and content but replaces the visual world. Don't polish the discarded look; go back to step 2.
