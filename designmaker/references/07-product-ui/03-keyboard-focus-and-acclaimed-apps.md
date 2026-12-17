# Keyboard interaction, focus architecture, and acclaimed app craft

> **Quick-Reference Decision Card (Interaction & A11y Craft)**
> 1. **Roving `tabindex` for composite widgets (W3C APG):** Toolbars, tab lists, menus, radio groups, and data grids get **one** `Tab` stop (`tabindex="0"` on active item, `-1` on siblings); Arrow / `Home` / `End` keys move inside.
> 2. **Dialog / Drawer focus discipline (W3C APG):** Trap `Tab` inside modal dialogs, set logical initial focus (never on a destructive button), close on `Escape`, and **restore focus to the trigger** on close.
> 3. **Keyboard accelerators never break typing:** Single-letter shortcuts (`C`, `J/K`, `/`) must ignore keystrokes while focus is inside `<input>`, `<textarea>`, `<select>`, or `[contenteditable]`, and must always be discoverable in tooltips or a `?` cheat sheet.
> 4. **Design `:focus-visible`, never hide it:** Style a crisp high-contrast focus ring (2px solid + 2–3px offset) that matches the palette and works on both light and dark surfaces.
> 5. **Study real craft benchmarks:** Linear (sub-100ms speed & calm triage), Stripe Dashboard (financial precision & progressive disclosure), GOV.UK (accessible zero-jargon flows), Figma/Raycast (contextual inspectors & launcher posture).

---

## 1. W3C ARIA Authoring Practices (APG) — the 5 patterns AI gets wrong

AI-generated apps often look interactive on mouse click while failing completely on keyboard or assistive technology. Treat these five W3C APG mechanics as non-negotiable floor requirements:

### 1.1 Roving `tabindex` (Composite Widgets)
Putting `tabindex="0"` on every tab, menu item, toolbar button, or table cell creates "Tab exhaustion" — keyboard users must press `Tab` 40 times to pass a single toolbar.
- **Pattern:** Only the currently active/focused child inside a composite group (`role="tablist"`, `role="toolbar"`, `role="menu"`, `role="radiogroup"`, `role="grid"`) holds `tabindex="0"`. All siblings hold `tabindex="-1"`.
- **Movement:** `ArrowLeft`/`ArrowRight` (horizontal) or `ArrowUp`/`ArrowDown` (vertical) moves focus and swaps `tabindex="0"` to the newly active child; `Home`/`End` jump to first/last. Pressing `Tab` exits the entire widget in one step.

### 1.2 Modal Dialogs & Drawers (`<dialog>` / `role="dialog"`)
- Prefer the native `<dialog>` element (`showModal()`) — it gives top-layer stacking, backdrop, `Escape` handling, and inert background for free.
- **If building custom:** set `role="dialog"` + `aria-modal="true"` + `aria-labelledby`, trap `Tab`/`Shift+Tab` inside focusable descendants, close on `Escape` and backdrop click (unless unsaved destructive edits require warning), and **return focus to the exact trigger element** when closed.
- **Initial focus rule:** Focus the first safe interactive control (or the dialog heading with `tabindex="-1"` on long scrollable dialogs). **Never** auto-focus a destructive button (*Delete*).

### 1.3 Menus, Popovers, and Comboboxes
- Use the native **Popover API** (`popover="auto"`) for light-dismiss non-modal overlays when possible.
- Menus (`role="menu"`) open with `Enter`/`Space`/`ArrowDown`, navigate with `ArrowUp`/`ArrowDown`, close on `Escape`, and return focus to the menu button.
- Comboboxes / Command Palettes (`⌘K`): keep DOM focus in the text `<input>` while highlighting the active option via `aria-activedescendant`, so the user can keep typing and pressing `ArrowUp`/`ArrowDown`/`Enter` fluidly without losing cursor position.

