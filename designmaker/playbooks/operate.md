# Playbook: Operate (Apps, Dashboards, Tables, Forms, Tools)

> **Target build budget:** Read this playbook + `templates/BRIEF.md`. Open deep `references/07-product-ui/` only for edge-case patterns, or `02-color/03` if `contrast.py` / `shoot.py --audit` flags an error.

---

## 1. Posture, navigation & spatial density
1. **Diagnose posture first (Alan Cooper, *About Face*):**
   - **Sovereign** (hours/day workspaces: IDEs, triage queues, analytics, billing, clinical consoles) → high information density, calm low-chroma surfaces, direct manipulation, keyboard speed, zero hero bloat.
   - **Transient** (seconds/task utilities: quick launchers, approval widgets, checkout/booking) → instant comprehension, prominent primary control, clear completion & exit.
   - **Daemonic** (status strips, sync monitors) → invisible while healthy, crisp only when state changes.
   - **Eliminate excise:** Cut extra modals, page bounces that wipe filters, redundant clicks, and ceremonial chrome.
2. **IA-driven navigation selection (NN/g & Apple HIG):**
   - ≤ 5–7 shallow top-level sections or wide horizontal workspaces → **Top bar** (48–56px, never wraps at `768px`).
   - Broad/deep/growing/user-customizable modules → **Left sidebar** (left-aligned, keyword front-loaded, collapsible to icon rail).
   - Parallel views of *one* object → **Tabs** (visually subordinate to global nav; roving `tabindex`).
   - Triaging/inspecting many items in a list → **Master-detail split or slide-over inspector** that **preserves list scroll, sort, and filters**.
   - Power-user accelerator → **Command palette (`⌘K` / `Ctrl+K`)** collapsing nav + actions into one fuzzy input (never the *only* discoverable path).
   - **Mobile (`390px` Compact):** Never shrink a desktop sidebar or wide table. Recompose into a bottom tab bar (≤ 5 destinations) or sheet, stacked push detail with clear back navigation, and `44px` touch targets.
3. **Spatial density tiers (Matthew Ström: $\text{Density} = \text{Value} / (\text{Time} \times \text{Space})$):**
   - **Compact (Sovereign desktop):** `28–34px` controls (≥ 24px WCAG floor), `32–38px` rows, `13–14px` UI, `12px` tabular mono, `8–12px` panel padding.
   - **Comfortable (Standard web app / Touch):** `40–44px` controls, `44–52px` rows, `14–15px` UI, `16–20px` panel padding.
   - **Cut chrome before data:** Remove decorative icons, drop-shadow stacks, and repeated unit labels (put units in headers) before hiding metrics.
4. **Surface elevation without card soup:**
   - Replace nested rounded cards with a crisp 4-step elevation stack: **0 Shell/Canvas** (`L 0.96` light / `0.14` dark, tinted `C ≤ 0.012`) → **1 Workspace** (`L 0.99` / `0.18`, `1px` hairline border) → **2 Inspector/Toolbar** (adjacent `1px` hairline split, *not* a floating box inside a box) → **3 Floating Popover/Dialog** (elevated surface + tinted ambient shadow).
   - Enforce concentric radii ($R_{\text{inner}} = \max(0, R_{\text{outer}} - \text{padding})$) and **zero nested cards**.

---

## 2. Color & typography for long-dwell software
1. **Long-dwell color budget (`02-color/07`):** 85–90% calm, low-chroma tinted neutrals (`C ≤ 0.012`) so operators don't suffer visual fatigue after 6 hours. Reserve chromatic accent strictly for primary actions, active selections, and anomalies.
2. **Polarity & semantic isolation:** Positive light polarity sharpens dense `12–14px` text in bright offices; calibrated dark mode (`L 0.14–0.20` base, APCA-verified text `Lc ≥ 60–75`) fits dimly lit ops/dev tools. Keep brand primary **≥ 40° clear** of Error, Warning, and Success hues; pair every status badge with icon/text (never color alone).
3. **Workload typography (`04-craft/01` §1):** Choose wide-aperture humanist/neo-grotesk UI sans (`c, e, s`, clear `Il1` distinction) + engineered mono with slashed `0` and **`font-variant-numeric: tabular-nums`** on every KPI, currency, timestamp, ID, and table column. Never go below **`12px`** (including SVG/chart labels).

---

