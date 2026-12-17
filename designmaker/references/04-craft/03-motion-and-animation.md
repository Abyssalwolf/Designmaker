# Motion and animation

> **Quick-Reference Decision Card (Motion Physics & Restraint)**
> 1. **Pass the Frequency-of-Use filter first (§1b):** High-frequency utility controls (`⌘K`, tabs, list nav, checkboxes, dropdowns) stay **instant (`0–120 ms`) or unanimated** — speed beats delight. Reserve rich choreography for low-frequency moments.
> 2. **Separate Spatial vs. Effects motion (Material 3 / Apple WWDC):** Use **spring physics** for position/scale/drag so gestures stay interruptible; use **critically damped / ease-out curves (zero overshoot)** for opacity, color, and blur.
> 3. **Parameterize springs perceptually (§3b):** Tune by **damping ratio $\zeta$** (`1.0` crisp/no bounce, `0.80–0.88` subtle tactile settle, `<0.70` playful toy only) and **response $T$**, or convert to `(stiffness, damping, mass)`.
> 4. **Honor gesture momentum & rubber-banding (§3c):** Project flick velocity ($d = 0.998$ scroll, $0.990$ cards), dismiss sheets on **distance > 40% OR flick velocity > 0.45 px/ms**, and apply non-linear edge resistance instead of hard stops.
> 5. **Hard floor:** Animate compositor properties (`transform`, `opacity`, `clip-path`, `filter`), exit ~20% faster than entry, keep content visible if JS fails, and always ship a `prefers-reduced-motion` path.

> Motion explains change, creates continuity, gives feedback, and expresses voice. AI motion is "fade up on everything". Great motion has a thesis.

## 1. The motion thesis (write before animating)

- **Focal moment**: the *one* authored sequence (load, hero, a key transition) that deserves craft.
- **Continuity**: which state, layout or page changes need explanation (shared elements, morphs)?
- **Feedback**: which actions need acknowledgment (press, save, error)?
- **Voice**: what's the *material* of motion in this world? Springy rubber, heavy machinery, liquid, paper flipping, magnetic snapping, film cuts?
- **Budget**: what's expensive, and how often does it run?

The focal moment must come from the world. Generic fade-and-rise, hover lift, parallax layers and scroll reveals are not a thesis.

## 1b. Choosing motion physics by world and frequency of use

Before picking an easing curve or spring, pass every candidate animation through **two filters** (Apple WWDC *Designing Fluid Interfaces*, Material Design 3 Expressive, Emil Kowalski, Rauno Freiberg):

### Filter 1: Frequency of use ("Speed beats delight — decide what NOT to animate")
- **High-frequency actions (triggered dozens–hundreds of times/day):** Command palettes (`⌘K`), keyboard list navigation (`J/K`), dropdown menus, checkboxes, inline filters, tooltips, rapid tab switches → **0–120 ms crisp response or NO spatial animation at all.** Animating repeated utility controls adds perceived latency and exhausts power users.
- **Medium-frequency transitions (state/context changes):** Opening a drawer or modal, expanding a row, switching views, confirming a save → **150–300 ms** fast spatial movement that clarifies *where* things came from and *where* they went.
- **Low-frequency focal moments (once per visit or milestone):** Hero arrival, onboarding completion, major mode reveal (`Persuade` / `Experience`) → **300–800 ms** authored choreography that carries the brand's voice.

### Filter 2: Spatial springs vs. effects curves (Material 3 & Apple WWDC)
Separate *movement in space* from *changes in appearance*:
- **Spatial motion (position, scale, shape, drag release, sheets):** Use **spring physics** (parameterized by **damping ratio $\zeta$** and **response/stiffness**, or CSS `linear()` spring approximations) so gestures remain **interruptible** and preserve velocity when redirected mid-flight.
  - $\zeta = 1.0$ (**critically damped**): fast, crisp arrival with zero bounce — right for precision tools, finance, medical, editorial, sovereign `Operate` apps.
  - $\zeta = 0.72–0.85$ (**lightly underdamped**): subtle tactile settle — right for tactile hardware, consumer apps, playful utilities.
  - $\zeta < 0.65$ (**bouncy**): toy/game worlds only; never default.
- **Effects motion (opacity, color, tint, blur):** **Never overshoot.** Use critically damped or simple ease-out curves (`100–200 ms`) so color and opacity never flicker past 100%.

