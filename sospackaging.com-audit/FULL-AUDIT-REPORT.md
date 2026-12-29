# Full SEO Audit — sospackaging.com (2026-12-30)

Method: claude-seo skill suite (installed into OpenCode; bundled Python scripts not ported — corpus, Lighthouse, and live checks run with equivalent tooling). Corpus: 8 pages + robots.txt, llms.txt, sitemap-index in `raw/`. Lighthouse lab (2026-12-29): Desktop 99/100/100/100, Mobile 91/100/100/100 (LCP 3.3s). GSC context: indexed from 27/12/2026, ~28 impressions/day by day 2, most queries anonymized at this volume. Workstream detail: `findings/technical.md`, `findings/content.md`, `findings/schema-geo-agentic.md`, `findings/local-backlinks.md`, `findings/cluster-plan.md`.

**No Critical indexing blockers.** The site is crawlable, SSR-complete, HTTPS/HSTS-clean, sitemap-accurate (10/10 pages), and already earning first-page impressions. The ceiling today is content depth (no specs/prices), one schema error, and trailing-slash duplication.

## Health score: ~73/100 (heuristic estimates per category)

| Category | Weight | Score | Basis |
|---|---:|---:|---|
| Technical SEO | 22% | 82 | All pass except trailing-slash dup (High), inner-page LCP, dead `_headers` |
| Content Quality | 23% | 54 | Agent-scored per page (Contact 66 → Cabreel 32) |
| On-Page SEO | 20% | 76 | Metas/titles mostly complete; generic H1s on 4 pages, FAQ questions outside heading hierarchy |
| Schema | 10% | 68 | 9/9 blocks valid; 1 ❌ (OfferCatalog), geo/hours value+type mismatches |
| Performance (CWV) | 10% | 93 | Lab: desktop 99, mobile 91; mobile LCP 3.3s is the drag; field data unavailable (new domain) |
| AI Search Readiness (GEO) | 10% | 74 | llms.txt + AI-crawler access + entity graph live; home lacks entity-definition sentence, llms.txt gaps |
| Images | 5% | 72 | Alt coverage strong, responsive variants on key images; some oversized originals, no image sitemap entries |

## Critical

- **C1 — No specifications or prices anywhere** (Content). Rakesh's primary task (forward spec+rate internally) cannot be completed on-site; FAQ deflects sizes to "contact us". **Owner-data-gated** for numbers; interim fixable now: RFQ checklist (flange Ø, barrel width, cable OD/weight, qty) on Products + FAQ. Evidence: `products.astro:44-155`, `faq.astro:19-20`.

## High

- **H1 — Trailing-slash duplication + sitemap/canonical conflict** (Technical). `/products/` and `/products` both 200; sitemap lists slash forms, canonicals/links are no-slash (9/10 URLs). Fix: `trailingSlash: 'never'` + sitemap serialize, verify every `<loc>` == canonical; optional 308 slash→no-slash redirects.
- **H2 — OfferCatalog schema error** (Schema). 6 `Offer` nodes with no price (`Layout.astro:146-157`) → GSC Product-snippets error (30 items). Fix: demote to `ItemList`/`ListItem`/`Thing`. Never fabricate prices/reviews/ratings. In the same edit: numeric geo aligned to GBP (27.5077835, 76.6953069), hours to GBP Mon–Sat 09:00–17:00, `dayOfWeek` as schema IRIs, `sameAs` += GBP place URL, `alternateName: "SOSP"`.
- **H3 — Six product intents on one anchorless URL** (Content/Cluster). No per-product pages or section IDs; homepage cards bypass `/products` entirely. Fix now: stable IDs + jump-nav + home card links to anchors. Strategic: 6 product spokes once spec data exists (Ambe/Sarvottam already rank this way).
- **H4 — Five link dead ends** (Content). Profile/Clients/Gallery/FAQ/Cabreel have zero in-body internal links; repeated generic "Request Quote"/"Enquire Now" anchors (×12). Fix: contextual in-body links + descriptive anchors ("Get a quote — Process Drums").
- **H5 — FAQ misses buyer blockers** (Content): price basis, delivery/freight, scrap-recovery quantification, reuse cycles, quote turnaround (1 business day — already on the form, absent from FAQ); sizes answer evasive. Fixable from existing site facts except price/delivery detail (owner).
- **H6 — Contact page buries Sunita's task on mobile** (Content/SXO): form is `order-1`, phone/address `order-2` on mobile (`contact.astro:42,90`); business hours exist only in schema, nowhere visible; no WhatsApp number in body text; no cert/profile links.
- **H7 — Cabreel orphaned + intent-ambiguous** (Content): absent from nav/footer, ~168 words, no products/certs/capacity/CTA, Gmail address, duplicate H1/H2. Fix structure now; facts owner-gated.

## Medium

