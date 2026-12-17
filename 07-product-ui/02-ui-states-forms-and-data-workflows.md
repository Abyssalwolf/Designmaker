# UI states, forms, error recovery, and data workflows

> **Quick-Reference Decision Card (`Operate` workflows)**
> 1. **Design all 9 states, not just the happy path (Hurff):** Ideal, First-Run Empty, Zero-Results Empty, Loading, Partial, Overflow/Scale, Error, Offline/Stale, and Disabled-with-Reason.
> 2. **Follow Nielsen's timing thresholds:** `< 0.1 s` feels instant (no spinner); `0.1–1.0 s` stays in flow (optimistic update or quiet inline cue); `> 1.0 s` needs layout-matched skeleton (delay 150–300 ms so fast loads never flash); `> 10 s` needs honest progress + cancel.
> 3. **Forms (Wroblewski + Baymard + GOV.UK):** Top-aligned labels by default; validate **on blur** (never mid-keystroke on an incomplete field); **clear errors immediately** as the user fixes them; **never wipe entered data on error**; pair a top **Error Summary** with specific adaptive inline messages.
> 4. **Undo beats confirmation modals:** Use an optimistic action + 5–8 s **Undo toast** for reversible work (archive, dismiss, reorder). Reserve blocking confirmation dialogs strictly for irreversible, high-blast-radius actions — naming the exact target and consequence.
> 5. **Tables:** Left-align text, right-align `tabular-nums`, sticky header + primary ID column, persistent active-filter chips with 1-click clear, contextual row actions (never 5 buttons stamped on every row).

---

## 1. The 9 states of every application screen (expanding Scott Hurff's UI Stack)

Scott Hurff's *UI Stack* established that users judge software as much by its transitions and failure modes as by its ideal screenshot. Every list, workspace, panel, and form must explicitly account for all nine states:

| # | State | What goes wrong when skipped | Required design behavior |
|---|---|---|---|
| 1 | **Ideal** | Filled with neat 2-word dummy labels that never happen in production. | Prototype with realistic domain copy, mixed lengths, and authentic edge values. |
| 2 | **Blank (First-Run Empty)** | Blank white rectangle or dead "No data" text. | State clearly what will live here, why it matters, and offer **one direct first action** (create item, import file, or load a labeled sample). |
| 3 | **Zero-Results Empty** | Looks identical to First-Run Empty, panicking users into thinking their data vanished. | Explicitly distinguish *"No items match `status:overdue`"* from an empty account, and put a **1-click "Clear filters"** button right next to it. |
| 4 | **Loading** | Instant spinner flash on 80 ms fetches, or giant layout shift (CLS) when data arrives. | Obey Nielsen's timing rules (§2 below): delay skeletons/spinners `150–300 ms`, match real row geometry to prevent CLS, and avoid animating high-frequency background refreshes. |
| 5 | **Partial / Sparse** | A 3-column grid with 1 item looks broken; a chart with 2 points stretches awkwardly. | Ensure 1–2 items compose cleanly without huge dead voids or broken aspect ratios. |
| 6 | **Overflow / Scale** | Long names shatter headers; 10,000 rows freeze the browser; narrow panes clip buttons. | Enforce `min-width: 0` on flex/grid children, graceful `text-overflow: ellipsis` paired with accessible full-text access, sticky headers, and pagination/virtualization. |
| 7 | **Error** | Generic "Something went wrong", silent failure, or wiping the user's form inputs. | **Preserve 100% of user input** (Hurff & GOV.UK), explain specifically what failed in plain language, and offer a direct recovery action (Retry, Edit field, Save draft locally). |
| 8 | **Offline / Stale** | User edits blindly and loses work on reconnect, or trusts stale numbers as live. | Show a quiet, clear freshness indicator ("Synced 4 min ago" / "Offline — changes queued locally") and reconcile non-destructively when back online. |
| 9 | **Disabled / Permission-Gated** | Grayed-out button with zero explanation leaves users clicking dead UI. | Either hide unavailable admin actions cleanly, or keep the control focusable with an explicit reason (*"Requires Billing Admin role"* / *"Resolve 2 invalid fields above"*). |

---

## 2. Perceived performance and response-time budgets (Jakob Nielsen)

Nielsen's three perceptual time thresholds govern every loading and feedback pattern:

- **`≤ 0.1 s` (Instantaneous):** Feels like direct physical manipulation. No loading indicator needed — update UI immediately (e.g., tab switch, toggle, filter pill, optimistic star/archive).
- **`0.1 s – 1.0 s` (Uninterrupted flow):** The user notices a slight pause but keeps their train of thought. Prefer **optimistic UI** (show the result immediately and roll back cleanly only if the request fails) or a quiet inline busy state on the triggered button. Never flash a full-page spinner for a 300 ms call.
- **`1.0 s – 10 s` (Attention limit):** Users need explicit assurance that work is happening. Show a **layout-matched skeleton** (with a `150–300 ms` show-delay and `300–500 ms` minimum visible time so it never strobes) or an honest determinate status message ("Indexing 420 records…").
- **`> 10 s` (Abandonment threshold):** Users will leave unless given **real progress** (percentage, count, or stage name), an estimated wait or background-run option, and a **Cancel** control.

---

