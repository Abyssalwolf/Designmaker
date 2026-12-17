# Information architecture, content layering and data representation

> **Quick-Reference Decision Card (IA & Data-to-Form)**
> 1. **Organize by user task/question (Polar Bear Book + Wurman LATCH):** Group by Location, Alphabet, Time, Category, or Hierarchy — never by internal org chart.
> 2. **Layer Bite / Snack / Meal (Redish) & Diátaxis:** Surface the 10-second Bite, scannable Snack proof, and tuck deep Meal specs into `<details>` or secondary views; separate Tutorials, How-tos, Reference, and Explanation.
> 3. **Match data to visual form (Cleveland & McGill / Munzner / Tufte / Baymard):** Mechanisms → interactive demo/schematic; timelines → horizontal track; specs → single-column aligned hairline ledger with `tabular-nums`; contrasts → toggle/side-by-side. Never default to 3 equal feature cards.

> Content architecture decides *what* appears, *where* it lives, *how deep* it goes, and *what visual form* carries it. Layout and styling come after—not before.

## 1. Organizing information (IA foundations)

### Rosenfeld, Morville & Arango (*Information Architecture for the Web and Beyond*)
Every coherent product or site aligns four interdependent systems:
- **Organization systems:** How content is grouped (exact schemes: alphabetical, chronological, geographical; ambiguous schemes: topic, task, audience, metaphor). **Prefer task-based or audience-need grouping over internal org-chart structure.**
- **Labeling systems:** How groups, nav items and headings are named using the reader's vocabulary (high information scent).
- **Navigation systems:** How the reader moves without losing orientation (global, local, contextual, breadcrumbs).
- **Search / filter systems:** Needed whenever the user already knows what item they want and the catalog exceeds quick scanning (~15–20+ items).

### Wurman's LATCH (*Information Anxiety*)
**Richard Saul Wurman** showed there are only **five fundamental ways** to organize any set of information—pick the axis that matches the user's decision, never arbitrary order:
- **L — Location:** Maps, diagrams, physical layouts, regional/spatial views.
- **A — Alphabet:** Glossaries, directories, reference lookups when the user knows the exact name.
- **T — Time:** Timelines, schedules, arrival orders, version histories, step-by-step sequences.
- **C — Category:** Grouping by shared trait, topic, habitat, format or job-to-be-done.
- **H — Hierarchy:** Magnitude, price, priority, severity, frequency, rank (most important / highest risk first).

### Abby Covert (*How to Make Sense of Any Mess*)
Resolve **ontology** (what each term means unambiguously), **taxonomy** (how concepts group and nest), and **choreography** (how those meanings behave across time, states and interactions) before writing UI labels. Inconsistent naming ("Project" vs "Workspace" vs "Board" for the same thing) multiplies extraneous cognitive load.

---

## 2. Layering content depth (Bite / Snack / Meal & Diátaxis)

Different readers arrive wanting different depths. Layer the same content instead of forcing everyone through the same wall of text:

### Ginny Redish: Bite, Snack, Meal (*Letting Go of the Words*)
- **Bite:** The headline, verdict, primary KPI or summary label—decides relevance in 2 seconds.
- **Snack:** A 1–2 sentence summary, key specs, or structured highlight—gives the scanner enough to act or compare.
- **Meal:** Full specifications, methodology, interactive deep-dive, raw table or documentation—opened deliberately by committed readers.

### GOV.UK & Sarah Winters (*Content Design*)
- Start every content unit with a **User Need** ("As a [person], I need to [do/know], so that [outcome]").
- Organize around **tasks**, never internal departments or product-team silos.
- **Front-load** critical rules, eligibility, limits and warnings before details.
- Write in plain, concrete language (clear sentence structure, active verbs, defined jargon only when the audience requires technical precision).

### Diátaxis (Daniele Procida) — essential for `Read` mode & docs
Never mix four fundamentally different user intents on the same page:

| Quadrant | User intent | Form | Keep out |
|---|---|---|---|
| **Tutorials** | Learning by doing (study, practical) | Guided, repeatable lesson with guaranteed small wins | Exhaustive options, deep theory |
| **How-to guides** | Solving one real task (work, practical) | Direct recipe assuming basic competence | Beginner hand-holding, history |
| **Reference** | Looking up exact facts (work, theoretical) | Dry, complete, consistent tables/APIs/specs | Narrative prose, tutorials |
| **Explanation** | Understanding *why* (study, theoretical) | Architecture, tradeoffs, mental models, diagrams | Step-by-step clicks |

---

## 3. Dense product & specification hierarchy (Baymard Institute)

Baymard Institute's large-scale usability benchmarks found **50%–60% of product pages fail basic scannability and hierarchy**. Their empirical fixes generalize to any dense spec or comparison surface:

