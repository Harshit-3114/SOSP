# SOSP Website — User Personas

Built 2026-12-28 from available evidence only. **No interviews exist yet** —
these archetypes are grounded in behavioural analytics clusters plus site
context, and are hypotheses to validate, not research findings.

## Evidence base

- Vercel Web Analytics, project `sosp`, 28 Nov–28 Dec 2026 (hobby plan, 30d):
  186 pageviews, ~6/day. Home 76, Contact 63, Profile 15, Products 11,
  Gallery 7, Clients 5. Desktop 168 vs mobile 18. Chrome 162 of 186.
  Referrer empty 150 (81%), google.com 27. Country: IN 75, DE 55, US 24, SG 10.
- IndiaMART listing (seller 1991359, 16 yrs): SOSP profiled as manufacturer
  of mild steel bobbins/drums for the cable industry — buyers find SOSP
  through search/marketplaces, not brand navigation.
- Site itself: FAQ mentions college/industrial visits; Clients/Gallery
  content serves assurance checks; quote/contact forms ask for technical
  specifications, quantity, contact time.
- Caveats: Dec 24 alone produced 27 views (12 + 15 in two 4h buckets) and
  DE → /contact produced 31 views — patterns consistent with a scraper or
  single heavy session, yet Vercel labels all 186 `isBot=false`. Treat
  country/burst data as suspect. `?product=` enquiry intent is not
  measurable in pageviews (route strips the query) — custom-event
  instrumentation is now in the repo but undeployed and plan-gated.

---

## Persona 1 — Rakesh Agarwal (PRIMARY)

**Photo description:** Man, early 50s, shirtsleeves at a stores-desk in a
cable plant office; drum dimension chart pinned behind him, phone to ear.
**Mindset quote:** "Send the drum spec and rate. I'll forward it to stores
and we can close this week."

- **Demographics:** 45–55, Purchase Head / Plant Head at a mid-size wire &
  cable manufacturer (North India industrial belt). Desktop Chrome at work,
  moderate tech comfort — searches, forwards PDFs, hates long forms.
- **Goals:**
  - Functional: recurring supply of steel cable/process drums to spec
    (dimensions, load, finish), predictable lead time, price per drum.
  - Emotional: confidence the supplier won't let a dispatch line stop.
  - Social/role: be seen internally as the person who cut wooden-drum
    breakage and freight cost (the "Save Wood, Go Green" + 30% scrap
    recovery story is his internal justification).
- **Frustrations:** wooden drums cracking in transit; suppliers who won't
  publish dimensions/specs before enquiry; long forms demanding quantity
  and specs before giving a rate; slow replies pushing him back to the
  wooden-drum vendor he already knows.
- **Behaviours (observed pattern):** arrives via Google/IndiaMART (27 of
  186 views are google.com referrer; marketplace is a known SOSP channel),
  lands on Home, **skips the Products pages** (only 11 of 186 views) and
  goes straight to Contact/Get a Quote — matching the site's dominant
  Home (76) → Contact (63) shape. Downloads/forwards the brochure rather
  than reading long-form product pages.
- **Scenario:** Monday morning, stores flags drum shortage for Thursday's
  dispatch. Rakesh googles the incumbent steel-drum supplier, lands on the
  homepage, checks certifications/clients in one pass, downloads the
  brochure to forward, then submits the quote form with dimensions —
  abandoning if the form asks for anything he can't answer from the
  indent note in front of him.
- **Design implications:** put indicative spec/lead-time/price signals on
  product cards (not only behind the form); keep Brochure and Get a Quote
  permanently visible; shorten the quote form (quantity/contact-time are
  argued for by operations, hated by Rakesh); click-to-call and WhatsApp
  as first-class actions; product photos must look like real plant
  photography (the current direction) because brochure-ware stock kills
  trust.

## Persona 2 — Sunita Verma (returning customer)

**Photo description:** Woman, early 40s, accounts/stores executive at a
client factory; desktop monitor with the SOSP contact page bookmarked,
order register open.
**Mindset quote:** "I know the company. I just need the number and a
quick confirmation for stores."

- **Demographics:** 38–48, stores/accounts staff at an existing SOSP
  customer (cable/electrical industry). Desktop, bookmark/direct visits —
  the 81% empty-referrer majority is consistent with returning direct
  traffic like hers.
