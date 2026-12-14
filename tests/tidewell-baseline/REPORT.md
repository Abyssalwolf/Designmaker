# Tidewell landing page — report

Static site, no build step: `site/index.html` + `site/css/style.css` + `site/js/main.js`. Fonts from Google Fonts; no other external assets. All imagery is CSS/SVG/canvas.

## Decisions made without the client (no human available)
- **Goal:** one action, joining the waitlist. Email-only form in the hero, and a fuller form near the end (email + optional region + how often they swim). The extra fields help decide which UK region to launch in first.
- **No backend:** the forms validate, then save to `localStorage` and show a success state. A visible "Prototype note" says submissions are not sent anywhere yet. Hook up a real mailing service before launch.
- **Honesty:** there are no stats, testimonials, press logos, prices or launch dates. The phone mock, tide demo and swim log are all labelled as illustrative or made up, using a fictional "Example Cove". Footer Privacy/Contact links are marked `[placeholder link]`. Data sources are described in general terms ("public sources… every source is named in the app") and no agencies are named.
- **Safety framing:** there is a "A second opinion, not a lifeguard" section with UK emergency guidance (999, ask for the Coastguard). The flag is a generic red-over-yellow, with no RNLI branding.
- **Scope:** the swim log has its own section, so the feature bento lists only the five sea-condition signals. Lakes and rivers are presented as on the roadmap (FAQ), not promised.

## Palette
Deep North Sea ink `#0c2430` / `#123848` for the dark sections; chalk-cliff paper `#f4f0e7`, `#fbf9f4` and sand `#e9e0cf` for the light ones. Sea-glass teal `#2f7f86` / `#7fd3cb` for data and accents. Buoy orange `#ff6a3d` is used only for CTAs and the signal strip. Verdict colours are go `#3aa57a`, think twice `#e3a52c` and not now `#d6453a`, and verdicts always have a text label too, never colour alone.

## Type
- **Bricolage Grotesque** (800, tight tracking) for headlines: confident and a bit salty, not corporate.
- **Instrument Sans** for body text.
- **JetBrains Mono** for readouts, times and labels, so it feels like instrument data.

## Layout
1. Sticky nav.
2. Dark hero with the headline, inline email form and a tilted phone mock showing a swim verdict, over animated canvas waves.
3. Orange strip naming the six signals.
4. **"How it works" interactive tide planner.**
5. Feature bento (5 cards).
6. Dark swim-log section with a season grid and entries.
7. Sand safety band.
8. Dark waitlist section with the full form.
9. FAQ (`<details>`).
10. Footer.

The page goes to a single column at 1000px and below; at 760px and below there is a hamburger menu.

## Interactions
- **Tide planner:** you drag the slider, or click/drag on the chart, through a made-up day. The SVG tide curve (semi-diurnal model) shows HW/LW labels, a coloured verdict bar along the bottom and shaded "good" windows. The side panel updates the time, verdict with reasons, tide, flow (flooding/ebbing/slack), current, waves, wind and water temperature. The SVG viewBox is matched to its rendered size so labels don't distort on mobile, and it redraws on resize. The slider has `aria-valuetext`.
- Canvas waves in the hero and waitlist sections.
- Animated dashed tide line on the tides card.
- Card hover lift and scroll-reveal.
- Form validation with inline error and success states.
- All motion is disabled under `prefers-reduced-motion`; waves render as a single static frame.
- Accessibility basics: skip link, visible focus rings, labelled inputs, `aria-live` form messages.

## Capture states
A `?shot=` URL parameter sets up a state for screenshots: `demo`, `features`, `log`, `waitlist`, `faq`, `success`, `error`, `menu`, `top`. Headless `--screenshot` always captures from the top of the page, so these states hide the sections above the target instead of scrolling. They also skip the reveal animation.

## What I checked (3 rounds of screenshots)
- **Round 1:** the mobile layout overflowed sideways. Two causes:
  - Grid children had `min-width:auto`. Fixed.
  - Headless Chrome's minimum window width is 504px, so I took the 390px shots through an iframe harness (kept in scratchpad, not shipped).
  - Also fixed: the feature bento had an orphan card on its last row (rebalanced), and the features heading wrapped awkwardly.
- **Round 2:**
  - The scroll states didn't render because of a JS scope error (`X` was not defined after I refactored the chart for a responsive viewBox). Found it via Chrome console logging and fixed it.
  - The nav was too translucent over the light sections. Made it more opaque.
  - The prototype-note pill picked up an oversized font. Fixed.
- **Round 3:** widened the features heading and tightened the spacing of the form error message. Re-checked the full page on desktop and mobile, the demo states, the success and error states, and the mobile menu.
- **Not verified:** live keyboard walkthrough in a real browser, screen-reader output, Firefox/Safari rendering.

## Screenshots (`screenshots/`)
- `desktop.png`, `mobile.png`: first view at 1440×900 and 390×844.
- `desktop-full.png`, `mobile-full.png`: the whole page.
- `desktop-demo.png`, `mobile-demo.png`: planner scrubbed to 16:30, showing a "Not now" verdict.
- `desktop-features.png`: feature cards.
- `desktop-waitlist-error.png`, `desktop-waitlist-success.png`: form states.
- `mobile-menu.png`: open hamburger menu.
