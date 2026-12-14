# Color fundamentals: perception, harmony, and the classic theory

> The theory a designer carries in their head. Classic theory (Itten, Albers, harmonies) plus the perceptual effects that explain why color behaves strangely on screen.

## 1. The three dimensions

Every color has three perceptual attributes. Learn to think in them, not in hex:

| Attribute | Meaning | In OKLCH |
|---|---|---|
| **Hue** | Which color family (red, yellow, teal) | `H` (0–360°) |
| **Lightness / value** | How light or dark | `L` (0–1) |
| **Chroma / saturation** | How intense vs gray | `C` (0 → ~0.37) |

**Value does most of the work.** Hierarchy, legibility, depth and readability are driven primarily by lightness contrast. If a design works in grayscale, color becomes a bonus. If it doesn't, no hue choice will save it. Always check a design desaturated.

Useful vocabulary: **tint** = hue + white (lighter, usually less chroma); **shade** = hue + black; **tone** = hue + gray (less chroma). Painters' "value" = lightness.

## 2. Color wheels and harmonies

The wheel has 12 main divisions (3 primary, 3 secondary, 6 tertiary). Painters use RYB, screens RGB, print CMY. Their complements differ. In RYB, red↔green; in RGB/OKLCH, red↔cyan. On screens, **use a perceptual wheel (OKLCH hue)** for harmony math.

