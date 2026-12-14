# Interactive components and delight

> The biggest gap in AI design: pages are *read*, not *played with*. This is a catalog of interactive ideas, each meant to be adapted to a world, not pasted in.

**Rule zero:** an interaction must come from the world and serve the content. A magnetic button on a law firm site is noise; a gavel-tap press feedback might be charming. Ask: *what can the visitor DO here that they'd tell someone about?*

## 1. Cursor and pointer

| Idea | Notes |
|---|---|
| **Contextual cursor label** | Cursor becomes a pill saying "Drag", "Play", "View", "Open" over relevant areas. Keep the system cursor for text and inputs. |
| **Magnetic targets** | Buttons pull toward the cursor within ~60–100px, springing back. Use for a few key CTAs only. |
| **Spotlight / flashlight reveal** | Dark page; cursor reveals the content or a color version of a grayscale image (`mask-image: radial-gradient(...)` at pointer coords). |
| **Hover image trail / preview** | Hovering index items shows media following the cursor (with lerp lag). |
| **Fluid / smoke / ink** | WebGL fluid sim at low resolution drives a distortion or color layer (Aether 1: 7.5% resolution). |
| **Distortion lens** | Image/type warps around the cursor (shader displacement, SVG `feDisplacementMap`). |
| **Reactive overlays** | Shapes in the hero follow or avoid the cursor (Lando Norris). |
| **Gooey cursor** | Metaball merging with elements (Studiogusto's RGB-channel trick). |
| **Paint / draw** | The cursor leaves marks that fade; visitors draw on the page. |
| **Gaze** | Characters' eyes follow the cursor (classic, still delightful when on-brand). |
| **Tilt** | Cards tilt in 3D toward the pointer (`perspective` + `rotateX/Y`), with a moving specular highlight. |

Implementation: track pointer in a `requestAnimationFrame` loop with **lerp** smoothing (`pos += (target - pos) * 0.12`). Use CSS variables (`--mx`, `--my`) so CSS can respond. Disable on touch (`@media (hover: none)`), respect reduced motion.

## 2. Scroll-based

- **Scrollytelling**: pinned visual, narrative steps change it.
- **Exploded product view**: a 3D/2D product separates into parts as you scroll.
- **Scroll-scrubbed video / image sequence** (frames on canvas, like Apple product pages).
- **Horizontal gallery** driven by vertical scroll.
- **Progress as world**: a scroll progress indicator that's a thing in the world (a fuel gauge, a growing plant, a train moving along a route map).
- **Velocity marquee**: speed and direction follow scroll.
- **Section color journey**: background color interpolates between sections.
- **Text that writes itself**: words highlight/darken as you scroll through a paragraph (opacity per word scrubbed by scroll).
- **Zoom-through**: scroll zooms into an image to reveal the next scene inside it.
- **Infinite loop scroll** (Aether 1): the page has no end; anchors guide you.

## 3. Direct manipulation (play)

- **Draggable objects** with physics: stickers, products, magnets you can throw (Matter.js, Rapier, or simple velocity + friction).
- **Before/after slider** for transformations.
- **Configurator**: change color/material/size of the product live (3D or layered images).
- **Sliders that drive a visual**: "how many people?" redraws the illustration.
- **Toys**: a switch that does something absurd, a lever, a dial, a stamp, a rubber band, a bell. Fidget value.
- **Drawable canvas**: sign the guestbook, draw your own logo variant.
- **Sorting / building**: drag pieces into a shape; build your bundle.
- **Pan and zoom canvas**: explore a big map or moodboard (infinite canvas).
- **Rotate a 3D object** (OrbitControls with damping; constrain angles).

## 4. Game-like

- **Drivable / walkable world** as navigation (Bruno Simon).
- **Achievements** for exploring (found all projects, read to the end).
- **Hidden objects** and Easter eggs (Konami code, clicking the logo 5 times, a secret page).
- **Mini-game** on the 404 page or loader.
- **Leaderboards / guestbook / whispers**: community traces of other visitors.
- **Collectibles**: stickers collected as you scroll, then shown in your "album".
- **Daily change**: a puzzle or item that's different each day.

## 5. Sensory

- **Sound**: ambient bed, UI clicks, audio-reactive visuals. **Always opt-in**, persistent mute, start muted or after a clear "enter with sound" choice; respect the OS. Howler.js or Tone.js; Web Audio filters for transitions (low-pass on hover).
- **Haptics** on mobile (`navigator.vibrate`, Android only): tiny pulses on success.
- **Time-awareness**: palette/scene changes with the visitor's local time or season (Floema's seasonal sculpture).
- **Weather / location** (with consent): the scene matches the visitor's weather.
- **Live data**: real counters, real-time positions, the current status of the thing.

