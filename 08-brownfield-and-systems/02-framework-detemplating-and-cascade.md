# Framework de-templating and CSS cascade hygiene

> **Quick-Reference Decision Card (Tailwind v4, shadcn/ui, MUI, Chakra)**
> 1. **Never fight frameworks with `!important` wars:** Declare explicit CSS `@layer` precedence at the top of your global stylesheet (`@layer mui, theme, base, components, utilities, overrides;`) so framework defaults, Tailwind utilities, and local refinements compose deterministically (§1).
> 2. **De-template shadcn/ui without ejecting Radix/Base UI:** Keep the accessible headless primitives; replace the 7 default tells (achromatic `zinc`, uniform `rounded-lg border shadow-sm`, identical 4-KPI card walls, `Inter`/`Geist`, flat button/input states) via `@theme inline` OKLCH tokens + structural layout changes (§2–§3).
> 3. **Map OKLCH semantic tokens straight into Tailwind v4 `@theme inline`:** Define `--background`, `--surface`, `--foreground`, `--primary`, `--warning`, `--success`, and `--border` in `:root` / `.dark`, then expose them to Tailwind utilities via `@theme inline` (§3).
> 4. **Isolate enterprise UI kits (MUI/Chakra/Ant):** Enable CSS layers (`enableCssLayer: true` in MUI), strip default heavy elevation shadows in favor of `1px` tinted hairlines, and override typography/radii at the theme provider root (§4).
> 5. **Bundle fonts locally:** Prefer `@fontsource/*` or local `.woff2` subsets with `size-adjust`/`ascent-override` over blocking third-party font CDNs (§5).

---

## 1. Solving brownfield cascade conflicts with CSS `@layer`

In existing repos mixing legacy CSS, Tailwind CSS v4, shadcn/ui, or component libraries like MUI, unlayered styles silently beat layered utilities — causing teams to litter code with `!important`.

Declare **one explicit layer order** at the very top of your global CSS entry file (before imports):

```css
/* Lowest priority -> highest priority */
@layer legacy, mui, theme, base, components, utilities, overrides;

@import "tailwindcss";
```

- **Why this works:** Cascade layer order beats selector specificity across layers. A clean utility class in `@layer utilities` reliably overrides a deeply nested component selector inside `@layer mui` or `@layer legacy` with zero `!important`.
- **Material UI (MUI):** Pass `enableCssLayer: true` to MUI's Emotion cache / `StyledEngineProvider` so MUI injects into `@layer mui` automatically.
- **Legacy global CSS:** Wrap inherited global reset/legacy files with `@import "./legacy.css" layer(legacy);` so modern semantic utilities always win predictably.
- **Unlayered CSS trap:** Remember that any CSS placed *outside* all `@layer` blocks has higher priority than *every* layer — keep your main stylesheet cleanly layered and reserve `@layer overrides` for intentional final adjustments.

---

## 2. The 7 "default shadcn / Tailwind template" tells (and exact fixes)

shadcn/ui is an excellent engineering foundation because you own the source code and get battle-tested Radix UI / Base UI accessibility. It only looks generic when shipped with unmodified defaults:

| # | Default template tell | Why it reads as AI/template slop | Concrete de-templating fix |
|---|---|---|---|
| 1 | **Achromatic `zinc`/`neutral` (`C = 0`) everywhere** | Lifeless clinical gray-on-white or flat `#09090B` dark mode with zero world warmth or character. | Tint neutrals in OKLCH (`C 0.005–0.012`) toward a world-derived hue (warm parchment stone, cool slate steel, deep spruce charcoal). |
| 2 | **Uniform `rounded-lg border bg-card shadow-sm` on every block** | Every section looks like an identical floating card — causing nested-card clutter (`Card` inside `Card`). | Use flat hairline splits (`border-b`, `divide-y`, tonal canvas vs. workspace shift) for structure; reserve shadows strictly for floating popovers, menus, and modals. |
| 3 | **Four identical top KPI cards above a table** | Default dashboard cliché that wastes vertical space and hides real trends. | Compress key metrics into a crisp horizontal telemetry strip with `tabular-nums`, sparklines/deltas, and clear baseline comparisons — bringing the primary table above the fold. |
| 4 | **`Inter` / `Geist` at uniform `text-sm` / `font-medium` weights** | Zero typographic voice or scale contrast. | Pair an anatomically chosen display/heading face + legible humanist UI body + slashed-zero mono (`font-mono tabular-nums`) in `@theme inline`. |
| 5 | **One global `--radius` applied to buttons, inputs, cards, and inner tiles** | Concentric radius mismatch (pinched corners inside cards) and homogenous toy-like softness. | Define purposeful radius roles (`--radius-control`, `--radius-panel`, `--radius-badge`) and obey $R_{\text{inner}} = R_{\text{outer}} - \text{padding}$. |
| 6 | **Muted gray secondary text (`oklch(0.556 0 0)`) on colored/dark surfaces** | Looks muddy and routinely drops below APCA Lc 60 on dark panels. | Tint `--muted-foreground` from the surface hue and verify every pair with `scripts/contrast.py` + `scripts/shoot.py --audit`. |
| 7 | **Missing `--warning` / `--success` semantic channels** | Only `--primary` and `--destructive` exist out of the box, pushing devs to hardcode raw `bg-yellow-500` / `text-green-600` inconsistently. | Add full semantic status tokens (`--warning`, `--success`, `--info` + `-foreground` + subtle surface tints) in `:root` / `.dark` and `@theme inline`. |

