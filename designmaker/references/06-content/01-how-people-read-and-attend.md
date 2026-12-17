# How people read, scan and attend on screens

> **Quick-Reference Decision Card (Attention & Conciseness)**
> 1. **Design for scanners (NN/g):** 79% scan, 57% of time is above the fold, and users decide within **10–20 s** whether to stay. Pass Krug's 5-second Billboard Test on load.
> 2. **Use Layer-Cake headings:** Every `<h2>`/`<h3>` must carry standalone meaning so scanners grasp the argument without reading every paragraph.
> 3. **Keep `Persuade` copy tight (`~550–850` visible words):** Concise + scannable + objective copy improves usability by `+124%` (Morkes & Nielsen); tuck deep specs into `<details>` disclosures.
> 4. **Maximize Information Scent (Pirolli & Card) & cut Extraneous Load (Sweller):** Every link, label, and control uses reader vocabulary and serves a real decision.

> UI assumes people read top-to-bottom. Eye-tracking proves they don't. Content hierarchy starts from human attention economics, scanning patterns and working-memory limits.

## 1. Empirical baseline: people scan, they don't read

Foundational eye-tracking and usability studies by the **Nielsen Norman Group (NN/g)** establish the operating reality of every web page:

- **79%** of test users scan any new page they land on; only **16%** read word-by-word (Jakob Nielsen, *How Users Read on the Web*).
- On an average page visit, people read roughly **20%–28%** of the words on screen.
- **The 10–20 second leave window:** Most visitors decide whether to bounce within **10–20 seconds** (NN/g dwell-time / Weibull distribution analysis). The first 10 seconds are the highest-risk abandonment zone; once a reader survives past **30 seconds**, their likelihood of staying for minutes rises sharply.
- **57% of viewing time happens above the fold**, **43%** below it (NN/g, *Scrolling and Attention*). Users do scroll readily on modern devices, so you don't have to cram everything into the first viewport—but the first viewport still carries more than half of all attention and decides whether scrolling happens at all.

### The 124% usability rule (Morkes & Nielsen)

NN/g isolated three writing variables against promotional, print-style "marketese":

| Change | Measured usability gain | What it means in practice |
|---|---|---|
| **Concise** | **+58%** | Cut word count roughly in half; front-load the takeaway |
| **Scannable** | **+47%** | Meaningful subheadings, bulleted lists, highlighted key terms, one idea per paragraph |
| **Objective** | **+27%** | Replace exaggerated claims ("marketese") with neutral facts, numbers and concrete proof |
| **All three combined** | **+124%** | Clarity + structure + proof outperform hype by more than 2× |

---

## 2. The four eye-tracking scanning patterns (NN/g)

Eye-tracking heatmaps show four distinct reading behaviors. **Design deliberately for Layer-Cake, support Spotted, earn Commitment, and never force F-Pattern.**

| Pattern | What the gaze does | When it happens | Design verdict |
|---|---|---|---|
| **F-Pattern** | Reads top bar, drops down for a shorter second sweep, then skims only the first 1–2 words down the left edge | Walls of unformatted prose with weak headings or visual hierarchy | **Failure state.** Fix with clear headings, chunking and visual anchors. |
| **Spotted** | Jumps between isolated landmarks: bold words, numerals, links, prices, units, badges | Reader hunting for one specific fact (a price, spec, deadline or compatibility note) | **Support intentionally.** Use numerals (`24 h`, `4.5 kg`), tabular figures and scannable labels for key facts. |
| **Layer-Cake** | Horizontal fixations along headings/subheadings, skipping body text unless a heading matches the reader's goal | Pages with strong typographic contrast between descriptive headings and body prose | **Primary target for web layout.** Most efficient scanning pattern found in NN/g research. |
| **Commitment** | Linear, line-by-line fixation across most of the text | High-motivation readers studying high-stakes, deeply relevant, or compelling material | **Earned, never assumed.** You earn commitment *after* passing the 10-second scan test. |

