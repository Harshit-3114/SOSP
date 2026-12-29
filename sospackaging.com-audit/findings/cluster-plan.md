# SOSP (sospackaging.com) — Keyword Cluster & Content-Gap Plan (Audit Mode)

Date: 2026-12-30 · Scope: read-only cluster/SXO workstream. No site source edited.
Method: seo-cluster Audit Mode + seo-sxo quick pass. **WebSearch SERP observation only
(10 queries)** — no DataForSEO/paid keyword tool. Therefore `search_volume`,
`difficulty_score`, and `current_position` are `null` for every row (never estimated).
`est_difficulty`/`opportunity` are qualitative (Low/Med/High) inferred from top-10
composition observed 2026-12-30. GSC context (trusted from orchestrator): indexed
from 27/12/2026, ~28 impressions/day by day 2, queries mostly anonymised — **no
query-level demand signal exists yet; re-run at 28-day GSC volume.**

Site inventory verified locally: `/`, `/products`, `/profile`, `/gallery`,
`/clients`, `/faq`, `/contact`, `/cabreel`, `/terms`, `/privacy`, `/404`. No blog,
no per-product pages, no location pages, no dimension/price tables anywhere
(grep-verified: no `mm`/diameter/flange/barrel/price content on product pages;
`/faq` “What sizes…?” answers only “contact us”). All six products exist as
H2 sections on the single `/products` page, each linking only to
`/contact?product=<slug>`.

**Hard constraint honoured throughout:** no prices, specs, dimensions, or reviews
below are SOSP values. Marketplace prices quoted are *competitors’ listing prices*
observed in SERPs, shown only to prove buyers can already see price/dimension
answers elsewhere. Anything requiring SOSP numbers is marked **owner-data-gated**.

---

## 1. Keyword Opportunity Table (22 rows)

Clusters: **MFG** manufacturer discovery · **PROD** product-specific · **COMP**
comparison/alternative · **LOC** location · **PRICE/SPEC** transactional-spec ·
**EXPORT** · **reuse** refurbishment/returnable · **INFO** informational.
`current_ranking` = qualitative on-site coverage today (not a position).
Target URLs marked *(new)* do not exist yet.

