# Layout and composition

> **Quick-Reference Decision Card (Layout, Density & Optical Geometry)**
> 1. **Diagnose before wireframing (§0):** Pick structure from *Comparison vs. Narrative vs. Manipulation*, *Content Variance* (mixed lengths disqualify equal card grids), and *Visit Frequency* (Spacious / Comfortable / Compact).
> 2. **Prefer intrinsic CSS algorithms over breakpoint soup (§2b):** Use *Every Layout* primitives (Stack, Sidebar, Switcher, Cluster), `minmax()`, `subgrid`, and `@container` so layouts adapt to container space automatically.
> 3. **Use modular grids, then break one axis on purpose (§2c):** Asymmetric splits (`5/7`, `3/9`) and one deliberate edge bleed/overlap beat centered `6/6` stacks.
> 4. **Trust optical geometry over raw math (§4b):** Enforce concentric radii ($R_{\text{inner}} = R_{\text{outer}} - \text{padding}$), overshoot circles/triangles slightly vs. squares, and nudge play triangles ~8–10% toward their heavy base.
> 5. **Group by proximity before boxing (§3):** Delete redundant borders and nested cards; let spacing rhythm carry hierarchy.

> AI layouts are stacks of centered sections and card grids. Great layouts have a structural idea, rhythm, tension and a reading path — chosen from what the content and user actually need to do.

## 0. Choosing a layout and spatial density for an application

Never pick a layout pattern because it looks trendy ("let's do a bento grid"). Diagnose **three functional axes** first, then pick the structure that matches them:

1. **Comparison vs. narrative vs. direct manipulation:**
   - **Comparing attributes across homogeneous items** (prices, specs, logs, invoices) → **aligned ledger / table** with consistent columns and `tabular-nums`, *not* equal-sized floating cards that break vertical scanning.
   - **Linear argument or persuasion** (`Persuade` / `Read`) → **asymmetric editorial split, single-column reading rail (45–75ch), or alternating full-bleed bands** with clear Layer-Cake headings.
   - **Proving how a mechanism works** → **interactive workbench / pinned scrollytelling split** (live instrument on one side, concise explanation on the other).
   - **Triage, editing, or multi-item workspace** (`Operate`) → **sidebar + master-detail split or table + slide-over inspector** (preserves list scroll and filter context; see `07-product-ui/01-application-architecture-and-navigation.md`).
   - **Showcasing heterogeneous visual artifacts** (`Experience`) → **gallery wall, full-bleed poster sequence, or typographic index with hover preview** (use varied-size bento *only* when cell area genuinely encodes importance).
2. **Content variance (uniform vs. messy):**
   - Equal-height card grids shatter the moment real copy varies from 4 words to 35 words. If item lengths vary unpredictably, choose a **list, ledger row, asymmetric split, or masonry/editorial spread** instead of rigid multi-column cards.
3. **Visit frequency & input precision (Cooper posture + Ström density):**
   - **First-time / Persuade / Onboarding:** Spacious (`24–32px` container padding, `48–128px` section breaks, `16–18px` body) so one focal point dominates each viewport.
   - **Daily `Operate` app / Touch-capable:** Comfortable (`16–20px` panels, `40–44px` controls, `14–15px` UI).
   - **Sovereign 6-hour/day desktop tool:** Compact (`8–12px` panels, `32–38px` rows, `13–14px` UI, `12px` tabular telemetry — cut boxes and chrome, keep data aligned).

**The 4-line layout selection test** (write in `BRIEF.md` or `directions.md` before wireframing):
1. *Primary job:* Is the visitor scanning a persuasion argument, reading deep prose, comparing structured records, or triaging/operating a workspace?
2. *Content variance:* Are items uniform in shape, or mixed-length/hierarchical (which disqualifies equal card grids)?
3. *Density tier & input:* Spacious, Comfortable, or Compact — and how does it recompose (not shrink) at `390px` touch?
4. *Structural metaphor:* One sentence: *"The page/workspace is a ___"* (e.g., specimen plate, ledger, master-detail workbench, magazine spread).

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

### 2b. Intrinsic web layout primitives (*Every Layout* — Pickering & Bell; Jen Simmons)

