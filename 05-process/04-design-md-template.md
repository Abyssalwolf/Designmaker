# DESIGN.md

> The durable record of a project's visual world. Write it after the direction is chosen; update it from what actually shipped; append taste rules from every correction.

**The template lives in one place:** the designmaker skill's `templates/DESIGN.md` (in this repo, `designmaker/templates/DESIGN.md`). Copy it into the project as `DESIGN.md`.

## How to keep it useful
- **Write from what shipped, not from intentions.** After building, update tokens and rules to match the real CSS. A DESIGN.md that describes a design the code doesn't have is worse than none.
- **Roles over values.** Components reference roles (`--ink-muted`), so the document explains roles and lists their light and dark values.
- **Record contrast results** for every text and UI pair you use (`scripts/contrast.py`), including accepted exceptions and why.
- **Taste rules are append-only.** Each rule gets a date and a reason: "2026-12-14: no drop shadows on product cards. Why: this world is flat print; shadows read as a different material."
- **A section, component or state inside an established world inherits it.** Don't add new colors, fonts or primitives without recording the reason here.
