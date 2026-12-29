# Local SEO + Backlinks (Tier-0) — sospackaging.com

**Date:** 2026-12-30 · **Scope:** Read-only. **Tier used: Tier-0 free only** — websearch, direct webfetch, repo read, Common Crawl Index API (`index.commoncrawl.org`). No DataForSEO, no Bing Webmaster API, no GBP/Bing Places account access. Per `seo-backlinks` skill: with Tier-0 only, backlink health is **INSUFFICIENT DATA — Not Assessed** (no numeric score, no DR/UR/anchor/follow metrics invented).

Business type: **Brick-and-mortar / hybrid manufacturer** — physical HQ at F-596 Alwar, 4 units claimed on-site (3 Alwar, 1 Reengus), also serves India-wide (`areaServed: IN` in schema). Vertical: manufacturing (no restaurant/legal/etc. subtype applies; generic `LocalBusiness` path).

Established GBP facts below are taken as given (parent workstream) and cross-checked cheaply where noted; everything else is labelled with its source.

---

## 1. Local dimension scores

| # | Dimension (skill weight) | Score | One-line basis |
|---|---|---|---|
| 1 | GBP signals (25%) | **Partial** | Both listings exist with strong ratings; website recorded as `http://`, no Tier-0 evidence of posts/photos/secondary categories/owner responses |
| 2 | Reviews & reputation (20%) | **Partial** | 4.9★/15 (Alwar) + 5.0★/9 (Reengus) clears the >10-review / 4.5★ thresholds per listing, but recency, velocity and responses are unverifiable at Tier-0; low absolute volume |
| 3 | Local on-page SEO (20%) | **Partial** | City in title, NAP/tel:/Maps embed present; H1 has no city, no crawlable per-location pages for Reengus or the other Alwar units |
| 4 | NAP consistency & citations (15%) | **Partial** | Core Alwar NAP consistent across GBP/site/schema/IndiaMART/LinkedIn/Infobel; **geo + hours in schema contradict GBP**; TradeIndia/D&B/Bing Places not detected; Reengus barely cited |
| 5 | Local schema markup (10%) | **Partial** | Valid-looking `LocalBusiness` present with address/phone/awards/catalog; geo, hours wrong vs GBP, only 1 of 4 units modelled, no `aggregateRating` |
| 6 | Local link & authority (10%) | **Low** | Certifications/awards claimed on-site are trust signals, not links; no chamber, BBB-equivalent, press or "best of" signal found at Tier-0 |

### 1. GBP signals — Partial
- Alwar GBP exists: "Shree om sai packaging", F-596 M.I.A. Extension, Alwar 301030, +91 144 2881561, category **Manufacturer**, 4.9★/15 reviews, Mon–Sat 09:00–17:00, Sun closed, website `http://sospackaging.com/`, coords 27.5077835, 76.6953069, place_id `ChIJGYi7rA6RcjkREJYyp0cxes4` (established facts).
- Reengus GBP exists: 63,64 Khatushyam Industrial Area G-62, Reengus 332404, 5.0★/9 reviews, +91 93510 47962, http website (established facts).
- Manufacturer is the right primary-category family for a steel-drum maker; the single most important local-pack factor per the skill's sources. **Not verifiable at Tier-0:** secondary categories, photos/video, posts, Q&A, owner review responses, Insights. Owner must check inside GBP Manager.
- On-site GBP integration is a name-query Maps embed (`google.com/maps?q=Shree+Om+Sai+Packaging+Alwar&output=embed` in `src/components/Footer.astro:48` and `src/pages/contact.astro:24`), not a place_id embed — weaker entity linkage than the profile itself provides.
- GBP website URL is `http://` while the site is `https://www.sospackaging.com` — hygiene mismatch (owner fix, §4).