## 3. The 9 UI states, perceived speed & forms
1. **Cover all 9 states (expanding Scott Hurff's UI Stack):**
   1. *Ideal* (realistic mixed-length domain data)
   2. *First-Run Empty* (explain what lives here + single primary creation CTA)
   3. *Zero-Results Empty* (explicitly distinguish filtered empty from no data + 1-click *Clear filters*)
   4. *Loading* (follow **Jakob Nielsen's thresholds**: `< 0.1 s` instant/no spinner; `0.1–1.0 s` optimistic update or quiet inline busy; `> 1.0 s` layout-matched skeleton with `150–300 ms` show-delay and `300–500 ms` min display; `> 10 s` determinate progress + Cancel)
   5. *Partial* (1–2 items compose cleanly without huge voids)
   6. *Overflow/Scale* (`min-width: 0`, graceful truncation with accessible full text, sticky headers, pagination/virtualization)
   7. *Error* (**preserve 100% of user input**, state exact cause + recovery action)
   8. *Offline/Stale* (visible freshness timestamp, queued edits)
   9. *Disabled/Permission-Gated* (state *why* unavailable; avoid silent dead buttons)
2. **Forms & validation (Wroblewski + Baymard + GOV.UK):**
   - **Top-aligned `<label>`s** by default (single eye fixation, localization-safe; never placeholder-only labels). Single column except tightly paired units (*City + Postcode*). Mark `(optional)` fields rather than spamming asterisks.
   - **Reward early, punish late:** Never flag errors mid-keystroke on an incomplete field; validate **on blur** (or structurally complete input); **clear errors immediately on the next valid keystroke**; accept forgiving formatting; **never wipe entered/sensitive data on error**.
   - **GOV.UK dual errors on submit:** Top-of-form **Error Summary** (`role="alert"`, `tabindex="-1"`, receiving focus) linking to each broken field + specific **adaptive inline errors** (`aria-describedby`, `aria-invalid="true"`).
3. **Destructive actions:**
   - Reversible/routine (archive, dismiss, reorder) → **Optimistic action + Undo toast** (`5–8 s`, paused on hover/focus). Zero modal interruption.
   - Hard to reverse / high blast radius → **Specific confirmation dialog** naming the exact target & consequence, specific action verb button (*"Revoke API key"*, never *"Confirm"*), initial focus on *Cancel* or heading (typed resource name for catastrophic irreversible deletes).
4. **Data tables:** Left-align text/IDs; right-align numbers/currencies with `tabular-nums`; sticky header + frozen primary column; top 2–4 filters inline + removable active-filter chips + live result count + 1-click reset; URL-synced filter state; contextual row actions (never 5 buttons stamped on every row); non-shifting bulk action bar.

---

## 4. Keyboard architecture (W3C APG) & motion restraint
1. **Roving `tabindex`:** Composite widgets (`tablist`, `toolbar`, `menu`, `radiogroup`, `grid`) expose **one** Tab stop (`tabindex="0"` active, `-1` siblings) with Arrow/`Home`/`End` movement inside.
2. **Modal `<dialog>` / drawers:** Prefer native `<dialog>` (`showModal()`) and Popover API (`popover="auto"`). Trap `Tab`, set safe initial focus, close on `Escape`, and **restore focus to the trigger** on close. Use `aria-activedescendant` in combobox/`⌘K` inputs and `aria-live="polite"` for toasts/counts.
3. **Shortcuts & speed:** Support `⌘K`, `/`, `?`, `J/K`, `Enter`, `Esc` in sovereign tools, **guarded against firing while typing inside inputs/textareas/selects**. Show shortcut keycaps subtly in tooltips/menus.
4. **Motion restraint (Emil Kowalski / Apple WWDC / M3):** **Speed beats delight.** High-frequency controls (`⌘K`, tabs, checkboxes, dropdowns, list selection) stay **`0–120 ms` or unanimated**. Medium transitions (drawers, modals, row expand) use critically damped spatial motion ($\zeta = 1.0$, `150–250 ms`, exit ~20% faster); opacity/color never overshoot. Always ship `prefers-reduced-motion`, `:focus-visible`, and `[hidden] { display: none !important; }`.

---

## 5. Verification gates
1. Run `python scripts/slop_check.py <src>` → 0 unexplained tells.
2. Run `python scripts/shoot.py <page> --out <dir> --audit --sizes 390x844,768x1024,1440x900` (plus tested states: empty, error, open drawer/modal, mobile) → 0 live errors, 0 nested cards, 0 overflow, verified WCAG+APCA contrast and hit targets.
