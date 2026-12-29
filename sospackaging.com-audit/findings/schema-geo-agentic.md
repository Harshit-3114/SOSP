# Schema, GEO & Agentic Readiness — https://www.sospackaging.com

Read-only audit. No site source edited. Date checked for live fetches: 2026-12-30.

## Method / coverage

- Corpus: `sospackaging.com-audit/raw/` — 8 HTML pages (home, products, profile, contact, gallery, faq, clients, cabreel), `robots.txt`, `llms.txt`, `sitemap-index.xml`, Lighthouse mobile/desktop JSON (home only). `raw/robots.txt` and `raw/llms.txt` are byte-identical to `public/robots.txt` / `public/llms.txt`.
- Every JSON-LD block extracted and JSON-parsed: **9 blocks total** = 1 global `@graph` block on each of the 8 pages + 1 `FAQPage` block on `/faq`. No Microdata (`itemscope`=0) or RDFa (`typeof=`=0) anywhere in the corpus — JSON-LD only, which is Google's preference. No crawler-gating evidence (all pages returned 200 with full content to a normal fetch), so nothing is reported as "missing but possibly crawler-only."
- Source of truth checked: `src/layouts/Layout.astro:52-160` (global graph), `src/pages/faq.astro:96-104` (FAQ), `public/robots.txt`, `public/llms.txt`, `public/_headers`.
- Guidance: repo-local copies of `seo-schema`, `seo-geo`, `seo-agentic` skills. Wording on FAQ retirement below follows `seo-schema` SKILL.md:139 exactly. Geo/agentic findings are framed as SEO/accessibility fundamentals; no ranking or citation gain is promised for any item.
- Not tested in this pass: Lighthouse Agentic Browsing fraction (supplied Lighthouse 13.9.1 JSONs contain only performance/accessibility/best-practices/seo categories, no agentic audits), WAF user-agent matrix, screen-reader run. Marked "not tested" where relevant.

## 1. Schema validation

### Validation table