### 2. Reviews & reputation — Partial
- Rating + count per listing exceed skill thresholds (10+, 4.5+). Combined 24 Google reviews across two listings — small absolute base for a 2008-established, 4-unit manufacturer.
- No `aggregateRating` found in `src/` (grep) — so stars do not travel with the site's schema. Recency/velocity/responses: **unknown at Tier-0** (no GBP access). Do not read "4.9★" as "healthy velocity".
- Third-party presence: JustDial listing exists (below) but its rating could not be fetched (403) — unverified. No review-gating evidence either way.

### 3. Local on-page — Partial
- **Good:** homepage title includes Alwar ("Shree Om Sai Packaging | Steel Cable Drum Manufacturer in Alwar" — search result); NAP visible on home (`src/pages/index.astro:295,313`), contact (`src/pages/contact.astro:55,78`) and footer, with `tel:` links; Maps embed in footer + contact; units stated on `/profile` and `/faq` ("3 in Alwar, 1 in Reengus").
- **Gaps:** homepage H1 is "Sustainable Steel Packaging Solutions" — no city/service. No dedicated crawlable location pages (e.g. Reengus) found; Reengus appears as a sentence, not a page — for a 4-unit business that sells the multi-location structure short. No location-page doorway risk because there are no location pages to be thin.

### 4. NAP consistency — Partial (see table in §2)