### 1.4 Live Regions for Dynamic Feedback
- Toast confirmations, inline validation changes, filter result counts (`"18 matching records"`), and async status updates must announce cleanly through a persistent `aria-live="polite"` container (or `role="alert"` / `aria-live="assertive"` strictly for urgent blocking errors).
- Keep announcements terse and human — never announce raw spinning progress percentages every 100 ms.

### 1.5 Designed Focus States
- Never ship `outline: none` without an explicit `:focus-visible` replacement.
- Use `:focus-visible` (not `:focus`) so mouse clicks stay clean while keyboard navigation gets an unmistakable ring (`outline: 2px solid var(--focus-ring); outline-offset: 2px;`). Verify the focus ring clears ≥ 3:1 contrast against both light and dark surfaces.

---

## 2. Keyboard-first craft and speed (Linear / Raycast / Figma discipline)

In sovereign `Operate` tools, keyboard fluency is the difference between a toy prototype and software people love using 6 hours a day:

- **Tiered shortcut grammar:**
  - **Global chord:** `⌘K` / `Ctrl+K` (command palette), `/` (focus search/filter), `?` (shortcut reference modal).
  - **Navigation chords (two-key):** `G` then `I` (Go to Inbox), `G` then `S` (Go to Settings) — prevents accidental single-letter misfires while staying effortless.
  - **List triage:** `J`/`K` or `↑`/`↓` to move selection, `Enter` to open detail, `E` to archive, `X` to select row, `Escape` to clear selection or close drawer.
- **Input safety guard:** Always ignore bare single-letter shortcuts when `event.metaKey || event.ctrlKey || event.altKey` is pressed OR when `document.activeElement` is an `input`, `textarea`, `select`, or `isContentEditable`.
- **Subtle discoverability:** Render keycaps (`⌘K`, `E`, `Esc`) inside tooltips and menu items in crisp `tabular-nums` monospace — never clutter the main canvas with floating shortcut badges.
- **Optimistic mutation:** Routine edits (toggling status, assigning a label, starring, archiving) should update local state in `< 50 ms` and reconcile with the server asynchronously, rolling back with a clear toast only on failure.

---

## 3. Acclaimed application benchmarks to learn from

Study real, critically acclaimed software — not Dribbble dashboard concepts — when calibrating `Operate` craft:

| Product / System | What it solves at world-class level | Concrete pattern to steal |
|---|---|---|
| **Linear** *(Karri Saarinen et al.)* | Speed, low-noise sovereign triage, keyboard ergonomics. | Near-achromatic calm workspace surfaces with hairline dividers; `⌘K` collapsing deep menus; instant optimistic mutations; zero gratuitous bounce or scroll animations on high-frequency list interactions. |
| **Stripe Dashboard** | High-stakes financial data clarity, tables, and adaptive error recovery. | Crisp left-aligned identifiers paired with right-aligned `tabular-nums` amounts; clean 3-level progressive disclosure (table → slide-over detail → full record page); specific error messages with exact fix paths and preserved form inputs. |
| **GOV.UK Design System & Service Manual** | Accessible, zero-jargon forms and high-trust workflows for every citizen. | Dual Error Summary + adaptive inline field errors; forgiving input parsing; explicit confirmation/interruption cards only where stakes justify pausing; ruthless plain-English microcopy. |
| **Figma & Raycast** | Sovereign canvas vs. Transient launcher posture + contextual inspectors. | Contextual right-hand inspector that dynamically shows *only* properties valid for the active selection (cutting 70% of idle chrome); instant fuzzy search with keyboard preview; zero-latency direct manipulation. |
| **Apple HIG (macOS / iPadOS / iOS)** | Input-aware density, adaptive size classes, and fluid interruptible transitions. | Clean split-view navigation that collapses gracefully from desktop rail to compact mobile push stack; 44pt touch comfort vs. compact pointer density; spring physics reserved for spatial transitions, never flickering opacity fades. |