Harmonies as offsets from a base hue (from [Wikipedia: Color scheme](https://en.wikipedia.org/wiki/Color_scheme)):

| Scheme | Offsets | Character | Use |
|---|---|---|---|
| **Monochromatic** | one hue, varied L and C | calm, unified, elegant | brand-led minimal sites; easy to get right |
| **Analogous** | +30°, −30° (near-analogous ±60°) | rich, harmonious, single temperature | atmosphere, nature, editorial |
| **Accented analogous** | analogous + complement of one as accent | harmony with one spark | the most reliably good UI scheme |
| **Complementary** | +180° | maximum hue contrast, vibrant, tense | sports, food, energetic CTAs; one must dominate |
| **Split-complementary** | +150°, +210° | contrast with less tension | playful brands; safer than complementary |
| **Triadic** | +120°, +240° | balanced, lively | kids, games, illustration-heavy |
| **Tetradic (rectangle)** | +60°, +180°, +240° | complex, rich | let **one** dominate, or it looks unbalanced |
| **Square** | +90° steps | very busy | rarely right for UI |

**Harmony is a starting point, not a guarantee.** What makes a palette work is mostly *proportion* and *value structure*, not the angle math. A triadic palette in equal amounts looks like a children's toy; the same three hues at 80/15/5 with distinct lightness look sophisticated.

## 3. Proportion and dominance

- **One color must dominate.** Equal amounts of several colors read as indecision.
- **The 60-30-10 heuristic** (an interior-design convention, not a law): ~60% dominant (usually a neutral or tinted neutral), ~30% secondary, ~10% accent. Useful as a sanity check. Award-winning sites often go more extreme: 90/8/2 (nearly monochrome with a jewel accent) or 50/50 (two committed colors in confrontation).
- **Rarity gives an accent force.** The less an accent appears, the louder it is. Spend it on the primary action and the signature moment, never on decoration.
- **Goethe's / Itten's contrast of extension:** colors have different visual "weights". Yellow is so bright it needs only a small area to balance a large violet area. Goethe gave approximate brightness ratios (yellow 9, orange 8, red 6, green 6, blue 4, violet 3), so harmonious areas are inversely proportional (e.g. yellow:violet ≈ 1:3). Treat as intuition, not formula.

## 4. Itten's seven contrasts

Johannes Itten (Bauhaus preliminary course, 1919–22) named seven ways colors oppose each other. Every great palette uses at least two deliberately.

1. **Contrast of hue**: pure hues side by side (red/yellow/blue). Loud, primal, folk-art, toys.
2. **Light–dark (value) contrast**: the strongest structural contrast. The backbone of hierarchy.
3. **Cold–warm contrast**: blue-greens vs red-oranges. Creates depth: warm advances, cool recedes. A warm accent on a cool field pops without needing high chroma.
4. **Complementary contrast**: opposites intensify each other at their border; mixed, they neutralize to gray.
5. **Simultaneous contrast**: the eye generates the complement of a color around it. A gray next to red looks greenish. That's why neutrals near a saturated color should be tinted *toward* it to stay neutral-looking.
6. **Contrast of saturation**: a vivid color among muted ones glows. This is the classic sophisticated move: a muted, low-chroma world with one saturated element.
7. **Contrast of extension**: area balance (see §3).

## 5. Albers: color is relative

Josef Albers, *Interaction of Color* (1963): "color deceives continually". A color is never seen alone; it's always modified by its neighbors. Practical consequences:

- **The same swatch looks different on different backgrounds.** Choose colors *in context*, on their real background, at their real size. Never pick an accent on a white artboard and drop it on a dark page.
- **One color can look like two** (on different grounds), and **two colors can look like one**.
- **Small areas look darker and less saturated** than large ones. A swatch that looks perfect at 40px may scream at full-bleed. Large color fields need less chroma than small accents.
- **Edges vibrate** when two hues of equal lightness and high chroma touch (red on blue, magenta on green). Avoid this for text; exploit it deliberately for psychedelic or poster effects.

## 6. Perceptual effects every UI designer should know

| Effect | What happens | Design consequence |
|---|---|---|
| **Helmholtz–Kohlrausch** | Saturated colors look *brighter* than grays of the same luminance (smallest for yellow/green; strongest in dark surroundings) | A saturated button feels lighter than contrast math says; a neon accent on dark looks brighter than its numbers. Test contrast visually as well as numerically. |
| **Bezold–Brücke** | Hue shifts with intensity: brighter → hues drift toward yellow or blue; dimmer → toward red/green | Highlights and shadows of the same surface look like different hues. Why artists *hue-shift* ramps. |
| **Abney** | Adding white to a hue shifts its hue, not only its saturation (blue → purple-ish when lightened in many spaces) | Tints made by mixing with white look "off". Perceptual spaces (OKLCH) fix most of it. |
| **Hunt** | Colorfulness rises with luminance | Colors look richer in bright light and duller in dim. Dark mode needs slightly *more* chroma in mid-tones to feel equally alive, but *less* in large fields to avoid glare. |
| **Stevens** | Perceived contrast rises with luminance | Dark mode content looks lower-contrast at the same ratio; push text lightness a little. |
| **Bartleson–Breneman** | Image contrast on displays depends on surround brightness | A UI viewed in a dark room needs different contrast than in daylight. Choose light/dark from the *use scene*. |
| **Irradiation** | Light shapes on dark look larger/bolder than dark on light | Light text on dark needs slightly less weight, a touch more tracking and line height. |

## 7. Hue shifting: the painter's secret most UIs lack

Flat ramps (same hue, only lightness changes) look synthetic. Nature and good illustration **shift hue across a ramp**:

- **Shadows go cooler** (toward blue/violet), **highlights go warmer** (toward yellow), for warm light such as sunlight or tungsten. Under cool light (overcast sky, screens) it reverses: highlights cool, shadows warm.
- In practice for UI ramps: rotate hue **10–30°** from the lightest to the darkest step. E.g. a green ramp that goes yellow-green in the tints and blue-green in the shades looks lush. A red ramp that goes orange in the tints and crimson/magenta in the shades looks rich.
- Chroma peaks in the **middle** of the ramp and falls toward both white and black. Keeping high chroma at extreme lightness looks neon and is often out of gamut.

Example, a hue-shifted "moss" ramp in OKLCH:
```
50:  oklch(0.97 0.03 118)   /* yellow-green tint */
200: oklch(0.88 0.08 125)
400: oklch(0.72 0.13 135)
500: oklch(0.62 0.14 142)   /* peak chroma */
700: oklch(0.45 0.10 155)
900: oklch(0.28 0.06 168)   /* blue-green shade */
```

## 8. Temperature and atmosphere

- Warm (red, orange, yellow) advances, energizes, feels close and human.
- Cool (blue, green, violet) recedes, calms, feels distant, technical, airy.
- **Atmospheric perspective**: distant things get lighter, bluer and lower in contrast. Use it to fake depth in layered illustration, 3D scenes and parallax layers.
- **Tinted neutrals** set temperature without "using color". A warm gray (`oklch(0.96 0.01 80)`) and a cool gray (`oklch(0.96 0.01 250)`) give totally different moods to the same layout.

## 9. Color and light: think like a cinematographer

Award-winning sites are often *lit*, not just colored:
- **Key + fill + rim**: one dominant light direction, a softer fill, an edge glow. This applies to 3D scenes, but also to gradients and shadows in 2D.
- **Color grading**: teal/orange (cinematic), bleach bypass (desaturated, contrasty), cross-processed (yellow highlights, cyan shadows), duotone (two-ink print look). Apply a grade consistently across photos, 3D and UI to unify a world.
- **Shadows carry color.** Shadows are rarely gray; tint them with the ambient/complement hue. `box-shadow: 0 12px 32px oklch(0.3 0.05 260 / 0.18)` beats `rgba(0,0,0,.1)`.

## 10. Where color goes wrong (diagnosis)

| Symptom | Cause | Fix |
|---|---|---|
| Muddy | low chroma + middle lightness everywhere; complements mixed | separate values; one clean saturated element |
| Garish | several high-chroma hues at equal area and lightness | one dominant; drop chroma on large fields |
| Flat / lifeless | no value range; untinted grays | widen L range; tint neutrals; hue-shift ramps |
| Cheap | pure `#000`/`#FFF` + default saturated primaries (`#FF0000`, `#0000FF`) | tinted near-black/near-white; perceptually tuned accents |
| Cold / corporate | all-blue, all-cool, no warm counterpoint | add one warm element, or warm the neutrals |
| Vibrating text | equal-L complementary text/background | separate lightness by ≥ 0.4 L |
| Generic | the palette matches a slop look | derive from the subject's materials (see [05-palette-strategies-and-recipes.md](05-palette-strategies-and-recipes.md)) |
