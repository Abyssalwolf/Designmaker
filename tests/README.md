# Test runs: Tidewell landing page

Each run got the same request from an agent working with no human in the loop:

> Build me a landing page for Tidewell. It's an app for open-water and sea swimmers that tells you when and where it's safe and good to swim: tides, water temperature, currents, wave height, jellyfish and water-quality alerts, plus a log of your swims. We're launching in the UK first. I want people to join the waitlist.

| Folder | Setup | Result | AI-pattern scan (`slop_check.py`) | Cost |
|---|---|---|---|---|
| `tidewell-baseline/` | no skill | polished but generic: pill badge, accent word in the headline, phone mock-up, feature cards, eyebrow labels, fade-ins | 6 findings | 8 min, 129k tokens |
| `tidewell-run-1/` | first version of the skill | "Chart Datum": drag the tide and the sea covers the headline; plain sections below the hero | 0 | 13 min, 208k tokens |
| `tidewell-run-2/` | skill after the run-1 fixes | "Admiralty Chart": a live chart of a fictional cove that floods and drains; every section below the hero has its own interaction | 0 | 25 min, 328k tokens |

**Caveat on run 2.** Some fixes written after run 1 used Tidewell examples, which leaked hints into run 2. Those examples have since been replaced with unrelated ones. Test the current skill on a different prompt for a clean result.

## What's in each folder
- `site/`: the website. Open `site/index.html` in a browser, or serve the folder (`python -m http.server`) for full interactivity.
- `BRIEF.md`, `directions.md`, `DESIGN.md` (skill runs): the agent's world, direction cards and design system.
- `REPORT.md`: the agent's account of its decisions, checks and feedback on the skill. The harness blocked agents from writing this file, so it was saved from their replies.
- `screenshots/`: a few key screenshots per run. The reports mention more screenshots than are kept here; the rest were left out to keep the repository small.
- `timing.json`: tokens, tool calls and duration.

All content is illustrative: "Example beach", "Example Cove" and every reading shown are made up and labelled as such on the pages.
