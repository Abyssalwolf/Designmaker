# The AI slop catalog

> An exhaustive list of the patterns that make a page read as "AI-made". Compiled from Anthropic's frontend-design skill, Impeccable's detector and craft floor, Taste Skill, Hallmark, UI UX Pro Max, Vercel's Web Interface Guidelines, Emil Kowalski's skills, and third-party side-by-side tests (Paralect, BoardUI, Codex Design). See [SOURCES.md](../SOURCES.md).

**How to use this list.** These are *defaults*, not crimes. Any of them is legitimate when the brief asks for it (a real neobrutalist brand *should* have hard offset shadows). The failure is reaching for one **when the axis was free**: that means no decision was made. When you spot one, don't soften it. Rewrite the element from the subject's world.

Severity key: 🔴 strong tell (one alone flags the page), 🟠 moderate (two or three together flag it), 🟡 weak (craft issue more than tell).

---

## Color

- 🔴 **Purple/violet → blue gradient**, especially on white. The best-known AI tell.
- 🔴 **Gradient text** (`background-clip: text`). Emphasis should come from weight, size, or placement.
- 🔴 **Cream background (~`#F4F1EA`) + high-contrast serif + terracotta accent (~`#D97757`)**. The "tasteful AI" look; also Anthropic's own brand, so it reads as Claude's fingerprint.
- 🔴 **Near-black (`#0B0B0B`, `#111`) + one acid-green / vermilion / electric-blue accent**. The "edgy AI" look.
- 🟠 **Timid, evenly spread palette**: five muted colors each covering ~20% of the page. Nothing dominates, so nothing is memorable.
- 🟠 **Gray text on a colored background**. Secondary text on a colored surface should be tinted from that surface's hue, never neutral gray.
- 🟠 **Pink/purple gradients in unrelated industries** (banking, law, healthcare).
- 🟠 **Flat solid backgrounds with no atmosphere**: no texture, grain, light, or depth anywhere.
- 🟠 **Gradient washes as decoration**: big soft radial blobs behind the hero.
- 🟡 Pure `#000` on pure `#FFF` everywhere with no tint (harsh, cheap-looking at large areas).
- 🟡 Light vs dark chosen by category ("it's a dev tool, so dark") rather than by usage scene.
- 🟡 Dark mode made by inverting light mode.

## Typography

**Overused fonts: the canonical list.** Other files and `scripts/slop_check.py` point here. These lists drift over time; the underlying rule is "the font you'd get from any similar prompt". For alternatives, see the starter pairings in `04-craft/01-typography.md` §1.

