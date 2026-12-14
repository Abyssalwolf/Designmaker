# Palette strategies and recipes

> How to *choose* a palette that's memorable, specific to the subject, and not AI-default. Includes worked recipes with OKLCH values.

## 1. Derive color from the world, not the category

AI picks color by category association (fintech → blue, wellness → lavender, eco → green, AI → purple). That is exactly why it's generic. Instead, mine the subject's **materials, places, light, and artifacts**:

| Subject | Category default (avoid) | World-derived alternative |
|---|---|---|
| Specialty coffee roaster | brown + cream | burlap sack ochre, roast-curve red, steel-roaster gunmetal, the green of unroasted beans |
| Fintech for farmers | navy + green | grain-silo galvanized silver, tractor-paint orange, ledger-paper buff, soil umber |
| Meditation for night nurses | lavender + white | sodium-lamp amber, scrub teal, monitor-screen green dimmed, 3 a.m. blue-black |
| Developer tool | black + neon green | blueprint cyan on drafting-film off-white, or IBM-3270 phosphor amber on warm black |
| Children's science kit | primary rainbow | litmus-paper pink→blue, copper sulfate cyan, Bunsen-flame orange, lab-notebook graph-paper green |
| Law firm | navy + gold | oxblood leather, legal-pad yellow, brass, deep library green |

**Method:** list 10 physical things in the subject's world → photograph or imagine them → pull 1–2 colors each → keep the 4–6 that make the most *specific* combination.

## 2. Palette strategies (pick one deliberately)

| Strategy | Description | Feels | Watch out |
|---|---|---|---|
| **Monochrome + jewel** | one hue family (or neutral) for 95%; one tiny saturated accent | luxurious, confident | accent must be rare and meaningful |
| **Committed color field** | the canvas *is* a strong color (cobalt, tomato, chartreuse, forest) | bold, poster-like, ownable | text contrast; fatigue on long reads; tone down for Operate mode |
| **Duotone** | two inks only (plus paper); photos duotoned too | print-like, graphic, cohesive | needs strong value separation between inks |
| **Confrontation** | two saturated complements at ~50/50 | electric, sporty, loud | vibration at edges; one needs lower L |
| **Analogous glow** | 3–4 neighboring hues flowing in gradients | warm, immersive, atmospheric | can go muddy; keep L range wide |
| **Muted world + one vivid** | everything low chroma (C < 0.04), one element C > 0.15 | sophisticated, cinematic | the vivid element must be *the* signature |
| **Tonal darkness** | deep tinted darks, lit by colored light | cinematic, premium, 3D-friendly | don't default to it (Terminal Noir slop) |
| **Pastel system** | high L (0.85–0.95), low-mid C, many hues | soft, playful, friendly | low contrast; needs a strong dark ink |
| **Riso / print** | limited spot inks (fluoro pink, blue, yellow) with overprint multiply | indie, tactile, crafty | use `mix-blend-mode: multiply` for overprints |
| **Material-true** | colors of an actual material: terrazzo, anodized aluminum, kraft paper | tangible, honest | needs texture/grain to sell it |

## 3. Proportion recipes

- **90 / 8 / 2**: neutral world, secondary for structure, accent for the one action. Most premium.
- **60 / 30 / 10**: the classic balanced split.
- **50 / 50 + ink**: two committed colors split the page (e.g. top half tomato, bottom half cream).
- **Section color-blocking**: each section owns a full-bleed color from the palette. Scroll becomes a color journey. Common on award sites; the order tells a story (dawn → noon → dusk).

## 4. Worked recipes

All values OKLCH. Roles: canvas / surface / ink / muted / accent / atmosphere.

### A. "Darkroom" (photography portfolio)
Safelight red in a dark room, with fixer-tray steel.
```
canvas     oklch(0.17 0.015 20)    deep warm black
surface    oklch(0.21 0.02 20)
ink        oklch(0.93 0.01 60)     paper white
muted      oklch(0.68 0.02 40)
accent     oklch(0.58 0.21 28)     safelight red (rare: focus, active)
atmosphere oklch(0.35 0.12 28)     red glow gradients at 20–30% opacity
```

