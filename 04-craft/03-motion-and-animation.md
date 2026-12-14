# Motion and animation

> Motion explains change, creates continuity, gives feedback, and expresses voice. AI motion is "fade up on everything". Great motion has a thesis.

## 1. The motion thesis (write before animating)

- **Focal moment**: the *one* authored sequence (load, hero, a key transition) that deserves craft.
- **Continuity**: which state, layout or page changes need explanation (shared elements, morphs)?
- **Feedback**: which actions need acknowledgment (press, save, error)?
- **Voice**: what's the *material* of motion in this world? Springy rubber, heavy machinery, liquid, paper flipping, magnetic snapping, film cuts?
- **Budget**: what's expensive, and how often does it run?

The focal moment must come from the world. Generic fade-and-rise, hover lift, parallax layers and scroll reveals are not a thesis.

## 2. Durations

| Duration | Use |
|---|---|
| 0–100 ms | instant feedback (press state, toggles) |
| 100–150 ms | micro-interactions, hover |
| 150–250 ms | tooltips, dropdowns, small state changes |
| 200–300 ms | modals, drawers, panels (UI animations stay ≤ 300 ms) |
| 300–500 ms | layout changes, view transitions |
| 500–800 ms | an authored focal entrance |
| 800–2000 ms | cinematic sequences, loaders, hero choreography (Experience mode only) |

Rules (Emil Kowalski, Vercel, Impeccable):
- **Exit ~20% faster than entrance.** Close things faster than you open them.
- Larger elements and longer distances → longer durations.
- Frequent interactions (used 100×/day) should be fast or not animated at all.
- Don't animate numbers that update every second.
- Spinners: ~150–300 ms show-delay and ~300–500 ms minimum visible time (avoid flicker).
- Autoplaying motion > 5 s needs a pause/stop control.

## 3. Easing

| Situation | Easing |
|---|---|
| Entering / appearing | **ease-out** (decelerate into place) |
| Exiting / leaving | ease-in (accelerate away), shorter |
| Moving/morphing on screen | ease-in-out |
| Hover color/opacity | ease or linear-ish |
| Constant motion (marquee, rotation) | linear |
| Default | ease-out |

Useful curves:
```css
--ease-out-expo:  cubic-bezier(0.16, 1, 0.3, 1);    /* confident arrival; the award-site favorite */
--ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);
--ease-out-back:  cubic-bezier(0.34, 1.56, 0.64, 1); /* slight overshoot, playful (use rarely) */
--ease-in-out-cubic: cubic-bezier(0.65, 0, 0.35, 1);
--ease-in-expo:   cubic-bezier(0.7, 0, 0.84, 0);
/* CSS linear() can approximate springs: */
--spring: linear(0, 0.009, 0.035 2.1%, 0.141, 0.281 6.7%, 0.723 12.9%, 0.938 16.7%, 1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, 0.991, 0.977 51%, 0.974 53.8%, 0.975 57.1%, 0.997 69.8%, 1.003 76.9%, 1);
```

- **Springs** (mass/stiffness/damping) feel physical and are interruptible: Motion (formerly Framer Motion), react-spring, GSAP, or `linear()` approximations. Good for drag, toggles, sheets.
- **No bounce/elastic by reflex.** Overshoot is a personality choice for playful worlds.
- **One easing family per site** gives motion a consistent voice.

## 4. Craft rules