Instead of hard-coding dozens of fragile `@media` breakpoints, **Intrinsic Web Design** lets the browser's own layout algorithms resolve structure from content size and available container width:

- **The Stack (vertical rhythm owned by the parent):** Inject uniform spacing between siblings without margin leaks on children:
  ```css
  .stack > * + * { margin-block-start: var(--stack-space, 1.5rem); }
  ```
- **The Sidebar (intrinsic side + fluid workspace):** Sidebar takes its natural width (or fixed token) while the main panel fills remaining space, wrapping automatically once the main panel drops below a minimum comfortable width (`min-inline-size: 55%`) — **zero `@media` query needed**:
  ```css
  .with-sidebar { display: flex; flex-wrap: wrap; gap: var(--space-6); }
  .with-sidebar > :first-child { flex-basis: 17rem; flex-grow: 1; }
  .with-sidebar > :last-child { flex-basis: 0; flex-grow: 999; min-inline-size: 55%; }
  ```
- **The Switcher (row-to-column threshold by container width):** Flips directly from an equal row to a vertical stack the moment the container narrows below `--measure` (never leaving an awkward 2+1 orphan row):
  ```css
  .switcher { display: flex; flex-wrap: wrap; gap: var(--space-4); }
  .switcher > * { flex-grow: 1; flex-basis: calc((var(--threshold, 38rem) - 100%) * 999); }
  ```
- **The Cluster (intrinsic wrapping groups):** Navigation items, filter chips, metadata pairs (`display: flex; flex-wrap: wrap; gap: var(--space-2); align-items: center;`).
- **CSS `subgrid` + `@container`:** Use `grid-template-rows: subgrid` so headers, bodies, and footers align across sibling columns even when copy lengths differ; use `@container (min-width: ...)` so reusable components adapt to sidebars vs. full-width pages automatically.

### 2c. Swiss modular grids vs. intentional tension (Josef Müller-Brockmann)

In *Grid Systems in Graphic Design* (1981), Müller-Brockmann divides a canvas into proportional horizontal and vertical modules separated by consistent gutters:
- **Order builds trust:** Locking typography, captions, and data columns to shared vertical axes eliminates arbitrary drift and accelerates eye scanning.
- **Tension creates focus:** Once 85% of the page obeys the modular grid, breaking *one* boundary on purpose (a full-bleed photograph crossing the margin, a headline spanning two asymmetric fields, or a sticky instrument rail) creates immediate visual authority. Breaking everything reads as chaos; obeying everything reads as a spreadsheet.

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

### 4b. Optical effects and perceptual geometry (Slava Shestopalov & Kimberly Elam)

Human vision disagrees with raw bounding-box math. Four optical compensations separate crafted interfaces from mechanically assembled ones:

1. **Concentric border radii:** Putting a `rounded-lg` (`12px`) inner photo or button inside a `rounded-lg` (`12px`) card with `12px` padding makes corners look pinched and uneven. Always calculate concentric radii:
   $$R_{\text{inner}} = \max(0,\; R_{\text{outer}} - \text{padding})$$
   *(Example: `16px` outer card with `10px` padding → `6px` inner radius.)*
2. **Visual weight compensation (squares vs. circles vs. triangles):** A `40px` square occupies ~27% more visual area than a `40px` circle. When mixing square and circular avatars, icons, or badges on one baseline, give circles/rounded glyphs **+6–10% optical overshoot** (or slightly tighter padding on squares) so they feel equal in mass.
3. **Triangle & play-button centroid offset:** Centering a right-pointing triangle (`▶`) mathematically inside a circular button makes it look shifted left because its mass sits at the left base. Offset play triangles and directional carets **~8–10% toward the pointed tip** (centering the triangle's optical bounding circle / centroid rather than its rectangular box).
4. **Common Region vs. Proximity (Gestalt):** Drawing a border around a group creates a strong *Common Region*, which increases visual noise fast. Always try **Law of Proximity** (tighter inner gap, 2–3× wider outer gap) and shared alignment first; add a border or surface shift only when proximity alone fails to separate distinct functional regions.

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