| # | Keyword | Cluster | Intent | est_difficulty | Opportunity | search_volume / difficulty_score / current_position | current_ranking (coverage) | SERP features observed | Recommended action | Target URL |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | steel cable drum manufacturer India | MFG | Commercial | High | High | null / null / null | Partial — homepage meta/H1-adjacent copy; generic H1 “Sustainable Steel Packaging Solutions” | Manufacturer sites + IndiaMART/TradeIndia category pages dominate | Homepage = pillar landing: H1 should name “steel cable drum manufacturer in Alwar, India”; keep trust chips | `/` (revise H1) |
| 2 | steel cable drum manufacturers India | MFG | Commercial | High | Med | null / null / null | Same page as #1 — do **not** make a second page (cannibalisation) | Same SERP set as #1 (observed overlap) | Secondary phrasing in homepage body/FAQ only | `/` |
| 3 | corrugated steel cable drum | PROD | Commercial | High | High | null / null / null | Weak — one H2 section on `/products`, no sizes/price | Dedicated product pages (Sarvottam, RR, Jyoti) + IndiaMART listings with ₹ price + mm size | **New dedicated spoke** with owner spec table; until supplied, enrich section + inbound links | `/products/corrugated-steel-cable-drums` *(new)* |
| 4 | MS corrugated steel cable drum price | PRICE/SPEC | Transactional | High | High — but owner-gated | null / null / null | None | IndiaMART/TradeIndia listings show per-piece ₹ by mm size (e.g. competitor 1000 mm / 2000 mm listings) | Publish SOSP size→indicative-price **only if owner supplies**; else “sizes made + get rate in 1 business day” block | Spoke #3, price block *(owner-gated)* |
| 5 | steel cable drum dimensions / sizes chart | PRICE/SPEC→INFO | Informational+Commercial | Med | High — owner-gated | null / null / null | None — FAQ deflects to “contact us” | Competitor spec tables (Jyoti Fabricators: flange/barrel/traverse/load; Balaji/ExportersIndia: F/K/A/B/W table) | Dimension table per product (owner data) on each spoke + one “how to choose drum size” guide | Spokes + `/guides/steel-cable-drum-sizes` *(new, owner-gated)* |
| 6 | process drum for cable industry (MS process drum) | PROD | Commercial | Med | High | null / null / null | Weak — H2 on `/products` only | Reelcore/RR/Sarvottam product pages listing line uses (take-up, twisting, sheathing, armouring) + size/load ranges | Dedicated spoke naming the line applications SOSP already claims (twisting/sheathing/extrusion) | `/products/process-drums` *(new)* |
| 7 | MS tie rods for cable drums | PROD | Commercial | Med | Med | null / null / null | Weak — H2 on `/products`; no sizes | IndiaMART/TradeIndia tie-rod listings (12–45 mm thickness claimed by a Kolkata maker) | Dedicated spoke; size/finish table **owner-gated** | `/products/ms-tie-rods` *(new)* |
| 8 | hybrid cable drum (steel + PVC) | PROD | Commercial | Low–Med | Med | null / null / null | Weak — H2 on `/products` | Thin SERP (TradeIndia hybrid listings) — fragmented, no dominant deep page | Dedicated spoke is cheap to win because SERP is thin; keep claims to what site already says | `/products/hybrid-drums` *(new)* |
| 9 | cable drum manufacturer Alwar | LOC | Commercial | Med | High | null / null / null | Partial — Alwar in homepage/profile copy, GBP exists; no dedicated page | Ambe Engineering dedicated Alwar page; SOSP appears in same SERPs (also Matsya IA, Alwar) | Dedicated Alwar location page (plant, capacity, dispatch radius if owner confirms) — or strengthen homepage + `/profile` if avoiding doorway risk | `/cable-drum-manufacturer-alwar` *(new)* or `/profile` upgrade |
| 10 | cable drum manufacturer Rajasthan | LOC | Commercial | Med | Med | null / null / null | Partial — location copy only | TradeIndia Rajasthan marketplace pages; Ambe Alwar/Rajasthan page | Secondary section on #9 page, not a separate page | Same as #9 |
| 11 | wooden cable drum vs steel drum | COMP | Informational→Commercial | Med | High | null / null / null | None as a page — scattered claims (“alternate for wooden drums”, ≥30% scrap recovery on `/products`) | International cable-makers’ comparison guides rank (wood vs steel vs hybrid tables) | **New comparison guide** using only SOSP’s existing claimed advantages; table format | `/guides/steel-vs-wooden-cable-drums` *(new)* |
| 12 | steel cable drum vs wooden reel price / cost saving | PRICE/SPEC | Commercial | Med | Med — owner-gated for ₹ | null / null / null | None | Comparison guides (no ₹) + marketplace listings (₹) | Cost-per-trip framing (reuse count, scrap recovery) without inventing ₹; ₹ column only with owner data | Comparison guide #11 |
| 13 | export steel cable drums / steel drums for export from India | EXPORT | Commercial | Med | Med | null / null / null | Weak — H2 + repeated “Export Quality” banner on `/products`, one FAQ line | Ambe global/export page; Cabrol exporter positioning; Volza/Zauba trade data | Dedicated export spoke: container/ocean-freight points already on site + standards/docs **owner-supplied** | `/products/export-drums` *(new)* — docs section owner-gated |
| 14 | refurbished steel cable drum | PROD/reuse | Commercial | Low–Med | Med–High | null / null / null | Weak — H2 on `/products`, 1 FAQ answer (inspection/cleaning/reconditioning) | Ambe refurbishment-service page; Marlin/Prysmian circularity content (global, non-Indian) | Dedicated spoke describing SOSP’s stated process; before/after photos; stock/condition policy owner-gated | `/products/refurbished-drums` *(new)* |
| 15 | returnable steel cable drum programme | reuse | Commercial | Low | Med | null / null / null | Partial — FAQ “developing a returnable drum program”, profile future-plan line | Ambe returnable/refurbishment page in same SERPs | Fold into #14 spoke as a section (don’t make a separate thin page while programme is “developing”) | `/products/refurbished-drums#returnable` *(new anchor)* |
| 16 | corrugated collapsible steel drum | PROD | Commercial | Med | Low (differ) | null / null / null | None — SOSP does not claim collapsible | Sarvottam/Cabrol own this term (1200–5000 mm, draw-bolt assembly) | **Do not target** unless SOSP actually makes collapsible drums — confirm with owner; chasing it would be a false claim | — (exclude pending owner confirmation) |
| 17 | steel cable reel / steel drum for power cable | MFG→PROD | Commercial | High | Med | null / null / null | Partial — homepage/products use “drum”, site also uses “reel/spool” in schema copy | SteelReels/Apex product pages (600–4000 mm claims) | Synonym coverage in spoke intros (“also called steel cable reel/spool” only if accurate) | Spokes #3/#6 |
| 18 | cable drum for EHV / high-voltage cable | PROD | Commercial | Med | Low–Med — owner-gated | null / null / null | None | Sarvottam/Reelcore cite EHV sizes/loads | Only pursue if owner confirms EHV capability/sizes; otherwise exclude | Spoke #3 *(owner-gated)* |
| 19 | how to choose cable drum size (flange, barrel, width) | INFO | Informational | Low | Med — owner-gated for SOSP ranges | null / null / null | None | Competitor spec tables + guides | Guide anchored on a dimension-decoding diagram (F/K/A/B/W-style fields) with SOSP ranges owner-supplied | `/guides/steel-cable-drum-sizes` *(new)* |
| 20 | reusable steel drum maintenance / drum reuse cycles | INFO | Informational | Low | Med | null / null / null | None — reuse claimed, care process not described | Marlin circular-business + Prysmian reusability insight (global) | Short maintenance/reuse section on refurbished spoke (inspection points SOSP already lists) | `/products/refurbished-drums` *(new)* |
| 21 | Shree Om Sai Packaging / SOSP steel cable drums | Navigational | Navigational | Low | — (brand) | null / null / null | Present — brand SERP includes site, brochure PDF, IndiaMART | Brand + IndiaMART seller profile + brochure PDF in results | Keep entity consistent (GBP `sameAs` fix already logged in prior audit); exclude from clustering per skill rules | `/` |
| 22 | Cabreel Drums steel cable drums | Navigational/brand-extension | Commercial | Low | Med (caution) | null / null / null | Partial — `/cabreel` page only; no standalone Cabreel domain surfaced in SERPs | SOSP `/cabreel` itself ranks | Differentiate: SOSP = group/manufacturer; Cabreel = its stated precision/dispatch-process niche. Do **not** let `/cabreel` and `/` chase identical primary keywords | `/cabreel` (keep, sharpen positioning) |

