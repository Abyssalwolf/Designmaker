# Patterns of memorable sites

> What award winners do that AI-generated sites don't. Distilled from the case studies, the SOTY/SOTM list, and the Awwwards criteria.

## The core difference

| AI default site | Award-winning site |
|---|---|
| A document about the product | An **experience of** the product's world |
| Text explains | Objects, interaction and motion *demonstrate* |
| Sections stacked | A **journey** with pacing: build-up, peak, release |
| Generic container (cards) | A **metaphor** as container (ice blocks, a drivable world, an armillary sphere) |
| Effects scattered | One signature system, rigorously carried through |
| Silent | Often **sound** (opt-in) |
| Uniform pacing | **Rhythm**: dense, then empty; loud, then quiet |
| Interface visible | Interface recedes; content leads |
| Default browser chrome | Cursor, scrollbar, selection, favicon, 404, loader all authored |

## 22 patterns

### Concept
1. **One metaphor, carried everywhere.** Igloo: ice. Floema: nature + CNC. Lando: the helmet. The metaphor sets the palette, type, motion, transitions and even the loader.
2. **The subject's own artifact becomes the design system.** Helmet → palette. Manufacturing process → typeface ink traps. Find the artifact.
3. **Navigation as experience.** A drivable world, a puzzle, an orbiting sphere, particles that become shapes per link. Moving through the site *is* the content.
4. **Narrative arc.** Intro → exploration → climax → resolution. Scroll is a timeline, not a list.

### First impression
5. **An authored loader.** Not a spinner: a sequence that sets the world (counting up in the brand's type, an object assembling, a preloaded sound sting). Keep it short (< 2–3 s), and make it a reason to wait.
6. **First viewport = the most characteristic thing.** A giant object, a typographic statement, an interactive toy. Not a headline + subhead + 2 buttons.
7. **Immediate interactivity.** The cursor does something within the first second (reactive overlay, fluid, magnetism, light).

### Motion and scroll
8. **Smooth scroll with authored scrubbing** (Lenis + GSAP ScrollTrigger): animations tied to scroll *position*, not triggered once. Users feel in control of time.
9. **Pinning and horizontal sections**: the page pauses while content changes in place.
10. **Cinematic page transitions**: shared-element morphs, WebGL wipes from the cursor position, color floods. No hard page reloads.
11. **Kinetic typography**: split text revealing by line/word/char, variable-font axes animating, type distorted by shaders, marquee bands.
12. **One easing family.** Usually a strong ease-out (`expo.out`, `cubic-bezier(.16,1,.3,1)`) or custom springs, used consistently. Motion has a voice.

### Rendering
13. **Real-time 3D over video** (Igloo, Floema): interactive, crisp, smaller.
14. **Cheap fakes for expensive effects**: fake DOF, billboard bloom, low-res fluid sims, baked AO, matcaps.
15. **Render on demand**: stop the loop when idle; lazy-compile shaders; test on low-end phones.
16. **Post-processing as color grade**: chromatic aberration, grain, bloom, vignette, applied consistently like a film look.

### Sensory
17. **Sound design**: ambient bed + UI SFX + audio-reactive visuals; always opt-in with a clear mute.
18. **Texture**: grain, paper, halftone, real materials. Flat vector is the exception.
19. **Custom cursor** that means something (shows action, magnetizes to targets, carries a label like "Drag" / "Play"), never one that hides the system cursor's usefulness.

### Detail and personality
20. **Easter eggs**: a sleeping favicon, a seasonal sculpture, a hidden game, a Konami code, a console message for developers.
21. **Every touchpoint authored**: link hovers, footer, 404, selection color, scrollbar, focus rings, tab title when the tab is inactive ("Come back 👀" is a cliché by now; do something world-specific).
22. **Community and living content**: leaderboards, visitor messages, real-time data, time-of-day or seasonal changes.

## What juries reward (Awwwards weights)

- **Design (40%)**: visual craft, consistency, typography, color, composition. *A coherent world.*
- **Usability (30%)**: it still works: navigation is clear, performance good, mobile works, accessible. *Immersion that doesn't trap you.*
- **Creativity (20%)**: something unseen, or a known technique used in a new context.
- **Content (10%)**: real, well-written, worth experiencing.

Note **usability is 30%**. Winners are immersive *and* navigable (the Igloo jury said exactly that). Escape hatches matter: skip intro, mute, a menu, a quality toggle, respawn.

## Patterns that work *without* WebGL

Not every project can afford 3D. Award-level craft is reachable with CSS/SVG/Canvas:
- Typographic sites: giant variable-font display, kinetic type, editorial grids (Pangram Pangram, Locomotive, Obys).
- **View Transitions API** for shared-element page morphs.
- **Scroll-driven animations** (`animation-timeline: scroll() / view()`) for parallax, reveals and progress, with CSS only.
- SVG filters (`feTurbulence`, `feDisplacementMap`) for liquid, grain and distortion.
- Canvas 2D generative art (flow fields, particles, noise) at low cost.
- Lottie/Rive for illustrated, state-machine-driven animation.
- Color-blocked section journeys; committed palettes.
- Bold photography direction with consistent grading.

## Anti-patterns even award sites fall into

- 8-second loaders; scroll-jacking that fights the trackpad; no way to skip.
- Text as images / canvas (inaccessible, unsearchable).
- Mobile as an afterthought ("best viewed on desktop").
- Effects that don't relate to the concept (particles because particles).
- Low-contrast gray text on dark for "elegance".

**Designmaker stance:** take the ambition and the authorship; keep the usability floor.