**Rule for Layer-Cake headings:** A reader who reads *only* the `h1`, `h2`s and `h3`s from top to bottom must still understand the whole argument. Vague headings ("Features", "Why us", "How it works") break Layer-Cake scanning; front-loaded informative headings ("Offline sync in zero-bar valleys", "Three-year battery with AA cells") enable it.

---

## 3. Information Foraging Theory & Information Scent

**Peter Pirolli & Stuart Card** (Xerox PARC) modeled digital reading on optimal foraging in behavioral ecology: humans behave as **"informavores"** maximizing value gained per unit of time and cognitive effort.

- **Information scent:** The reader's moment-to-moment estimate of whether a section, link or control will pay off, judged strictly from visible cues (headings, link labels, previews, data snippets, thumbnails).
- **Strong scent:** Specific nouns, concrete previews, exact expectations ("Compare 3 plans by team size", "Download 14-page safety sheet PDF").
- **Weak scent:** Clever metaphors, generic labels ("Learn more", "Explore", "Solutions", "Resources"). When scent drops below the reader's effort threshold, they leave the patch (close the tab).
- **Krug's Billboard Test** (Steve Krug, *Don't Make Me Think*): Treat every screen like a highway billboard passed at 60 mph—visual hierarchy, obvious clickables, clear signposts and omitted needless words. Run Krug's **Trunk Test**: if dropped blind onto any section of the page, can the reader tell in 3 seconds what site this is, what page they're on, what the main options are, and what they can do here?

---

## 4. Cognitive Load Theory & Working Memory

**John Sweller's Cognitive Load Theory (CLT)** divides mental effort into three buckets—and working memory holds only a tiny number of active chunks at once:

1. **Intrinsic load** (inherent complexity of the subject): Cannot be wished away—comparing medical plans or configuring a compiler is genuinely complex. Manage it by **chunking** and sequencing (one decision or concept per step).
2. **Extraneous load** (mental tax created by bad presentation): Ambiguous labels, decorative clutter, inconsistent layouts, ungrouped spec dumps, pop-ups, hidden tabs. **Eliminate ruthlessly.**
3. **Germane load** (productive effort spent building a mental model): The effort you *want* the reader to spend understanding the product or data.

### Practical mechanics for cognitive economy
- **Progressive disclosure (NN/g):** Show only the essential primary decision/summary upfront; place secondary detail, edge cases and deep configuration one deliberate click or scroll away. Never dump 100% of fields or specs at equal visual weight.
- **Front-load every unit:** Put the deciding fact in the **first 2 words** of headings, nav links, list items and table rows (where F-pattern and Layer-Cake fixations actually land).
- **One idea per paragraph:** Keep web paragraphs to 2–4 lines (~40–65 words max) and ≤ 75ch measure.
- **Concrete signals over prose:** Numbers (`14 days`, `€19/mo`, `0.4 s`), units and explicit states catch Spotted scanners immediately where adjectives ("fast", "affordable", "reliable") are skipped as noise.
- **Enforce a conciseness budget:** Good content architecture is *subtractive*, not additive. For a `Persuade` landing page, aim for **~550–850 visible words** and ~4–5 focused sections; move deep "Meal" specifications, edge cases or raw tables into progressive disclosure (`<details>`, toggles, or tight 1-line ledger cells) so thoroughness never turns into a 6,000px wall of copy.

## 5. Attention & reading QA
- [ ] First viewport answers *what it is, who it's for, and why care* within 10 seconds
- [ ] Reading **only the headings** top-to-bottom tells the complete story (Layer-Cake test)
- [ ] Every link, tab and button has high information scent (no bare "Learn more" / "Click here")
- [ ] Promotional adjectives replaced with verifiable facts, units or mechanisms (+124% rule)
- [ ] Secondary complexity is progressively disclosed rather than dumped at equal weight
- [ ] Page stays within its mode's conciseness budget (~550–850 words for `Persuade`)