**Excluded deliberately:** navigational brand terms (#21) from clustering; `#16`
collapsible (not a claimed SOSP capability); any “price in ₹” target until the
owner supplies SOSP rates. Every price/spec row above is a dependency, not copy.

### PAA / question queries (fallback — labelled)

Live Google PAA boxes were **not visible** through the WebSearch tool used here,
so these are question-mined, not observed PAA. `source_type` per seo-cluster
Audit Mode rules:

| Question (inferred) | source_type | answered_on_site | Target URL |
|---|---|---|---|
| What sizes of steel cable drums are available? | inferred_question (+ on-term FAQ deflection) | No — “contact us” only (`/faq`) | Spokes #3/#6/#7 *(owner-gated)* |
| What is the price of a steel cable drum in India? | inferred_question (marketplace SERPs answer with competitor ₹) | No | Spoke #3 price block *(owner-gated)* |
| Steel drum vs wooden drum — which is better for cable packing? | inferred_question (guide SERPs) | Partial — claims scattered on `/products` | `/guides/steel-vs-wooden-cable-drums` *(new)* |
| Are steel cable drums reusable / returnable? | inferred_question | Partial — FAQ + profile | `/products/refurbished-drums` *(new)* |
| Are SOSP drums suitable for export / sea freight? | inferred_question | Yes, briefly — FAQ + `/products` | `/products/export-drums` *(new)* |
| What is the MOQ and lead time for steel drums? | inferred_question | **Yes** — FAQ (1–5 trial; 20+ regular; 2–3 weeks) | Surface on homepage/product cards (SXO, §4) |
| Can drums be made to our dimensions/load? | inferred_question | Yes, qualitatively — FAQ + homepage “Custom Requests” | Spokes (spec-request CTA) |
| Which standards do steel cable drums meet (DIN/IS)? | inferred_question (competitors cite DIN/IS 3567) | No | Spokes *(owner-gated — do not copy competitor standards)* |
| How many times can a steel drum be reused before refurbishment? | inferred_question | No (brochure claims “up to 3 times” reuse — verify wording with owner before publishing as a spec) | Refurbished spoke *(owner-check)* |
| Where is SOSP located / cable drum manufacturer near Alwar? | autocomplete_or_forum-style (local SERPs) | Partial — copy + GBP | Alwar page #9 |

---

## 2. Competitor Snapshots (from live SERP results, 2026-12-30 — no invented metrics)

### Snapshot A — Ambe Engineering (Alwar) — the like-for-like threat
Same industrial estate (Matsya IA, Alwar) as SOSP/Cabreel. Architecture is
already hub-and-spoke: separate URLs for “steel cable drum manufacturer in
India”, “…in Alwar, Rajasthan”, a global/export page, a returnable-drum
refurbishment-service page, and a products page. Copy pattern: facility size,
EOT-crane handling, customisation to cable dimensions, refurbishment/returnable
support, direct contact. **No prices shown** — proof that an Indian steel-drum
maker can rank without publishing ₹, by answering *type/location/reuse* intent
per page. SOSP gap vs Ambe: one page for everything; no Alwar-dedicated page;
no refurbishment-service page.

### Snapshot B — Sarvottam Udyog (Faridabad) + Cabrol Group — depth/product-page model
Sarvottam’s corrugated-collapsible page publishes size range (1200–5000 mm),
load capacity (up to 30 t), a “Steel Drums V/S Wooden Drums” advantage list, and
separate flange/barrel ordering. Cabrol (Maharashtra/Gujarat, exporter) claims
DIN/Western Electric/NEMA standards and a steel-vs-wooden advantage list.
**Caution:** their numbers (e.g. “≥35% scrap recovery”, 30 t) are *theirs* —
SOSP’s own site claims ≥30% scrap recovery; never borrow competitor figures.
Gap vs SOSP: competitors win product queries with a dedicated page per type;
SOSP wins nothing below homepage for product terms today.

### Snapshot C — Marketplaces (IndiaMART / TradeIndia / ExportersIndia) — own price+spec intent
Transactional SERPs (“…price”, “…mm”) are occupied by marketplace listings with
per-piece ₹ and spec tables (observed examples: competitor 1000 mm at ₹8,000/piece
and 2000 mm at ₹20,500/piece on IndiaMART; a Bhiwadi maker’s full F/K/A/B/W
dimension table with ₹5,000–10,000 band on ExportersIndia; TradeIndia Alwar
category page). A Hyderabad maker (SBP Enterprises) shows the non-marketplace
alternative: explicit flange-OD/load ranges, standards, lead times, export
regions. **Implication:** buyers *can* answer “what size, what ballpark price”
without SOSP. SOSP does not need to beat marketplace CTR on day one — it needs
to stop being the only maker whose pages answer nothing measurable.

Also observed: RR Industries (Gujarat, MS corrugated + process drums, 500 MT/mo
claimed) and Reelcore (Kolkata, process drums to 5000 mm / 50 t claimed) —
same dedicated-page + spec-range pattern. Cabreel has **no standalone domain**
surfacing in SERPs; only SOSP’s `/cabreel` page represents it.

---

## 3. Content Gap Matrix

| Topic | Gap type | Funnel stage | Why it matters | Recommended format | Priority | Effort | Existing vs new |
|---|---|---|---|---|---|---|---|
| Dimension/spec tables per product (flange Ø, barrel Ø, width, bore, load, weight, finish) | Missing | Consideration (Rakesh’s indent) | The #1 buyer question; FAQ currently deflects. All competitors publish ranges | Table on each product spoke | **P0** | M (build) + owner data | New spokes; `/products` sections become summaries |
| Price guidance (indicative ₹ by size, or explicit quote-only policy + response SLA) | Missing | Consideration | Marketplaces already show competitor ₹; silence reads as “expensive/slow” to Arjun/Rakesh | Price/range block **or** “rate within 1 business day” promise — owner’s choice | **P0** | S (policy) / owner data | New, on spokes + homepage chip |
| Wooden vs steel comparison | Missing as page | Awareness→Consideration | Rakesh’s internal justification (“cut wooden breakage + freight”) is literally already SOSP’s story, but no page answers the query Google rewards with guides | Comparison table (reuse, breakage, scrap recovery ≥30% as already claimed, moisture, freight) | **P0** | M (no owner data needed for qualitative table) | New `/guides/steel-vs-wooden-cable-drums` |
| Alwar/Rajasthan manufacturer page | Partial | Consideration/Local | Ambe’s dedicated Alwar page is the exact SERP SOSP should contest; GBP exists but site has no landing page | Location page: units, capacity (already public), dispatch, contact | P1 | S–M | New (or major `/profile` upgrade) |
| Export documentation & container-loading specifics | Missing detail | Consideration (export buyers) | “Export quality/sea-worthy” claimed repeatedly with zero specifics; Ambe/Cabrol cover this intent | Section/page: standards, packing, ports, docs — **owner-supplied only** | P1 | M + owner data | New `/products/export-drums` section |
| Refurbishment/returnable process (inspection → reconditioning → return logistics) | Partial (2 FAQ lines) | Consideration/Retention | Sunita/Rakesh reuse loop; Ambe has a dedicated service page | Process steps + photos on refurbished spoke | P1 | S–M | New spoke (exists as H2) |
| Maintenance & reuse guidance (handling, storage, inspection between trips) | Missing | Retention/Info | Only global brands (Marlin/Prysmian) answer this; cheap authority play | Short guide section on refurbished spoke | P2 | S | New content, existing spoke |
| Industry/application pages (power cable, conductor, telecom) | Missing | Awareness | Competitors segment by application; SOSP copy is generic “cable industry” | Only if owner confirms served segments — sections on spokes, not pages | P2 | L | Defer — avoid thin/programmatic pages |
| Standards page (DIN/IS/ISO applicability per drum type) | Missing | Consideration | Competitors cite DIN/IS 3567; SOSP cites only its ISO *management* certs | Table per spoke — **owner-supplied, never copied** | P1 (after owner confirms) | S + owner data | New, on spokes |
| “How to choose drum size” guide | Missing | Awareness | Feeds spokes, captures informational demand, structured for answer engines | Guide with dimension-decoding diagram | P1 | M + owner data for SOSP ranges | New `/guides/…` |

---

## 4. Hub-and-Spoke Recommendation (signals justify a *light* version)

**Yes — but product-spoke scale, not a blog.** Signals: six distinct product
types already on one page; competitors (Ambe, Sarvottam, Reelcore) rank with
one page per type/intent; no blog/content engine exists to feed a classic
pillar-blog. Building 30 posts would be theatre on a site indexed 3 days ago.

- **Pillar:** `/products` (keep URL — already indexed; do not rename to
  `/steel-cable-drums`). Upgrade it into the hub: definitional answer (already
  present), product index with per-type spec *summaries* (owner-gated) + links
  to spokes, comparison-guide link, export/refurbished highlights.
- **Spokes (6):** `/products/corrugated-steel-cable-drums`, `/process-drums`,
  `/ms-tie-rods`, `/hybrid-drums`, `/export-drums`, `/refurbished-drums`.
  Each: what it is, applications SOSP already claims, photo, spec table
  *(owner-gated — ship the page with “made to your dimensions” + enquiry CTA if
  tables lag; do not ship empty tables)*, MOQ/lead-time line (already public
  facts), prefilled enquiry link (existing `?product=` pattern works).
- **Informational spokes (2, only):** wooden-vs-steel comparison; drum-size
  guide. No blog launch recommended in this phase.
- **Location page (1):** Alwar page per §3 — this is a spoke of the *company*,
  linked from footer/profile, not from every product.
- **`/cabreel`:** keep as brand-extension page; sharpen to its stated niche
  (precision, dispatch/process) so it and `/` don’t target the same primary term.

**Internal-link moves (highest-leverage, cheapest):**
1. Homepage product cards currently link only to `/contact?product=…` →
   link card title/photo to the spoke, keep an explicit “Request Quote” →
   contact. Today the homepage’s strongest internal links leak topical signal
   straight to the form.
2. `/products` section headings (H2s) → spokes; spokes → pillar + back (mandatory both ways).
3. `/faq` answers link to spokes (sizes→spec spokes, export→export spoke,
   refurbished→refurbished spoke) instead of dead-ending in accordions.
4. Comparison guide ↔ corrugated spoke cross-link; size guide ↔ every spoke
   (spec tables anchor there). Every spoke: ≥3 incoming internal links
   (pillar, homepage card, FAQ/guide) — no orphans, reachable in ≤2 clicks.
5. Preserve Rakesh’s path: homepage keeps its direct “Get a Quote” hero CTA —
   spokes are for search landing, not a tollbooth in front of the form.

**Cannibalisation guardrails:** one primary keyword per URL (table §1);
manufacturer-India terms live on `/` only; Alwar terms on the Alwar page only;
“collapsible” excluded until owner confirms capability.

---

## 5. SXO Quick Pass (seo-sxo: page-type/intent + persona scoring)

SERP page-type consensus observed: manufacturer landing pages (category terms),
dedicated product pages with spec tables (product terms), marketplace listings
(price/mm terms), comparison guides (vs terms). SOSP today offers *one* page
type (brochure sections) against all four expectations.

| Query class | SERP expects | SOSP offers | Verdict |
|---|---|---|---|
| steel cable drum manufacturer India | Manufacturer landing page | Homepage (aligned type, generic H1) | **Medium** — H1 must name category+Alwar |
| corrugated/process/hybrid/tie-rod drums | Dedicated product page + sizes | H2 section on `/products` | **High mismatch** → spokes |
| price / dimensions / “…mm” | Listing with ₹ + spec table | Nothing | **Critical** → owner-gated blocks |
| wooden vs steel | Comparison guide | Scattered claims | **High** → guide (no owner data needed) |
| cable drum Alwar | Local manufacturer page | Homepage/profile mentions + GBP | **Medium-High** → Alwar page |

**Per-persona scoring of the homepage (the de-facto landing page).**
Evidence base: personas doc — Home 76 → Contact 63, Products only 11 views;
Rakesh *skips* product pages. Therefore product-spoke SEO does **not** serve
Rakesh; the homepage must answer spec/price/trust in one screen (verified
current state: hero chips show ISO + 450–500 MT/mo + “Since 2008 · Alwar” —
trust/capacity ✓; but no drum types in H1, no size range, no MOQ, no lead
time, no price signal above the fold; product cards sit below the fold).

- **Rakesh Agarwal (primary)** — Relevance 3/5 (category unnamed in H1),
  Clarity 2/5 (no spec/lead-time/MOQ in first screen; must detour to FAQ),
  Trust 4/5 (ISO/ZED chips, capacity, “since 2008”), Action 5/5 (Get a Quote
  hero CTA; form is lighter than feared — only name/email/consent required,
  specs/qty optional per `EnquiryForm.astro`). Fix: rename H1 to include
  “Steel Cable Drum Manufacturer — Alwar”; add chips already true on-site:
  “Trial orders 1–5 drums”, “2–3 week lead time”, product-type list;
  price signal only as owner-approved policy line (“indicative rates on
  enquiry — reply within 1 business day” matches existing form promise).
  Keep brochure + quote permanently visible.
- **Sunita Verma (returning)** — serves well via `/contact` (sticky
  phone/WhatsApp); weak on repeat-spec confirmation (no spec tables to
  re-check) and certifications buried in `/profile`–`/gallery`. Fix: spec
  tables on spokes double as her vendor-file reference; one-click
  certificate link from contact.
- **Arjun Meena (mobile)** — WhatsApp path exists; product cards have real
  photos; but no MOQ/price chips on cards (facts exist in FAQ only) and he
  will bounce to IndiaMART listings that show ₹. Fix: MOQ chip on cards +
  WhatsApp deep-link per product card (existing `?product=` pattern).
- **Negative persona (visit/gallery browser)** — served by `/gallery`/
  `/profile` today; do not let gallery content dilute buyer pages. No action.

SXO gap headline: SOSP is not under-optimised, it is **under-specified** —
technically clean pages offering zero of the spec/price/comparison answers
every SERP format above rewards.

---

## 6. Prioritised Roadmap Inputs

### Quick Wins (no owner data required) — S effort each unless noted
1. Homepage H1 + hero chips: category + Alwar in H1; add existing-fact chips
   (trial 1–5 drums, 2–3-week lead time, six drum types). *(SXO Rakesh fix)*
2. Wooden-vs-steel comparison guide (qualitative, SOSP’s already-claimed
   advantages only) + links from `/products` corrugated section and FAQ.
3. Internal-link rewiring: homepage cards + `/products` H2s + FAQ answers →
   spokes/anchors; keep direct quote CTAs.
4. Ship product spokes **without** spec tables first (applications, photos,
   MOQ/lead-time, enquiry CTA) — thin-spec risk accepted temporarily, tables
   slot in when owner data lands. *(M effort)*
5. Alwar page from already-public facts (units, capacity, certs, contact).

### Strategic (owner-data-gated) — do not invent, do not copy competitors
6. **Owner supplies:** per-product dimension tables (flange/barrel/width/bore/
   load/weight/finish), applicable standards, size ranges per type — unblocks
   §1 rows #3–#7, #19 and the whole PRICE/SPEC cluster. Owner also confirms:
   EHV capability (#18), collapsible (#16), reuse-cycle wording, export
   docs/ports (#13).
7. **Owner decides price policy:** publish indicative ₹-by-size (then
   price-block schema becomes legitimate) **or** formalise quote-only with a
   stated response SLA. Either beats silence. No ₹ from this audit may be used.
8. Refurbished/returnable detail: inspection criteria, stock, return logistics,
   before/after photos. *(M)*
9. Re-run this table against 28-day GSC queries + (if procured) DataForSEO
   volumes; only then promote/demote clusters. Current `null`s must stay null
   until then.

**Deferred explicitly:** blog launch, industry/programmatic pages, collapsible/EHV
targeting, FAQPage-schema investment (rich results retired — per prior audit),
any Product/Offer price schema (only with real owner prices).

## Limitations
10 WebSearch queries, 2026-12-30, geo-personalisation unknown; WebSearch snippets
hide live PAA/AI-Overview boxes (questions above are labelled inferred).
Competitor figures are snippet-claimed, unverified, and shown for format-gap
evidence only. No volume/difficulty/position data exists (null by design).
GSC query evidence unavailable at this volume — revalidate at 28 days.