- **Goals:**
  - Functional: repeat-order specs, phone/email, address for dispatch
    paperwork, certificates for vendor files.
  - Emotional: zero friction — she has done this before and resents
    re-learning a site.
  - Social: maintain the vendor file her auditors expect (ISO 9001:2015,
    14001:2015, 45001:2018, ZED Gold).
- **Frustrations:** hunting for a phone number that has moved; hunting
  for the exact drum spec she ordered last time; certification copies
  buried in gallery pages.
- **Behaviours:** direct/bookmarked entry, straight to /contact (helps
  explain Contact's outsized 63 views), occasional Profile/Gallery stops
  for file copies. Rarely touches Products or FAQ.
- **Scenario:** Stores needs a repeat drum indent confirmed before noon.
  Sunita opens the bookmark, copies the number, calls, and asks for the
  same spec as the last order — the website's job was finished in 20
  seconds.
- **Design implications:** sticky header phone/WhatsApp (already present);
  profile/certifications reachable in one click from contact; repeat-order
  shortcut ("same as last order — just send the indent"); don't gate
  basics behind the long form.

## Persona 3 — Arjun Meena (mobile first-time enquirer)

**Photo description:** Man, early 30s, standing in a small cable unit yard
with drums behind him, phone in hand taking a photo for a supplier.
**Mindset quote:** "Show me the drum and the rate. I'll ask the rest on
WhatsApp."

- **Demographics:** 28–38, owner/operator of a small cable unit or trader.
  Mobile-first (Google Search App / Chrome Mobile — 10 of 186 views, and
  likely undercounted by desktop skew), low patience for forms.
- **Goals:**
  - Functional: see actual drum photos, get a ballpark rate and MOQ
    (site FAQ: trial orders from 1–5 drums), confirm delivery to his area.
  - Emotional: feel taken seriously despite small quantity.
  - Social: photo proof he can forward to his own customer.
- **Frustrations:** desktop-oriented long forms on a phone; no price
  anywhere; product photos that don't show the actual drum; enquiry
  forms that demand company/designation he may not formalise.
- **Behaviours:** search-app arrival → homepage/gallery photos → looks
  for a call/WhatsApp button, not a form. The floating WhatsApp button
  exists on every page for exactly this person.
- **Scenario:** A customer asks for cable on a specific drum. Arjun
  searches on his phone, opens the site, scrolls the gallery drums,
  taps WhatsApp with a photo-first question, and only fills a form if a
  human asks him to.
- **Design implications:** sticky mobile call/WhatsApp actions; indicative
  price/MOQ chips on product cards; gallery-grade real photos near the
  top of product sections; defer the long form behind one-tap contact;
  test every enquiry path one-handed at 360px.

## Negative persona — not a buyer: the visit/gallery browser

Students/teachers and casual researchers (FAQ explicitly welcomes college
industrial visits; Gallery/Profile account for 22 of 186 views). Goals:
trip photos, achievement/certification content, company background.
**Do not optimise enquiry conversion for this cluster** — serve them with
Gallery/Profile content and keep them out of the buyer funnel metrics.

## Priority

**Persona 1 (Rakesh) is primary** — he controls recurring drum spend and
his observed behaviour (search → home → contact/brochure, skipping
Products) is the funnel the site must satisfy first. Sunita is the
retention/operations persona; Arjun is the growth/mobile persona to
cultivate second.

## Research gaps (what would strengthen these)

1. **No buyer interviews** — every persona above needs 5+ interviews with
   actual purchasing/plant staff to validate goals and frustrations.
2. **Enquiry data unknown** — GAS form submissions (who, company size,
   product, success rate) were never pulled; pair with the new
   custom-event instrumentation once deployed (currently blocked by
   hobby-plan gating on event reads).
3. **Search intent unknown** — pull Search Console queries to see which
   terms (process drum, tie rod, cable drum Alwar…) actually deliver the
   google.com 27.
4. **Bot/scraper clarification** — DE→/contact concentration and burst
   days should be re-checked after ≥30d of cleaner data; if it's a
   scraper hitting /contact, consider bot protection on the form
   endpoints rather than "designing" for it.
5. **Win/loss and pricing** — no data on why enquiries become (or don't
   become) orders, or what rate band buyers expect to see.