| Schema | Type | Status | Issues |
|---|---|---|---|
| Global `@graph` container (all 8 pages) | — (container) | ✅ | Valid JSON on every page; single `@context: https://schema.org`. Container rightly has no `@type`; entries inherit the context — not a defect. |
| Organization (`Layout.astro:56-94`) | Organization | ⚠️ | Required-ish name/url/logo present; logo is `ImageObject` with URL only (width/height/caption are recommended, not required). `foundingDate: "2008"` is year-only — acceptable as a Date, do not invent a month/day to "complete" it. No `alternateName` for the visibly used abbreviation "SOSP". |
| WebSite (`Layout.astro:97-103`) | WebSite | ✅ | name/url/publisher (`@id` → Organization)/inLanguage all present. No `potentialAction`/SearchAction — correct omission: the site has no search endpoint, so none must be invented. |
| LocalBusiness (`Layout.astro:105-158`) | LocalBusiness | ⚠️ | name/description/url/telephone/email/image/address/geo/openingHoursSpecification/areaServed/award present. Issues are **type/format**, not missing required props: geo as strings (§S2), `dayOfWeek` as bare names (§S2), no `sameAs` on this node (§S4), single address here vs two on Organization (§S4). No `priceRange` — correctly omitted for quote-only B2B; do not add. Generic `LocalBusiness` type is valid. Correctness of geo/hours/address *values* is handled in the GBP workstream and not re-judged here. |
| ImageObject (Organization logo, `Layout.astro:60-63`) | ImageObject | ⚠️ | Absolute `https://` URL, file exists (`public/images/actual/sosp logo.webp`). width/height/caption absent (recommended only). |
| PostalAddress ×3 per page (`Layout.astro:67-82,114-121`) | PostalAddress | ✅ | All components present incl. `addressCountry: "IN"` and 6-digit `postalCode`. |
| ContactPoint (`Layout.astro:84-90`) | ContactPoint | ✅ | telephone/email/contactType/availableLanguage present. `areaServed` absent — optional. |
| GeoCoordinates (`Layout.astro:122-126`) | GeoCoordinates | ⚠️ | `latitude`/`longitude` are JSON **strings** (`"27.5663"`, `"76.6081"`); schema.org expects Number. Values not assessed here (GBP workstream). |
| OpeningHoursSpecification ×6 (`Layout.astro:127-134`) | OpeningHoursSpecification | ⚠️ | opens/closes `HH:MM` valid; Mon–Fri 09:00–18:00, Sat 09:00–13:00, Sunday omitted (= closed — do not fabricate Sunday hours). `dayOfWeek` given as `"Monday"` etc. rather than the canonical `https://schema.org/Monday` IRI — commonly accepted, but non-canonical. No shorthand `openingHours` string — fine, one form suffices. |
| OfferCatalog (`Layout.astro:146-157`) | OfferCatalog | ❌ | Structurally valid schema.org, but Google reads the child `Offer`s as product offers → GSC Product-snippet error "Either offers/review/aggregateRating should be specified" (30 items, established context). Fix in §S1. |
| Offer ×6 per page (`Layout.astro:150-155`) | Offer | ❌ | No `price`, `priceCurrency`, `availability`, or `itemCondition` on any of the 6. There is **no verified price data anywhere on the site** (terms state prices are quoted per order, per quotation — `src/pages/terms.astro:25`), so the fix must be removal/demotion, never fabricated prices. |
| Thing ×6 (`Layout.astro:150-155`) | Thing | ⚠️ | Valid type, but maximally generic: no `@id`, no `url` anchoring the items to `/products` (product sections there have no `id` anchors — only header/menu ids exist), so the catalog entities are unanchored. Descriptions match visible `/products` copy. Replaced along with Offer in §S1. |
| FAQPage (`faq.astro:96-104`) | FAQPage | ⚠️ Info | Valid: 12 `Question` nodes, each with `name` + `acceptedAnswer.text`, generated from the same `faqs[]` array (`faq.astro:5-54`) that renders the visible page — schema/visible match. Status is Info, not Critical: **Google retired FAQ rich results for ALL sites on May 7, 2026** (supersedes the Aug 2023 gov/health restriction); there is no Google SERP rich-result benefit. See §S3 for the exact keep/don't-convert advice. |
| BreadcrumbList | — (absent) | ⚠️ Info | Not present. assessed in §S5: no visible breadcrumb trail exists to mark up. |
| Product | — (absent) | ✅ omission | Correctly absent: no price/availability data exists to populate a valid Product/Offer. Do not add. See §S5. |
| VideoObject | — (absent) | ⚠️ Info | Not present; 10 gallery `<video>` elements have no `poster` and no known `uploadDate`, so VideoObject cannot yet be populated honestly. See §S5. |
| WebPage / Article / Person / Service (per-page) | — (absent) | ⚠️ Info | No per-page WebPage node tying canonical URL → Organization/WebSite. Optional enhancement only; no rich-result requirement is missed. No fake author should be invented for this corporate B2B site. |

**URL/date hygiene (all pages):** every `url`, `image`, `@id`, and `sameAs` value in all 9 blocks is an absolute `https://` URL — zero relative URLs. All 8 referenced image files exist in `public/` (logo, `hero_6.webp`, `Steel_cableDrum.webp`, `product-process-drum.webp`, `M.S_Tie_Rods.webp`, `hybrid_drum.webp`, `Export_Quality_drum.webp`, `Drum.webp`). The only date-like value in the entire graph is `foundingDate: "2008"` — no invalid date formats. Page canonicals in raw HTML match their URLs (checked for all 8 pages).

### Prioritized schema findings

#### S1 — P1 · Demote OfferCatalog → ItemList (planned fix, confirmed correct)
- **Evidence:** `src/layouts/Layout.astro:146-157` — `hasOfferCatalog` → `OfferCatalog` → 6 × `Offer` → `Thing`, no price fields; identical block replicated on all 8 corpus pages (48 Offer nodes corpus-wide). GSC Product-snippet error, 30 items (established context). Site pricing model is per-order quotation (`src/pages/terms.astro:25`), so no truthful price exists to add.
- **Fix (one line):** In `Layout.astro`, replace the `OfferCatalog`/`Offer`/`Thing` stack with an `ItemList` of plain `ListItem`s (position + name, optionally `url: "https://www.sospackaging.com/products"`) — carries the product names without claiming purchasable offers.
- **Never:** add invented `price`/`priceCurrency`, `availability`, `review`, or `aggregateRating` (grep confirms none are present today — keep it that way). Changing `Thing` → `Product` without real offer data would make the GSC error worse, not better.

