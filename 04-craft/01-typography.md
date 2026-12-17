# Typography

> **Quick-Reference Decision Card (Anatomical Type Selection)**
> 1. **Diagnose workload before naming fonts (Beier):** Small UI/daylight metadata needs wide apertures (`c, e, s, a`), open counters, generous x-height, and clear `Il1`/`0O`; long reading needs optical sizing and balanced proportions; telemetry needs slashed `0` + `tabular-nums`.
> 2. **Pick form model × flesh (Kupferschmid) & occasion (Spiekermann):** Choose Dynamic/Humanist, Rational/Transitional, or Geometric from historical/subject provenance — never from a fixed favorite-font list. Write a 1-sentence anatomical rationale per face.
> 3. **Hierarchy by extremes:** ≥ 3× display-to-body jump; strong weight contrast (`300/400` vs `700/800`); body ≥ 16px (`45–75ch`); **all readable labels including SVG ≥ 12px**.
> 4. **Micro-details:** Negative display tracking (`-0.02` to `-0.04em`), `text-wrap: balance` on headings, real quotes/ellipses, self-hosted `.woff2` + `size-adjust`/`ascent-override`.

> Type is the voice of a design. AI design whispers in Inter at weight 500. Great design picks a voice and uses it with conviction.

## 1. Choosing typefaces (anatomy and function before names)

Never pick a typeface by grabbing a "cool" name from a list—any short list of recommended fonts quickly becomes the next AI slop pool. Choose by **workload, anatomy, historical lineage, and occasion**, *then* name a real face that satisfies every criterion.

### Step A · Diagnose the functional workload (Sofie Beier & Google Fonts Knowledge)
In *Reading Letters: Designing for Legibility*, **Sofie Beier** shows that legibility is governed by concrete letter anatomy, not vague "readability":

- **Dense UI, small labels (`12–15px`), mobile or glanceable instruments:** Require **wide apertures** (openings in `c, e, s, a` stay open so letters never clog at small sizes), **open counters**, and a **generous x-height**.
- **Long-form reading (`Read` mode, articles, docs):** Moderate x-height (an oversized x-height shrinks ascenders/descenders on `h, d, p, b`, making adjacent words look too uniform in continuous reading), moderate stroke contrast, sturdy serifs or warm humanist sans, and optical sizing (`opsz`) if available.
- **Data, tables, coordinates, finance, code:** Require true `tabular-nums`, distinct **`Il1` and `0O` disambiguation** (a serifed or barred `I`, hooked `l`, flagged `1`, slashed/dotted `0`), and crisp figures at small sizes.
- **Monumental display (`≥ 48px`, `Persuade` / `Experience`):** Can carry high stroke contrast, condensed or extended proportions, razor hairlines, or expressive terminals—**never** drag a display-contrast cut down to `14px` body copy.

### Step B · Pick the Form Model & Flesh (Indra Kupferschmid's Font Matrix)
Instead of memorizing historical labels, **Indra Kupferschmid** classifies every typeface by two structural layers—pick the combination whose *anatomy* fits the application's voice:

| Layer 1 · Skeleton (Form Model) | Structural root | Native voice & best fit |
|---|---|---|
| **Dynamic (Humanist)** | Broad-nib pen (*translation* contrast), slanted axis, varied proportions, open apertures | Warm, human, editorial, civic, natural history, approachable tools, long reading |
| **Rational (Transitional / Modern)** | Pointed pen (*expansion* contrast), vertical stress, disciplined regularity | Authoritative, archival, institutional, scientific, journalistic, luxury/fashion |
| **Geometric** | Compass & ruler (monolinear or low contrast), circular `o`, strict symmetry | Architectural, engineered, industrial, minimalist, playful/child-friendly (with round terminals) |

Cross the skeleton with **Layer 2 · Flesh** (the visible surface):
- **Serif / Sans / Slab:** Bracketed serifs anchor long reading and heritage; slabs feel utilitarian, field-manual or journalistic; crisp sans feels infrastructural or contemporary.
- **Width:** Condensed = urgency, timetables, instrument panels, newspaper headlines, tight columns; Extended = cinema, motorsport, music, luxury, poster presence.
- **Terminals & quirk:** Sheared/neutral terminals stay quiet; rounded terminals feel friendly/tactile; exaggerated **ink traps or quirky grotesque cuts** scream indie/craft/experimental—*wrong* when the product needs quiet institutional or technical authority.

