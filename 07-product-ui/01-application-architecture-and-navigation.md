# Application architecture, navigation, and density

> **Quick-Reference Decision Card (`Operate` mode)**
> 1. **Diagnose posture first (Cooper):** *Sovereign* (hours/day workspace: high density, direct manipulation, persistent context) vs. *Transient* (seconds/task utility: clear primary action, low commitment, instant exit).
> 2. **Let IA dictate navigation (NN/g):** ≤ 5–7 shallow sections → **Top bar**. Broad/deep/growing/user-customizable modules → **Left sidebar**. Parallel views of *one* entity → **Tabs**. Scanning list + inspecting items → **Master-detail split or side drawer** (never bounce users back and forth and lose scroll/filter context).
> 3. **Size density to frequency & input (Ström + Apple HIG):** Density = `Value / (Time × Space)`. Use **Compact** (32–36px rows) for sovereign desktop tools, **Comfortable** (44–48px rows) for standard apps & touch, **Spacious** only for onboarding/marketing.
> 4. **Replace card soup with surface elevation:** Use 1px hairline borders and 2–3 tonal surface steps (`canvas → panel → elevated → popover`), not shadowed boxes inside boxes.
> 5. **Eliminate excise:** Every extra modal, redirect, or redundant click that isn't the user's real goal is tax. Prefer inline editing, preserved filters, and optimistic updates.

---

## 1. Application posture (Alan Cooper, *About Face*)

Before choosing a layout shell or chrome density, identify the software's **behavioral posture** — how long and how intensely it occupies the user's attention:

| Posture | Examples | Ergonomic rules |
|---|---|---|
| **Sovereign** | IDEs, analytics consoles, clinical/dispatch dashboards, issue trackers, spreadsheets, CAD/design tools | Occupies the full screen for hours. Users become intermediates quickly: prioritize **information density, keyboard speed, persistent context, and low-chroma calm surfaces** over hand-holding chrome or large hero headers. |
| **Transient** | Calculators, quick launchers (`⌘K`), approval widgets, short booking/payment flows, notifications | Appears for seconds to finish one job and leaves. Prioritize **instant comprehension, prominent primary controls, minimal navigation, and crisp completion feedback**. |
| **Daemonic / Ambient** | Sync status bars, background build monitors, live telemetry strips | Lives quietly at the edge of attention. Zero visual noise while healthy; surface cleanly only when state changes or intervention is required. |

**Excise vs. value work:** Cooper distinguishes *value work* (the outcome the user actually came for) from *excise* (navigation hops, resizing panes, re-entering filters, dismissing redundant "Are you sure?" modals). In `Operate` mode, **removing excise is the highest form of craft** — more valuable than any visual flourish.

---

## 2. Choosing navigation architecture (NN/g & Apple HIG)

Never pick top nav vs. sidebar by trend. Pick from **information architecture breadth, hierarchy depth, and switching frequency**:

| Pattern | Choose when | Avoid when | Key craft rules |
|---|---|---|---|
| **Top navigation bar** | ≤ 5–7 stable top-level sections; main content needs full horizontal width (maps, wide tables, editorial/read workspaces). | IA is broad, growing, or user-editable (forces cramped text or vague "More" dropdowns). | Left-most items carry highest visual weight; keep height compact (48–56px); never wrap into two rows on tablet (`768px`). |
| **Left sidebar / rail** | Complex SaaS/enterprise apps with > 6 modules, nested trees, workspaces, or user-created folders/channels. | Single-purpose transient tools or narrow embedded widgets where 220–260px of chrome starves the workspace. | Left-align labels and **front-load keywords** for single-column scanning (NN/g); allow collapse to an icon rail on tight viewports; collapse into a bottom bar or drawer on mobile (`≤ 768px`). |
| **Tabs (intra-page)** | Switching between parallel views of the **same** object or dataset (e.g., *Overview / Activity / Settings* on one customer record). | Global app navigation or multi-step sequential wizards. | Visually subordinate to global nav so users never suffer click uncertainty; use a crisp active indicator + roving `tabindex` arrow navigation. |
| **Master-detail / Inspector drawer** | Users triage, compare, or inspect many items in a list/table (inbox, incident queue, file browser, properties panel). | Deep multi-section editing that needs full viewport width. | **Preserve list scroll, sort, and filters** when opening an item (NN/g). Keep the inspector synchronized to selection; close cleanly with `Escape`. |
| **Command palette (`⌘K` / `Ctrl+K`)** | Sovereign power-user tools with dozens of actions, records, or deep navigation paths (Linear, Raycast, VS Code). | As the *only* way to find core features (hurts novice discoverability). | Collapse navigation + actions into one fast fuzzy input; show visible keyboard shortcut hints (`G then I`, `C`) alongside clickable items. |
| **Breadcrumbs** | Hierarchies ≥ 3 levels deep or drill-down analytical views where users need to track where they are and jump up cleanly. | Flat 1–2 level apps (pure clutter). | Reflect actual hierarchy or filter trail; make every ancestor clickable. |

