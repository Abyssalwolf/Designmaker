# Layout and composition

> AI layouts are stacks of centered sections and card grids. Great layouts have a structural idea, rhythm, tension and a reading path.

## 1. Start with a layout concept

Write one sentence before any wireframe: *"The page is a ___"*.
- …a single long horizontal timeline you scrub through.
- …a magazine spread: big image left, dense columns right, pull quotes breaking the gutter.
- …a specimen sheet: the product shown at every scale, like a type specimen.
- …a dashboard of an imaginary instrument.
- …a stack of physical index cards you flip through.
- …a gallery wall: objects hung at different heights with captions.
- …a map you pan around.
- …a conversation: alternating voices left and right.
- …a poster series: each section is a full-bleed poster.

Then draw ASCII wireframes of 2–3 alternative structures and compare them (Anthropic frontend-design does this).

## 2. Grids

- **Use a grid, then break it on purpose.** A 12-column grid (or 4/8/16) with a defined gutter gives order; elements that *break* it (bleeding images, overlapping type, an off-grid quote) create tension and focus.
- **Asymmetric grids** (e.g. 5/7, 2/10, 3/9 column splits) feel editorial and dynamic; 6/6 feels static and template-like.
- **Compound grids** (a 4-col and a 3-col grid overlaid) allow varied layouts that still align.
- **Baseline grid** for text-heavy pages: snap vertical rhythm to multiples of the body line-height.
- **CSS**: `grid-template-columns: repeat(12, minmax(0, 1fr))`; named lines and areas; `subgrid` for aligning nested content to the parent grid; container queries for component-level responsiveness.

## 3. Space and rhythm

- **Spacing scale** on a 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256. Name semantically (`--space-section`, `--space-stack`).
- **Rhythm = contrast between tight and generous.** Related things tight (8–16px), groups separated (48–96px), sections apart (128–256px). One repeated value everywhere = no rhythm.
- **More space above a heading than below it** (proximity binds the heading to its content).
- **Group by proximity before adding boxes.** Containers compensate for weak spacing. Most cards can be deleted if spacing is right.
- **Whitespace is not emptiness**; it's emphasis. But a hero that's 60% empty with a small centered headline isn't minimalism, it's indecision.
- **Density varies by mode**: marketing can breathe; dashboards should be dense and scannable.

## 4. Composition principles (from graphic design)

- **Focal point**: one element dominates each viewport. Squint test: can you name the order of attention?
- **Scale contrast**: pair something very large with something very small. The tension creates sophistication.
- **Alignment**: decide left, center or justified deliberately. Left-aligned is the strongest default for reading; centered for short ceremonial moments only.
- **Rule of thirds / golden section**: place focal elements on lines of tension, not dead center.
- **Overlap and layering**: type over image, image over color block, elements crossing section boundaries. This creates depth and continuity between sections.
- **Diagonal and rotation**: a slight angle breaks the grid's stiffness (use with purpose).
- **Edge tension**: elements touching or cropped by the viewport edge feel big and dynamic; everything floating in the middle feels small.
- **Negative space shapes**: the shape of the empty space is part of the composition.
- **Repetition with variation**: a rhythm of similar elements with one that differs (the anomaly gets attention).
- **Gestalt**: proximity, similarity, closure, continuity, figure/ground.

## 5. Alternatives to the AI section stack

| Instead of | Try |
|---|---|
| Hero: centered headline + sub + 2 buttons | full-bleed object/image with headline set into it; giant type that is the image; an interactive toy; a split-screen confrontation |
| Logo strip | one real quote from a real customer, set large; or skip social proof |
| 3 identical feature cards | a single feature shown deeply (interactive demo); an index list with hover previews; a numbered process *only if it's a sequence*; a bento layout with *different-sized* cells where size = importance; a horizontal scroll gallery |
| Alternating image/text rows | a pinned visual that changes while text scrolls past (scrollytelling) |
| Testimonial carousel | a wall of real handwritten notes; a single big pull quote; real usage data |
| Pricing table of 3 cards | a calculator/slider that shows the price for *your* usage; a comparison as a sentence |
| Footer of link columns | a giant brand wordmark; a playful last moment; a sign-off |

## 6. Layout models from award sites

- **Scrollytelling**: sticky visual + scrolling narrative steps.
- **Horizontal sections**: vertical scroll maps to horizontal movement (pin + translate).
- **Full-bleed poster sequence**: each section is a 100vh composition with its own color.
- **Index/list navigation**: a big typographic list of projects; hover reveals media under the cursor.
- **Canvas/map**: an infinite or large 2D space to pan and zoom (drag to explore).
- **Bento** (careful, it's becoming a cliché): varied cell sizes encoding importance, real content in each cell.
- **Editorial**: magazine-like multi-column with images bleeding, captions, folios.
- **Single object, many states**: one 3D product that transforms as you scroll (exploded view, colorways, materials).
- **Overlay navigation**: fullscreen menu as a designed moment, not a hamburger dropdown.

## 7. Responsive composition

- Responsive is **recomposition**, not shrinking. Decide what leads on mobile; reorder, collapse, crop differently (`object-position`, art direction via `<picture>`).
- Test 390, 768, 1024, 1440, 1920, and ultra-wide (≥ 2560, or zoom out to 50%). Cap content width on ultra-wide or let compositions scale with `vw`.
- Touch targets ≥ 44px on mobile (≥ 24px desktop), even if the visible mark is smaller.
- Hover effects need touch equivalents (or are non-essential).
- Container queries for components used in multiple contexts.
- Keep DOM/focus order matching visual order.

## 8. Layout QA
- [ ] One-sentence layout concept exists, and it isn't "a SaaS landing page"
- [ ] Squint test passes in each viewport
- [ ] Spacing has rhythm (tight vs generous), on a scale
- [ ] No nested cards; cards only where items are truly equivalent and interactive
- [ ] At least one deliberate grid break / scale contrast
- [ ] **Second act**: no single section layout repeats more than twice in a row, and at least one section below the hero has its own authored moment that extends the signature
- [ ] Mobile recomposed, not shrunk
- [ ] Equal left/right content edges between sections (unless deliberate)
- [ ] Long content, empty states, and localization don't break it
