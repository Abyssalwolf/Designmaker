# Creative techniques: the technical toolkit

> How award-level effects are actually built, with snippets. Organized from cheapest (CSS) to most ambitious (WebGPU). Pick the cheapest technique that delivers the idea.

## Tier 1: CSS-only

### Grain / noise overlay
```css
body::after {
  content: ""; position: fixed; inset: -50%; pointer-events: none; z-index: 100;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  opacity: .06; mix-blend-mode: overlay;
  animation: grain 1s steps(6) infinite;
}
@keyframes grain { 50% { transform: translate(-5%, 3%); } }
@media (prefers-reduced-motion: reduce) { body::after { animation: none; } }
```

### Spotlight reveal with CSS variables
```css
.reveal { mask-image: radial-gradient(circle 180px at var(--mx, 50%) var(--my, 50%), #000 40%, transparent 100%); }
```
```js
addEventListener('pointermove', e => {
  document.documentElement.style.setProperty('--mx', e.clientX + 'px');
  document.documentElement.style.setProperty('--my', e.clientY + 'px');
});
```

### Variable-font hover weight
```css
.link { font-variation-settings: "wght" 400; transition: font-variation-settings .3s cubic-bezier(.16,1,.3,1); }
.link:hover { font-variation-settings: "wght" 800; }
```

### Scroll-driven progress and reveals
```css
.progress { position: fixed; inset: 0 0 auto 0; height: 3px; background: var(--accent); transform-origin: left; animation: grow linear both; animation-timeline: scroll(root); }
@keyframes grow { from { transform: scaleX(0); } }
```

### Others
- **`clip-path` reveals**: `inset()`, `circle()`, `polygon()` animated for wipes.
- **`backdrop-filter`** only when the layering *means* something (real overlays over content).
- **Blend modes**: `mix-blend-mode: difference` for a cursor/nav that inverts over any background; `multiply` for overprint.
- **3D transforms**: `perspective`, `rotateX/Y`, `transform-style: preserve-3d` for card flips, cubes, tilt.
- **Container-query typography**: `cqi` units so type scales with its container.
- **`@property`** to animate custom properties (gradient angles, colors) smoothly:
```css
@property --angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
.ring { background: conic-gradient(from var(--angle), var(--accent), transparent 30%); animation: spin 4s linear infinite; }
@keyframes spin { to { --angle: 360deg; } }
```
- **View Transitions** for page morphs (see motion doc).
- **Anchor positioning** + popover API for tooltips and menus without JS positioning libraries.

## Tier 2: SVG

- **Filters**: `feTurbulence` + `feDisplacementMap` = liquid/wobble/heat-haze on text or images; animate `baseFrequency` or `scale`. `feGaussianBlur` + `feColorMatrix` (alpha contrast) = **gooey metaballs**.
- **Path drawing**: `stroke-dasharray` / `stroke-dashoffset` to draw lines (signatures, routes, diagrams) on scroll.
- **Morphing**: GSAP MorphSVG or Flubber between shapes.
- **Text on path**, animated `startOffset`.
- **Masks and clipPaths** with animated shapes.
- **Hand-drawn feel**: rough.js, or a slight turbulence displacement on strokes.

Gooey filter:
```html
<svg width="0" height="0"><filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"/></filter></svg>
<div style="filter:url(#goo)">…blobs…</div>
```

## Tier 3: Canvas 2D (generative)

- **Flow fields**: particles follow a noise vector field (simplex-noise lib), leaving trails (draw a low-alpha background rect each frame).
- **Particles** that form text or logos: sample pixel positions from text drawn offscreen; particles seek those targets; the cursor repels them.
- **Dithering / halftone** images in real time (ordered Bayer dithering looks retro and distinctive).
- **ASCII rendering** of video or images.
- **Physics** toys (Matter.js): falling letters, stackable stickers, a ball pit of logos.
- **Image sequences** scrubbed by scroll.
- Always: devicePixelRatio scaling, pause when off-screen, cap particle count by device.

Lerped pointer loop pattern:
```js
const p = { x: 0, y: 0 }, t = { x: 0, y: 0 };
addEventListener('pointermove', e => { t.x = e.clientX; t.y = e.clientY; });
(function loop() {
  p.x += (t.x - p.x) * 0.12; p.y += (t.y - p.y) * 0.12;
  el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
  requestAnimationFrame(loop);
})();
```

### Labels on drawn charts, maps and diagrams: avoiding collisions
Collisions are the most common failure of a data-drawn signature: a label slides under the drag handle, two labels overlap at one state, a mark hides behind the HTML panel on top of the canvas. Check every state, not one screenshot. A simple, reliable recipe:

1. **Measure the DOM obstacles** every layout change: `getBoundingClientRect()` of the headline, copy, buttons, panels and controls that sit over the canvas. Convert to canvas coordinates (account for devicePixelRatio) and pad by 8–12px. These are *exclusion boxes*.
2. **Keep a registry of claimed boxes.** Start it with the exclusion boxes. Then claim the space of the things that must not move: the interactive handle (and its travel lane), the data line itself (sample it into small boxes), routes, arrows.
3. **Place labels in priority order** (most important first). For each, try candidate offsets around its anchor: right, left, above, below, then diagonals, at increasing distances (e.g. 8, 16, 28px). Take the first candidate whose box doesn't intersect any claimed box *or the label's own mark*. Claim it.
4. **If nothing fits, drop or abbreviate** the label (or show it only on hover/focus) rather than overlap. Low-priority labels such as soundings and grid values are the first to go.
5. **Re-run on resize and on every state change** of the signature (drag, time, theme), and reserve stable heights in HTML panels so their size doesn't jump and invalidate placement.
6. **Leader lines** (a thin line from label to anchor) let labels sit further away while staying readable.