---

## 3. Tailwind CSS v4 + shadcn/ui OKLCH token blueprint (`globals.css`)

Tailwind CSS v4 moves theme configuration directly into CSS via `@theme inline` and natively supports OKLCH. Map your Designmaker semantic tokens directly to shadcn's expected variable slots so existing components upgrade automatically:

```css
@layer theme, base, components, utilities;
@import "tailwindcss";

:root {
  /* Tinted light canvas & layered workspace (example: cool archival slate H 248) */
  --background: oklch(0.968 0.006 248);
  --foreground: oklch(0.195 0.014 248);

  --card: oklch(0.992 0.003 248);
  --card-foreground: var(--foreground);
  --popover: oklch(0.996 0.002 248);
  --popover-foreground: var(--foreground);

  /* Brand accent (rare: < 10% pixels) */
  --primary: oklch(0.455 0.145 256);
  --primary-foreground: oklch(0.985 0.004 256);

  --secondary: oklch(0.935 0.009 248);
  --secondary-foreground: var(--foreground);
  --muted: oklch(0.945 0.007 248);
  --muted-foreground: oklch(0.445 0.016 248); /* clears WCAG AA + APCA Lc 60+ */

  /* Isolated semantic status channels (> 40° clear of brand) */
  --destructive: oklch(0.525 0.185 26);
  --destructive-foreground: oklch(0.985 0.005 26);
  --warning: oklch(0.680 0.145 78);
  --warning-foreground: oklch(0.220 0.045 70);
  --success: oklch(0.495 0.125 158);
  --success-foreground: oklch(0.985 0.006 158);

  --border: oklch(0.875 0.010 248);
  --input: oklch(0.840 0.012 248);
  --ring: var(--primary);

  --radius-panel: 0.5rem;
  --radius-control: 0.375rem;
}

.dark {
  --background: oklch(0.148 0.010 248);
  --foreground: oklch(0.935 0.008 248);
  --card: oklch(0.185 0.012 248);
  --card-foreground: var(--foreground);
  --popover: oklch(0.225 0.014 248);
  --popover-foreground: var(--foreground);
  --primary: oklch(0.685 0.155 254);
  --primary-foreground: oklch(0.145 0.015 254);
  --muted: oklch(0.220 0.012 248);
  --muted-foreground: oklch(0.745 0.014 248); /* APCA-verified on dark L 0.185 */
  --border: oklch(0.285 0.014 248);
  --input: oklch(0.320 0.016 248);
  --ring: var(--primary);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);

  --font-display: var(--font-app-display), serif;
  --font-sans: var(--font-app-sans), sans-serif;
  --font-mono: var(--font-app-mono), monospace;

  --radius-md: var(--radius-control);
  --radius-lg: var(--radius-panel);
}
```

**Refactoring local `components/ui/*.tsx` cleanly:**
- Keep all Radix/Base UI props, `forwardRef`, `aria-*`, and keyboard handlers untouched.
- Edit CVA (`class-variance-authority`) variants in `button.tsx`, `card.tsx`, `table.tsx`, and `badge.tsx` to strip default `shadow-sm` bloat, add crisp `:active` press feedback (`active:scale-[0.98]`), enforce `tabular-nums` on table cells/badges, and upgrade `:focus-visible` ring offset.

---

## 4. Adapting opinionated component libraries (MUI, Chakra, Mantine, Ant)

When you cannot swap out an enterprise UI kit:
1. **Override at the root theme provider (`createTheme` / `extendTheme`), never per-component inline styles:**
   - Replace default Roboto/system fonts with your world-chosen font variables.
   - Zero out Material's default heavy elevation shadows on `Paper`/`Card` (`elevation: 0` + `1px solid var(--border)`), keeping layered ambient shadows strictly on `Menu`, `Popover`, and `Dialog`.
   - Disable MUI's ALL-CAPS button transform (`textTransform: 'none'`) and default ripple if it clashes with a quiet precision world.
2. **Tighten spacing & table density globally** via theme component defaults (`MuiTableCell`, `MuiButton`, `MuiTextField`) so every screen inherits the chosen Cooper posture (`Comfortable` vs. `Compact`) automatically.
3. **Never break component accessibility props:** Keep built-in focus traps, ARIA labels, and error bindings; only refine visual tokens, typography, and layout composition around them.

---

## 5. Self-hosted fonts & offline resilience in bundled frameworks

- Install specific weights with `@fontsource/<family>` (or `next/font/local` with local `.woff2` files) so fonts are hashed, cached immutably, and work with zero third-party network dependency.
- Always ship metric-matched fallback descriptors (`size-adjust`, `ascent-override`) — `next/font` generates these automatically; in Vite/Astro/static builds, configure `fontaine` or declare `@font-face` fallback overrides manually for zero CLS.