### Step C · Match occasion & provenance (Erik Spiekermann & Bringhurst)
- **Occasion (*Stop Stealing Sheep*):** Choosing a typeface is like dressing for an occasion. A quirky craft grotesk on a medical triage tool or a fragile high-fashion Didone on a rugged hardware spec sheet fails regardless of how "distinctive" the font is.
- **Provenance (*Elements of Typographic Style*):** Trace the subject's physical artifacts to their lettering tradition (e.g., railway/highway wayfinding → humanist civic sans; European technical instrument → DIN/engineered grotesk; 19th-century monograph → transitional/Scotch serif; press proof → sturdy slab or condensed gothic; timing display → tabular condensed + mono).

### Step D · Select outside the attractor pool (and justify by anatomy)
1. **Exclude the overused pool** (`01-ai-design-problem/02-slop-catalog.md`: Inter, Roboto, Arial, system fonts, Space Grotesk, Geist, Plus Jakarta Sans, Poppins, Fraunces, etc.) **and** exclude any face used in recent iterations of the project.
2. **Search the full open and commercial foundry universe**—Google Fonts' full catalog (1,500+ families, not a fixed 15-font shortlist), Fontshare (Indian Type Foundry), Velvetyne (VTF), Collletttivo, The League of Moveable Type, and commercial foundries (Pangram Pangram, Klim, Grilli Type, Dinamo, Commercial Type, Displaay, Colophon, Sharp Type, OH no Type, Typotheque) when licensed.
3. **Write a one-sentence anatomical justification** in `DESIGN.md`: *"Selected [Face] because its [Form Model + Flesh + functional traits: apertures / x-height / `Il1` / `tabular-nums`] fits [workload + provenance]."* If you can only justify it with *"unique and modern"*, reject it.

### Worked reasoning examples (process, NOT a menu)
- *High-glare civic transit timetable:* Small sizes + numbers + hurried scanning → **Dynamic/Humanist sans** with wide apertures, clear `Il1` disambiguation, and `tabular-nums` (highway/rail signage lineage).
- *Archival natural-history monograph:* Extended reading + Latin binomials + authority → **Rational/Transitional serif** with crisp true italics, balanced x-height, and a quiet neutral sans for UI labels.
- *High-density trading / telemetry tool:* 8-hour dwell + aligned numeric columns + tight columns → **Low-contrast neo-grotesk or DIN-lineage sans** with `tabular-nums` and distinct `0/O` (no decorative display quirks).
- *Loud music festival poster site:* Short dwell + poster scale (`10vw+`) + energy → **Extended Geometric or Condensed Gothic display** with extreme scale contrast against plain readable body text.

### Pairing principles
- **One family can be enough.** A superfamily with widths/weights (e.g. a variable grotesk from condensed to extended) gives contrast without a second voice.
- **Two families must be clearly different**: serif + grotesk, geometric + humanist, display + mono, wide + condensed. Two similar sans faces look like a mistake.
- **Pair by shared skeleton or deliberate clash**: similar x-height and proportions give harmony; extreme contrast (hairline Didone + chunky grotesk) gives energy.
- **Give each family a job** it alone does (display voice vs reading vs data).
- **Mono only for code, data, measurement**, or a world where machines speak (receipts, terminals, lab instruments). Not as a "tech" costume.

## 2. Scale and hierarchy

- **Contrast must be obvious.** Use extremes: display weight 800–900 vs body 300–400; size jumps ≥ 3× between display and body (Anthropic). The middle (20–40px) is where AI designs live and where hierarchy dies.
- **Modular scale**: pick a ratio and generate. 1.25 (major third) for dense UI; 1.333–1.5 for editorial; 1.618 or bigger for expressive marketing. Often a *broken* scale works better: body 17, small 14, h3 22, h2 40, display 120.
- **Fluid type** for marketing: `font-size: clamp(3rem, 2rem + 8vw, 12rem);` Display can be measured in vw. Cap at ~6rem for UI headings; expressive heroes can go far beyond (10–25vw) when the type *is* the image.
- **Few roles**: display, h1, h2, h3, body, small, label, mono/data. More than ~8 roles signals no system.
- Combine **size, weight, color, case, spacing and position**. Don't ask size alone to carry hierarchy.

## 3. Reading text

