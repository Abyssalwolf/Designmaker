# Contrast, accessibility, and color vision

> Bold color and accessibility aren't opposites. Most memorable palettes pass easily once value structure is right.

## WCAG 2.x contrast ratios (the legal baseline)

| Content | AA | AAA |
|---|---|---|
| Body text (< 24px, or < 18.66px bold) | **4.5:1** | 7:1 |
| Large text (≥ 24px, or ≥ 18.66px bold) | **3:1** | 4.5:1 |
| UI components, icons, focus indicators, graph lines | **3:1** | n/a |
| Disabled controls, pure decoration, logos | exempt | exempt |

Ratio = (L1 + 0.05) / (L2 + 0.05) using relative luminance. Known weakness: WCAG 2 **overstates contrast for dark colors**. A pair near black can pass 4.5:1 and still be hard to read, so it's poor guidance for dark mode (Myndex). It also ignores font size/weight beyond the large-text threshold, and it's polarity-blind.

## APCA (the perceptual successor)

APCA (Accessible Perceptual Contrast Algorithm) outputs **Lc** (lightness contrast), roughly 0 to 106 (negative for light-on-dark). It's perceptually uniform (double the Lc ≈ double the perceived contrast), accounts for polarity, and ties the required contrast to **font size and weight**. It's a WCAG 3 candidate. Use it for design decisions; still meet WCAG 2 where it's legally required.

| Lc | Use (ARC Bronze, simplified) |
|---|---|
| **90** | Preferred for body text (≥ 14px/400, 18px/300). Also a suggested *max* for very large bold text and big color areas (avoid glare). |
| **75** | Minimum for body text columns (16px/500, 18px/400, 24px/300) |
| **60** | Minimum for other content text: short text, labels (16px/700, 18px/600, 24px/400) |
| **45** | Headlines ≥ 36px/400 or 24px bold; fine-detail icons |
| **30** | Absolute minimum for any text: placeholder, disabled; solid icons ≥ ~6px |
| **15** | Minimum for non-text that must be seen: dividers, large button outlines. Below this, treat it as invisible. |

Add Lc 15 for AAA-like comfort.

Radix Colors guarantees **step 11 ≈ Lc 60** and **step 12 ≈ Lc 90** on its step-2 background, a built-in accessible pairing.

## Ship policy: which standard decides

Use both, for different jobs:

1. **WCAG 2 AA is the ship floor.** A pair that fails it doesn't ship. It's the legal and audit standard in most places.
2. **APCA is the quality target.** It decides *how much* contrast a role deserves, and it catches dark-mode pairs that WCAG overrates.

When `scripts/contrast.py` reports **"ships (WCAG AA), below APCA target"**:

| Role | OK to ship? |
|---|---|
| Long-form body text (paragraphs, articles, forms) | **Fix it.** Raise to Lc 75+ (Lc 90 preferred). |
| Short secondary text ≥ 14px (captions, metadata, helper text, table labels) | **Ship** if Lc ≥ 60. Record the exception in DESIGN.md. |
| Large text ≥ 24px, or ≥ 18.66px bold | **Ship** if Lc ≥ 45. |
| Placeholder, disabled | **Ship** if Lc ≥ 30, but placeholders that carry needed information are body text. |
| Dark mode, near-black backgrounds | **Trust APCA over WCAG.** WCAG overstates contrast near black. Fix anything below the APCA target for its role, even if WCAG passes. |

A pair that passes APCA but fails WCAG ("APCA only"): fix it anyway, because the WCAG floor applies.

## Contrast rules of thumb in OKLCH

- Text vs background lightness difference **ΔL ≥ 0.45–0.5** usually clears 4.5:1 for normal text; **ΔL ≥ 0.35** for large text. (Approximate; always verify.)
- Backgrounds with **L ≥ 0.87** work with near-black text. Backgrounds with **L ≤ 0.35** work with near-white text.
- **Middle-L backgrounds (0.5–0.7)** are the danger zone: neither black nor white text reaches 4.5:1 comfortably. Saturated mid-tone buttons (orange, green, cyan) often need **dark** text. Radix's Sky, Mint, Lime, Yellow and Amber step 9s take dark text for this reason.
- **Light text on dark**: compensate with a slightly lighter weight, +0.01–0.02em tracking, +0.05–0.1 line height (irradiation).
- Don't stack translucent overlays for text color. Alpha makes contrast context-dependent; use explicit colors.

## Color vision deficiency (CVD)

Red–green CVD affects about **1 in 12 men (8%) and 1 in 200 women (0.5%)** of Northern European descent. Approximate prevalence (Wikipedia): deuteranomaly ~2.7% of people (~5% of men), protanomaly/protanopia/deuteranopia ~0.6% each, tritan forms < 0.02%. Anomalous trichromacy is ~3× more common than dichromacy.

Common confusions:
- **Protan/deutan**: red ↔ green ↔ brown ↔ olive/yellow; blue ↔ purple. Protans see reds as dark (red text on black may vanish).
- **Tritan**: blue ↔ green; yellow ↔ pink/white.

Rules:
1. **Never encode meaning in hue alone.** Pair color with icon, label, shape, position, pattern or weight. (A red ✕ plus "Failed", not a red dot.)
2. **Differentiate by lightness, not only hue.** Success green and error red at the same L are indistinguishable to deutans. Shift L by ≥ 0.15–0.2 or add icons.
3. **Charts:** use a CVD-safe categorical palette (vary L and C as well as H), direct labels instead of legends, and patterns or dashes for lines.
4. **Red/green "diff" UIs**: blue/orange is a safer pair (e.g. GitHub's colorblind themes).
5. **Simulate.** Chrome DevTools → Rendering → Emulate vision deficiencies; Myndex CVD simulator; Figma plugins (Stark).

## Other accessibility points touching color

- **Focus indicators**: ≥ 3:1 against adjacent colors, ≥ 2px, visible on every background they can appear on. A two-tone ring (inner light, outer dark) works on any surface.
- **Links in body text**: distinguish by more than color (underline), or ≥ 3:1 vs surrounding text plus a non-color cue on hover/focus.
- **Text on images**: guarantee contrast with a scrim, gradient overlay, text-shadow, or by placing text on a calm region. Check the *worst* pixel, not the average.
- **`prefers-contrast: more`** and **`forced-colors: active`** (Windows High Contrast): test that borders and focus survive when backgrounds disappear. Use `CanvasText`, `Highlight` system colors where needed.
- **`prefers-color-scheme`**: offer both if you can, but design each theme on purpose.
- **Photosensitivity**: no flashing > 3 times/second; avoid large saturated-red flashes.

## Checklist
- [ ] Body text ≥ 4.5:1 (WCAG) and ideally ≥ Lc 75 (APCA)
- [ ] Secondary/muted text ≥ 4.5:1. The most common failure is gray secondary text, e.g. `#737373` on dark gives only ~3.2–3.9:1
- [ ] Placeholder text ≥ 4.5:1 if it conveys anything
- [ ] Buttons: label vs fill, and fill vs page ≥ 3:1
- [ ] Hover, active, disabled and focus states all checked
- [ ] Both themes checked
- [ ] Grayscale check: hierarchy survives
- [ ] CVD simulation: status and charts still readable
