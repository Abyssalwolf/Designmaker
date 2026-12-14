# Typography

> Type is the voice of a design. AI design whispers in Inter at weight 500. Great design picks a voice and uses it with conviction.

## 1. Choosing typefaces

### Derive from the world
Like color, type should come from the subject:
- **Process**: Floema's Zimula has rounded ink traps echoing CNC routing.
- **Artifacts**: prescription labels → a utilitarian grotesk; racing livery → wide, italic, condensed; botanical field guides → an old-style serif with small caps; arcade cabinets → a pixel or chunky display face.
- **Era**: a 1970s Swiss timetable → Helvetica/Univers lineage; Art Nouveau → organic display; 90s rave flyers → distorted, wide, chrome.
- **Voice**: is the brand a whisper, a lecture, a chant, a joke, a shout?

### Avoid the default pool
The canonical list of overused fonts is in `01-ai-design-problem/02-slop-catalog.md` (Typography): Inter, Roboto and the system fonts, plus a "creative" second tier such as Space Grotesk, Geist and Plus Jakarta Sans. None is bad; all are *unconsidered*.

### Starter pairings by world
Use this table to see the *kind* of reasoning that links a world to a typeface, not as a menu. **If your subject's world has a row here, treat that row as part of the slop zone**: it's the pairing every agent with this skill would reach for. Start from a neighboring world's logic, a foundry, or the world's own artifacts instead. Nearly all are free (Google Fonts unless marked Fontshare).

| World | Display | Text / data | Why it fits |
|---|---|---|---|
| Craft, food, handmade | Bricolage Grotesque (wide/heavy cuts) | Newsreader | quirky, inky, human |
| Developer tools (avoiding Terminal Noir) | Schibsted Grotesk | Schibsted Grotesk; Martian Mono for code only | crisp and confident; mono earns its place on code |
| Editorial, culture, books | Gloock or Young Serif | Literata | bookish warmth without the AI cream-serif cliché |
| Finance, institutions | Libre Caslon Display | IBM Plex Sans, tabular figures | old-money authority; numbers that align |
| Health, government, accessibility-first | Atkinson Hyperlegible Next (bold) | Atkinson Hyperlegible Next | designed for low vision; trust through clarity |
| Kids, play, learning | Tilt Warp | Atkinson Hyperlegible Next | chunky joy, maximum legibility for young readers |
| Lab, science, instruments | IBM Plex Sans Condensed | IBM Plex Sans + IBM Plex Mono for readings | engineered, documented, measurement-honest |
| Luxury, fashion | Bodoni Moda (high contrast, large sizes only) | Instrument Sans | Didone drama against a quiet grotesk |
| Maritime, charts, outdoor conditions | Archivo (condensed widths, heavy) | Archivo regular; Newsreader italic for place names | chart lettering: condensed sans for data, italic serif for names of water |
| Music, nightlife, culture | Unbounded or Syne (extended) | Darker Grotesque | wide, loud, poster energy |
| Nature, botanical, field guides | Gambetta (Fontshare) or EB Garamond with real small caps | Familjen Grotesk | specimen-label elegance with a plain modern text face |
| Retro computing, games | Silkscreen or VT323 (small doses) | Chivo | pixel nostalgia, readable body |
| Sport, speed, motorsport | Big Shoulders Display or Anton | Archivo; Chivo Mono for timing | condensed velocity; timing-screen numerals |
| Transit, civic, wayfinding | Overpass (Highway Gothic lineage) | Public Sans; IBM Plex Mono for times | signage DNA; tabular times |

### Where better faces live
- **Free/libre, distinctive**: Velvetyne (VTF), Collletttivo, Fontshare (Indian Type Foundry: Clash Display, Satoshi, General Sans, Cabinet Grotesk, Zodiak, Erode, Gambetta, Supreme; popular enough now to be semi-defaults, so use them with intent), Google Fonts' less-used gems (Instrument Serif, Bricolage Grotesque, Familjen Grotesk, Young Serif, Gloock, Darker Grotesque, Syne, Unbounded, Big Shoulders, Bodoni Moda, Newsreader, Literata, Fragment Mono, Martian Mono, Hanken Grotesk, Schibsted Grotesk, Funnel Display, Rethink Sans, Tilt Warp, Rubik Mono One, Instrument Sans).
- **Commercial foundries** (licensed; often available as trials for mockups): Pangram Pangram (Neue Montreal, PP Editorial New, PP Mori, PP Formula), Klim (Söhne, Tiempos, Untitled Sans), Grilli Type (GT America, GT Sectra, GT Alpina, GT Flexa), Dinamo (ABC Diatype, Favorit, Whyte, Oracle), Commercial Type (Graphik, Canela, Lyon), Displaay (Reckless), Colophon (Apercu), Sharp Type, OH no Type, Production Type, Typotheque, Monotype/Linotype classics.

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