#### S2 — P2 · LocalBusiness geo/hours value *types*
- **Evidence:** `Layout.astro:124-125` latitude/longitude as strings; `Layout.astro:128-133` `dayOfWeek: "Monday"` bare names.
- **Fix (one line):** Emit numbers (`27.5663`, `76.6081` — or whatever values the GBP workstream settles) and `https://schema.org/Monday`-style IRIs for `dayOfWeek`.
- Scope note: this is about JSON types only. Whether the coordinates/hours are *correct* is the GBP workstream's call.

#### S3 — Info · FAQPage retirement: keep, expect no rich result, do not convert
- **Exact status (seo-schema skill, checked Oct 2026):** "Google retired FAQ rich results for ALL sites on May 7, 2026... No Google SERP rich-result benefit; flag existing FAQPage at Info (not Critical) rather than removal. For genuine user Q&A pages, use QAPage."
- **Applied here:** `/faq` is a commercial self-authored FAQ, not a user Q&A community — converting to `QAPage` would be wrong. Keep the block if useful for non-Google answer engines; do not spend effort "optimizing" it for a Google rich result that no longer exists.
- **Fix (one line):** None required; annotate the code/audit trail "FAQPage retained, no Google rich-result eligibility since 2026-05-07" so nobody re-opens it as a defect.