**Mobile (`Compact` size class, Apple HIG):** Never shrink a desktop sidebar or 8-column table onto a `390px` phone. Recompose: move top-level destinations (≤ 5) to a bottom tab bar or explicit menu sheet, turn master-detail into stacked push navigation with a clear back link, and lift every touch control toward `44×44px`.

---

## 3. Spatial density and information economics (Matthew Ström & Apple HIG)

**UI density is not visual crowding.** Matthew Ström defines density as:

$$\text{Density} = \frac{\text{User Value}}{\text{Time} \times \text{Space}}$$

An app that shows 40% more relevant rows *without* horizontal scrolling, *and* responds in `< 100 ms`, delivers far higher value density than a "minimalist" dashboard that hides 5 numbers inside giant padded cards and forces 4 clicks to compare two records.

Match **spatial density** to visit frequency and input precision:

| Density tier | Mode / Audience | Row / Control height | Body / Data type | Padding / Gaps | When to choose |
|---|---|---|---|---|---|
| **Spacious** | `Persuade`, onboarding, first-run empty states | `44–52px` | `16–18px` body | `24–32px` container, `48–96px` sections | First-time visitors scanning value props or making one deliberate decision. |
| **Comfortable** | Standard `Operate` web apps, touch/tablet, mixed novice+expert | `40–44px` controls, `44–52px` list rows | `14–15px` UI, `12–13px` secondary | `16–20px` panels, `12–16px` gaps | Default for most web apps and anything used on touchscreens (meets Apple HIG 44pt comfort). |
| **Compact** | Sovereign desktop tools (trading, triage, logs, code, admin tables) | `28–34px` controls (≥ 24px WCAG floor), `32–38px` table rows | `13–14px` UI, `12px` mono telemetry (`tabular-nums`) | `8–12px` panels, `4–8px` intra-group gaps | Expert users spending hours/day comparing dense records with a pointer/keyboard. |

**Rules for clean high density (NN/g):**
1. **Cut chrome before cutting data.** Remove decorative icons, heavy drop shadows, repeated unit labels (put units in column headers), and redundant borders before hiding real metrics.
2. **Use alignment and typography, not boxes.** A crisp grid with left-aligned text, right-aligned `tabular-nums`, and subtle `1px` row dividers holds twice the scannable data of bordered cards.
3. **Reserve visual salience for anomalies.** When everything is bright or badged, nothing stands out. Keep nominal states calm neutral ink so warnings, breaches, and active selections pop immediately.
4. **Offer progressive disclosure for secondary metadata** (expandable rows, toggleable columns, contextual row actions on hover/focus, inspector drawers) so novices aren't overwhelmed while experts stay fast.

---

## 4. Surface hierarchy and visual calm in `Operate` mode

AI-generated dashboards almost always fail by putting rounded white cards with drop shadows inside a gray background, then nesting more bordered cards inside those cards. Replace card-soup with a **deliberate elevation stack**:

| Layer | Role | Treatment (Light) | Treatment (Dark) |
|---|---|---|---|
| **0 · Shell / Canvas** | App frame, sidebar rail, recessed well | Soft tinted neutral (`L 0.96–0.97`, `C ≤ 0.008`) | Deep neutral (`L 0.13–0.16`, `C ≤ 0.012`) |
| **1 · Workspace** | Primary document, table, or canvas | Clean crisp surface (`L 0.99`, `1px` hairline border) | Slightly lifted (`L 0.18–0.20`, `1px` top/edge border) |
| **2 · Inspector / Sub-panel** | Side drawer, sticky toolbar, filter bar | Adjacent hairline split (`border-left: 1px solid`) — **not** a floating card inside a card | Adjacent hairline split (`L 0.21–0.23`) |
| **3 · Floating / Overlay** | Menus, popovers, command palette, dialogs | Elevated surface + tinted ambient shadow + crisp `1px` border | Higher lightness (`L 0.25–0.28`) + top hairline highlight + deep shadow |

**Hard rule:** Never nest a bordered/elevated card inside another bordered/elevated card. Inside a panel, separate subsections with whitespace, a `1px` horizontal rule, or a subtle background tint shift without an inner box border.

