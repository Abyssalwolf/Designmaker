# Quality checklist

> Run on the rendered result, not on intentions. Organized as gates: a page must pass **Floor** to ship, and should pass **Distinct** and **Memorable** to be worth shipping.

## Gate 1: Floor (mechanical; must pass)

**Accessibility**
- [ ] Body text ≥ 4.5:1; large text ≥ 3:1; UI and focus indicators ≥ 3:1 (also check APCA Lc 75+ for body)
- [ ] Keyboard: everything reachable and operable; visible designed focus; no traps
- [ ] Screen reader: landmarks, heading order without skips, alt text, labels on icon buttons and inputs
- [ ] `prefers-reduced-motion` honored with an intentional alternative
- [ ] Color never the only signal; CVD simulation OK
- [ ] Hit targets ≥ 24px (≥ 44px touch); inputs ≥ 16px on mobile; all readable labels (including SVG/chart annotations) ≥ 12px
- [ ] No flashing > 3/s; sound opt-in with persistent mute

**Responsive**
- [ ] 390 / 768 / 1024 / 1440 / ultra-wide all composed (not shrunk)
- [ ] No horizontal overflow; long words/localization don't break
- [ ] Touch alternatives for hover-only interactions

**Performance**
- [ ] LCP < 2.5 s, CLS < 0.1, INP < 200 ms on mid-range mobile
- [ ] Fonts subset/preloaded; images sized/modern formats/lazy
- [ ] WebGL: compressed assets, render-on-demand, pause off-screen, fallback
- [ ] 60 fps for signature motion on a real phone

**Runtime verification (`scripts/shoot.py --audit`)**
- [ ] Zero JS console errors, uncaught exceptions, broken images, or failed local requests
- [ ] Zero horizontal overflow at `390px`, `768px`, and `1440px`
- [ ] Zero `<24px` interactive targets (≥ 44px mobile touch comfort), zero `<12px` computed labels (including SVG), zero leaked `[hidden]` elements, zero nested cards

**States**
- [ ] Hover, focus, active, disabled-with-reason, loading (delayed skeleton / honest progress per Nielsen 0.1s/1s/10s), first-run empty, zero-results empty, partial, overflow/long-string, error (preserving all user input), offline/stale, success
- [ ] In `Operate` mode: modal focus traps + `Escape` + focus restore; roving `tabindex` in composite widgets; Undo toast for reversible destructive actions; on-blur validation with instant error clearing
- [ ] `[hidden] { display: none !important; }` set so `display: flex`/`grid` never leaves toggled forms/panels visible
- [ ] Content visible if JS fails

## Gate 2: Distinct (not generic)

- [ ] **Zero slop-catalog matches** the brief didn't ask for
- [ ] Not one of the five AI looks (SaaS Purple, Tasteful Cream, Terminal Noir, Broadsheet, Glass Aurora)
- [ ] Typeface chosen for a world-specific reason
- [ ] Palette derived from the world's materials; one color dominates; accent rare
- [ ] Neutrals tinted; ramps hue-shifted; no pure `#000/#fff` fields
- [ ] Layout concept isn't the SaaS stack; at least one deliberate grid break
- [ ] Hierarchy uses extremes (size ≥ 3×, weight contrast)
- [ ] Copy specific; no phrasebook words; no invented proof
- [ ] Real icon set (or custom), consistent weight; no emoji icons
- [ ] **Swap test**: a competitor couldn't use this page unchanged
- [ ] Browser surfaces themed: selection, caret, scrollbar, focus, underline, favicon

## Gate 3: Memorable (worth talking about)

- [ ] There's **one signature element** you can name in a sentence
- [ ] It comes from the world (delight thesis holds)
- [ ] First viewport leads with the most characteristic thing, and responds within a second
- [ ] Motion has a voice (one easing family, one focal moment)
- [ ] There's rhythm: quiet and loud, dense and open
- [ ] At least one detail rewards attention (Easter egg, living/time-aware element, authored 404 or footer)
- [ ] **Memory test**: what would a visitor describe to a friend tomorrow? (Write it down. If it's "it looked clean", fail.)

## Juror scorecard (Awwwards-style)

| Criterion | Weight | Score 1–10 | Notes |
|---|---|---|---|
| Design (visual craft, coherence, type, color, composition) | 40% | | |
| Usability (navigation, performance, mobile, a11y) | 30% | | |
| Creativity (novelty, concept, technique in new context) | 20% | | |
| Content (quality, relevance, writing) | 10% | | |
| **Weighted total** | | | SOTD-level ≈ 7.5+; HM ≈ 6.5+ |

### Calibration anchors
Self-scores drift upward. Before scoring, compare against these anchors and score the *weakest* section of the page, not only the hero.

| Score | What it looks like |
|---|---|
| **4–5** | Competent template. Works, readable, but it's the slop zone: SaaS stack, default fonts, card grids, fade-ups. Nothing to remember. |
| **6** | Clean and considered, but conventional. A good agency's everyday page: decent type, a tasteful palette, no real concept. The well-made AI page lands here. |
| **6.5–7** | A clear idea, carried mostly through. Distinct palette and type from the world, one signature element, but rough edges: collisions, uneven sections, a weak second half, untested states. |
| **7.5** | Site-of-the-Day territory. The concept runs through every section, with no plain second act. Signature polished in every state. Strong on mobile. Accessibility and performance hold up. |
| **8–8.5** | Site-of-the-Month territory. A memorable idea executed with rare craft. Every touchpoint is authored. Recognizable from a thumbnail. |
| **9+** | Site-of-the-Year territory. Sets a new reference. Don't award yourself this. |

**Caps:** if the sections below the hero repeat one layout and add no authored moment, Design and Creativity are capped at 7. If labels collide or the signature breaks in any tested state, Usability is capped at 6.5.

## The final five questions
1. What did I deliberately *not* do (the default) and what did I do instead?
2. What is the one thing that's *too much*, on purpose?
3. What would I remove (Chanel's accessory)?
4. Where would a human designer roll their eyes?
5. Is everything real, or labeled as a placeholder?