### 5. Local schema — Partial
- `src/layouts/Layout.astro:105-158`: `LocalBusiness` with `@id …/#localbusiness`, `parentOrganization`, PostalAddress (F-596, M.I.A. Extension, Alwar, Rajasthan 301030, IN), `telephone +91-144-2881561`, email, image, `areaServed: IN`, award list (ZED Gold, ISO 9001/14001/45001, MSME, State Safety Awards), `hasOfferCatalog` (6 products). Org block (`:56-95`) carries a **second** Alwar address (Plot B-65(A), M.I.A.) and `sameAs` → LinkedIn + IndiaMART (both confirmed real, §3).
- **Wrong vs GBP (already flagged by parent; included here, not re-derived):** geo `27.5663, 76.6081` (also only 4 decimal places; skill minimum 5) vs GBP 27.5077835, 76.6953069; hours Mon–Fri 09:00–18:00 + Sat 09:00–13:00 vs GBP Mon–Sat 09:00–17:00, Sun closed (`Layout.astro:122-134`).
- Only one `LocalBusiness` node for the HQ despite 4 claimed units and 2 GBP listings; Reengus has no schema. Generic type is acceptable for manufacturing (no fitting subtype in the skill's list).

### 6. Local link & authority — Low
- On-site authority claims: ZED Gold, TÜV ISO certs, MSME recognition, Rajasthan State Safety Awards 2022–2024 (schema `award[]`, `/gallery`). These support E-E-A-T but are not inbound local links.
- Tier-0 searches found **no** chamber-of-commerce membership/listing, BBB-type accreditation, local press, or "best of [city]" placement for this business. Client names (Havells, KEI, Universal Cables, Finolex — `/faq`, `/clients`) are claims on the client's own site, not verified inbound endorsements/links.
- A DialMeNow testimonial video exists on YouTube (mention, §3) — the closest thing to earned local media found.

---

## 2. NAP consistency table

| Field | GBP (established) | Site visible (HTML) | Site schema (`Layout.astro`) | External citations found | Verdict |
|---|---|---|---|---|---|
| Name | Shree om sai packaging | Shree Om Sai Packaging | Shree Om Sai Packaging | Same everywhere (case variants only) | ✅ Consistent |
| Street | F-596 M.I.A. Extension | Plot No. F-596, M.I.A. Extension (`contact.astro:55`, `index.astro:295`) | Plot No. F-596, M.I.A. Extension (`:116`); Org adds Plot B-65(A) (`:77`) | IndiaMART/LinkedIn/Infobel/LEI align on F-596 ("M I AREA" / "MIA" variants) | ✅ Core consistent; ⚠️ B-65(A) second unit is schema-only, no GBP/citation corroboration found |
| City / PIN | Alwar, 301030 | Alwar – 301030, Rajasthan | Alwar, Rajasthan 301030 IN | Aligned | ✅ Consistent |
| Phone | +91 144 2881561 | 0144-2881561, `tel:` links | +91-144-2881561 | IndiaMART shows mobile +91 80438 21432 (virtual); old directories show same landline | ✅ Same number, formatting variants only |
| Website | `http://sospackaging.com/` | `https://www.sospackaging.com` | `https://www.sospackaging.com` | LinkedIn company: `http://sospackaging.com` | ⚠️ GBP + LinkedIn still http |
| Geo | 27.5077835, 76.6953069 | — (Maps embed by name query) | **27.5663, 76.6081** (4 dp) | — | ❌ **Mismatch — fix schema to GBP coords** |
| Hours | Mon–Sat 09:00–17:00, Sun closed | Not stated visibly in checked pages | **Mon–Fri 09–18, Sat 09–13** (`:127-134`) | — | ❌ **Mismatch — fix schema to GBP hours** |
| Reengus unit | G-62 Khatushyam Ind. Area, 332404; +91 93510 47962; 5.0★/9 | Mentioned as "1 unit in Reengus" (`/profile`, `/faq`); no address/phone on site found | Not modelled | Tier-0 searches for Reengus return Alwar results, not the Reengus listing's citations | ⚠️ GBP exists, site + citations essentially silent |

**Trap — same-name different businesses (do not merge):** Pune entity at Gat 1491 A, Urawade/Pirangut, Taluka Mulshi 412115, GSTIN `27AUYPM3102F1ZJ`, corrugated boxes, website shown as `shreeomsaipackaging.com` ([GST record via iadv.io](https://gst.iadv.io/SHREE-OM-SAI-PACKAGING-27AUYPM3102F1ZJ/), [Maharashtra Directory](https://maharashtradirectory.com/companyinfo/shree-om-sai-packaging-pune-160671.html), [Facebook](https://www.facebook.com/shreeomsaipackaging/)). Also: a Nashik "Shree Om Sai Packaging" on IndiaMART. Different GSTIN/state/products from the Alwar firm (GSTIN 08ABNFS1928F1ZY, Rajasthan) — owner must confirm unrelated vs. own satellite, then disambiguate or reclaim accordingly. The **third GBP listing** noted in facts (Pune/Urawade/Mulshi) matches this Pune entity's geography.

---

## 3. Citations & backlink sources found (Tier-0)

"Found" = surfaced by websearch and URL-verified in results. **Mention ≠ verified hyperlink**: follow/nofollow and even link existence were not fetched for JS-heavy profiles (LinkedIn/Facebook = `unverifiable_js` in skill terms). No referring-domain counts, anchors, DR/UR or spam scores exist at this tier.

| # | Source | URL | Type / evidence |
|---|---|---|---|
| 1 | IndiaMART (seller 1991359 per parent) | https://www.indiamart.com/shree-om-sai-packaging/ | Profile/citation; "Manufacturer of Mild Steel Bobbins, Mild Steel Drum…" Alwar; GST 08ABNFS1928F1ZY in snippet. Already in schema `sameAs`. |
| 2 | LinkedIn company | https://linkedin.com/company/shree-om-sai-packaging | Company page; website shown as `http://sospackaging.com`, industry shown as "Mining" (wrong), 3 followers. Likely links to site. |
| 3 | LinkedIn owner profile | https://in.linkedin.com/in/amit-shyamsukha-8891355a | Employment at F-596 M.I.A. Extn address. Person citation. |
| 4 | JustDial | https://www.justdial.com/Alwar/Shree-Om-SAI-Packaging/9999PX144-X144-090714101444-N9K5DC_BZDET | Listing exists; snippet titles it "Shree Packaging — Corrugated Box Manufacturers" (category mismatch risk). Direct fetch = 403, NAP/rating unverified. |
| 5 | Infobel India | https://search.infobelpro.com/india/en/businessdetails/IN/01024846909 | Directory citing F-596 MIA Ext 301030; India mirror snippet shows a "HOME \| SOS PACKAGING" link to `https://www.sospackaging.com/` — apparent homepage link. |
| 6 | DialMeNow | https://dialmenow.in/Alwar/Mia/Shree-Om-Sai-Packaging-contact-details/179590 | Local directory, F-596 MIA Alwar 301030. |
| 7 | Facebook (Alwar) | https://www.facebook.com/profile.php?id=100067479902996 | Page exists, 1 follower; no website evidence in snippet. JS profile — link status unverifiable. |
| 8 | YouTube (DialMeNow testimonial) | https://www.youtube.com/watch?v=xPPW8lr-NKg | Earned mention ("Testimonial by Mr. Amit Shyamsukha — Shree Om Sai Packaging, Alwar"). |
| 9 | StarLeads directory | https://starleads.in/data/business-directory-in-alwar/ | Scraped directory listing `www.sospackaging.com` + masked phones. Low trust/value. |
| 10 | GST aggregators | https://trustora.one/gst/08ABNFS1928F1ZY/shree-om-sai-packaging · https://figmentglobal.com/gst-number-search/gstin/08ABNFS1928F1ZY-shree-om-sai-packaging | Auto-generated from GSTIN; F-596 principal place. Entity corroboration, negligible link value. |
| 11 | LEI aggregators | https://lei.report/LEI/64886LTR294TK461OP83 (+ opencorpdata / register-lei.in mirrors) | Legal-entity record, F-596 Alwar address. Auto-generated. |

**Searched, not found (Tier-0 negative ≠ proof of absence):**
- **TradeIndia** — no exact Alwar steel-drum listing; results were other similarly-named firms (e.g. Pune `OM SAI PACKAGING`, melamine "Om Shree Packaging" Bhiwadi). Claim/create opportunity (§4).
- **Dun & Bradstreet** — no exact "Shree Om Sai Packaging" profile surfaced; near-name matches only. Owner to check D&B India directly.
- **Bing Places / Bing Maps** — `site:bing.com/maps` search returned no relevant listing; direct Bing Maps query fetch returned no parseable business result. Treat as **not detected**, likely unclaimed — owner to verify/claim (§4). This matters disproportionately: Bing feeds ChatGPT/Copilot/Alexa local answers (skill §AI impact).
- **Chamber of commerce / industry association** — no membership signal found via websearch (queries included chamber, FICCI, MSME association).

### Common Crawl attempt (honest result)
- `https://index.commoncrawl.org/collinfo.json` **succeeded** via webfetch (latest collection CC-MAIN-2026-51, Dec 2026).
- Domain CDX queries **timed out**: webfetch on `CC-MAIN-2026-47-index?url=sospackaging.com/*` and `CC-MAIN-2026-30-index?url=www.sospackaging.com/*`; curl (25 s) on `CC-MAIN-2025-47` exited 28 (timeout). No crawl records retrieved.
- Even a successful CDX response would only show CC's own crawls *of* sospackaging.com, not the inbound referring graph; the skill's `commoncrawl_graph.py` path needs the downloadable graph datasets, not run here.
- **Therefore: backlink profile = Not Assessed.** Referring-domain count, anchor distribution, follow ratio, toxic ratio, velocity, top linked pages, competitor gap: all **INSUFFICIENT DATA (0/7 factors scored)**. The 11 sources above are *discoverable mentions*, a floor not a total. Upgrade path: Bing Webmaster free signup (registered-property links) or DataForSEO.

---

## 4. Prioritized actions

### Owner actions — GBP Manager / Bing Places / directories (no code)

**Critical**
1. **GBP website URL:** change `http://` → `https://www.sospackaging.com/` on both Alwar and Reengus listings. Confirm hours (Mon–Sat 09:00–17:00, Sun closed) are factory-real; if not, fix GBP first, then align schema (§code #1).
2. **Claim/verify Bing Places** for Alwar + Reengus (import from GBP, then correct website to https and NAP). No Tier-0 evidence it exists; Bing powers ChatGPT/Copilot local answers.
3. **Resolve the Pune listing/entity:** confirm whether Urawade/Mulshi (GSTIN 27AUYPM3102F1ZJ) is unrelated. If unrelated, leave/protect name separation and do not claim it as a location; if it is yours, add it to the site deliberately. Same check for the Nashik IndiaMART namesake.
4. **GBP completeness pass (both listings):** primary category Manufacturer ✓; add/verify secondary categories (steel drum / packaging manufacturer family), upload factory/product photos, start posts, reply to every review. None of this is visible at Tier-0 — owner-only check.

**High**
5. **JustDial:** correct the "Corrugated Box Manufacturers" categorisation to steel cable drums; verify NAP + website https.
6. **Create/claim TradeIndia** listing (steel cable drums, Alwar) — currently absent; check D&B India profile existence directly.
7. **Reengus parity:** ensure its GBP has correct phone (+91 93510 47962 per facts), photos, hours; give it the same review cadence as Alwar.
8. **Review velocity:** steady cadence on both GBPs (aim: no >2–3 week gaps; never gate/pre-screen — prohibited). Current 15★/9★ base is thin for the firm's size/age.

**Medium**
9. LinkedIn company: fix website to https and industry from "Mining" to manufacturing; IndiaMART: confirm website URL/phone are the https site + 0144-2881561 prominently.
10. Apple Maps listing: claim/verify (Tier-0 cannot see it; standard completeness item per skill).
11. Chamber/association: join Alwar district industry chamber / relevant cable-industry body and get the member listing — the single easiest credible local-authority link available to this firm.

**Low**
12. Ignore auto-scraped StarLeads/LEI/GST-aggregator listings (no action value); only correct if they display wrong phone/address.

### Code fixes — site schema only (for the parent/dev workstream; NOT done here)

**Critical**
1. `Layout.astro:122-134`: set `geo` to GBP **27.5077835, 76.6953069**; set `openingHoursSpecification` to Mon–Sat 09:00–17:00 to match GBP (after owner confirms #1 above). Also fixes the <5-decimal-place geo.

**High**
2. Add a Reengus `LocalBusiness` node (own `@id`, `branchOf` the Organization) + a crawlable Reengus location page using the GBP address/phone; decide with owner whether Org's B-65(A) second Alwar address is a real second unit deserving its own node/page or should be dropped from schema.
3. Consider `aggregateRating` only with genuine, eligible first-party review data — do **not** copy GBP stars into schema (Google treats business-controlled reviews as ineligible for star rich results; see skill jurisdiction/eligibility note).

**Medium**
4. Extend `sameAs` with verified profiles only (e.g. the Alwar Facebook page once confirmed as the firm's) — never the Pune namesake.
5. Local links programme (content/outreach, not schema): pursue cable-industry publications, ZED/MSME directory entries, and permission-based client/partner links targeting "best of"/supplier-list placements — the reviews-and-citations tier above is currently carrying all local trust alone.

---

## 5. Limitations

- No GBP Manager/Bing Places/DataForSEO/Bing Webmaster access: photos, posts, secondary categories, review recency/responses, Insights, geo-grid and local-pack positions **not assessed**.
- Common Crawl CDX timed out (above); no domain-graph PageRank obtained. Backlink counts/anchors/follow/toxic/velocity: **Not Assessed** by design at Tier-0.
- "Not found" for TradeIndia/D&B/Bing/chamber means *no exact match surfaced by websearch*, not proof none exists behind logins/JS.
- JustDial page returned 403 — its NAP/rating/category beyond the search snippet are unverified.
- Pune/Nashik entity relationship is an **owner-verification item**; GSTIN/address/product differences suggest distinct firms, but this audit cannot prove it.