### B. "Allotment" (community garden app)
Soil, terracotta pots, new shoots, a galvanized watering can.
```
canvas     oklch(0.96 0.02 95)     seed-packet paper
surface    oklch(0.92 0.03 95)
ink        oklch(0.25 0.04 60)     soil brown-black
muted      oklch(0.48 0.04 70)
accent     oklch(0.78 0.18 128)    new-shoot green, used as a field color in the hero
secondary  oklch(0.62 0.13 45)     terracotta
atmosphere oklch(0.75 0.02 230)    galvanized steel, for illustration
```

### C. "Signal" (logistics / transit)
Hi-vis safety and a dispatch board at night.
```
canvas     oklch(0.22 0.03 255)    dispatch-board navy
ink        oklch(0.96 0.01 95)
accent     oklch(0.86 0.19 105)    hi-vis yellow (dark text on it)
secondary  oklch(0.70 0.19 50)     safety orange
line       oklch(0.40 0.03 255)
```

### D. "Pharmacy Pop" (skincare DTC)
Blister-pack foil, prescription-label typography, gummy-vitamin color.
```
canvas     oklch(0.95 0.035 350)   pill-pink field
surface    oklch(0.99 0.005 350)
ink        oklch(0.28 0.08 265)    label-print blue
accent     oklch(0.72 0.17 145)    mint green (complement)
atmosphere oklch(0.88 0.01 250)    foil silver + specular gradient
```

### E. "Blueprint" (engineering / dev tool, avoiding Terminal Noir)
```
canvas     oklch(0.96 0.015 230)   drafting film
ink        oklch(0.35 0.12 260)    blueprint blue for text and lines
accent     oklch(0.66 0.2 30)      red-pencil correction mark
grid       oklch(0.88 0.03 230)
```

## 5. Gradients that don't look like AI

- **Interpolate in OKLab/OKLCH**, never sRGB (sRGB gives gray midpoints).
- **Gradients should depict light**, not decorate: a horizon, a glow from a source, a sheen on a material, dusk. Ask "what light is this?"
- **Use noise/grain** (2–6% opacity) over gradients to kill banding and add tactility.
- **Mesh / multi-stop**: place color where the light would be, not in symmetric blobs.
- **Animated gradients**: slow (20–60 s cycles), subtle; or reactive to cursor/scroll.
- **Avoid**: purple→blue, pink→orange "sunset" as generic hero background, gradient text.

## 6. Texture and atmosphere (color beyond flat fills)

- **Grain**: SVG `feTurbulence` noise overlay at low opacity, `mix-blend-mode: overlay` or `multiply`.
- **Paper / print**: halftone dots, riso misregistration (offset color layers 1–2px), ink bleed.
- **Light**: radial glows placed where a light source would be; light leaks; bloom on 3D.
- **Material**: brushed metal (repeating linear gradient + noise), glass (real refraction in WebGL, not CSS frosted cards), fabric, concrete.
- **Blend modes**: `multiply` for ink-on-paper overprints, `screen` for light, `difference` for cursor inversions, `color`/`luminosity` for duotoning photos.

## 7. Color through time (motion and interaction)

Memorable sites change color as you move:
- **Scroll-driven palette shift**: background interpolates between section colors (`animation-timeline: scroll()` or GSAP ScrollTrigger).
- **Time-of-day palettes**: the site is different at night (real local time).
- **Cursor-reactive**: hue rotates with pointer position; a spotlight reveals color in a grayscale image.
- **State color**: a successful action floods the screen with the accent for 400 ms.
- **Theme as toy**: a palette switcher that's fun to use (a dial, a paint pot), not a settings toggle.

## 8. Quick decision procedure

1. What's the world? List materials, light and artifacts.
2. Pick a **strategy** (§2) that fits the feeling and the mode.
3. Pull 4–6 colors from the world; place them in OKLCH; assign roles.
4. Set proportions (§3).
5. Build ramps for ink/neutral + accent (see [04-building-palettes-and-tokens.md](04-building-palettes-and-tokens.md)).
6. Check: grayscale, contrast, CVD, slop-look match.
7. Add atmosphere: grain, light, gradient logic.
8. Decide how color moves (§7).
