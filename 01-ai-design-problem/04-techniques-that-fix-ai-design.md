# Techniques that make AI design better

> The meta-playbook. These are the levers that move a model off the statistical center, ordered roughly by impact.

## 1. Start from a subject, not from "a website"

The single biggest lever. Replace "a landing page for a meditation app" with a **world**:

- **Subject**: what is this, concretely? ("a meditation app for night-shift nurses")
- **Audience and scene**: who uses it, where, under what light, in what mood? (3 a.m., break room, exhausted, phone in one hand)
- **Materials and vernacular**: what physical things, textures, sounds, words belong to this world? (hospital wristbands, dimmed corridor light, monitor beeps slowing down, the softness of scrubs, shift-change handwriting on a whiteboard)
- **Era and culture**: what moment does it belong to?
- **One-sentence feeling**: "like the first quiet minute after a long shift".

Then *every* design decision must trace to the world. The palette comes from dimmed sodium corridor light and scrub teal, not from "calming = lavender". The motion is a slowing heartbeat line. The type is a humane rounded sans that echoes handwritten whiteboard notes. That page cannot be confused with any other meditation app.

**Test:** could a neighboring product use this design unchanged? If yes, it isn't from the world yet.

## 2. Name and reject the default, explicitly

Before building, write down what the generic version would be on every axis ("Inter, lavender gradient, 3 cards, fade-up"). Then pick something deliberately different on each axis *that the world justifies*. Making the default explicit is what lets the model avoid it. (Anthropic frontend-design: compare the plan with the generic default and say what changed.)

## 3. Generate directions across the probability range

Produce 3–5 directions spanning from obvious to strange:
1. The expected one (write it down so you know what to avoid).
2. Industry-adjacent but bold.
3. Borrowed from another field (a fintech app art-directed like a Swiss train timetable; a bakery site like a 1970s science textbook).
4. Award-winner reference ("what would Immersive Garden / Locomotive / Resn do?").
5. A designer's philosophy (Dieter Rams, Paula Scher, Wim Crouwel, Ikko Tanaka, Sagmeister).

Discard #1. Pick from 2–5 or let chance pick from them (dice beat the model's center-seeking preference).

## 4. Give rules with numbers and reasons

Vague taste words ("modern", "clean", "premium") get averaged. Numbers and reasons don't:

- ✗ "Use strong typography" → ✓ "Display at 9–14vw, weight 800, tracking −0.04em; body 17px/1.55 at weight 380; nothing between 24px and 64px."
- ✗ "Use a vibrant palette" → ✓ "Canvas `oklch(0.97 0.02 85)`, ink `oklch(0.22 0.03 270)`, one accent `oklch(0.68 0.21 35)` covering ≤ 8% of the viewport, never on text smaller than 18px."
- ✗ "Add smooth animation" → ✓ "One 700 ms load sequence, `cubic-bezier(.16,1,.3,1)`, 60 ms stagger capped at 5 items; everything else ≤ 200 ms."

## 5. Commit to one signature element

Pick **one** thing the visitor will remember and tell a friend about: a drivable 3D world, a giant variable-font headline that reacts to the cursor, a scroll that peels the product apart, a palette so committed it owns a color. Spend 60% of the ambition there. Keep everything else quiet and excellent. Ten medium-interesting effects read as noise; one extraordinary one reads as authorship.

## 6. Use real content, or label it

Real copy, real product screenshots, real photography, real numbers. If you don't have them, write **placeholders that say so** ("[Client testimonial needed]") instead of inventing proof. Real content creates real hierarchy and specific layouts; invented content creates generic ones.

## 7. Build a token system before components

Write primitives (raw OKLCH values, type sizes, space steps, radii, durations, easings), then semantic roles (`--surface`, `--ink`, `--ink-muted`, `--accent`, `--on-accent`, `--line`, `--focus`). Components consume only roles. This keeps the world coherent and makes theme changes cheap. See `02-color/04-building-palettes-and-tokens.md`.

## 8. Give the model eyes

Render at real sizes (390, 768, 1024, 1440, plus ultra-wide). Screenshot. Critique against [05-process/03-quality-checklist.md](../05-process/03-quality-checklist.md). Fix everything one look shows, *then* look again (batch, don't screenshot after every tweak). Cap rounds (3) to avoid infinite polishing.

Questions to ask of every screenshot:
- **Squint test**: blurred, can I still see the primary element, the secondary element, the groups, in order?
- **Thumbnail test**: at 200px wide, is it recognizable as *this* brand?
- **Slop test**: does any element match the slop catalog without the brief asking for it?
- **Memory test**: what's the one thing I'd remember tomorrow?

## 9. Deterministic linting for the mechanical stuff

Contrast ratios, overused fonts, gradient text, nested cards, missing focus styles, `transition: all`, hit targets < 24px: these are cheap to detect with rules and shouldn't consume model judgment. Run a detector (Impeccable's, or your own) as a hook.

## 10. Accumulate taste

Every time the human corrects a design ("too busy", "that blue is cold", "the CTA is lost"), write the correction as a durable rule in DESIGN.md with its reason. Over time the project builds its own taste instead of resetting to the model's center on every prompt.

## 11. Scale ambition to the mode

A particle system on a portfolio is delightful; on a settings page it's embarrassing. A settings page with instant optimistic saves and a morphing confirmation is *also* extraordinary. Persuade/Experience → expressive; Operate/Read → precise. Delight lives in different places, not in different amounts of effort.

## 12. Prompt patterns that work

**World prompt**
> Subject: ___. Audience and scene: ___. Materials, textures, sounds and words of this world: ___. One-sentence feeling: ___. The generic version would be ___; avoid it on every axis.

**Direction-spread prompt**
> Give five directions from most expected to least expected. For each: palette (OKLCH, with roles and proportions), type pairing with reasons, layout concept, signature element, motion thesis. Then mark which one is the slop zone and recommend from the rest.

**Critique prompt**
> Here is a screenshot. Score Design (40%), Usability (30%), Creativity (20%), Content (10%) like an Awwwards juror, 1–10 each. List every slop-catalog match. Name the single change with the biggest gain.

**Bolder prompt**
> The page is competent but forgettable. Keep content and structure. Raise one element to the conviction the rest implies: commit to it completely, then quiet everything around it.

## Anti-patterns in *fixing* AI design

- **Adding effects to fix blandness.** More effects ≠ bolder. Bold is commitment.
- **Banning without directing.** The model swaps in the next default.
- **Polishing a discarded look.** If the world is wrong, replace it; don't refine it.
- **Stacking conflicting skills.**
- **Trusting the code without the render.**
