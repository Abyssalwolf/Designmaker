# Imagery, art direction, icons, and copy

> **Quick-Reference Decision Card (Visual Medium & Asset Craft)**
> 1. **Choose the right visual medium first — don't default to a Canvas/SVG widget on every prompt:** Match the subject to real photography, bespoke editorial/botanical/technical illustration, cropped product UI, macro material photography, or an interactive instrument (§1).
> 2. **Unify raster assets with the OKLCH palette:** Never drop raw clashing photos or white-box illustrations onto a tinted ground. Use consistent lighting/grading, SVG `<feColorMatrix>` duotones, or `mix-blend-mode: multiply` (light paper) / `screen` (dark stage) so imagery sits *inside* the world (§3).
> 3. **Art-direct responsive crops:** Use `<picture>` with viewport-tailored crops and `object-position` focal points rather than shrinking wide desktop shots to postage stamps on mobile (§5).
> 4. **Zero-CLS assets & self-hosted fonts:** Explicit `width`/`height` (or `aspect-ratio`), AVIF/WebP, `fetchpriority="high"` on the hero image, and self-hosted `.woff2` (`@fontsource` or local subset) with `size-adjust`/`ascent-override` fallbacks (§5–§6).
> 5. **Icons & copy floor:** One real icon set (zero emoji as icons), specific world-voice copy, zero banned AI phrases, and explicit adjacent labels on all simulated product data (§7–§8).

---

## 1. Visual medium selection (choose before drawing)

AI builders fall into two opposite ruts: pasting generic stock photos into rounded cards, or avoiding imagery completely and drawing abstract SVG/Canvas widgets for every subject. Pick the **visual medium** from what the visitor actually needs to see to believe the product:

| Subject / Proof need | Best visual medium | Why it beats alternatives | Reference benchmark |
|---|---|---|---|
| **Physical place, food, craft, clothing, architecture, people** | **Art-directed photography** (real preferred; tight crops, consistent light/lens) | Real texture, human scale, and light carry trust that vector art cannot fake. | *Aesop*, *Monocle*, *Kinfolk* |
| **Abstract mechanism, invisible science, editorial essays, publishing, wildlife/botanical plates** | **Bespoke editorial, botanical, or technical illustration** (woodcut, ink plate, risograph, isometric exploded diagram) | Explains concepts with unmistakable authorship and zero stock-photo cliché. | *Stripe Press*, *The New York Times*, *Monocle* |
| **Hardware, industrial instruments, physical-digital tools** | **Studio macro photography + technical schematics / interactive instrument** | Shows real material anodized/matte craft alongside functional precision. | *Teenage Engineering*, *Apple* |
| **Software workflows, dashboards, data tools** | **Real cropped UI frames** (showing authentic domain data, zoomed into the exact workflow — *never* a tilted fake browser or floating phone) | Proves how the tool actually works in 2 seconds without marketing fluff. | *Linear*, *Stripe* |
| **Calculators, acoustic/physics tools, live simulations** | **Interactive Canvas / SVG / WebGL workbench** (paired with an editorial plate or real photo if the world is physical) | Direct manipulation beats static screenshots when the product *is* an interactive engine. | *Bartosz Ciechanowski*, *The Pudding* |

**Rule of thumb:** If the page has zero real photographs, illustrations, or cropped UI screens, ask honestly: *is a pure-code typographic/Canvas layout genuinely truer to the world (e.g., Swiss timetable, oscilloscope plate), or did we dodge visual art direction?*

---

## 2. Print-to-web editorial art direction

Study high-craft editorial and physical brands (*Stripe Press*, *Monocle*, *Aesop*, *Teenage Engineering*):
- **Real beats rendered.** Real product screens, real photos of real places/objects, real work. Fabricated stock-like imagery is the visual equivalent of invented metrics.
- **One photographic language across the entire surface:** Lock **one** lens family (e.g., 35mm documentary vs. 85mm shallow portrait vs. flat-lay studio macro), **one** lighting direction (north overcast window light, raking side light, or tungsten practical), and **one** color grade/grain profile. Consistency makes ordinary photos feel museum-grade.
- **Crop with intent:** Tight macro crops create intimacy and material tactility; extreme wide crops establish scale; cropping off the subject's edge creates energy and motion.
- **Image as architecture, not sticker:** Let key imagery bleed full-width, cross a section boundary, or anchor an asymmetric editorial split (`7/5` or `8/4`). Stop sealing every photo inside a `rounded-xl` card with 16px padding.
- **Keep one illustration system:** Match stroke weight, ink density, perspective, and grain across every spot illustration. Avoid "corporate Memphis" flat vector people (oversized limbs, tiny heads).

