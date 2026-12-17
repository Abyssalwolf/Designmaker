# Playbook: Experience (Portfolios, Launches, Stories, Showcases)

> **Target build budget:** Read this playbook + `templates/BRIEF.md`. Pull `references/04-craft/05-creative-techniques.md` when implementing custom WebGL/Canvas/SVG filters, and `04-craft/07-style-lenses-and-movements.md` if you want an extra art-movement lens during Directions.

---

## 1. Artifact-first framing & world commitment
1. **The artifact leads; interface recedes:** Keep copy briefs ultra-light — the work, object, or interactive story *is* the page. Do not pad an `Experience` surface with SaaS feature lists, pricing blocks, or marketing filler.
2. **One world, radical conviction:** Derive every visual and interactive decision from 10 concrete materials/artifacts of the subject's world. Name the generic default on every axis (font, palette, hero, layout, motion) and refuse it. Generate 3–5 genuinely divergent directions and roll among the top 3 when autonomous.
3. **First-second invitation:** Give the visitor something tactile to *do* or *feel* within the first second — dragging, scrubbing, orbiting, painting, peeling, or triggering a responsive spatial state — not a passive hero waiting for scroll.
4. **Honesty & authorship:** Show real work or clearly labeled placeholders (`[Real project film needed]`). Never fabricate client logos, awards, or exhibition counts.

---

## 2. Visual medium, art direction & palette boldness
1. **Pick the highest-impact visual medium (`04-craft/06`):**
   - Full-bleed photography with unified lens/lighting/grain language and `<picture>` viewport-specific crops (`object-position`, `fetchpriority="high"`).
   - Bespoke editorial/print plates integrated seamlessly into the surface (`mix-blend-mode: multiply` on light paper, `screen` on dark stage, or SVG `<feColorMatrix>` brand-locked duotone).
   - Direct-manipulation 2D Canvas, SVG filter choreography, or compressed WebGL/Three.js scene with graceful static fallback.
2. **Palette strategy (`02-color/05` & `07`):**
   - Own one unforgettable chromatic identity (monochrome + single electric slash, full-bleed color-blocked poster sequence, editorial two-ink risograph, or calibrated dark museum lighting where luminous work floats).
   - Build hue-shifted OKLCH ramps via `scripts/ramp.py`; verify all readable text & interactive UI controls still clear WCAG AA + APCA via `scripts/contrast.py` (never sacrifice legibility for atmosphere).
3. **Expressive typography (`04-craft/01`):**
   - Select faces by Kupferschmid form model, Beier legibility, and Spiekermann historical provenance — zero reflex slop fonts.
   - Push extreme scale contrast (≥ 4×–8× display-to-body jump; monumental `clamp()` viewport headlines, tight `-0.03` to `-0.05em` display tracking, disciplined `12–14px` tabular index metadata). Ensure all labels including SVG/canvas readouts stay ≥ 12px.

---

## 3. Composition, second act & fluid motion physics
1. **Non-template layout models (`04-craft/02`):**
   - Full-bleed poster sequence (each band owns its own color/scale), scrollytelling split (pinned artifact + concise narrative steps), typographic project index with cursor-lerped media preview, horizontal scroll gallery, or interactive 2D spatial canvas.
   - Use asymmetric splits, intentional edge tension/bleed, optical alignment (concentric radii $R_{\text{inner}} = \max(0, R_{\text{outer}} - \text{padding})$, visual weight compensation, play-triangle centroid offset), and **zero nested cards**.
   - **Planned Second Act:** Never drop from an extraordinary hero into a plain grid. Carry the world's signature mechanic or visual rhythm through every chapter down to an authored sign-off/footer.
2. **Choreography & real second-order motion physics (`04-craft/03`):**
   - **One authored focal moment** (4-stage arrival: *Establish → Hero → Support → Invite*, overlapping phases ≤ 1.5 s, skippable if longer).
   - **Spatial springs (Apple WWDC / Josh Comeau / M3):** Tune perceptually by damping ratio $\zeta$ and response $T$ ($\omega_0 = 2\pi/T$, $k = m\omega_0^2$, $c = 2\zeta\sqrt{km}$):
     - Weighted tactile settle: $\zeta \approx 0.82, T \approx 0.45\text{ s}$ (`stiffness: 195, damping: 23, mass: 1`)
     - Playful signature toy: $\zeta \approx 0.68, T \approx 0.42\text{ s}$ (`stiffness: 224, damping: 20, mass: 1`)
     - Utility nav/controls: fast ease-out (`100–180 ms`, zero overshoot).
   - **Gesture handoff:** Project release flick velocity ($\text{Distance} = \frac{(v_0/1000)\cdot d}{1 - d}$, $d = 0.998$ scroll / $0.990$ cards), dismiss overlays on distance > 40% **or** flick velocity > `0.45 px/ms`, and apply UIKit rubber-banding ($f(x) = (1 - \frac{1}{0.55x/d + 1})d$) at drag boundaries.
   - **Scroll-linked motion:** Prefer scrubbed progress (`scroll()`/`view()` or ScrollTrigger `scrub`) over repetitive reveal fade-ups. Keep content visible without JS.
3. **Sensory & performance guardrails:**
   - Sound is **strictly opt-in** with a persistent mute control.
   - Pause Canvas/WebGL/rAF loops when off-screen (`IntersectionObserver`) or tab-hidden (`visibilitychange`); target 60 fps on mid-range mobile; disable hover-only pointer tricks on `@media (hover: none)` and provide touch/keyboard equivalents.
   - Design an intentional `prefers-reduced-motion: reduce` path (preserve state meaning and visual drama via clean crossfades/static framing while removing large spatial travel and auto-play).

---

## 4. Verification gates
1. Theme all browser surfaces (`::selection`, `:focus-visible`, scrollbar, custom favicon) and ensure `[hidden] { display: none !important; }`.
2. Run `python scripts/slop_check.py <src>` → 0 unexplained tells.
3. Run `python scripts/shoot.py <page> --out <dir> --audit --sizes 390x844,768x1024,1440x900,2560x1440` (capturing multiple scroll bands + interactive states via `--query`/`--click`/`--eval`) → verify zero runtime errors, zero overflow, legible contrast, touch targets, and crisp composition across every viewport.
