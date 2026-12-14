# Why AI design looks generic

> The core diagnosis behind Designmaker. Read this first. Everything else in the repo is a counter-measure to one of the causes below.

## The one-sentence version

A language model writing UI samples the **statistical center** of all the UI it has seen. The center is safe and offends no one, so it is also forgettable. Left alone, every axis (font, color, layout, motion, copy) collapses to its most probable value. Stack five "most probable" choices and you get the page everyone recognizes as AI-made.

## Root causes

### 1. Sampling from the middle of the distribution
Models predict the next token from training-data statistics. On the web, "safe" design choices dominate: Inter or a system sans, purple-to-blue gradients on white, rounded cards in a 3-up grid, fade-up on scroll. With no direction, the model draws from the high-probability center ([Anthropic, "Improving frontend design through Skills"](https://claude.com/blog/improving-frontend-design-through-skills)).

This is **distributional convergence**: each individual choice is reasonable, but together they are the average of thousands of sites. Average is never memorable.

### 2. Template and component-library gravity
Tailwind UI, shadcn/ui, landing-page templates, and the many tutorial clones of them are overrepresented in training data. Their defaults (radius, shadow, gray ramps, the hero → logos → 3 features → testimonials → pricing → CTA → footer stack) become the model's mental "website". shadcn is a great library; *shadcn defaults shipped unchanged* are a tell.

### 3. Under-specified briefs
"Make a landing page for my app" leaves every design axis open. The model fills open axes with defaults. Human designers fill them with **a point of view** drawn from the subject: its industry, materials, audience, era, culture. The fix is to force the subject into the brief (see `05-process/02-design-brief-template.md`).

### 4. Whack-a-mole substitution
Ban one default and the model moves to the *next* default. Anthropic saw Space Grotesk appear once Inter was banned. Ban purple and you get teal-on-dark. Ban cream-and-serif and you get black-with-acid-green. Banned lists help but are never enough on their own. The model needs **positive generative direction**, not only prohibitions.

### 5. No eyes
The model writes code without seeing the render. It cannot notice cramped spacing, a hero that is 40% empty, text that wraps badly, or a palette that looks muddy. Human taste is mostly *looking and reacting*. Every serious anti-slop skill now adds a rendered check (headless screenshots, detectors, critique passes).

### 6. Safety bias in tone
Models are trained to be helpful and inoffensive. That shows up visually as timidity: medium weights (400 vs 600), small size jumps (1.25×), muted palettes evenly spread, gentle motion everywhere, nothing that could be "too much". Great design commits. One element is allowed to be *too much*.

### 7. Text-first thinking
A language model thinks in words, so it builds **text-based websites**: headline, paragraph, bullet, button. Award-winning sites are often image-led, object-led, or interaction-led (a 3D product you can spin, a drivable world, a particle system that becomes navigation). The model rarely reaches for the *artifact* because it rarely sees one in text form.

### 8. Context cost
Packing taste rules into every prompt costs tokens. So taste is usually left out. Skills that load on demand (~400 tokens for Anthropic's frontend-design) fix this.

### 9. Invented content
With no real content, the model invents it: fake stats ("10x faster", "99.9% uptime"), fake testimonials, fake logos, lorem-ish feature copy. Invented content forces generic layouts, because there's no real substance for the design to express.

## What the "AI look" is made of (short form)

| Axis | Default the model reaches for |
|---|---|
| Font | Inter, Roboto, system sans; or Space Grotesk / Geist / Plus Jakarta Sans as "creative" swaps; one thin serif headline with an italic accent word as "tasteful" (full list: slop catalog, Typography) |
| Color | Purple→blue gradient on white; or near-black with one neon accent; or cream + serif + terracotta; muted palette evenly spread |
| Layout | Centered hero, badge pill above headline, two CTAs, logo strip, 3 identical icon cards, alternating image/text rows |
| Components | Rounded-2xl cards, one radius everywhere, soft gray shadow `rgba(0,0,0,.1)`, pill buttons |
| Type details | ALL-CAPS tracked eyebrow above every heading, "01 / 02 / 03" section numbers, one colored word in the headline |
| Motion | Fade-and-slide-up on every section, hover lift on every card |
| Copy | "Unlock the power of…", "Seamlessly…", "Built for the future of…", invented metrics |
| Imagery | Abstract gradient blobs, glassmorphism panels, fake app window, emoji as icons |

Full catalog: [02-slop-catalog.md](02-slop-catalog.md).

## The Designmaker thesis

AI design gets better when the model is given four things it lacks:

1. **A subject-specific world**: a concrete subject, audience, and job, and visual choices derived from that subject's materials and vernacular (not from "websites in general").
2. **Generative direction**: explicit, reasoned rules with numbers. "Weights at extremes: 200 vs 800" beats "use good typography".
3. **Diversity forcing**: generate several directions, deliberately discard the most probable one, or deal choices from curated libraries so builds don't converge.
4. **Eyes**: render, screenshot, critique against a checklist, fix, repeat.

And it needs **knowledge** a generalist model holds only shallowly: color science, typographic craft, motion timing, and what actually wins on Awwwards. That's what the rest of this repo is.

## Related
- [02-slop-catalog.md](02-slop-catalog.md): exhaustive list of tells
- [03-existing-ai-design-skills.md](03-existing-ai-design-skills.md): what others have built
- [04-techniques-that-fix-ai-design.md](04-techniques-that-fix-ai-design.md): meta-techniques that work