---

## 3. Integrating raster imagery into your OKLCH palette

The fastest way to ruin a carefully engineered OKLCH palette is dropping a raw JPEG with clashing color temperature or a harsh `#FFFFFF` sticker box onto a tinted surface. Integrate images into the canvas:

### A. Seamless paper/ink blending (`mix-blend-mode`)
- **Light tinted grounds** (ink engravings, watercolor plates, botanical sketches, line diagrams drawn on white): apply `mix-blend-mode: multiply` — pure white drops completely transparent while dark inks tint naturally into your OKLCH paper canvas.
- **Dark grounds** (luminous scans, astro/acoustic traces, line drawings on pure black): apply `mix-blend-mode: screen` (or `lighten`) so black vanishes cleanly into your dark surface.

```css
.specimen-plate {
  mix-blend-mode: multiply; /* drops white paper ground onto tinted light canvas */
  opacity: 0.94;
}
```

### B. Brand-locked duotones via SVG `<feColorMatrix>`
When unifying mixed-source or archival photography under a strict two-ink editorial palette, convert luminance to your brand dark ink and highlight tint with an inline SVG filter (zero Photoshop round-trips):

```xml
<svg aria-hidden="true" style="position:absolute;width:0;height:0">
  <filter id="brand-duotone" color-interpolation-filters="sRGB">
    <feColorMatrix type="matrix" values="
      0.2126 0.7152 0.0722 0 0
      0.2126 0.7152 0.0722 0 0
      0.2126 0.7152 0.0722 0 0
      0      0      0      1 0" />
    <!-- Map black (intercept) -> deep brand ink, white (slope+intercept) -> warm highlight -->
    <feComponentTransfer>
      <feFuncR type="linear" slope="0.86" intercept="0.08" />
      <feFuncG type="linear" slope="0.72" intercept="0.11" />
      <feFuncB type="linear" slope="0.58" intercept="0.14" />
    </feComponentTransfer>
  </filter>
</svg>
```

### C. Text over photography (contrast safety)
- Never place naked white text directly on a busy photo. Use a localized directional gradient scrim (`linear-gradient(to top, oklch(0.14 0.01 H / 0.82), transparent 60%)`) behind the text edge, or move the copy into an adjacent solid editorial panel so the photograph stays unobstructed.

---

## 4. Art-directing AI-generated imagery (when bespoke plates are needed)

When generating custom photography, editorial illustrations, or material plates (e.g., via an image-generation tool), write a **style-locked art-direction sheet** — never *"modern sleek illustration of…"*:

1. **Medium & substrate:** Specify the physical process (*"1950s ornithological lithograph on matte rag paper"*, *"35mm Kodak Portra 400 documentary photograph"*, *"studio overhead macro on bead-blasted aluminum"*).
2. **Camera & lighting:** Focal length (`35mm`, `85mm`, `100mm macro`), directional light (*"overcast north window light from left, soft shadows, no rim glow"*), framing & negative space for headline placement.
3. **Palette & ground lock:** Match the image's background strictly to your page surface polarity — pure `#FFFFFF` ground if you will blend with `mix-blend-mode: multiply`, pure `#000000` for `screen`, or explicit matching color tones if full-bleed.
4. **Series lock:** Reuse the exact medium, lighting, lens, and palette block across every asset on the page so they belong to one shoot or one illustrator.
5. **Explicit refusals:** Ban plastic skin, symmetrical dead-center framing, neon cyan/magenta glow, glossy 3D blobs, floating isometric phones, and garbled baked-in text (render UI text in HTML/CSS, never inside the image).
6. **Honesty:** Label generated scenes honestly where authenticity matters; never fabricate real customer portraits or documentary proof.

---

## 5. Responsive art direction and zero-CLS delivery

Standard `srcset` only scales resolution — a wide 16:9 desktop landscape photo shrunk to `390px` turns the subject into an unreadable sliver. Use **native HTML art direction**:

```html
<picture>
  <!-- Tight vertical crop for narrow mobile viewports -->
  <source media="(max-width: 640px)" srcset="hero-portrait.avif 1x, hero-portrait@2x.avif 2x" type="image/avif" width="780" height="960">
  <!-- Wide editorial frame for desktop -->
  <source srcset="hero-wide.avif 1x, hero-wide@2x.avif 2x" type="image/avif">
  <img src="hero-wide.webp" alt="Descriptive subject alt text"
       width="1440" height="900"
       fetchpriority="high" decoding="async"
       style="width:100%;height:auto;object-fit:cover;object-position:65% 30%">
</picture>
```