- **Semantically group specifications:** Never dump 20 attributes into one flat two-column list. Break into logical subsections ("Dimensions", "Power", "Privacy & Storage", "Compatibility") with clear headings.
- **Prefer single-column or cleanly partitioned rows over multi-column spec grids:** Multi-column spec layouts fracture Layer-Cake/F-pattern scanning and cause missed attributes.
- **Use structured Product Highlights:** Pair 2–6 core differentiators with a concrete visual/diagram, a bold specific micro-headline, and 1–2 lines of plain explanation instead of dense prose blocks.
- **Beware hiding core content behind horizontal tabs:** Tabs split working memory and hide essential details from scanners; prefer vertical scroll hierarchy or visible scannable sections for primary decision info, reserving tabs for mutually exclusive views (e.g., switching between 3 sample datasets or OS platforms).

---

## 4. Showing quantitative & structured data

When content includes numbers, comparisons, trends or system states, choose encodings by **human perceptual accuracy**, not visual novelty.

### Cleveland & McGill's perceptual accuracy hierarchy (1984)
Ranked from **most accurate quantitative judgment to least accurate**:

1. **Position along a common scale** (aligned bar charts, dot plots, scatter plots, timelines) — *highest precision*.
2. **Position along nonaligned scales** (small multiples, stacked sub-panels).
3. **Length, direction, angle** (unaligned bars, slope lines; angles/pie slices are markedly harder to judge accurately).
4. **Area** (bubble charts, treemaps — humans systematically distort area ratios).
5. **Volume & curvature** (3D charts — almost always avoid for quantitative comparison).
6. **Shading / color saturation / lightness** (heatmaps, choropleths — great for spotting broad spatial/temporal patterns, poor for reading exact numbers without labels).

### Munzner, Tufte, Few & Preattentive Attributes
- **Tamara Munzner (*Visualization Analysis and Design*):**
  - *Expressiveness:* Encode all and only the real structure of the data (don't use ordered lightness for unordered categories, or rainbow scales for continuous quantities).
  - *Effectiveness:* Map the **most important attribute** to the **highest-accuracy / most salient channel**.
- **Preattentive attributes (< 200–250 ms subconscious detection):** Color hue, size/length, spatial position, enclosure, orientation, motion. Use **one** preattentive highlight to make an anomaly, threshold breach, or active selection pop instantly—combining 4 competing preattentive cues cancels the effect.
- **Edward Tufte (*The Visual Display of Quantitative Information*):** Maximize the **data-ink ratio** (cut heavy gridlines, 3D bevels, redundant boxes and chartjunk); use **small multiples** (same frame/scale repeated across conditions) for effortless comparison; integrate words, numbers and graphics directly (direct labels beat distant legends).
- **Stephen Few (*Information Dashboard Design*):** Dashboards exist for rapid situational awareness—show the **actual value against its target/threshold and recent trend** (e.g. bullet graphs, sparklines + delta), not isolated vanity KPI numbers floating in oversized boxes.

---

## 5. Data-to-Form Representation Map

Choose the UI component from the **shape of the information and the reader's question**—never drop everything into identical cards:

| Information / User Question | Best Visual Form | Why (and what to avoid) |
|---|---|---|
| **Proof of a mechanism** ("Does this really work?") | Interactive artifact, live sandbox, or before/after state toggle | Converts claim into direct verification (avoid prose paragraphs boasting "powerful") |
| **Chronology, duration, overlap** ("When does X happen?") | Horizontal timeline, Gantt, arrival-order track, or scrubbable axis | Encodes time on a common positional scale (avoid bullet lists of timestamps) |
| **Spatial / regional / coverage / privacy** ("Where / how coarse?") | Map, grid schematic, diagram with scale bar | Spatial relationships decode preattentively (avoid describing geography in prose) |
| **Precise numerical comparison** ("How do A, B, C compare?") | Aligned bar / dot plot, hairline spec ledger, or comparison matrix with shared units | Top of Cleveland & McGill accuracy ranking (avoid pie charts, radar webs, 3D bars) |
| **Choosing among options** ("Which one fits me?") | Verdict-first summary ("Best for X") + uniform trade-off rows or interactive calculator | Reduces working-memory comparison tax (avoid hiding key differences behind tabs) |
| **System health / `Operate` monitoring** ("Is anything wrong now?") | Status + value vs. threshold + sparkline + immediate drill-down | Actionable context at a glance (avoid 8 equal-weight KPI boxes with no baseline) |
| **Risk, limits, trust boundaries** ("What's the catch?") | Explicit two-column contrast ("What stays local / What gets shared", "Included / Not included") | Neutral objective tone raises trust (+27% NN/g objectivity gain) |
| **Multi-step user process** ("What do I do in order?") | Numbered sequence (01/02/03 *only* when order is real) or interactive checklist | Mirrors real causal order (never number unordered features) |

## 6. Information architecture & data QA
- [ ] Primary organizing axis chosen intentionally from LATCH (not random order)
- [ ] Content layered as Bite / Snack / Meal so scanners and deep readers both succeed
- [ ] Dense specs semantically grouped in single-column/row structures (no flat dumps or broken multi-column lists)
- [ ] Quantitative visuals use the highest-accuracy encoding (position/length over angle/area/3D) with direct labels
- [ ] Every UI section's form matches the Data-to-Form map instead of defaulting to uniform cards
- [ ] `Read`/docs pages separate Tutorials, How-to, Reference and Explanation (Diátaxis)