### World-to-physics selection map
| Subject world | Motion character | Spatial curve / Spring | What stays instant |
|---|---|---|---|
| **Precision instrument / Swiss / Editorial / Finance** | Crisp mechanical detent, zero overshoot | Fast ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`) or critical spring ($\zeta = 1.0$, fast response) | Hover states, table sorting, command palette, tabs |
| **Tactile consumer / Hardware / Physical craft** | Weighted inertia, subtle tactile settle | Damped spring ($\zeta \approx 0.80–0.88$), velocity-preserving drag | Typing, form validation clears, list selection |
| **Playful / Creative / Toy / Brand launch** | Expressive elastic momentum on the **one** focal moment | Underdamped spring ($\zeta \approx 0.68–0.78$) for signature play only; calm ease-out elsewhere | Utility nav, form inputs, focus rings |
| **Archival / Long-form `Read` / High-stress safety** | Near-stillness; clarity over spectacle | Subtle opacity/color shifts only (`120–180 ms`), no spatial sliding | Everything except direct state feedback |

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

### 3b. Second-order spring physics: translating perceptual tuning to code (Apple WWDC & Josh Comeau)

Spring animations replace arbitrary durations with physical simulation:
- **Mass ($m$):** Object heft/inertia. Higher mass accelerates slower and carries more momentum into overshoot.
- **Stiffness / Tension ($k$):** Spring tightness. Higher stiffness snaps rapidly; lower stiffness drifts lazily.
- **Damping / Friction ($c$):** Opposing drag that removes energy from the system.

Because raw `(k, c)` numbers are unintuitive to tune by eye, Apple's WWDC *Designing Fluid Interfaces* (2018) and *Animate with Springs* (2023) parameterize springs by **damping ratio ($\zeta$)** and **frequency response / period ($T$, seconds)**, which convert directly to web animation libraries (Motion, react-spring, custom `rAF`):

$$\omega_0 = \frac{2\pi}{T}, \qquad k = m \cdot \omega_0^2, \qquad c = 2 \zeta \sqrt{k \cdot m}$$

| Feel / Role | Damping ratio ($\zeta$) | Response ($T$) | Equivalent (`m:1`, `k`, `c`) | Use for |
|---|---|---|---|---|
| **Crisp detent (critically damped)** | `1.00` | `0.22 s` | `stiffness: 815, damping: 57` | Precision toggles, inspector drawers, sovereign `Operate` UI |
| **Standard spatial sheet** | `0.90` | `0.35 s` | `stiffness: 322, damping: 32` | Modals, bottom sheets, view expansions, shared-element morphs |
| **Weighted physical settle** | `0.82` | `0.45 s` | `stiffness: 195, damping: 23` | Hardware dials, tactile cards, editorial drawers |
| **Playful signature spring** | `0.68` | `0.42 s` | `stiffness: 224, damping: 20` | One toy/signature moment in a playful world (never utility chrome) |
| **Effects (opacity / color / tint)** | `≥ 1.0` (no spring) | `120–180 ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Fades, hover fills, focus rings — **never overshoot** |

### 3c. Gesture momentum, velocity projection, and rubber-banding (Apple WWDC & Emil Kowalski)

Direct-manipulation gestures feel dead when they stop abruptly on pointer release or require dragging all the way across the screen:

1. **Velocity handoff & momentum projection:** When a user releases a drag or flick with velocity $v_0$ (`px/s`), project where it naturally wants to rest using UIKit's deceleration constant ($d = 0.998$ for fluid scrolling, $d = 0.990$ for snappy cards/drawers):
   $$\text{Projected Distance} = \frac{(v_0 / 1000) \cdot d}{1 - d}$$
   Snap to the nearest target/detent relative to `currentPos + projectedDistance`, and pass the user's release velocity directly as the spring's initial velocity so the handoff is seamless.
2. **Dual-threshold gesture dismiss (Vaul / native sheets):** Dismiss a draggable drawer, toast, or lightbox when **either** drag distance exceeds `~35–45%` of the panel **or** release flick velocity exceeds `~0.45 px/ms` in the dismiss direction — so a quick short flick works just as reliably as a slow pull.
3. **Rubber-banding at boundaries:** When dragging past min/max limits by distance $x$ within range dimension $d$, apply non-linear asymptotic resistance instead of a hard brick wall:
   $$f(x) = \left(1 - \frac{1}{\frac{0.55 \cdot x}{d} + 1}\right) \cdot d$$
   On release, snap back with a critically damped or lightly damped spatial spring ($\zeta \approx 0.92$).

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