- **Prevent CLS:** Always declare explicit `width` and `height` (or CSS `aspect-ratio`) on every `<img>` and `<source>` so the browser reserves exact vertical space before bytes arrive.
- **`object-position`:** Pin the focal subject (eyes, product dial, horizon) when aspect ratios flex across intermediate breakpoints.
- **Loading priority:** `fetchpriority="high"` (never `loading="lazy"`) on the above-the-fold LCP hero image; `loading="lazy"` on everything below the fold; use a matching dominant-color `background` placeholder so containers never flash blank white.

---

## 6. Self-hosted fonts and zero-CLS fallback metrics

External font CDNs add DNS/TLS round-trips, break offline-first apps, and trigger layout shifts if fallbacks don't match metrics:
- **Prefer self-hosted `.woff2` subsets** (e.g., via `@fontsource/<family>` in bundled apps, or local `.woff2` files + `<link rel="preload" as="font" type="font/woff2" crossorigin>` for standalone/offline sites).
- **Eliminate font-swap CLS** by declaring a metric-matched fallback `@font-face` using CSS `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override` so the fallback system face occupies the exact line height and width of the custom web font before swap.

---

## 7. Icons

- **A real icon set, one stroke weight, one style:** Lucide, Phosphor (6 weights incl. duotone), Tabler, Iconoir, Heroicons, Remix, Material Symbols (variable axes), or custom SVG.
- **No emoji as icons. No Unicode glyphs as an icon system.**
- **Match icon weight to text weight** (thin 1px icons beside 600-weight labels look broken); optically size icons slightly larger than cap height (`~1.1–1.25em`).
- **Fewer icons.** The rounded-square-icon-tile above every heading is slop. Use icons where they aid scanning (nav, actions, status, form errors), never as filler.
- **Custom icons** for the world are a big upgrade: draw 6–10 bespoke glyphs on a unified viewBox (`24×24`, consistent stroke cap/join) for the product's core concepts.
- **Accessibility:** Icon-only buttons require `aria-label` (or visually hidden text); decorative icons next to labels get `aria-hidden="true"`.

---

## 8. Copy (UX writing)

Copy is design material: it decides layout length, hierarchy, and voice.

### Voice
- Write from the **world's** voice: a nurse's break-room note, a race engineer's radio call, a botanist's field note — not "AI marketing".
- Plain, specific, active. Short sentences. Sentence case.
- Specific beats superlative: *"Roasts in 11 minutes at 210 °C"* beats *"Perfectly roasted coffee"*.

### Banned phrasebook (AI tells)
Unlock, unleash, elevate, empower, supercharge, seamless(ly), effortless(ly), revolutionize, game-changer, cutting-edge, next-generation, leverage, robust, harness, delve, *"in today's fast-paced world"*, *"say goodbye to"*, *"built for the future of"*, *"your all-in-one"*, *"take X to the next level"*, *"whether you're a … or a …"*, three-adjective taglines (*"Fast. Simple. Powerful."*), and rhetorical-question openers.

### Microcopy rules (Vercel, Anthropic, GOV.UK, Impeccable)
- **Buttons name the action:** *"Save changes"*, *"Send invoice"*, *"Export 10 km grid"* — not *"Submit"*, *"Continue"*, *"Get started"* when a concrete verb exists.
- **Same verb through a flow:** *"Publish"* button → *"Published"* toast.
- **Errors:** State what happened + how to fix it; no blame, no apology spiral, no jokes where money, data, or privacy are at stake.
- **Empty states:** Say what will live here and offer the first direct action.
- **Numbers:** Numerals for counts; space between number and unit; `tabular-nums` in tables and live readouts.
- **Labels over placeholders** for all form fields.
- **Don't invent** testimonials, logos, stats, or awards. Use labeled placeholders: `[Real customer quote needed]`.

### Simulated product output (demos, sample data, mock screens)
A landing page often shows what the product *would* display: a forecast, dashboard, spectrogram, or score. That's legitimate and often the strongest hero. Keep it honest:
- **Label it right next to the numbers**, not only in a footer: *"Illustrative data, not a forecast"*, *"Sample workspace"*.
- **Never attach simulated readings to a real place, person, company, or account.** Use *"Example Co."*, *"Sample clinic"*, or fictional coordinates (`XX 42`). On safety-critical products a plausible fake reading for a real location is a real-world hazard.
- **Pair safety-critical demos with honest limits** (*"Guidance, not a diagnosis"*).

### Headlines
- Say something only *this* product could say.
- Concrete nouns and verbs. Tension or surprise beats description.
- **Swap test:** Drop a competitor's name into the headline. If it still works, rewrite it.