```js
const hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
function place(label, anchor, claimed, offsets) {
  for (const [dx, dy] of offsets) {
    const box = { x: anchor.x + dx, y: anchor.y + dy, w: label.w, h: label.h };
    if (!claimed.some(c => hit(box, c))) { claimed.push(box); return box; }
  }
  return null; // drop it
}
```

For many labels (maps, scatter plots), use a library: d3-force with collision, or labella.js for timelines.

## Tier 4: WebGL (Three.js / OGL / R3F)

### The standard award stack (2025–26)
**Three.js** (or React Three Fiber + drei) + **GSAP** (ScrollTrigger) + **Lenis** + a framework (Nuxt, Next, SvelteKit, Astro) + Blender/Houdini/C4D for assets. Lightweight alternatives: **OGL**, **regl**, **PixiJS** (2D WebGL), **curtains.js** (DOM-synced planes).

### Common effects
| Effect | How |
|---|---|
| Image hover distortion | plane with image texture; fragment shader offsets UVs by noise × hover strength; RGB split by sampling R/G/B at offset UVs |
| DOM-synced WebGL images | one fullscreen canvas; meshes positioned to match `getBoundingClientRect()` of DOM images; scroll velocity bends them |
| Liquid / ripple transitions | displacement map texture between two images, animated `progress` uniform |
| Noise blobs / organic shapes | sphere geometry with vertex displacement by 3D simplex noise over time; fresnel shading |
| Particles / GPGPU | positions in float textures updated by a compute pass (ping-pong FBOs); millions of points |
| Fluid cursor | low-res Navier–Stokes sim (Pavel Dobryakov's WebGL-Fluid-Simulation is the classic reference) |
| Glass / refraction | MeshPhysicalMaterial (`transmission`, `thickness`, `ior`), or drei `MeshTransmissionMaterial`; cheap version: matcap + fresnel |
| Text in 3D | troika-three-text (SDF), MSDF fonts; scramble via SDF offsets |
| Post-processing | `postprocessing` lib: bloom, chromatic aberration, noise, vignette, DOF, LUT color grading |
| Volumetrics / god rays | raymarching (expensive) or billboard fakes |
| Toon / stylized | custom shading with step functions, outlines (inverted hull or edge detection), halftone shaders |

### Performance rules
- Compress: **Draco** or **Meshopt** for geometry, **KTX2/Basis** for textures; glTF Transform in the pipeline.
- Bake lighting/AO in Blender; use matcaps instead of real lights where possible.
- Instancing for repeated objects; merge geometries; limit draw calls.
- **Render on demand** (stop the loop when nothing moves; Floema).
- Run sims at low resolution (Aether's fluid at 7.5%).
- Compile shaders and upload textures during the loader (`renderer.compileAsync`).
- `IntersectionObserver` + `visibilitychange` to pause.
- Adaptive quality: detect GPU tier (detect-gpu), lower DPR (cap at 1.5–2), and offer a quality toggle.
- Test on a real mid/low phone. Target 60 fps.
- Always a non-WebGL fallback (static image) and a reduced-motion version.

## Tier 5: WebGPU and TSL

- **WebGPU**: compute shaders, better perf; supported in Chrome/Edge, Safari 26+, Firefox (Windows/macOS). Always fall back to WebGL2.
- **TSL (Three.js Shading Language)**: write node-based shaders in JS that compile to both WGSL and GLSL. One codebase for WebGPU and WebGL (Bruno Simon's 2025 portfolio).
- Use for: millions of particles, physics on the GPU, complex sims.

## Audio

- **Howler.js** for sprites and simple playback; **Tone.js** for synthesis/generative music; **Web Audio API** for analysers (FFT → visuals) and filters.
- Audio-reactive: `AnalyserNode.getByteFrequencyData()` → pick a band → drive uniforms (scale, glow, wave amplitude).
- Opt-in, mute persistent in localStorage, duck on tab hide, respect OS settings.

## Illustration and animation tools

- **Rive**: interactive vector animation with state machines (characters reacting to hover/click/scroll); tiny files; runtime in web/iOS/Android.
- **Lottie**: AE exports; less interactive.
- **Spline**: quick 3D scenes for the web (heavier runtime; great for prototypes and simple scenes).
- **Blender → glTF**: the real pipeline.
- **Unicorn Studio / Shaders.com / ShaderGradient**: no-code WebGL effects (watch performance and genericness).

## Choosing the technique

| Idea | Cheapest good technique |
|---|---|
| Reveal/scroll motion | CSS scroll-driven / GSAP ScrollTrigger |
| Page morph | View Transitions |
| Texture/grain | SVG noise overlay |
| Liquid/gooey | SVG filters → WebGL if it must be interactive at scale |
| Generative backgrounds | Canvas 2D → WebGL for > ~5k particles |
| 3D product | Three.js + compressed glTF; fallback image |
| Character animation | Rive |
| Data at scale | Canvas/WebGL (deck.gl, regl) |