#### S4 — P2 · Entity-graph consistency details
- **Evidence:** Organization has 2 `address` values (`Layout.astro:66-83`: F-596 MIA Extension + B-65 (A) MIA) while LocalBusiness carries only F-596 (`Layout.astro:114-121`); `sameAs` (LinkedIn, IndiaMART — `Layout.astro:91-94`) sits only on Organization, not on the separate LocalBusiness `@id`; full name "Shree Om Sai Packaging" everywhere in schema, but "SOSP" is used in visible copy and as the `llms.txt` title (`public/llms.txt:1`) with no `alternateName`.
- **Fix (one line each):** add `"alternateName": "SOSP"` to Organization; mirror the same `sameAs` array onto the LocalBusiness node (or leave the second address to the GBP workstream's decision — do not silently pick one).
- Also Info: `award` (`Layout.astro:136-145`) lists ISO certifications as awards — valid `Text`, harmless, but if Product markup is ever added with real data, certifications belong in Product `hasCredential`/certification fields, not `award`.

#### S5 — Info · Missing-schema opportunities assessed (all: do not add now)
- **BreadcrumbList:** Absence confirmed (grep `src/`: 0 hits). The site is a flat one-level nav (`src/components/Header.astro:5-13`: Home/About/Products/Gallery/Clients/FAQ/Contact) with no visible breadcrumb trail on any corpus page. Schema-only breadcrumbs that don't match visible page content violate structured-data guidelines. *Revisit trigger:* add a visible breadcrumb UI first (e.g. Home → Products), then matching BreadcrumbList.
- **Product/Offer:** No price, availability, or SKU data exists (quote-only model, `terms.astro:25`). Eligibility cannot be achieved honestly today. *Revisit trigger:* client publishes real per-product price ranges/availability; only then emit Product with those exact values.
- **VideoObject:** Gallery has 10 MP4s (`raw/gallery.html`: `preload="none"` ×10, `poster` ×0; grep `src/`: `poster` 0 hits, `VideoObject` 0 hits). VideoObject requires name/description/thumbnailUrl/uploadDate — upload dates are not recorded anywhere. *Revisit trigger:* record real upload dates + generate poster thumbnails, then add VideoObject per video. The GSC "Video isn't on a watch page" item is informational for embedded gallery clips.
- **WebSite SearchAction:** No site search exists; adding `potentialAction` would be fabricated. Correctly absent.

#### S6 — P1 · Global SOSP graph bleeds onto the Cabreel page
- **Evidence:** `Layout.astro` graph is unconditional, so `raw/cabreel.html` (H1 "Cabreel Drums") carries the SOSP Organization/LocalBusiness/OfferCatalog — SOSP Alwar address, `+91-144-2881561`, SOSP's 6 products — while the visible Cabreel facts are different: "SP-8(O), M.I.A., Alwar", phone `7976122394`, `cabreeldrums@gmail.com` (visible text in `raw/cabreel.html`). Entity extractors (and AI answer engines) reading `/cabreel` schema will attribute SOSP's entity facts to the Cabreel page.
- **Fix (one line):** Exclude the LocalBusiness/OfferCatalog nodes on `/cabreel` (keep Organization as parent), or add a distinct Cabreel Organization node using only its visible facts above, linked via `parentOrganization`/`subOrganization` — client to confirm those facts first.

## 2. GEO citability

### Strong signals (verified in corpus)

- **Definitional answer block on `/products`** — `src/pages/products.astro:23-30`: question H2 "What is a steel cable drum?" + self-contained ~60-word answer opening "A steel cable drum is a reusable steel reel used to wind, transport and dispense cable — an alternative to traditional wooden drums…", followed by manufacturer/range/trial-MOQ facts. This is the textbook citable passage (definition-first, attributed to the named manufacturer, near the top of the page) and it is server-rendered HTML, not JS-injected.
- **`/llms.txt` summary block** (`public/llms.txt:3`): one-paragraph definition of the company with founding year, motto, capacity and unit count — mirrors the schema facts.
- **FAQ answers are self-contained** (`faq.astro:5-54`): each answer stands alone in 1–3 sentences with specific numbers (MOQ 1–5 trial / 20+ regular, lead time 2–3 weeks, capacity 450–500 MT / ~1,500 drums/month `faq.astro:40`) — directly quotable.
- **Entity facts consistent across schema, llms.txt and pages:** full legal-style name, Alwar/Rajasthan/India, established 2008, ISO trio + ZED Gold, sister company Cabreel (`llms.txt:20`, visible on contact/cabreel pages). Capacity figure is identical in FAQ, llms.txt and profile headings.

### Gaps (prioritized)

#### G1 — P2 · Scrap-retention figure disagrees with itself across sources
- **Evidence:** schema `Layout.astro:150` "retains 30–35% of its cost when sold as scrap" vs `llms.txt:7` "retain at least 30%" vs `products.astro:27` "retain at least 30%" vs header ticker `Header.astro:26` "RETAIN 30–35% OF THEIR COST WHEN SOLD AS SCRAP". Both phrasings can't be the canonical fact.
- **Fix (one line):** Client confirms the single correct figure; align schema, llms.txt, /products and ticker to it verbatim. (This audit does not pick a winner.)

#### G2 — P2 · Home page has no standalone entity definition
- **Evidence:** Home H1 is generic ("Sustainable Steel Packaging Solutions", `raw/home.html`); first block says "We provide heavy-duty steel cable drums…" without a self-contained "Shree Om Sai Packaging is a … manufacturer based in …" sentence. The definitional load is carried by `/products` and llms.txt instead.
- **Fix (one line):** Add one definitional sentence naming SOSP in the home hero paragraph (reuse the verified llms.txt:3 wording, trimmed).

#### G3 — P2 · FAQ questions are not in the heading hierarchy
- **Evidence:** `raw/faq.html` has H1 and **zero** H2/H3; each question is a `<span>` inside `<summary>` (`faq.astro:77-79`). Native `<details>/<summary>` is keyboard-accessible, but question text is invisible to heading-based passage extraction.
- **Fix (one line):** Wrap the summary question text in an `<h2>` inside the `<summary>` (valid HTML) so each Q sits in the H1→H2 outline without changing the accordion behaviour.

#### G4 — P3 · No freshness signals on marketing pages
- **Evidence:** "Last updated" ×0 across all 8 corpus pages (the pattern exists only on `/terms`, `terms.astro:10` "Last updated: July 2026", which is outside the crawl corpus). No `dateModified` in schema (no Article-typed content to attach it to — correctly absent).
- **Fix (one line):** When content genuinely changes, show a visible "Last updated" date on /products and /faq — never backdate or floor-date unchanged pages.

#### G5 — P3 · llms.txt completeness vs live site
- **What passes:** present at `/llms.txt` (HTTP 200), community format (H1 → blockquote summary → Products / Key facts / Contact / Key pages), all 9 links absolute `https://`, covers all 8 crawled pages + `brochure.pdf`.
- **Gaps:** `/terms` and `/privacy` are live (both fetched HTTP 200, 2026-12-30) but absent from llms.txt; Contact lists only the F-596 address (`llms.txt:24`) although the page itself and Organization schema show a second Alwar unit; no last-updated note.
- **Fix (one line):** Add Terms/Privacy links + the second-unit address line to `public/llms.txt` and a "Last updated" line when the file is next edited.
- **Honesty note (per seo-geo skill):** Google's AI optimization guide states llms.txt-type files are not needed for Google Search and do not help or hurt visibility/ranking there. llms.txt completeness is reported here as hygiene for non-Google systems — not as a citation lever, and no score is reduced for it.

#### G6 — Info · Structural notes
- Product sections on `/products` are descriptive prose without a spec table (`products.astro:44-50` etc.). No dimensional/load specs are published anywhere in the corpus, so a comparison table cannot be built without client-supplied data — conditional opportunity only, nothing to fabricate.
- Authorship: no bylines/dates on corporate pages. For a B2B manufacturer brochure site this is normal; do **not** invent `Person` authors.

## 3. Agentic readiness

Framing per `seo-agentic` skill: agent readiness = accessibility + performance + access policy, with a Markdown/discovery layer on top. WebMCP is an optional enhancement (draft standard), not a foundation. Absences below are reported at their skill-assigned priority — an absent optional file is Info, not a failure.

### P0 — foundations

| Check | Verdict | Evidence |
|---|---|---|
| Primary content without JavaScript | ✅ Pass | Astro static HTML: full text of all 8 pages present in raw HTML (corpus fetched without JS rendering). AI crawlers that fetch raw HTML (e.g. GPTBot, PerplexityBot) get complete content. |
| robots.txt reachable, deliberate AI groups | ⚠️ Partial | `public/robots.txt:1-23` reachable (200): `*` allow + explicit Allow groups for GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Google-Extended, ClaudeBot. Missing explicit groups: **Claude-SearchBot** (the crawler that decides citability in Claude's search features — distinct from ClaudeBot training), Claude-User, Perplexity-User, CCBot, Applebot/Applebot-Extended. They fall under `*` Allow today, so nothing is blocked — but the policy is implicit, not deliberate. See crawler table below. |
| Accessible names / roles / nothing interactive hidden from tree | ✅ Pass (static check) | Per corpus page: `<header>/<nav>/<main>/<footer>` ×1 each, `lang="en"` (`Layout.astro:24`), skip link (`Layout.astro:165`), icon SVGs `aria-hidden="true"` (`src/components/Icon.astro:11`), icon buttons labelled (WhatsApp `Layout.astro:181`, back-to-top `:189`, ticker pause `Header.astro:31`, mobile menu `:79` with `aria-expanded` + Escape-to-close/focus-return `Header.astro:238-242`), duplicate ticker copies `aria-hidden` (`Header.astro:27-29`). Forms: all 10 id-bearing fields on home/contact have matching `<label for>` (10/10; remaining fields are nameless/honeypot). No images missing `alt` (empty `alt=""` instances are decorative `aria-hidden` hero/background images, e.g. `products.astro:10`). Lighthouse agentic audit itself: **not tested** (see below). |
| Unknown URLs return real 404 | ✅ Pass | Live probe 2026-12-30: `/this-is-not-a-real-page-xyz123` → **404** (text/html), not a catch-all 200. |
| WAF treatment of verified agents | ❔ Not tested | No user-agent matrix was run in this read-only pass, and none is claimed. Corpus forms show no CAPTCHA challenge (honeypot field only). Security headers present (`public/_headers:1-6`). |
| CLS / Lighthouse Agentic Browsing fraction | ❔ Not tested | Supplied Lighthouse 13.9.1 reports (mobile+desktop, home only) contain only performance/accessibility/best-practices/seo categories — no `AGENTIC_BROWSING` category, so no X/N fraction exists to report. Rerun via PSI `category=AGENTIC_BROWSING` in a follow-up; never convert X/N to a percentage. |

### AI crawler access — reported per bot, per capability (never merged)

Source: `public/robots.txt` (Allow = all listed groups allow `/`; absence of a group = governed by `* Allow: /`).

| Bot | Governs | Status in robots.txt |
|---|---|---|
| Googlebot | Google Search inclusion + AI Overviews/AI Mode (served from Googlebot index) | ✅ Allowed via `*` (no explicit group needed) |
| OAI-SearchBot | ChatGPT Search citability | ✅ Explicit Allow (`robots.txt:8-9`) |
| PerplexityBot | Perplexity search citability | ✅ Explicit Allow (`robots.txt:14-15`) |
| Claude-SearchBot | Claude search-feature citability | ⚠️ No explicit group — allowed only via `*`. Adding an explicit group makes the intent deliberate. |
| GPTBot | OpenAI **training only** (not ChatGPT Search) | ✅ Explicit Allow (`robots.txt:5-6`) — training opt-in by omission; owner licensing decision, see A1 |
| ClaudeBot | Anthropic **training only** (not Claude search) | ✅ Explicit Allow (`robots.txt:20-21`) — same note |
| Google-Extended | Gemini/Vertex **training & grounding** (NOT Search/AIO eligibility) | ✅ Explicit Allow (`robots.txt:17-18`). Must never be scored as "Google Search readiness." |
| ChatGPT-User | User-triggered browsing | Explicit Allow (`robots.txt:11-12`), but OpenAI notes robots.txt "may not apply" — server-side controls are the real gate for anything private (site has no private paths). |
| CCBot, Applebot-Extended, Bytespider, cohere-ai, Perplexity-User, Claude-User | Training corpora / user-triggered fetches | ⚠️ No explicit groups — fall under `*` Allow. CCBot/Applebot-Extended are training-only decisions for the owner, not visibility levers. |

**Fix (one line):** Add an explicit `Claude-SearchBot: Allow: /` group (and, if the owner wants documented training policy, explicit groups stating the chosen stance for GPTBot/ClaudeBot/CCBot/Applebot-Extended) — without changing any existing Allow.

### P1 items

#### A1 — Content-Signal: absent (Info; decision needed before drafting)
- **Evidence:** `Content-Signal` appears in zero robots.txt groups (grep `public/`: 0 hits). Per the agentic skill table, absence is **info**, a partial/gapped presence is warn.
- **Fix (one line):** Owner first decides the policy (`search=`, `ai-input=`, `ai-train=` — do not let the auditor choose `ai-train` for them), then add the identical `Content-Signal` line inside every group. Note: Content-Signal and `Google-Extended` do not affect Google Search inclusion or AI Overviews.

#### A2 — llms.txt: present and well-formed (✅, completeness gaps in G5)
- Format hygiene vs the community proposal passes (title, summary blockquote, linked sections, absolute URLs). Per both skills, llms.txt carries no Google ranking/citation weight; presence is reported, not scored.

#### A3 — Markdown delivery: absent (P1, optional enhancement)
- **Evidence (live, 2026-12-30):** `GET /products` and `/` with `Accept: text/markdown` → `200 text/html` (no negotiation, no `Vary: Accept`); `/products.md` → 404; no `<link rel="alternate" type="text/markdown">` in any corpus page (0 hits ×8).
- **Fix (one line):** If the owner wants it, serve Markdown at `.md` URLs or via Accept negotiation with `Vary: Accept` at the host (tested nginx/edge patterns in the skill's `discovery-and-markdown.md` reference) — no named consumer agent is claimed to require it.

#### A4 — WebMCP: absent (P1-transactional / P2 for this site)
- **Evidence:** grep `src/` for `modelContext`, `registerTool`, WebMCP attributes: 0 hits; enquiry forms are plain HTML forms (home/contact). WebMCP is a draft proposal (WebKit opposed, Mozilla neutral, only ChatGPT desktop calls tools by default per the skill's vendor matrix) — absence is not a defect.
- **Fix (one line, only if pursued):** Register one imperative tool per real enquiry form, bound to the form's existing submit handler, with the send marked consequential and a human confirmation step — never a tool description that tells agents to skip confirmation.

### P2/P3 items

#### A5 — Discovery files: all absent, all real 404s (Info/P3 — correctly absent today)
- Live probes 2026-12-30 (all HTTP 404, `text/html`, real 404 page — no catch-all 200): `/.well-known/ai-catalog.json`, `/.well-known/api-catalog`, `/.well-known/oauth-authorization-server`, `/.well-known/agent-card.json`, `/.well-known/ucp`, `/.well-known/ard.json`, `/ai-catalog.json`, `/llms-full.txt`.
- The site runs no public API, no OAuth, no agent endpoint and no commerce protocol surface, so there is nothing truthful to catalog yet. Do not fabricate catalog entries. *Revisit trigger:* the site exposes a real API/tool/commerce endpoint — then publish the matching `/.well-known/*` document pointing only at endpoints that exist.
- RSL 1.0 licensing: also absent (no `RSL`/license link in corpus, nothing in `public/_headers`) — an owner licensing decision, same handling as A1; not a visibility item.

#### A6 — Accessibility-tree residuals (P2, minor)
- **Videos:** 10 gallery `<video controls preload="none">` with no `poster`, no captions `<track>`, and only filename URLs as identifiers (`Cpr_training.mp4`, `Garden.mp4`…) — an agent or screen-reader user gets no title/description/poster for any clip. Fix: add a poster image + a text label/caption per video at the same time VideoObject data is recorded (§S5) — one piece of real data (upload date) unblocks both.
- **Duplicate hidden logos:** both SOSP and Cabreel logo `<img>`s ship on every page, one hidden via CSS (`Header.astro:42-45,111-113`). `display:none` correctly removes the hidden one from the accessibility tree, so this is cosmetic DOM weight, not a tree defect. No fix required.
- **Empty-alt images:** 13 on home, 1 each on several pages — spot-checked instances are decorative (`aria-hidden="true" alt=""`, `products.astro:10`). Not counted as failures; a full decorative-vs-informative alt review belongs to the accessibility workstream.
- **Mobile menu / hover:** desktop nav is plain links; mobile menu exposes `aria-expanded`, closes on Escape and returns focus (`Header.astro:234-242`). No hover-only menus found in the static corpus. Confirmation states for the enquiry form were not driven end-to-end in this read-only pass — marked manual-review-not-done, not passed.

## Do-not-do list (explicit non-recommendations)

1. No invented `price`/`priceCurrency`/`availability` on Offer/Product — quote-only pricing (`terms.astro:25`).
2. No `review`/`aggregateRating` anywhere — no review data exists, and self-serving ratings on Organization/LocalBusiness are ineligible for stars regardless.
3. No `SearchAction`/`potentialAction` — no search endpoint exists.
4. No `FAQPage` → `QAPage` conversion — commercial FAQ, not user Q&A; and no effort spent chasing FAQ rich results retired 2026-05-07.
5. No schema-only `BreadcrumbList` — nothing visible to match it to yet.
6. No `VideoObject` until real upload dates + poster thumbnails exist.
7. No `Person`/author schema, ratings, or `priceRange` padding to "complete" templates — absent-but-honest beats present-but-fabricated.
8. No hidden/AI-directed text in HTML, JSON-LD or llms.txt (geo anti-gaming rule) — none found in the corpus.

## Suggested re-verification after fixes (for the implementing workstream)

- Google Rich Results Test on `/` and `/products` → Product-snippet error gone once §S1 lands; re-check GSC Enhancements → Product snippets drains to 0.
- Re-extract JSON-LD and re-run this validation table (types, absolute URLs, numeric geo).
- PSI Lighthouse `AGENTIC_BROWSING` category (mobile + desktop) to obtain a real X/N fraction; report the version and date with it.
- `curl -H "Accept: text/markdown"` probe if A3 is implemented; re-probe the `/.well-known/*` paths only if real endpoints are published.
