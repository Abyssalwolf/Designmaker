# Brownfield audits, token extraction, and brand locks

> **Quick-Reference Decision Card (Working in an Existing Codebase)**
> 1. **Audit before authoring (Brad Frost bottom-up rule):** Inspect `package.json`, theme/CSS entry points, token variables, component primitives, and locked brand rules *before* touching markup. Never invent a parallel design system next to an existing one.
> 2. **Follow the W3C DTCG / Nathan Curtis 3-tier token model:** `Primitive` (raw values) → `Semantic` (role aliases like `--surface`, `--ink`, `--accent`) → `Component` (localized overrides). Change identity at the Semantic layer so components upgrade uniformly without prop breaks.
> 3. **Honor locked brand colors — elevate everything around them:** Keep the required brand primary exact, then tint neutral grounds subtly toward its hue (`C 0.004–0.012`), generate an accessible hue-shifted OKLCH ramp (`scripts/ramp.py`), and keep semantic status hues >40° clear.
> 4. **Use the High-Leverage 20% Elevation Ladder:** Fix semantic tokens & contrast → type scale & `tabular-nums` → surface hierarchy (kill nested cards) → spacing rhythm → interactive states & focus → one focal moment.
> 5. **Strangler-fig migration:** Upgrade shared atoms/tokens first so every screen improves cleanly, then refactor priority pages without breaking tests, routes, or accessibility contracts.

---

## 1. Greenfield vs. brownfield reality

Most design skills assume a blank `index.html`. Real product engineering is usually **brownfield**: an existing React/Next.js/Vue/Svelte repo with legacy CSS, a component library (Tailwind, shadcn/ui, MUI, Chakra, Ant), a locked corporate primary color, and tests asserting DOM structure.

Trying to run a greenfield redesign inside a brownfield codebase creates **two competing systems** — doubled CSS weight, broken dark mode, mismatched radii, and brittle overrides. Instead, work **from the inside out** (Brad Frost's bottom-up brownfield adoption + Nathan Curtis's EightShapes token architecture).

---

## 2. The 5-minute brownfield audit (run before changing a line)

Before writing tokens or components, inspect the existing repository and record answers in `DESIGN.md` (or a short audit note):

1. **Styling engine & cascade order:** Tailwind v3 (`tailwind.config.*`) vs. Tailwind v4 (`@theme` in CSS), CSS Modules, styled-components/Emotion, MUI/Chakra theme provider, or raw global CSS. Check for `@layer` declarations and `!important` debt.
2. **Existing token contract:** Where do colors, fonts, radii, and spacing live? (`:root` CSS variables, `.tokens.json`, `theme.ts`?) Map which variables are actually consumed by components so you override the *real* source of truth.
3. **Hard locks vs. free axes:**
   - *Locked:* Brand primary hex, required logo/wordmark, mandated corporate font (if any), existing routes/props/test IDs, WCAG AA compliance.
   - *Free:* Neutral surface tinting, display-to-body scale ratio, spacing rhythm, card vs. hairline-split layout structure, elevation shadows, motion physics, interactive states, microcopy clarity.
4. **Primitive library underneath:** Is the app using headless accessible primitives (Radix UI, Base UI, React Aria, Headless UI)? **Keep them** — never rip out accessible keyboard/focus primitives just to restyle markup.
5. **Run baseline verification:** Run `scripts/slop_check.py` on `src/` and `scripts/shoot.py <local-dev-url> --audit` to establish exact baseline contrast, hit-target, overflow, and nested-card counts before editing.

---

## 3. W3C DTCG & Nathan Curtis three-tier token architecture

Organize brownfield tokens cleanly across three layers (W3C Design Tokens Community Group & Nathan Curtis, *Naming Tokens in Design Systems*):

