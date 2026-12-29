# KOPILI — Hosted Stays & Slow Journeys in Northeast India

A design-led **concept website** for a fictional boutique-stay and slow-travel
brand in Assam, Meghalaya and Arunachal Pradesh. Built by **Homson** (Guwahati)
as a portfolio piece to showcase UI/UX and front-end design capability. The
brand, houses, hosts and prices are illustrative — there is no real business,
and the enquiry builder drafts a copyable message rather than sending one.

Live: https://kopili-northeast-stays.vercel.app

## The brief it answers

- **Audience:** travellers who prefer booking direct with hosts over platforms.
- **Goal:** booking enquiries — one persistent action repeated at every
  conversion point (nav pill, hero, stay-card arrows, journey rows, mobile
  sticky bar).
- **Design language (reference-led redesign, 29 Dec 2026):** Homson supplied
  a reference mockup and asked for the site to be designed that way — warm
  cream (#FAF6EE) editorial background, deep green (#1E3A2F) headlines,
  clay/terracotta (#C96F2E) accents, compact section density, rounded-2xl
  cards with soft borders and shadows, hairline dividers, numbered chapters
  (01 Stay, 02 Journeys, 03 Table, Meet your hosts, 04 Seasons,
  05 Practicalities, 06 Enquire). Two deliberate deviations from the mockup:
  the typography stays Homson's chosen Boska + Amulya + Fragment Mono system
  (not the mockup's generic serif/sans), and the facts stay accurate
  (altitude 84–3,048 m; "2–9 hrs by road & ferry" from Guwahati; Sohra
  ~5–6h via Shillong; Majuli via Nimati Ghat ferry).

## Sections

1. **Nav** — light cream sticky bar, KOPILI wordmark, centre links
   (Stays / Journeys / Table / Seasons / Practicalities / Enquire), clay
   "Plan your stay →" pill; mobile menu with Escape-to-close.
2. **Hero** — dawn river landscape (generated original: lodge verandah
   right, boat centre, misty hills, pale negative space left), dark-green
   Boska headline "Sleep where the river slows down.", clay location line,
   green "Explore stays →" + outline "View journeys" pills, icon fact row
   (best season / altitude / from Guwahati).
3. **01 Stay** — three rounded cards: The River Room (Majuli, ₹6,500/night,
   sleeps 2–4), Cloud Cottage (Sohra foothills, ₹7,500, sleeps 2–3),
   Tea Garden Suite (Jorhat, ₹8,000, sleeps 2–4), each with pin location,
   best-season row, expandable "Getting there & nearby" guidance, and a
   circular clay arrow that preselects the stay in the enquiry builder.
4. **02 Journeys** — large featured-journey panel (sunset river image,
   duration/route/season chips, dotted SVG route line with stop labels)
   beside four selectable route rows (The River Island 3 days, Cloud
   Country 4 days, Tea & Table 3 days, The Eastern Hills 6 days).
   Selecting a row crossfades the panel and redraws the route line;
   travel notes stay qualified, including Arunachal permit guidance.
5. **03 Table** — three-column row (title/copy, thali photo, clay quote
   mark + host quote from Rina of The River Room) over a hairline
   three-feature row: Hosted, not staffed / Booked direct / Small on
   purpose, with inline SVG line icons.
6. **Meet your hosts** — portrait cards for Bhaben & Rina (Majuli) and
   Arup (Jorhat), plus a compact strip for the Cloud Cottage family
   (Sohra foothills). Profiles and portraits are clearly labelled
   illustrative concept material; no invented reviews or ratings.
7. **04 Seasons** — four selectable image cards (Winter Nov–Feb, Spring
   Mar–Apr, Monsoon Jun–Sep, Autumn Oct–Nov) with a detail panel of
   destination notes and an honest caution per season (monsoon floods and
   landslips included). Keyboard accessible.
8. **05 Practicalities** — compact cards: getting there, permits,
   check-in/out, payment/cancellation, internet/accessibility, safety,
   seasons and packing; "an enquiry is not a confirmed reservation"
   stated plainly.
9. **06 Enquire** — three-column layout: title/copy, form card (stay,
   check-in, check-out, guests, name, notes), dark-green summary panel
   with nights and an indicative estimate **range** (nights × rate, to
   +15% rounded to ₹500 — e.g. 3 × ₹6,500 = ₹19,500–₹22,500). The CTA is
   honestly labelled "Prepare enquiry →": it validates, drafts a copyable
   message, and confirms "Enquiry drafted — not a reservation yet ✓".
   No fake sending, no prefilled names/dates, no invented contact channels.
10. **Footer** — compact dark-green bar, wordmark, tagline, nav links,
    concept credit and illustrative-materials note. No dead social links.

## Imagery

Eleven AI-generated original photographs made for this project (dawn hero,
sunset journey, host couple, tea host, three stays, thali, gorge,
room interior, host tea), optimised to WebP and served through
`next/image`. The earlier Unsplash hero was retired in the redesign, so
no third-party photo credit applies.

## Motion & accessibility

Calm GSAP ScrollTrigger reveals, hero image slow scale settle, headline
line rises, card hover lift + image zoom, journey crossfade and route-line
draw. `prefers-reduced-motion` disables non-essential motion; content is
fully visible without JavaScript. Semantic HTML, alt text, focus states,
skip link, keyboard-operable menu/cards/form, no horizontal overflow, and
a mobile sticky enquiry bar that hides while the enquiry section or footer
is on screen.

## Audit pass history (29 Dec 2026)

Before the redesign, Homson's *Kopili Northeast Stays UI/UX, Motion &
Design Audit* was implemented (correct property photography, hero CTA and
motion retiming, per-stay access guidance with corrected travel times,
journey route strings, hosts section, four-season views, practical trust
information, enquiry breakdown and confirmation). The redesign keeps all
of that substance — accurate facts, qualified travel notes, honest enquiry
status — inside the reference mockup's layout. Deliberately still absent,
per the audit: fabricated reviews, WhatsApp, chatbot, login, custom
cursor, 3D globe, pop-ups, background music and a booking engine.

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · GSAP (ScrollTrigger).

## Typography

A deliberately lesser-known, asymmetric type system (the common
editorial pairing was retired at Homson's request for something most
sites don't use):

- **Boska** (Fontshare / Indian Type Foundry) — high-contrast display
  serif with sharp wedge serifs and asymmetric terminals; variable
  200–900 with true italics. Headlines, italic accent words, stay /
  journey / season titles, prices, wordmark and footer.
- **Amulya** (Fontshare) — elegant text sans for body copy, nav,
  buttons and form controls (static 300/400/500/700; semibold UI text
  renders at 700, as Amulya has no 600).
- **Fragment Mono** (Google Fonts, via `next/font`) — eyebrow labels,
  fact strip and route labels.

Boska and Amulya are served by Fontshare's CSS API (two separate
stylesheet requests — the API only honours the first `f[]` family per
URL) under the ITF Free Font License; no font files are copied,
subset or redistributed. Fallbacks are Georgia / system sans /
ui-monospace. ₹, ·, — and ° are native to the new faces; →, ✓ and ✦
fall back to the system stack.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build
```

Verification screenshots (desktop 1440px and mobile 390px, per section)
are kept locally in `docs/screenshots/` and are not committed to the
repository.

## Deploy

Live on Vercel's free tier at
[kopili-northeast-stays.vercel.app](https://kopili-northeast-stays.vercel.app),
built from this repository
([github.com/homsonofficial-sudo/kopili-northeast-stays](https://github.com/homsonofficial-sudo/kopili-northeast-stays)).
Framework preset: Next.js; no environment variables needed. Pushes to
`main` deploy to production once the Vercel project is connected to the
repository (Vercel project → Settings → Git).

> Note: the photographs are also stored as base64 text chunks in `assets/images/` and reassembled into `public/images/` by `scripts/decode-images.mjs` (runs automatically on `npm run dev`/`build`), so the project can be deployed through text-only tooling.