## 6. Functional delight (Operate mode)

Delight in apps is **feel**, not spectacle:
- **Optimistic UI**: the action appears done instantly; reconcile in the background.
- **Morphing dialogs** from their trigger (View Transitions / FLIP).
- **Satisfying toggles** with spring physics and a micro sound option.
- **Undo instead of confirm** dialogs.
- **Smart empty states** that teach the next action with a tiny illustration from the world.
- **Command palette** (⌘K) with great keyboard feel.
- **Drag-and-drop** with lift shadow, placeholder gap animation, spring snap.
- **Progress that's honest and interesting**: show what's actually happening.
- **Celebrations proportional to the milestone**: routine saves feel certain; finishing onboarding or a big goal earns a moment (confetti only if the world is confetti-appropriate; better: a world-specific celebration).
- **Virtualized lists** that never stutter; instant search filtering.
- **Copy-to-clipboard** that morphs the icon into a check.
- **Skeletons that match the real layout**; no layout shift.

## 7. Navigation as a designed moment

- Fullscreen menu with big typographic links, staggered in, hover previews.
- Menu that's an object in the world (a drawer that opens, a map, a dial).
- Persistent mini-nav that transforms with scroll (shrinks into a pill, changes color per section).
- Breadcrumbs as a path drawn on a map.
- Keyboard navigation that's actually fun (arrow keys move through a gallery).

## 8. Micro-details that signal craft

- Link hover: underline that draws from the left / thickens / changes offset; text that swaps to italic or a different weight (variable font).
- Button press: scale 0.97, darken 4–6% L, 80 ms.
- Focus: designed ring in the accent, offset 3px, animates in.
- Selection color from the palette.
- Favicon that animates/changes state (sleeps when idle, shows notification state).
- Tab title changes when the user leaves (world-specific, not the "Come back!" cliché).
- Console message for developers (hiring note, ASCII art).
- Custom 404 that's a little experience.
- Print stylesheet that looks deliberate.
- Copy events: copying a quote appends a nice attribution.
- Images that load with a world-appropriate effect (develop like a Polaroid, pixel-resolve, ink spread).

## 8b. Dense charts and small marks vs target size

A chart of 60 days or a strip of 200 swims has marks far smaller than the 24px (44px touch) target floor. That's fine if the *interaction* meets the floor, not each mark:

- **Hit-test by nearest point, not by mark shape.** Listen on the whole chart and select the nearest data point to the pointer (or the column under it). Every point then has a large effective target. d3-delaunay's `find()` makes this cheap.
- **Make columns or bands the target.** In a bar or strip chart, the full column height and spacing are clickable, even if the bar is 4px wide.
- **Give an equivalent control** that meets the floor: arrow keys moving a focused readout (roving tabindex), plus a table or list of the same data. WCAG 2.2's target-size rule (2.5.8) allows small targets when an equivalent control meets the size.
- **Show the selection big**: a readout panel with the value, not a tiny tooltip at the mark.
- **On touch**, scrubbing (drag across the chart to move the selection) beats tapping tiny marks.

Small marks with only pointer-precise hit areas and no keyboard or list equivalent fail the floor.

## 9. Guardrails

Interactions must not:
- Block or delay the primary task; hide required content behind discovery.
- Break keyboard, screen-reader, or touch use. Every drag needs a click/keyboard alternative.
- Play sound without consent.
- Scroll-jack against the user's input, or trap them (always provide skip/menu/escape).
- Stay costly when off-screen (pause loops, `IntersectionObserver`, `visibilitychange`).
- Be the same on every project. If the idea would work unchanged for any brand, it's not from the world.

## 10. Choosing: the delight thesis

Write one sentence: *"The visitor should feel ___ because this product is ___, so the signature interaction is ___."*

Example: "The visitor should feel the satisfying weight of a well-made object because this brand makes cast-iron cookware, so the signature interaction is a pan you can drag that lands with a heavy, dampened spring and a low *clunk*."