- 🔴 **Tier 1, the defaults**: Inter, Roboto, Arial, Open Sans, Lato, system-ui, used as the voice. (As a fallback at the end of a `font-family` stack they're fine.)
- 🔴 **Tier 2, the "creative" defaults**: Space Grotesk, Geist, Plus Jakarta Sans, DM Sans, Manrope, Outfit, Poppins, Montserrat, Fraunces, Playfair Display.
- 🔴 **One accented word in the headline**: italic, colored, or gradient ("Build *faster* with AI").
- 🔴 **ALL-CAPS tracked eyebrow/kicker label above every heading** ("FEATURES", "HOW IT WORKS"). Impeccable treats this as a hard ban.
- 🟠 **Timid scale**: weights 400 vs 600, size steps of ~1.25–1.5×. Real hierarchy uses extremes (200 vs 800; 3× jumps or more).
- 🟠 **Thin serif display + italic accent + pill buttons**: the "tasteful default".
- 🟠 **Monospace as costume** for "technical" vibes rather than for code, data, or measurement.
- 🟠 **Small monospace data labels with middle-dot separators** ("v2.1 · MIT · 4 min read").
- 🟠 **"WORD — fragment" labels** with a spaced em dash.
- 🟠 **An arrow appended to every link/button** ("Get started →").
- 🟡 Three periods `...` instead of `…`; straight quotes instead of curly; widows/orphans; no `tabular-nums` in numeric columns.
- 🟡 Italic used for UI hierarchy; Title Case Everywhere on marketing pages.
- 🟡 Body text line length > 80ch, or headings without `text-wrap: balance`.

## Layout and structure

- 🔴 **The canonical SaaS stack**: hero → logo strip → 3 feature cards → alternating image/text rows → testimonials → pricing → CTA → footer.
- 🔴 **Same-size cards of icon + heading + text as the page structure**. Cards are the lazy container.
- 🔴 **Cards nested in cards.**
- 🔴 **The hero-metric template**: big number, small label, supporting stats, accent gradient.
- 🟠 **Centered everything**: every section a centered headline + centered paragraph.
- 🟠 **Section numbers (01 / 02 / 03)** when the content isn't actually a sequence.
- 🟠 **Pill badge above the hero headline** ("✨ Now with AI").
- 🟠 **Fake app window / browser chrome mockup** as the hero visual.
- 🟠 **Broadsheet costume**: hairline rules, zero radius, dense newspaper columns, chosen because it looks "editorial" rather than because the content is editorial.
- 🟠 **Uniform spacing**: one gap value repeated so everything has equal weight; no rhythm between tight and generous intervals.
- 🟡 Unequal left/right content edges between sections; off-grid spacing.
- 🟡 Modal for a task that needs neither interruption nor protected focus.
- 🟡 Dashboards with no visual hierarchy: every widget the same card, same size.

## Components and surfaces

- 🔴 **One radius on everything** (usually `rounded-2xl`), **one soft gray shadow** (`0 4px 6px rgba(0,0,0,.1)`).
- 🔴 **Glassmorphism as decoration**: frosted panels with no reason to be translucent.
- 🟠 **Colored `border-left` > 1px** on cards, callouts, list items, alerts.
- 🟠 **Hard offset shadow** (`4px 4px 0 #000`) outside a world that is actually neobrutalist. A costume, not a depth system.
- 🟠 **Zero-offset colored glow** halos around buttons/cards.
- 🟠 **Rounded-square icon tile above every heading.**
- 🟠 **Sparklines, progress rings, and decorative charts** standing in for real content.
- 🟠 **Pill buttons by default.**
- 🟡 Solid 1px borders where a semi-transparent border reads better.
- 🟡 Nested radii that aren't concentric (child radius should be `parent radius − padding`).
- 🟡 Hand-rolled toasts/dialogs instead of a vetted, accessible library.

## Motion

- 🔴 **Fade-and-slide-up on every section** as it scrolls in.
- 🔴 **Hover lift + shadow on every card.**
- 🟠 Scattered micro-interactions instead of one orchestrated moment.
- 🟠 Enter animations that start from `scale(0)` (should be ~0.95) or use `ease-in` (should be ease-out).
- 🟠 Bounce / elastic easing by reflex.
- 🟠 Content hidden by default (`opacity: 0`) until JS animates it in, so the page is blank if a script fails.
- 🟡 `transition: all`; animating `width/height/top/left`; ignoring `prefers-reduced-motion`; autoplay motion > 5s with no pause control.

## Copy

- 🔴 **Invented metrics and social proof**: "10x faster", "Trusted by 10,000+ teams", fake testimonials, fake logos.
- 🔴 **AI phrasebook**: "Unlock", "Elevate", "Seamless", "Supercharge", "Revolutionize", "In today's fast-paced world", "Built for the future of…", "Say goodbye to…".
- 🟠 Vague CTAs ("Get started", "Learn more", "Submit", "Continue") instead of the specific action.
- 🟠 Three-adjective taglines ("Fast. Simple. Powerful.").
- 🟠 Unnecessary labels above content.
- 🟡 Errors that don't say how to fix the problem; apologetic or cute error copy where money/data is at stake.

## Imagery and icons

- 🔴 **Emoji as icons** (✨🚀⚡).
- 🔴 **Abstract gradient blobs / mesh gradients** as the main visual.
- 🟠 Stock-feeling photography; generic 3D-render illustrations (the floating isometric phone).
- 🟠 Unicode glyphs instead of a real icon set; mixed stroke weights between icons.
- 🟠 Geometric masks (circle/polygon) faking an organic cutout of a photographic subject.
- 🟡 Captions under every image; decorative icons not `aria-hidden`.

## Browser surfaces (the ones models forget)

Text selection color, caret color, scrollbars, focus rings, link underline offset, and numerals in tables all ship with browser defaults. Theming them from the palette is the cheapest signal that a page was *built* rather than *assembled* (Impeccable craft floor).

```css
::selection { background: var(--accent); color: var(--on-accent); }
:root { caret-color: var(--accent); accent-color: var(--accent); scrollbar-color: var(--line) transparent; }
a { text-underline-offset: .2em; text-decoration-thickness: .06em; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
td, .num { font-variant-numeric: tabular-nums; }
```

---

## The five "AI looks" to recognize at a glance

1. **SaaS Purple**: white bg, Inter, purple→blue gradient CTA, 3 icon cards, logo strip.
2. **Tasteful Cream**: `#F4F1EA` bg, high-contrast serif (often italic accent word), terracotta accent, generous whitespace.
3. **Terminal Noir**: `#0B0B0B` bg, mono labels, one acid-green accent, grid lines, "v1.0" badges.
4. **Broadsheet**: hairline rules, zero radius, numbered sections, editorial serif, used for a product that isn't editorial.
5. **Glass Aurora**: dark bg with blurred aurora gradients, frosted glass cards, glowing borders.

If a design lands in one of these without the brief asking for it, start over from the subject.