## 3. Forms, inline validation, and error recovery (Wroblewski, Baymard, GOV.UK)

Forms are where software directly taxes human attention. Follow empirical UX rules rather than visual trends:

### Layout & Labels (Luke Wroblewski, *Web Form Design*)
- **Top-aligned labels are the default.** Eye-tracking shows single-fixation scanning, fastest completion times, easiest mobile recomposition, and resilience to long/translated labels.
- **Left-aligned labels** force a slower zigzag eye scan — reserve them strictly for dense desktop settings screens where you *want* users to slow down and check unfamiliar options.
- **Never use placeholders as labels.** Placeholders disappear on focus, fail contrast floors, and look like pre-filled values. Use persistent `<label>` elements, plus short hint text below the label when format rules matter (e.g., `For example, SW1A 1AA`).
- **Single column beats multi-column** for forms (except tightly paired natural units like *City + Postcode* or *Expiry + CVC*). Group related fields under concise `<fieldset>`/`<legend>` headings.
- **Mark optional fields** (`(optional)`) rather than stamping red asterisks on 9 required fields when almost all fields are required.

### Validation Timing: "Reward Early, Punish Late" (Baymard Institute)
1. **Never validate an incomplete field mid-keystroke.** Shouting *"Invalid email"* while someone is halfway through typing `alex@g` causes anxiety and misclicks.
2. **Validate on blur** (when leaving the field) or when a structurally complete value is entered.
3. **Clear errors on the very next valid keystroke** as the user fixes a broken field — never make them blur or re-submit just to see the red state disappear.
4. **Use positive inline validation selectively** (subtle checkmark on high-friction fields like password rules, unique usernames, or postal/card validation).
5. **Pre-format with gentle input masks** for structured inputs (cards, phone numbers, dates) and accept forgiving whitespace/hyphens (`07700 900123` and `07700900123` both pass).
6. **Never clear user-entered or sensitive data on validation failure.** Baymard found 34% of checkouts wipe card numbers on unrelated errors — one of the fastest causes of abandonment.

### Error Presentation (GOV.UK Design System + Baymard Adaptive Errors)
- **Adaptive, specific copy:** Diagnose the exact subrule broken (*"Enter an email address with an `@` symbol"*, *"End date must be after 14 March"*), never *"Invalid input"*.
- **Dual error architecture on submit:**
  1. Place an **Error Summary** at the top of the form (`role="alert"` / `tabindex="-1"`, receiving programmatic focus on submit) listing every broken field as a direct anchor link.
  2. Pair each broken control with an **inline error message** bound via `aria-describedby` and `aria-invalid="true"`, using icon + text + border color (never color alone).

---

## 4. Destructive actions: Undo vs. Confirmation

Blocking *"Are you sure?"* dialogs lose effectiveness fast — users develop muscle memory and click *OK* without reading. Match the safeguard to **reversibility and blast radius**:

| Blast radius & Reversibility | Pattern | Craft rule |
|---|---|---|
| **Reversible / Routine** (archive, move, delete draft, dismiss alert) | **Optimistic action + Undo toast** | Execute immediately; show an accessible live-region toast with a clear `Undo` button (`5–8 s` window, paused on hover/focus). Zero modal interruption. |
| **Hard to reverse / Medium stakes** (cancel subscription, remove team member, discard unsaved long form) | **Specific confirmation dialog** | Title states the exact action (*"Remove Priya Nair from Billing?"*), body states the exact consequence, primary button uses the **specific verb** (*"Remove member"*, never *"Confirm"* or *"Yes"*), and initial focus goes to *Cancel* or the dialog heading. |
| **Irreversible / Catastrophic** (delete production database, wipe workspace, revoke live API key) | **Typed-name or explicit friction confirmation** | Require typing the exact resource name (or explicit checkbox acknowledgment) before enabling the destructive verb button, and list what will be permanently lost. |

---

## 5. Data tables, filtering, and triage workflows (NN/g & Baymard)

- **Alignment encodes type:** Left-align text and IDs; **right-align numbers, currencies, and timestamps** using `font-variant-numeric: tabular-nums` so decimals and digits line up vertically for instant magnitude scanning.
- **Sticky orientation:** Keep column headers sticky during vertical scroll; on wide tables, freeze the primary identifier column on the left and show subtle edge scroll shadows so horizontal overflow is unmistakable.
- **Progressive disclosure over wide horizontal scroll:** Show the 4–6 decision-critical columns by default; offer expandable summary rows, a synchronized side-drawer inspector, or customizable column visibility for deep fields.
- **Filter bar ergonomics:**
  - Keep the top 2–4 high-frequency filters inline above the table; tuck rare filters behind an explicit `Filters` popover.
  - Render **active filters as removable chips** with a visible result count (`Showing 18 of 412 invoices`) and a 1-click `Reset all` control.
  - Keep filter/sort state in URL query parameters so views are shareable and Back-button safe.
- **Contextual row actions:** Do not stamp 4–5 buttons on every row. Make the primary entity click open details, surface 1–2 quick hover/focus actions (keeping them keyboard-accessible via `:focus-within`), and place secondary operations in a clean overflow menu.
- **Bulk actions:** When rows are selected via checkboxes, reveal a calm contextual action bar (`3 selected · Assign · Export · Archive · Clear`) without shifting table columns sideways.

