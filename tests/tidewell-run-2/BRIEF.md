# Brief: Tidewell (waitlist landing page)
<!-- No human available. Every field filled by the agent; assumptions marked "(assumed)". -->

## Mode
Persuade. A pre-launch landing page whose single job is waitlist sign-ups.

## Subject
Tidewell is a phone app for open-water and sea swimmers that gathers the conditions that decide whether a swim is a good idea (tide state and times, water temperature, currents, wave height, jellyfish sightings and bathing-water-quality alerts) for a spot, and keeps a log of your own swims. UK launch first.

## Audience and scene
- Who: UK sea and open-water swimmers. Year-round "bluetits"-style dippers in bobble hats, triathletes training in open water, wild swimmers who drive to coves, and newer swimmers who took it up since 2020 and are still nervous about reading the sea (assumed mix).
- Where and when: on a phone, early morning or the evening before a swim, often standing on a sea wall or in a car park checking whether to bother; sometimes at a desk at lunch planning the weekend. Low, flat, grey-silver coastal light; wet hands (assumed).
- State of mind on arrival: practical and a bit sceptical; they already juggle a tide app, a surf forecast, the Environment Agency / SEPA bathing-water pages and a WhatsApp group where someone posts the water temperature. They want one honest place to look.
- What they already know: experienced swimmers know tides, rips, cold-water shock and sewage alerts very well and will spot nonsense instantly. Newer swimmers know less and are the ones the safety framing matters most for.

## Job
- What must the visitor understand? That Tidewell puts every condition that matters for one spot, at one time, on one screen, and logs swims; that it is UK-first; that it is not launched yet.
- Success: a waitlist sign-up (email + optional home stretch of coast).
- Primary action: "Join the waitlist".

## The world
1. Tide-gauge boards painted on harbour walls and slipway posts: big black-and-white metre and decimetre marks, weed growing on the lower numbers.
2. The little pocket tide-table booklet sold in harbour shops and chandlers, columns of HW / LW times and heights.
3. A thermometer on a string, and the WhatsApp group message "11.4° at the steps this morning".
4. Tow floats in bright safety orange and pink bobbing on grey water.
5. Changing robes, bobble hats, neoprene gloves, a flask of tea and cake on the shingle afterwards (afterdrop shivers).
6. Groynes, shingle, sea-wall steps, a slipway disappearing as the tide comes in.
7. Spring and neap tides; the moon; the twice-daily breathing of the water.
8. Jellyfish: moon, compass (brown radial stripes), lion's mane; the swimmers' habit of reporting sightings.
9. Bathing-water sampling, "pollution risk forecast" signs on the beach, sewage-overflow alerts.
10. The flat, silver-grey, early-morning British sea light; the waterline as a horizon cutting everything in two.

Feeling: the minute you stand on the steps reading the water before you go in: cold, bright, clear-headed, in company.
Metaphor: the waterline. The tide-gauge board on the harbour wall is how coastal people have always "read" the sea. Tidewell is that board, made to read everything, not just height.

## References
- Loves (assumed; no human available): painted harbour tide gauges for their bold, honest numerals; pocket tide tables for density that is still friendly; the Admiralty chart convention of magenta for hazards (one colour reserved for "pay attention").
- Anti-references: generic "ocean wellness" apps (teal gradient, wave SVG divider, smiling stock swimmer, phone mockup floating at an angle); surf forecast sites that are dense dashboards with no point of view.
- Award sites whose technique might transplant: sites where a single physical parameter (scroll or drag) drives the whole scene; data-as-landscape pieces where the visualization *is* the hero.

## Slop zone (the generic version to avoid)
- Font: Inter or DM Sans body, Fraunces or Playfair "calm" display.
- Palette: ocean teal → blue gradient on white, or deep navy + aqua accent; wavy SVG divider between sections.
- Hero: centered "Swim smarter. Swim safer." + "Join the waitlist" pill + angled phone mockup + "Trusted by 10,000 swimmers".
- Layout: hero → 3 icon cards (Tides / Temperature / Alerts) → alternating phone screenshot rows → testimonials → FAQ → CTA.
- Motion: fade-and-slide-up on every section, a looping wave animation, hover-lift cards.
- Copy: "Dive into…", "Make a splash", "Your ultimate swimming companion", "Unlock the ocean".

## Content and assets
- Real copy: the user's own description (features list, UK first, waitlist). Everything else written by the agent, in plain swimmer vocabulary.
- Real imagery: none. Imagery made with CSS/SVG/canvas only.
- Real proof: none. No swimmer counts, quotes, press, partner logos or app-store badges.
- Placeholders needed (labeled): launch date `[Launch date: to confirm]`, data sources `[Data partners: to confirm]`, privacy policy link `[Privacy policy: link needed]`, company details `[Company name and address: needed]`, any quote `[Real swimmer quote needed]`, app screenshots (simulated UI is labeled "Illustrative").

## Hard constraints
- Brand commitments: name "Tidewell"; UK first. No logo exists, so a wordmark is designed (assumed).
- Safety / legal: the page must never imply that the app *guarantees* a swim is safe, that someone is watching over the swimmer (no lifeguard flags, no "you're covered"), or that a green light replaces judgement. Conditions are information, not permission. No verdict like "SAFE" in the demo; use descriptive conditions and a "your call" framing. Include a plain line that conditions change and Tidewell does not replace local knowledge, lifeguarded beaches or the swimmer's own judgement.
- Honesty: no invented stats, quotes, logos, counts. Any simulated reading is labeled "Illustrative data" right next to the numbers and is tied to a clearly fictional spot ("Example Cove", not a real beach). Not launched: never say "download".
- Accessibility: WCAG 2.2 AA minimum; the signature must be keyboard- and touch-operable and have a reduced-motion path; content readable without JS.
- Tech: static HTML/CSS/JS, opens from file, no build step. CDN libraries and Google/Fontshare fonts allowed.
- Performance: LCP < 2.5 s on 4G; no WebGL needed; canvas/SVG only; animation paused off-screen.
- Languages: British English (colour, metres, °C).
- Deadline / ambition: one pass, full commitment on one signature (assumed).

## Dials (1–10)
Set from Persuade mode and the practical, sceptical audience (assumed):
- Experimentality: 7
- Motion: 6
- Density: 5 (tide-table density in one section, open elsewhere)
- Color intensity: 6
- Playfulness: 7

## What would make a polished result feel wrong?
Anything that feels like a wellness spa or a tech startup: soft blur, lavender calm, glossy phone renders, cheerleading copy. Also anything that feels reckless: a big green "GO SWIM" that a nervous beginner might trust over their own eyes. It should feel like a cold, bright morning and an honest instrument.

## Decisions a human should review first (no human was available)
1. Audience mix and scene (assumed above).
2. Copy framing: "know the water before you get in" instead of the user's "safe to swim" wording, because the page must not promise safety. A human should confirm the legal framing.
3. Waitlist form collects email + optional "your stretch of coast"; no backend exists, so the form is a front-end-only placeholder.
4. Wordmark designed by the agent; replace if a brand exists.
