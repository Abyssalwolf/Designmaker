# Playbook: Brownfield (Existing Codebases, Locked Brands, Tailwind / shadcn / MUI)

> **Target build budget:** Read this playbook (plus `playbooks/operate.md` or `playbooks/persuade.md` only if building a brand-new surface inside the repo). Never invent a parallel design system next to an existing one.

---

## 1. The 5-minute pre-edit audit (Brad Frost bottom-up rule)
Before changing a single class or component, inspect the existing repository:
1. **Styling engine & cascade:** Identify Tailwind v3 vs. v4 (`@theme`), CSS Modules, Emotion/styled-components, MUI/Chakra/Ant, or raw global CSS. Check existing `@layer` usage and `!important` debt.
2. **Real token source of truth:** Find where colors, fonts, spacing, and radii actually live (`:root`, `globals.css`, `tailwind.config.*`, `theme.ts`, `.tokens.json`). Modify the source of truth rather than layering fragile one-off overrides.
3. **Hard locks vs. free axes:**
   - *Locked:* Required brand primary hex, mandated fonts/logos, existing routes, component props, data-testids, and WCAG AA compliance.
   - *Free:* Neutral surface tinting, display/body/mono scale ratio, spacing rhythm, card-vs-hairline structure, elevation, interactive states, motion restraint, and microcopy.
4. **Keep accessible primitives:** Never rip out Radix UI, Base UI, React Aria, or Headless UI primitives just to restyle — edit tokens and Tailwind/CVA variants cleanly around them.
5. **Measure baseline first:** Run `scripts/slop_check.py <src>` and `scripts/shoot.py <local-dev-url> --audit` before editing so you have objective before/after proof.

---

## 2. Three-tier tokens (W3C DTCG / Nathan Curtis) & locked brand elevation
Structure tokens into **Primitive** (raw OKLCH ramp values) → **Semantic** (`--background`, `--card`, `--foreground`, `--muted-foreground`, `--primary`, `--warning`, `--success`, `--border`) → **Component** (rare, strictly localized overrides).

**Elevating a locked corporate brand hex (e.g., `#1A56DB`):**
1. Inspect its exact OKLCH `(L, C, H)` via `scripts/contrast.py` / `scripts/ramp.py`.
2. **Keep the official hex at its brand stop** (solid primary CTA fill), and generate an accessible hue-shifted ramp around it via `scripts/ramp.py` — especially creating a darker L-shifted text stop if raw brand blue fails WCAG 4.5:1 / APCA Lc 60 on light ground.
3. **Tint neutrals intentionally:** Replace dead `C = 0` pure `#FFF`/`#000`/`zinc` grays with subtly tinted OKLCH grounds (`C 0.004–0.012`) aligned with the brand hue or subject world.
4. **Enforce accent rarity (`< 10%` pixels)** and isolate semantic channels (`--destructive`, `--warning`, `--success`) **≥ 40° clear** of the brand hue (always paired with icons/text).

---

## 3. CSS `@layer` cascade hygiene (zero `!important` wars)
When legacy CSS, MUI, Tailwind v4, and shadcn/ui coexist, declare one deterministic layer order at the very top of your global stylesheet:

```css
@layer legacy, mui, theme, base, components, utilities, overrides;
@import "./legacy.css" layer(legacy);
@import "tailwindcss";
```

- **MUI:** Pass `enableCssLayer: true` to Emotion cache / `StyledEngineProvider` so MUI styles stay inside `@layer mui` and never swallow Tailwind utilities.
- **No unlayered surprises:** Any unlayered CSS beats every `@layer` — keep overrides neatly inside `@layer overrides`.

---

## 4. De-templating Tailwind v4 + shadcn/ui (and MUI/Chakra)
Fix the **7 default shadcn/Tailwind tells** without breaking component APIs:
1. **Achromatic `zinc`/`slate` (`C = 0`)** → Tint `:root` / `.dark` neutrals in OKLCH (`C 0.005–0.012`) and expose them via `@theme inline` (`--color-background`, `--color-card`, `--color-muted-foreground`, `--color-warning`, `--color-success`).
2. **Uniform `rounded-lg border bg-card shadow-sm` walls** → Replace nested `Card`-in-`Card` layouts with tonal canvas/workspace layers + `1px` hairline splits (`divide-y`, `border-b`); reserve shadows strictly for floating popovers/menus/modals.
3. **Four identical top KPI cards** → Condense into a compact aligned telemetry bar (`tabular-nums` + deltas) so the primary workspace/table leads above the fold.
4. **Flat `Inter`/`Geist` `text-sm`** → Wire anatomically chosen `--font-display`, `--font-sans`, and `--font-mono` (slashed `0`, `tabular-nums`) via `@fontsource/*` or local `.woff2` + `size-adjust`/`ascent-override` for zero CLS.
5. **Single `--radius` everywhere** → Separate `--radius-panel` and `--radius-control`; enforce concentric radii ($R_{\text{inner}} = \max(0, R_{\text{outer}} - \text{padding})$).
6. **Low-contrast muted text on dark panels** → Verify every dark `--muted-foreground` clears APCA `Lc ≥ 60` (`L ≈ 0.74+` on `L 0.18` dark card).
7. **Missing `--warning` / `--success` tokens** → Define semantic feedback tokens centrally instead of hardcoded `bg-yellow-500` / `text-green-600`.

**For MUI / Chakra / Mantine / Ant:** Override at the root theme provider (`createTheme` / `extendTheme`) — swap fonts, strip default heavy `Paper`/`Card` shadows (`elevation: 0` + `1px solid var(--border)`), turn off ALL-CAPS buttons (`textTransform: 'none'`), and set global compact/comfortable control density once at the root.

---

## 5. High-leverage 20% elevation ladder (strangler-fig order)
Apply changes in this order for maximum lift with minimal blast radius:
1. **Semantic tokens & contrast** (tinted OKLCH neutrals + verified WCAG/APCA pairs)
2. **Type scale & `tabular-nums`** (display/UI/mono hierarchy, `text-wrap: balance`, `≥ 12px` floor)
3. **Surface elevation & card removal** (kill nested cards, align edges)
4. **Spacing rhythm & concentric radii** (4px scale, tight-inside / generous-between)
5. **Missing states & keyboard craft** (9 UI states, on-blur validation + instant clear, `:focus-visible`, `prefers-reduced-motion`, `[hidden] { display: none !important; }`)
6. **One focal upgrade** (elevate the single primary workflow/table/control users touch all day)

---

## 6. Verification gates
1. Run the repo's existing test/build suite to confirm zero prop, type, or route regressions.
2. Run `python scripts/slop_check.py <changed-dir>` and `python scripts/shoot.py <local-dev-url> --audit --sizes 390x844,768x1024,1440x900` — confirm lower errors/warnings than baseline and capture before/after screenshots.