| Tier | Purpose | Example | Brownfield rule |
|---|---|---|---|
| **1 · Primitive (Global)** | Raw calibrated values with zero UI intent | `--brand-600: oklch(0.52 0.19 258);` `--slate-50: oklch(0.975 0.006 250);` | Generate via `scripts/ramp.py` with hue shifting and gamut clamping. Never reference primitives directly in feature JSX/HTML. |
| **2 · Semantic (Alias)** | Role-based intent that switches cleanly across light/dark/high-contrast themes | `--surface-canvas`, `--surface-panel`, `--ink-primary`, `--ink-muted`, `--border-hairline`, `--accent-primary`, `--status-warning` | **This is the master lever.** Remapping semantic variables transforms an entire legacy app in one safe edit. |
| **3 · Component** | Scoped overrides strictly for one complex component | `--table-row-hover`, `--dialog-backdrop`, `--input-border-focus` | Add *only* when a component genuinely diverges from semantic defaults — avoid creating 400 redundant component tokens. |

**System tiers (Nathan Curtis, *Design System Tiers*):** In multi-team apps, don't force experimental feature patterns into the core shared primitives on day one. Incubate specialized layouts in a feature-level tier first, and promote them into shared core components only after reuse is proven.

---

## 4. Working with a locked brand color (without looking corporate-generic)

A locked corporate blue (`#1A56DB` or `#0052CC`) does **not** doom a product to looking generic. Generic results happen when teams paste that hex on pure `#FFFFFF`, pair it with default cold gray `#6B7280`, and wrap everything in identical rounded cards.

**How to elevate a locked brand primary in OKLCH:**
1. **Convert the locked brand hex to OKLCH** (via `scripts/contrast.py` or `scripts/ramp.py`) to inspect its exact lightness $L$, chroma $C$, and hue $H$.
2. **Tint the neutrals deliberately:** Give light canvas/surfaces and dark ink a subtle whisper of the brand's hue (or an intentional warm/cool counterpoint from the subject's world) at `C = 0.004–0.012` instead of dead `C = 0` `#000`/`#FFF`/`#F5F5F5`.
3. **Build a hue-shifted functional ramp around the lock:** Keep the exact brand hex at its official stop (e.g., step 9 for solid primary CTA fills), and let `scripts/ramp.py` generate accessible hover/active/tint/text stops around it — especially ensuring brand-colored text on light surfaces clears **WCAG ≥ 4.5:1 and APCA Lc ≥ 60** (raw brand primaries often fail text contrast and need a darker L-shifted text stop!).
4. **Enforce strict accent rarity:** Keep the locked brand color to `< 10%` of viewport pixels (primary CTA, active nav indicator, designed `:focus-visible` ring). Let calm tinted surfaces and strong typographic contrast carry the other 90%.
5. **Isolate semantic channels:** Verify warning, error, and success hues sit ≥ 40° away from the locked brand hue (per `02-color/07-choosing-color-for-an-application.md`). If the locked brand *is* red or amber, anchor errors/warnings with distinct lightness/pattern + explicit icons and never let brand decoration look like an alert.

---

## 5. The high-leverage 20% elevation ladder (strangler-fig UI polish)

When upgrading an existing app safely without risky rewrites, work strictly in this priority order — each step compounds on the previous one:

1. **Semantic tokens & contrast floor:** Replace dead pure grays/whites with tinted OKLCH canvas/panel/ink tokens; verify every foreground/background pair passes WCAG AA + APCA.
2. **Typographic scale & numeric discipline:** Replace flat default stacks (`Inter` 400/500/600 with 1.2× steps) with a world-appropriate display/UI/mono hierarchy, tighter display tracking, `text-wrap: balance`, and `font-variant-numeric: tabular-nums` on every metric, badge, date, and table column.
3. **Kill card soup & nested boxes:** Convert cards-inside-cards into calm surface-elevation steps (`canvas → workspace → hairline split`) and group related metadata by spacing rhythm rather than borders.
4. **Spacing & alignment discipline:** Apply a strict 4px scale (`8/12/16/24/32/48px`), align left edges cleanly across sections, right-align tabular numbers, and enforce concentric radii ($R_{\text{inner}} = R_{\text{outer}} - \text{padding}$).
5. **Complete states & keyboard craft:** Add missing loading skeletons, distinct first-run vs. zero-results empty states, on-blur validation with instant error clearing, `:focus-visible` rings, `prefers-reduced-motion`, and `[hidden] { display: none !important; }`.
6. **One authored focal upgrade:** Spend remaining budget on the single surface users spend the most time in (the primary triage table, the main interactive control, or the hero proof artifact) rather than sprinkling decorative polish everywhere.
