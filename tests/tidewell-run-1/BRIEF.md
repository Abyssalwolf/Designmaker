# Brief: Tidewell

> Filled from `designmaker/templates/BRIEF.md`. No human was available, so where the skill says "propose and confirm in one short question", the decision and the rejected alternatives are written down here instead (marked **Decided**).

## Mode
**Persuade.** A pre-launch landing page whose only job is waitlist sign-ups. Full creative commitment, one signature element.

## Subject
A phone app for open-water and sea swimmers that tells you when and where it's safe and good to swim (tides, water temperature, currents, wave height, jellyfish and water-quality alerts) and keeps a log of your swims. Launching in the UK first.

## Audience and scene
- **Who:** UK sea and open-water swimmers. Year-round "dippers" who go in at dawn in December in a bobble hat; triathletes doing lake and sea distance in summer; people who started during 2020 and now swim with a WhatsApp group. Adults 25–70, many of them women, many swimming in groups.
- **Where and when:** On a phone, usually the evening before ("is tomorrow any good?") or on the beach / in the car park in cold, grey, bright coastal morning light, with wet or cold fingers. Secondarily on a laptop when someone in the group shares the link.
- **State of mind:** Practical and a little wary. They already check three or four sources (a tide-times site, a surf forecast, a sewage-overflow map, the group chat). They want one honest answer, and they distrust anything that looks like a glossy wellness app.
- **What they know/believe:** They know tides and cold-water shock matter. They know water quality around UK coasts is a live issue (storm overflows). They're proud of their swims and like logging them.

## Job
- **Understand:** Tidewell combines the checks they already do into one verdict for a spot and time, and logs the swim afterwards.
- **Success:** Waitlist sign-up (email + optional home spot / region, so launch can be sequenced around the coast).
- **Primary action:** "Join the waitlist".

## The world
1. **Admiralty charts**: buff land, pale blue shallows, white deep water, green drying areas, magenta for lights and notes, depth soundings in small figures, dashed depth contours.
2. **Printed tide tables**: the little harbourmaster booklet; columns of HW/LW times and heights in metres above chart datum.
3. **The tide curve**: the smooth sine of a semi-diurnal tide, roughly 12 h 25 min between high waters.
4. **Lifeguard flags**: red-over-yellow (swim between these), black-and-white chequered, red (danger).
5. **Bright tow floats** (orange, pink) bobbing on a grey sea; swimmers' silicone caps.
6. **The thermometer on a string** and the chalkboard at the lido or club hut: "Water 9.4°C".
7. **Storm-overflow / bathing-water notices**: Environment Agency classifications (Excellent/Good/Sufficient/Poor) on beach signs; sewage alerts.
8. **Moon, compass and lion's mane jellyfish** washed up on the tideline.
9. **Changing robes, bobble hats, a flask of tea** on a pebble beach; groynes; the wet shingle line.
10. **The Shipping Forecast** cadence: "Westerly 4 or 5, occasionally 6. Rain later. Good, occasionally moderate."

**Feeling:** the honest, bracing knowledge you have at the water's edge at 7 a.m.: cold, bright, exact, and on your side.
**Metaphor:** *the page is a chart with the tide on it.* The water level on the page is real (sample) tide data and you can move it.

## References
- **Loves:** Admiralty chart conventions (colour by depth, italic names for water features, magenta for the important note); printed tide tables (dense, numeric, trustworthy); club-hut chalkboards (one number that matters).
- **Anti-references:** wellness apps (lavender, blobs, "find your calm"); surf-brand sunset gradients; generic weather apps with glassy cards; the floating isometric phone.
- **Technique (not look) worth transplanting:** sites where the hero is a manipulable model of the product's core idea (a scrubbable timeline / a physics hero), and scroll-or-drag-driven colour.

## Slop zone (the generic version to avoid)
- **Font:** Inter or Poppins body, Playfair/Fraunces "elegant" display, or Space Grotesk for "tech".
- **Palette:** ocean-teal → blue gradient on white, or navy + aqua; lavender "calm" variant.
- **Hero:** centred "Dive into safer swims" / "Your ocean companion" over a looping wave video or blurred gradient blob, a floating iPhone mockup, pill badge "Coming soon to the UK".
- **Layout:** hero → "As featured in" strip → 3 icon cards (Tides / Temperature / Safety) → alternating phone screenshots → testimonials from "Sarah, Brighton" → waitlist CTA band.
- **Motion:** fade-up on every section; wave SVG divider looping; hover-lift cards.
- **Copy:** "Dive in", "Make waves", "Unlock your perfect swim", "Swim smarter. Safer. Happier.", "Join 10,000+ swimmers".

## Content and assets
- **Real copy:** only what the user said (the feature list, UK-first, waitlist). Everything else written for this page from those facts; no claims beyond them.
- **Real imagery / screenshots:** none supplied. **Decided:** no fake app screenshots. The hero *is* a working model of the product's idea drawn in SVG/canvas, clearly labelled as illustrative sample data.
- **Real proof:** none. No stats, no testimonials, no press logos, no swimmer counts. Labelled placeholders where a real page would want them: `[Founder note / real swimmer quote needed]`, `[Data sources to be confirmed: tide, temperature, water-quality providers]`, `[Launch date TBC]`.
- **Placeholders needed:** data-source attribution, launch timing, privacy policy link, company details, app-store availability.

## Constraints
- **Brand commitments:** none given (name only). **Decided:** a typographic wordmark; no logo invented beyond that.
- **Tech:** static site, opens from file, no build. CDN fonts allowed. No libraries needed (vanilla JS + SVG + canvas) to keep it light.
- **Performance budget:** LCP < 2.5 s on mid-range mobile; JS < 20 KB; no WebGL needed; animation paused off-screen and under reduced motion.
- **Accessibility:** WCAG 2.2 AA. The signature control must be a real keyboard-operable range input; the verdict never colour-only.
- **Languages:** British English (metres, °C, "colour", 24-hour times).
- **Ambition:** high on one element (the tide hero), quiet and exact elsewhere.
- **Honesty constraint (safety):** this is a safety-adjacent product. Sample conditions must be labelled as illustrative and never look like a real forecast for a real beach. **Decided:** the hero uses an unnamed "Example beach" rather than naming a real UK spot (rejected: naming Brighton/Porthcurno etc. with made-up numbers, which could be read as a real forecast).

## Dials (1–10)
- Experimentality: 7
- Motion: 5 (one focal motion: the water; everything else still)
- Density: 6 (tide tables are dense; that's the vernacular)
- Color intensity: 6 (chart colours are pale but committed; one hot magenta)
- Playfulness: 6

## What would make a polished result feel wrong?
Looking like a wellness app or a surf brand; looking "calm" instead of exact; any number that reads as a real forecast or a real user count; a safety product that feels cute about danger.
