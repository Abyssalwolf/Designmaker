# Site dissection template

> Use this to study any great site and turn it into reusable knowledge. Fill one per site and save it in `03-award-winning-web/dissections/`.

```markdown
# <Site name>, <studio>, <award, date>
URL:
Mode: Persuade / Operate / Read / Experience

## The world
- Subject:
- Core metaphor / material:
- One-sentence feeling:

## First viewport (screenshot: ___)
- What leads? (type / image / 3D object / interaction / video)
- What's the one thing you'd remember?

## Color
- Strategy (monochrome+jewel, color field, duotone, …):
- Values (computed, converted to OKLCH):
  - canvas / ink / accent / other
- Proportions:
- Where the color comes from in the world:
- How color changes with scroll / interaction / time:

## Typography
- Families (DevTools → Computed → font-family; or WhatFont):
- Roles and sizes (display / body / label):
- Weights, tracking, case:
- Typographic moments (kinetic type, giant display, variable axes):

## Layout
- Grid / composition model:
- Density and rhythm:
- How it breaks the grid:
- Mobile adaptation:

## Motion
- Load sequence:
- Scroll behavior (smooth scroll? pinning? scrubbing?):
- Page transitions:
- Easing / durations (DevTools → Animations panel):
- Hover / cursor behavior:

## Interaction and signature
- Signature element:
- Hidden details / Easter eggs:
- Sound:

## Tech (check `window` for GSAP, Lenis, THREE; Network tab for .glb / .ktx2 / .wasm)
- Stack:
- Performance tricks:

## Steal-able techniques (transplant into a different world)
1.
2.
3.

## What I would NOT copy
-
```

## DevTools cheat sheet for reverse-engineering

| Want | How |
|---|---|
| Fonts | Computed → `font-family`; Network → filter "font"; the WhatFont extension |
| Colors | Computed values; CSS Overview panel (Chrome) lists every color used, with contrast issues |
| Easing / durations | Animations panel (record, slow to 10%) |
| Libraries | Console: `window.gsap`, `window.THREE`, `window.lenis`, `__NUXT__`, `__NEXT_DATA__` |
| 3D assets | Network: `.glb`, `.gltf`, `.ktx2`, `.basis`, `.drc`, `.hdr`, `.exr` |
| Shaders | Spector.js extension: capture a WebGL frame and read the shaders |
| Scroll engine | Look for `data-lenis`, `.lenis`, `data-scroll` (Locomotive), `ScrollTrigger` |
| Performance | Performance panel; Rendering → FPS meter; Lighthouse |
