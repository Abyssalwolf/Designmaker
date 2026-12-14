# Case studies: how award winners are built

> Concrete techniques from published case studies. Paraphrased; see [SOURCES.md](../SOURCES.md).

---

## Igloo Inc (abeto × Bureaux): SOTY + Developer SOTY 2024
*Landing page for the parent company of Pudgy Penguins.* [Awwwards case study](https://awwwards.com/igloo-inc-case-study.html)

- **Concept**: an icy, technological world. Each portfolio project is **frozen inside its own block of ice**.
- **Process**: grey-box mockups → short untextured "previs" animations → art. Bureaux supplied moodboards, renders and 3D assets.
- **Procedural detail**: identical ice blocks looked repetitive while scrolling, so they wrote a **procedural crystal-growth algorithm** that grows unique ice inside each base shape.
- **Intro**: an in-engine (real-time, not video) outdoor ice scene with custom shaders for a tech feel.
- **Transitions**: chromatic aberration + "tech" displacement + frost effect.
- **Links section**: a **particle simulation that forms a different shape per link**. Custom VDB-volume exporter compresses Houdini data for the browser. Particles shift color with speed and glow when they change. **Music and SFX are synced to particle motion.**
- **UI inside WebGL**: glitch via a simple shader; **text scrambles done by offsetting an SDF texture** instead of DOM changes (no style recalc).
- **Performance**: tested on low-end devices throughout; custom geometry exporters; textures loaded and shaders compiled in the background.
- **Stack**: Three.js, three-mesh-bvh, Svelte, GSAP, Vite; Houdini, Blender, Figma, Photoshop, DaVinci Resolve (sound).
- **Jury note**: immersive 3D experience that's still **easy to navigate**, scroll-driven.

**Lessons**: a single material metaphor (ice) carried through every element; procedural variety instead of repetition; sound as part of the system; real-time beats video.

---

## Lando Norris (OFF+BRAND.): SOTY 2025
*Personal-brand hub for the F1 driver.* (DesignRush; Codrops OFF+BRAND story)

- **Brief**: translate Lando's young, fun energy into a high-performance platform: results, sponsors, merch, off-track life.
- **Palette**: **high-contrast neon taken from his helmet design**. The color comes from the subject's own artifact.
- **Hero**: large hero image with **reactive overlays that follow the cursor**; shapes take cues from the helmet.
- **Structure**: "On Track" (results) vs "Off Track" (culture) modular split; a **helmet archive** of special-edition designs.
- **Motion**: speed-inspired animation; bold typography; 3D/WebGL.
- **Process**: built in under two months, then held ~six months before launch.

**Lessons**: the brand's most iconic object (the helmet) becomes palette, motif and archive. Content architecture mirrors the person's real dual life.

---

## OFF+BRAND. studio practice (Codrops, Aug 2026)
- **Trevor Noah**: homepage as a collage of ideas, **flat 2D with curated WebGL** so the tech never becomes the point; each career strand gets its own personality inside one system.
- **Steven**: the **interactive canvas *is* the navigation**, modeled on an armillary sphere connecting four pillars, instead of separate pages. Load speed and instant response prioritized.
- **Manifesto**: an online **puzzle**, built over ~2 years, as a navigation-as-experience sandbox.
- **Aether 1**: cinematic scroll-timed motion; an AI chat assistant placed *inside* the 3D scene.

---

## Aether 1 (OFF+BRAND.): fictional earbud launch
[Codrops](https://tympanus.net/codrops/2025/08/06/building-aether-1-sound-without-boundaries/)

- **Concept**: "sound without boundaries". The **scroll loops infinitely**, with seven anchors guiding progression.
- **Pipeline**: Midjourney sketches → real-size reference → Cinema 4D → AO baked in Redshift → GLB. One camera orbits along two circular paths around a null target.
- **Animation**: baked clips **driven by scroll progress** through Three.js AnimationMixer; empties trigger interactions.
- **Particles**: GPGPU flow-field particles (Simplex 4D noise) in ping-pong textures.
- **Infinite loop trick**: two copies of the scene (A/B) swapped, merged by a fullscreen orthographic pass.
- **Scroll**: Lenis with manual `scrollTo`/`stop`/`start`; `syncTouch` for mobile.
- **Cursor**: a **fluid simulation at 7.5% resolution** drives a blue overlay, Fresnel mask and RGB shift.
- **Audio**: one frequency band drives waves, particles and a touchpad visualizer; a Web Audio low-pass filter during hover/transitions.
- **Cheap fakes**: depth of field via `smoothstep` in shaders; billboard bloom; glass = MeshStandardMaterial + matcap via `onBeforeCompile`; low-poly raycast proxies. **60 fps on an iPhone SE (2020).**
- **Stack**: Three.js, GSAP, Lenis, lil-gui, Webflow front end.

**Lessons**: fake expensive effects; run sims at tiny resolution; audio-reactive visuals make a product about sound *feel* like sound.

---

## Floema (Bürocratik): SOTM May 2026
*Furniture brand: product catalog + nature/material story, ~50/50 sales vs brand.* [Awwwards case study](https://www.awwwards.com/floema-spaces-for-people-made-for-life.html)

- **Brand**: "F" logo shaped like an upward arrow; typeface **Zimula** with rounded ink traps echoing **CNC manufacturing**; ® counter removed on purpose; print uses fluorescent green foil + black screenprint. *Type derived from the production process.*
- **3D catalog**: 230+ real-time product models. Soft shadows (PCSS adapted from drei + interleaved-gradient noise) generated from geometry, cached once the model stops; **render loop stops when the scene is still**.
- **CMS pipeline**: uploaded GLBs auto-cleaned and compressed (glTF Transform, Meshoptimizer, Draco), auto-framed; editors set the start camera.
- **Living details**: the About-page "F" sculpture **changes with the seasons**; a kingfisher and an owl with entry/idle/exit animations (owl exit tied to scroll); plant shadows from packed leaf masks with sine sway and noise opacity; birdsong layer.
- **Stack**: Nuxt/Vue, Sanity, Vercel, Lenis, GSAP, Rive, Three.js.

**Lessons**: 3D in service of commerce; nature motifs that *move*; render-on-demand for performance; time-aware content (seasons).

---

## Bruno Simon portfolio (SOTY 2019; SOTM Jan 2026)
*A portfolio you drive.* [bruno-simon.com](https://bruno-simon.com)

- **Concept**: the portfolio is a **game world**; you drive a small car around to discover projects.
- **Stack (2025 version)**: Three.js with **TSL** (Three.js Shading Language) so it runs on **WebGPU or WebGL**; **Rapier** physics; **Howler.js** audio; fonts Amatic SC + Nunito. Code (folio-2025) is MIT on GitHub, including Blender files.
- **Controls**: WASD/arrows, boost, brake, jump, interact, map, mute, respawn; **gamepad, touch, mouse and keyboard** all supported.
- **Systems**: map, achievements with reward tiers, timed circuit with leaderboard, a "whispers" board where visitors leave 30-char messages (moderated), "I'm stuck" respawn, quality setting, original CC0 soundtrack.

**Lessons**: interaction *as* content; community features layered in; escape hatches (respawn, quality toggle, mute) as first-class UI.

---

## Studiogusto (Codrops)
- **Gooey hero**: logo split across RGB channels (blue = alpha, green = logo, red = blurred copy) so the cursor "sticks" to it; react-three-fiber.
- **Page transition**: a WebGL circle in the next page's color grows to fill the viewport; then a **hole opens at the cursor** to reveal the new page.
- **Awards carousel**: blurred balls on a GSAP path + contrast filter = metaball/gooey look.
- **Team grid**: WebGL cards whose UVs stretch with cursor distance + chromatic aberration.
- **Footer logo**: mouse *speed* drives UV distortion.
- **Links**: rounded SVG stroke rotates around the link on hover.
- **Easter egg**: the **favicon falls asleep** after inactivity.
- **Stack**: Next.js static export, Strapi, S3/CloudFront, GSAP, Lenis.

**Lessons**: every touchpoint (links, footer, favicon) gets authored; transitions start from where the user's cursor is.

---

## Other notable case studies to read (Codrops, 2025–26)
- **The Monolith**: composable rendering systems for a 13-scene WebGL epic
- **San Rita**: topographic web experience
- **Pell Mell**: immersive scrolling with restrained interactions and editorial design
- **Dash Creative**, **PX PUSH**: branding concept → interaction design → WebGL (Nuxt + GSAP)
- **Spain Collection**: luxury site → digital ecosystem
- **Ponpon Mania**, **The Underdog's Crown**, **Blood Sugar Battler**, **Warhol Arts**, **Invisible Forces (Phantom.land)**: playful and game-like
- **Cyd Stumpel** interview: award-winning work with modern CSS (view transitions, scroll-driven animations) instead of heavy WebGL

Codrops 2025 trends: animation-led storytelling with GSAP (SplitText and MorphSVG became free), WebGL/3D everywhere, portfolios as playable experiences, AI-assisted "vibe coding", process transparency.