- **Body**: 16–20px on web (≥ 16px floor, 17–18px often better), weight 350–450.
- **Measure**: 45–75 characters (≈ 60–70ch ideal). `max-width: 65ch`.
- **Line height**: body 1.45–1.65; narrower columns and larger sizes need less. Display 0.9–1.1; very large display 0.8–0.95.
- **Tracking**: body 0; large display **negative** (−0.01 to −0.04em, floor around −0.05em); small caps and all-caps labels **positive** (+0.04 to +0.12em).
- **Paragraph rhythm**: use space *or* indent, not both.
- **Light-on-dark**: slightly lighter weight, +tracking, +line-height.
- `text-wrap: balance` on headings; `text-wrap: pretty` on body.
- `hanging-punctuation: first` (Safari) for quote marks; optical margin alignment where available.

## 4. Typographic details that separate craft from slop

- Curly quotes ‘ ’ “ ”, real apostrophes ’, ellipsis …, en dash – for ranges, em dash — used sparingly, × for dimensions, non-breaking spaces before units (12 kg) and between initials.
- `font-variant-numeric: tabular-nums` for tables, prices and timers; `oldstyle-nums` in serif body text; `lining-nums` in UI.
- `font-feature-settings`: `ss01`, stylistic alternates, `case` (case-sensitive forms for punctuation in all-caps), `frac`, `liga`/`dlig`, `smcp` for real small caps.
- `font-optical-sizing: auto` with variable fonts that have an `opsz` axis.
- No faux bold/italic: load the real weights (`font-synthesis: none`).
- Widows/orphans fixed; no single word on the last line of a heading.
- Underlines: `text-underline-offset: .2em; text-decoration-thickness: from-font` or ~0.06em; `text-decoration-skip-ink: auto`.
- **Avoid**: one colored or italic word in a headline (slop), ALL-CAPS tracked eyebrow labels (slop), gradient text (slop), centered body paragraphs.

## 5. Expressive typography (where the "wow" can live)

Type can be the signature element. No 3D needed.

- **Giant display**: one word fills the viewport; crops off the edges; type as image.
- **Variable-font animation**: animate `wght`, `wdth`, `slnt`, `opsz` or custom axes on hover/scroll/cursor distance. A headline that gets bolder as you approach it.
- **Kinetic type**: line/word/char reveals (GSAP SplitText, now free), masked slides, staggered rotations. Keep stagger small (20–40 ms/char, cap total).
- **Marquees**: infinite horizontal bands, speed tied to scroll velocity; direction flips with scroll direction.
- **Text on a path** (SVG `<textPath>`), circular badges that rotate on scroll.
- **Shader type**: text rendered to texture and distorted (liquid, glitch, pixelation, RGB split), or SDF text in WebGL (troika-three-text, MSDF).
- **Type as interface**: giant numerals as navigation; an index where hovering a name reveals the project image under the cursor.
- **Editorial layouts**: drop caps, pull quotes breaking the grid, columns of different widths, rotated vertical labels (only if they encode information).
- **Mixed setting**: mixing families *within* a word or line, done deliberately as a brand device (not the "one italic word" slop; it must be a system).
- **Scramble/decode effects**: characters cycle before resolving (Igloo used SDF offsets for perf).

## 6. Loading fonts properly

- Self-host WOFF2; subset (Latin + needed glyphs); `font-display: swap` (or `optional` for body to avoid layout shift).
- Preload the display face used above the fold: `<link rel="preload" as="font" type="font/woff2" crossorigin>`.
- Metric-compatible fallbacks with `size-adjust`, `ascent-override` to minimize CLS (or `next/font`, Fontaine).
- Variable fonts: one file for many weights; but check the size.
- Load only the weights you use.

## 7. Type QA
- [ ] Typeface chosen for a reason tied to the world, and not from the default pool
- [ ] ≤ 2 families (3 only with a mono for data), each with a job
- [ ] Hierarchy obvious at a squint; extremes used
- [ ] Body ≥ 16px, 45–75ch, line height tuned
- [ ] Display tracking negative; caps tracking positive
- [ ] Real punctuation, tabular numbers where needed
- [ ] No eyebrow labels, no accent-word, no gradient text
- [ ] Headline wraps checked at 390 / 768 / 1440
- [ ] Fonts preloaded/subset; no FOIT; minimal CLS
