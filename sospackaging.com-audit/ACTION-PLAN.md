# Action Plan — sospackaging.com (2026-12-30)

From FULL-AUDIT-REPORT.md. Quick Wins need no owner data. Strategic items are
gated on owner-supplied facts (marked ⛔ OWNER). Every action carries its
falsification check so we know if it failed.

## Quick Wins (no owner wait)

| # | Action | Surface | Effort | Unblocks | Verify / falsify | Leading indicator |
|---|---|---|---|---|---|---|
| Q1 | Demote OfferCatalog→ItemList; numeric geo (GBP coords 27.5077835, 76.6953069); hours → Mon–Sat 09:00–17:00; `dayOfWeek` IRIs; `sameAs` += GBP place URL; `alternateName: SOSP` (all in `Layout.astro` graph) | Schema | S | Clears the only ❌; correct entity facts for GEO | Rich Results Test = 0 errors; GSC Product-snippets validation passes on recrawl | GSC error count → 0 within ~7–14 days |
| Q2 | Trailing-slash normalization: `trailingSlash: 'never'` + sitemap serialize strip; rebuild; confirm all 10 `<loc>` == canonicals; optional 308 slash→no-slash in vercel.json | Technical | S | Single canonical signal; ends duplicate crawl | curl: `/products/` 308s or matches canonical; sitemap diff clean | GSC Pages: no "Alternate page with proper canonical" growth |
| Q3 | 404: Layout `robots` prop → `noindex` on 404, drop its canonical; delete dead `public/_headers` | Technical | S | Honest 404 signals; one CSP source of truth | Live 404 has noindex, no canonical; build green | GSC Pages exclusions show 404 excluded-by-design |
| Q4 | Mobile LCP: preload homepage hero (828w, imagesrcset 100vw); subpage heroes get 828w srcset + `fetchpriority=high` + dims | Performance | S–M | Mobile LCP 3.3s → <2.5s lab | Lighthouse mobile re-run LCP < 2.5s; desktop unchanged | Lab LCP trend across deploys |
| Q5 | Internal-link pass: in-body links on Profile/Clients/Gallery/FAQ/Cabreel; descriptive CTA anchors ("Get a quote — Process Drums"); Home cards→`/products#<id>`, About→`/profile`, cert strip→`/gallery`; contact-info order first on mobile + visible hours + cert links | Content/SXO | M | Rakesh/Sunita task completion; link equity to spokes | Corpus `<main>` href audit: 0 dead-end pages; mobile contact order screenshot | GSC Pages: deeper pages gain impressions |
| Q6 | FAQ completion from existing facts: quote turnaround (1 business day), scrap/reuse figures (after Q8), linkified mailto/tel, sizes RFQ checklist; `<h2>` inside `<summary>` + question IDs | Content/GEO | S | Buyer-blocker answers; deep-linkable questions | FAQ answers visible; heading outline H1→H2×12 in raw HTML | FAQ page impressions/CTR in GSC 28-day |
| Q7 | llms.txt completeness: add `/terms`, `/privacy`, Unit-2 address, last-updated line; correct "specifications" wording | GEO | S | Accurate AI-agent site summary | llms.txt links all 200; wording matches published copy | — (hygiene) |
| Q8 | Claim consistency: pick ONE scrap figure + reuse wording (owner confirms number — content fix is ours) | Content/GEO | S (⛔ figure) | Single citable fact across ticker/schema/pages/llms.txt | Grep: single figure everywhere | — |
| Q9 | Title/H1 rewrites (Products/Profile/Clients/Gallery with entity+location); dedupe Export paragraph; sub-page metas aligned to ISO trio + ZED | On-page | S | Intent match for product/location queries | Titles/H1s contain primary keyword per page | GSC queries for non-brand terms appear |
| Q10 | Home entity-definition sentence (reuse verified llms.txt wording) | GEO | S | Citability of homepage by answer engines | Sentence live in hero paragraph | AI Referrers / GSC AI-features report (Open report link in Performance) |
| Q11 | Owner GBP/Bing (no code): https website URL on both listings, Bing Places claim, Pune-listing ownership check, review velocity + responses cadence | Local | S (owner) | Local pack + ChatGPT/Copilot local answers | GBP dashboard shows https; Bing Places claimed | GBP search impressions (GBP Insights) |

## Strategic investments (owner-gated ⛔)

| # | Action | Surface | Effort | Depends on | Verify / falsify | Leading indicator |
|---|---|---|---|---|---|---|
| S1 | Per-product spec tables (flange Ø, barrel Ø, width, bore, load, weight, finish) published on `/products` sections now, spokes later | Content | M + ⛔ | Owner supplies dimension data | Tables live; FAQ sizes answer cites them | GSC impressions for dimension queries ("drum sizes", "flange diameter") |
| S2 | Price policy: indicative ranges by size **or** explicit quote-only + response SLA — owner’s choice, never invented numbers | Content/Schema | S + ⛔ | Owner decision + figures | If prices: Product+Offer schema validates with real prices; snippets eligible | Product-snippets report flips to valid items |
| S3 | Product spokes ×6 (`/products/<slug>`) built from existing copy + S1 tables; `/products` becomes hub with index links | Architecture | L + ⛔(S1) | S1 (ship spokes with "made to your dimensions" CTA if tables lag — never empty tables) | Each spoke indexed; per-type queries gain impressions | Impressions split across spokes in GSC Pages |
| S4 | Wooden-vs-steel comparison guide + drum-size guide (qualitative parts need no owner data except SOSP ranges) | Content | M | S1 for size ranges | Guides indexed; linked from hub + FAQ | Informational query impressions |
| S5 | Alwar location page (or major `/profile` upgrade): units, capacity, dispatch — unique content, no doorway swap-test risk | Local | M | Owner confirms dispatch radius/detail | Page indexed; "cable drum manufacturer Alwar" SERP presence | Local pack/GBP cross-traffic |
| S6 | Certificate evidence: PDFs + numbers/expiry on Profile cert table; captioned award tiles (name/issuer/year) on Gallery | Trust | M + ⛔ | Owner supplies cert files | Sunita task completable: certs downloadable | — (trust/qualitative) |
| S7 | Testimonials with permission (1–2 quotes on Clients) + leadership names/photos/bios on Profile | Trust | S + ⛔ | Client permissions, names/photos | Quotes live with names/companies | — |
| S8 | VideoObject schema + poster frames for gallery MP4s (record real upload dates first) | Schema/Video | M | Owner upload dates; poster generation | GSC Videos report reclassifies; Rich Results Test valid | Video tab impressions (GSC Videos) |
| S9 | Content-Signal policy decision (allow/disallow AI training use) → robots.txt/header encoding | Agentic | S (decision) | Owner policy call | Signal present per decision; crawlers honor per spec | — (policy compliance) |
| S10 | IndexNow + Bing Webmaster setup (free; speeds Bing/Copilot pickup) | Technical | S | Owner Bing account | Key file live; submissions accepted | Bing visibility in GSC/BWT |

## Recheck cadence
- **7–14 days:** GSC Product-snippets validation outcome (Q1), Pages indexed count, first non-brand queries.
- **28 days:** full re-run of Queries/Pages/Countries + Lighthouse mobile; compare vs this baseline (`raw/` corpus + `baseline.json`).
- **Falsification rule:** if Q1–Q6 ship and 28-day impressions/CTR don’t move, the constraint is authority/links (backlinks Tier-0 said INSUFFICIENT DATA — escalate to Bing Webmaster free data or DataForSEO trial) rather than on-page fixes.
