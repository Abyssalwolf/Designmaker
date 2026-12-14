# Imagery, iconography, and copy

> The content layer. AI design fails here as often as on color and type: stock-feel images, emoji icons, and phrasebook copy.

## Imagery

### Principles
- **Real beats rendered.** Real product screenshots, real photos of real people and places, real work. Fabricated stock-like imagery is the visual version of invented metrics.
- **Art-direct a consistent look**: one lens/angle language, one lighting style, one color grade across all photos. Consistency makes ordinary photos feel premium.
- **Crop with intent**: tight crops for intimacy and drama; extreme wide for scale; crop off the subject's edge to create tension and motion.
- **Image as layout**: full-bleed, bleeding off edges, overlapping type and sections. Not every image in a rounded box.
- **Treatment as identity**: duotone in brand inks, halftone, dither, grain, risograph overprint, cutouts with real alpha mattes, collage. A treatment unifies mixed-quality sources.

### Generating images with AI (when you must)
- Prompt for a **specific art direction**, not "professional photo of…": lens (35mm, 85mm, macro), film stock (Portra 400, Tri-X), light (overcast north light, tungsten practicals, harsh noon), composition, era, location specifics, imperfection.
- Generate a **series** with fixed style parameters/seeds/references for consistency.
- Avoid the AI-image tells: plastic skin, perfect symmetry, glossy everything, impossible hands, generic "futuristic" blue/orange, floating isometric phones, 3D blob mascots.
- Label generated imagery honestly where it matters (testimonials, people who "use the product").

### 3D and illustration
- One style system: stroke weight, palette, perspective, level of detail, texture.
- Commission or build illustration *from the world* (a botanical illustration style for a garden app; technical exploded-view drawing for hardware).
- Avoid the "corporate Memphis" flat people style (big limbs, tiny heads): a 2018–2022 cliché.

### Performance
- AVIF/WebP with `<picture>`; responsive `srcset`/`sizes`; explicit width/height (no CLS); `loading="lazy"` below the fold; `fetchpriority="high"` for the hero image.
- Blur-up or color placeholders using the image's dominant color.

## Icons

- **A real icon set, one stroke weight, one style**: Lucide, Phosphor (6 weights incl. duotone), Tabler, Iconoir, Heroicons, Remix, Material Symbols (variable axes), or custom.
- **No emoji as icons. No Unicode glyphs as an icon system.**
- **Match icon weight to text weight** (thin icons beside medium text look broken); optically size (icons slightly larger than cap height).
- **Fewer icons.** The rounded-square-icon-tile above every heading is slop. Use icons where they aid scanning (nav, actions, status), not as decoration.
- **Custom icons** for the world are a big upgrade: draw 6–10 bespoke glyphs for the product's key concepts.
- **Animated icons** (Rive/Lottie/CSS) for state changes: menu ↔ close, play ↔ pause, copy → check.
- Accessibility: icon-only buttons need `aria-label`; decorative icons `aria-hidden="true"`.

## Copy (UX writing)

Copy is design material: it decides layout length, hierarchy and voice.

### Voice
- Write from the **world's** voice: a nurse's break-room note, a race engineer's radio call, a botanist's field note. Not "AI marketing".
- Plain, specific, active. Short sentences. Sentence case.
- Specific beats superlative: "Roasts in 11 minutes at 210 °C" beats "Perfectly roasted coffee".

### Banned phrasebook (AI tells)
Unlock, unleash, elevate, empower, supercharge, seamless(ly), effortless(ly), revolutionize, game-changer, cutting-edge, next-generation, leverage, robust, harness, delve, "in today's fast-paced world", "say goodbye to", "built for the future of", "your all-in-one", "take X to the next level", "whether you're a … or a …", three-adjective taglines ("Fast. Simple. Powerful."), and rhetorical-question openers.

### Microcopy rules (Vercel, Anthropic, Impeccable)
- **Buttons name the action**: "Save changes", "Send invoice", "Book a table". Not "Submit", "Continue", "Get started" when a specific verb exists.
- **Same verb through a flow**: "Publish" button → "Published" toast.
- **Errors**: what happened + how to fix it, no blame, no apology spiral, no jokes where money, data or privacy are at stake. "Card declined. Try another card or contact your bank."
- **Empty states**: say what will be here and offer the first action.
- **Numbers**: numerals for counts; space between number and unit; tabular figures in tables.
- **Labels over placeholders** for form fields.
- **Don't invent** testimonials, logos, stats, or awards. Use labeled placeholders: `[Real customer quote needed]`.

### Simulated product output (demos, sample data, mock screens)
A landing page often shows what the product *would* display: a forecast, a dashboard, a score, a reading. That's legitimate and often the best hero. It can mislead, so:
- **Label it where it's shown**, not only in a footnote: "Illustrative data, not a forecast", "Example entries". The label sits next to the numbers.
- **Never attach simulated data to a real place, person, company or account.** Use "Example Co.", "Sample clinic", "Demo account". A plausible fake reading for a real location on a safety product is a real-world hazard.
- **On safety-critical products** (health, money, outdoor risk, security), simulated output must never be readable as a real recommendation. Pair it with the product's honest limits ("Guidance, not a diagnosis").
- **Keep simulations plausible but obviously generic**: round, consistent numbers that show the product's logic without posing as measurements.

### Headlines
- Say something only *this* product could say.
- Concrete nouns and verbs. Tension or surprise beats description.
- Test: swap in a competitor's name. If the headline still works, rewrite it.