- **Enter from `scale(0.95)` + opacity, never `scale(0)`.** Press feedback: `:active { transform: scale(0.97) }`.
- **`transform-origin` at the trigger** (a menu grows from its button).
- **Animate the child, not the hovered parent**, to avoid hover flicker as the element moves.
- **Animate `transform` and `opacity`** for reliability; also use `filter: blur()`, `clip-path`, masks, `backdrop-filter`, shadows and color when they're smooth and bounded. Avoid animating `width/height/top/left/margin` (use FLIP).
- `will-change` only during the animation.
- **Never `transition: all`.**
- **Content visible by default.** Don't hide content at `opacity: 0` waiting for JS; animate *from* a visible state, or use `@starting-style` and progressive enhancement.
- **Stagger**: 30–80 ms per item, cap total at ~400–600 ms; only for things that are actually a list.
- **Interruptibility**: animations must reverse cleanly when the user changes their mind (springs, WAAPI, GSAP handle this; CSS keyframes don't).
- **Blur < 20px** to mask transitional imperfection without perf cost.

## 5. Choreography (the focal moment)

Build a load or hero sequence like a film shot:
1. **Establish** (0–300 ms): background/color/atmosphere.
2. **Hero element** (200–900 ms): the main object or type arrives with the strongest easing.
3. **Supporting** (600–1100 ms): nav, secondary text, CTA follow with smaller motion.
4. **Invite** (1100 ms+): a subtle idle loop or cursor reaction says "touch me".

Overlap phases (start the next before the previous ends). Total ≤ ~1.5 s for Persuade; can be longer for Experience if skippable.

## 6. Scroll-linked motion

- **Scrub, don't trigger**: tie progress to scroll position so users control time (GSAP ScrollTrigger `scrub: true`, or CSS `animation-timeline: scroll()` / `view()`).
- **Pinning**: hold a section while its internal animation plays (product exploded view, step-by-step).
- **Smooth scroll** (Lenis): inertia makes scrubbed animations feel cinematic. Respect native behavior: no hijacking of keyboard, anchors or accessibility tools; disable on reduced-motion.
- **Velocity effects**: skew/stretch content or change marquee speed with scroll velocity.
- **Parallax** only when layers mean something (depth of a real scene), not as a universal effect.
- **CSS scroll-driven animations** (Chrome/Edge/Safari; Firefox behind a flag): zero JS, main-thread-free. Always ship a static fallback.

```css
@supports (animation-timeline: view()) {
  .reveal { animation: reveal linear both; animation-timeline: view(); animation-range: entry 10% cover 40%; }
}
@keyframes reveal { from { opacity: .2; transform: translateY(40px) scale(.98); } }
```

## 7. Page and state transitions

- **View Transitions API**: same-document in all major browsers; cross-document (MPA) without Firefox at last check. Shared-element morphs: a card expanding into a detail page, a thumbnail becoming the hero.
```css
@view-transition { navigation: auto; }
.card-img { view-transition-name: var(--vt-name); }
::view-transition-old(root), ::view-transition-new(root) { animation-duration: .45s; animation-timing-function: cubic-bezier(.16,1,.3,1); }
```
- **WebGL transitions**: dissolve via noise, wipe from the cursor, liquid distortion, color floods (Studiogusto).
- **Barba.js / Swup / Astro view transitions / Nuxt and Next routers** for SPA-like transitions on content sites.
- `@starting-style` for animating elements in from `display: none` (all modern browsers).

## 8. Reduced motion

Every animation needs a `prefers-reduced-motion: reduce` path. **Reduce, don't remove meaning**: keep opacity and color changes that confirm state, remove large spatial movement, parallax, auto-play, smooth-scroll inertia and zooms.
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
```
(Blunt but safe. Better: design an intentional reduced version per component.)

## 9. Tools

| Tool | Use |
|---|---|
| CSS transitions / keyframes / `@starting-style` / scroll-driven animations | most UI motion |
| Web Animations API | interruptible, programmatic, no deps |
| **GSAP** (+ ScrollTrigger, SplitText, Flip, MorphSVG, all free since 2025) | complex timelines, scroll choreography, text splitting |
| **Motion** (formerly Framer Motion) | React/vanilla springs, layout animations, gestures |
| **Lenis** | smooth scroll |
| **Rive** | interactive state-machine animations (illustrations, characters, icons) |
| **Lottie** | After Effects exports |
| **Theatre.js** | timeline editor for Three.js/DOM choreography |
| **Anime.js v4** | lightweight timelines (its own site won SOTM) |
| AutoAnimate | zero-config list transitions |

## 10. Motion QA
- [ ] One focal moment, specific to the world
- [ ] No fade-up on every section; no hover-lift on every card
- [ ] Durations ≤ 300 ms for UI; exits faster than entries
- [ ] Ease-out for entrances; one easing family
- [ ] Interruptible; no layout-property animation
- [ ] Content visible if JS fails
- [ ] Reduced-motion path designed
- [ ] 60 fps on a mid-range phone; loops pause off-screen / when the tab is hidden