- Mobile LCP 3.3s lab fail: no hero preload anywhere; inner-page heroes serve full-size images without responsive variants/fetchpriority (Technical M1/M2). Fix: preload homepage hero (828w), responsive variants + `fetchpriority=high` on subpage heroes.
- CSP is meta-only; `public/_headers` is dead, divergent config on Vercel (Technical M3). Fix: delete `_headers`, decide header-CSP migration deliberately (keep meta until then).
- 404 ships `index, follow` + self-canonical `/404` (Technical M4). Fix: Layout `robots` prop → `noindex` on 404, drop its canonical.
- Clients page is logos-only proof (38/100): no testimonial/caption/permission context; fix captions when permitted, CTA now.
- Certifications lack numbers/dates/copies site-wide; ISO 14001/45001 issuer unstated on Profile cards; awards uncaptioned on Gallery (Content C3/M6 — owner supplies PDFs/numbers; captions fixable now).
- Leadership/team credibility absent: unnamed team photos, managing partner named only off-Profile (Content M4).
- Claim inconsistency: scrap recovery "30%" vs "30–35%" across ticker/schema/pages/llms.txt (Content M5, GEO G1) — owner confirms one figure, then align everywhere. Reuse-cycle wording likewise ("more than one time" vs "up to 3 times").
- Home entity definition missing (GEO G2): add one sentence naming SOSP as Alwar manufacturer in hero copy (reuse verified llms.txt wording).
- FAQ questions outside heading hierarchy — headings cannot be deep-linked (GEO G3, Content L4). Fix: `<h2>` inside `<summary>` + question IDs.
- Generic H1s/titles (Products/Profile/Clients/Gallery) and sub-page metas understating certs (Content M1/L5).
- Duplicate Export paragraph verbatim ×2 on Products (Content M2).
- Local: schema geo/hours contradict GBP (see H2 fix list); Reengus unit has GBP (5.0★/9) but no site/schema presence; GBP website URL is `http://` (owner fix); no Bing Places detected (owner claim — feeds ChatGPT/Copilot local answers).

## Low

- Sitemap: no `<lastmod>` (emit real dates only), no image entries, no IndexNow key.
- `lang="en"` vs en-IN signals — cosmetic `en-IN`. Favicon `type="image/jpeg"` points at a `.webp`.
- robots.txt AI list: Claude-SearchBot/Bytespider/CCBot/Applebot-Extended unnamed (allowed via `*` today).
- llms.txt: missing live `/terms` + `/privacy`, second-unit address, last-updated line (GEO G5).
- Unsubstantiated superlatives ("world's largest ELECRAMA", "first choice", "zero waste") — verify-and-cite or soften.
- Base64 inline header logo bloats every HTML page (~30KB): deliberate tradeoff for logo reliability on slow connections; revisit only if LCP work in this plan doesn’t move the needle.
- FAQPage schema: valid but Google retired FAQ rich results 2026-05-07 — keep at Info, do not convert to QAPage (not user Q&A).
- Agentic: no Content-Signal (owner decision), no WebMCP/discovery files (all correctly 404, Info), Lighthouse agentic fraction not measured in supplied JSONs.

## Skipped / not assessed

- **Extensions not installed** (no credentials): DataForSEO (live volumes/backlinks/GBP API), Firecrawl, PostHog, Matomo, Bing Webmaster/IndexNow, Shopify, image-gen (Gemini), Unlighthouse. Keyword volumes/difficulty are therefore `null` everywhere — never estimated.
- **Backlinks: INSUFFICIENT DATA** — Common Crawl index reachable but domain queries timed out; 11 discoverable mentions listed (IndiaMART, LinkedIn ×2, JustDial, Infobel, DialMeNow, Facebook, YouTube testimonial, StarLeads, GST/LEI aggregators). Zero DR/UR/anchor metrics invented. Upgrade path: Bing Webmaster free signup or DataForSEO.
- **Field CWV:** no CrUX data yet (domain indexed 2026-12-27); lab only.
- **GBP manager-only checks:** posts, photos, secondary categories, review velocity/responses — owner to verify in GBP Manager. Pune/Urawade listing (different GSTIN `27AUYPM…`, box products) is a namesake entity per GST records — owner must confirm unrelated vs own satellite before any claim/merge.
- **Google APIs** (GSC/GA4/CrUX scripts): not ported; GSC figures above are from owner-shared screenshots (28 impressions/day-2, queries mostly anonymized).

## Owner-data blockers (supply once, unblocks the strategic tier)
Per-product dimension/load/weight tables · indicative price basis or ranges · certificate PDFs + numbers/expiry (ISO×3, ZED) · GST/Udyam numbers · Reengus + Unit-3 addresses · leadership names/photos/bios · client testimonial permissions · Cabreel cert status + corporate email · scrap-recovery canonical figure (30% vs 30–35%) · Pune listing ownership · Content-Signal policy decision.
