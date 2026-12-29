# SOSP Content, E-E-A-T & SXO Audit — findings/content.md

- **Site:** https://www.sospackaging.com (Astro B2B steel cable drum manufacturer, Alwar)
- **Date / stage:** indexed from 27/12/2026, ~28 impressions/day by day 2; GSC queries mostly anonymised at this volume
- **Scope:** content quality, E-E-A-T, search-experience/intent fit ONLY. No source edited. Evidence = `src/pages/*.astro` (+ Header/Footer/Layout/EnquiryForm) cross-checked against `sospackaging.com-audit/raw/*.html`.
- **Persona tasks used (from `user-personas.md`):** Rakesh (purchase head, Google/IndiaMART arrival, Home→Contact, skips Products, wants specs+rate fast); Sunita (returning stores/accounts, wants phone/specs/certificates fast); Arjun (mobile, WhatsApp-first) where relevant.
- **Word counts:** visible `<main>` text extracted from corpus HTML (incl. form labels on Home/Contact) — indicative, not exact.
- **Scores are heuristics** (internal audit model in the seo-content skill: Trust 30 / Expertise 25 / Authority 25 / Experience 20). Google publishes no numeric E-E-A-T weights. No SERP snapshot exists in the corpus, so SXO is judged against persona tasks + expected page types, not a measured SERP consensus.
- **Tags:** `[FIX NOW]` = copy/structure fixable without owner input · `[OWNER DATA]` = blocked until owner supplies prices/dimensions/certs/testimonials · `[BOTH]`.

## Score summary

| Page | Words (main) | Content /100 | Verdict |
|---|---:|---:|---|
| Home `/` | ~766 | **62** | Richest page; generic H1, product cards lead only to quote form |
| Products `/products` | ~656 (6 products) | **48** | ~110 words/product, qualitative only; 6 intents on 1 URL |
| Profile `/profile` | ~513 | **55** | Best hard facts; vision/mission filler; zero in-body links |
| Clients `/clients` | ~179 | **38** | Logo wall only — thinnest trust page |
| Gallery `/gallery` | ~404 + ~60 media | **44** | Strong Experience media; awards/cert evidence buried & uncaptioned |
| FAQ `/faq` | ~466 (12 Qs) | **58** | Best readability; key answers evasive or missing |
| Contact `/contact` | ~245 | **66** | Best SXO page; certs/hours/WhatsApp still hard to get |
| Cabreel `/cabreel` | ~168 | **32** | Thinnest page, orphaned from nav/footer, buyer intent ambiguous |

**Site content quality: ~54/100** — Experience 12/20 · Expertise 13/25 · Authority 12/25 · Trust 20/30.
Strengths are real (real plant photos, consistent capacity facts, named clients, certs named, privacy/terms present). The ceiling is set by absent specifications/prices, uncaptioned awards, and no leadership/testimonial layer.

---

## Per-page assessments

### 1. Home `/` — 62/100
**Who/How/Why:** Who weak (no named leadership on page); How absent (no manufacturing process); Why clear ("Save Wood, Go Green", `src/pages/index.astro:20`).
**Strengths**
- Title/meta are the most keyword-complete on the site: "Steel Cable Drum Manufacturer in Alwar … ISO 9001/14001/45001 and ZED Gold … 450–500 MT/month" (`index.astro:10`, title built in `src/layouts/Layout.astro:18-20`).
- Above-fold trust chips: ISO trio, capacity, "Since 2008 · Alwar" (`index.astro:38-40`); hero CTA pair + embedded quote form later (`index.astro:29-35,323`) matches Rakesh's Home→Contact behaviour.
- 6 product cards with real photos (`index.astro:90-168`), the one quantitative differentiator repeated: "recovery cost of at least 30% by scrapping" (`index.astro:97`); client carousel = 13 named clients (`src/components/LogoCarousel.tsx:5-19`); memberships block (`index.astro:337-362`).
**Weaknesses**
- H1 "Sustainable Steel Packaging Solutions" (`index.astro:22-24`) contains no primary entity (steel cable drum), location, or manufacturer — intent signal arrives only in hero paragraph (`index.astro:25-27`), which leads with generic sustainability copy. A "steel cable drum manufacturer Alwar" searcher must work to confirm fit.
- Product cards give Rakesh nothing to forward: no size/load/MOQ/lead-time chip on any card (`index.astro:96-166`). All six CTAs are the identical generic anchor "Request Quote" (`index.astro:98,111,124,137,150,163`) → `/contact?product=…`. Conversion path is good; descriptive-anchor/link equity is zero, and cards never link to the `/products` detail sections.
- Cert strip (`index.astro:222-258`) names TUV Rheinland once (`:226`) but no certificate numbers, dates, or link to award evidence on `/gallery` or `/profile`.
- About section (`index.astro:186-209`) duplicates `/profile` copy with **no link to `/profile`**; contact panel shows only the F-596 address (`index.astro:295`), omitting Unit 2 B-65 (A) that `/contact` lists (`src/pages/contact.astro:56`); no WhatsApp number in text (floating button only, `Layout.astro:176-186`).
- Unquantified claims: "lower carbon footprint" (`index.astro:26`), "Precision manufacturing meeting strict global standards" (`index.astro:206`).

**Persona fit:** Rakesh 60/100 (fast quote path, slow spec/rate path) · Sunita 55/100 (phone/email present `index.astro:304,313`, second unit address + certs missing) · Arjun 65/100 (floating WhatsApp, but no price/MOQ chips).

### 2. Products `/products` — 48/100
**SXO verdict: page-type strain.** One URL must serve six distinct buying intents (corrugated, process, tie rod, hybrid, export, refurbished). Title/H1 are generic: "Products | Shree Om Sai Packaging" / H1 "Products" (`src/pages/products.astro:6,13`) — no keyword, no location.
**Strengths**
- Direct-answer block is the best AI-citation-ready copy on the site: definition + reuse + ≥30% scrap + full product list + trial 1–5 drums (`products.astro:23-30`).
- Real process detail exists in two places: process drums "galvanised framework" (`products.astro:65`), tie rods galvanised finish (`products.astro:89`).
**Weaknesses**
- Depth: ~656 words for 6 products + export section ≈ 60–80 words each — qualitative benefits prose, **zero dimensions, size ranges, load ratings, weights, finishes per product, or applications differentiation**. `[OWNER DATA]` for the numbers; the absence also blocks the fixable interim (see F-02).
- **No sub-URLs and no anchor IDs** on product sections (verified: no `id=` matching any product slug in `products.astro`) — a "process drum" or "MS tie rod" searcher cannot deep-land; Home cards bypass the page entirely (`index.astro:98-163`).
- Verbatim duplicate: Export Drums paragraph (`products.astro:125-126`) is repeated word-for-word in the Export Quality band (`products.astro:174-175`).
- No comparison content for Rakesh's internal justification story: steel-vs-wood is asserted ("more solid and durable", `products.astro:49`) with the 30% scrap figure as the only number; reuse is vague ("used more than one time!", `products.astro:46`) vs ticker "REUSABLE UP TO 3 TIMES" (`src/components/Header.astro:25`).
- All six CTAs identical "Enquire Now" (`products.astro:51,67,91,107,131,147`); zero links to `/faq` (MOQ/lead time), `/clients` (proof), or `/profile` (certs) from a page whose questions those pages answer.
- Inflated copy: "withstand the harshest logistical conditions" (`products.astro:126`), "100% steel — infinitely recyclable with zero waste" (`products.astro:197`).

**Persona fit:** Rakesh 40/100 (his observed skip-Products behaviour is rational — there is nothing specifiable to forward) · Sunita 45/100 (no repeat-spec lookup possible) · Arjun 50/100 (photos good, rate/MOQ absent).

### 3. Profile `/profile` — 55/100
**Strengths — the site's best hard-fact page**
- Concrete, citable facts: "established in November 2008" (`src/pages/profile.astro:73`), "3 units in Alwar and 1 unit in Reengus" (`profile.astro:73,172`), "450–500 metric tonnes, approximately 1500 drums per month … 45–50 drums" (`profile.astro:76,149-159`).
- Strongest single trust claim on the site: "First ZED Gold Certified Steel Cable Drum Unit in India" (`profile.astro:182`) — but see below.
- ISO 9001 issuer named twice (`profile.astro:79,191`).
**Weaknesses**
- ~40% of copy is generic vision/mission filler (`profile.astro:35-49`) ("revolutionize the cable drum industry…") with no buyer-relevant content — dilutes the factual sections.
- **Team = 3 uncaptioned photos** (`profile.astro:113-129`), alt text "Our team / Our team 2 / Our team 3" (`profile.astro:116,121,126`). No names, roles, or leadership credibility anywhere on the page; the managing partner is named only on Gallery/Cabreel/Contact (`gallery.astro:84`, `cabreel.astro:45`, `contact.astro:67`).
- Certifications (`profile.astro:174-211`): ISO 14001/45001 cards (`:197-205`) do **not** state the issuer (TUV Rheinland appears only for 9001, `:191`); ZED card names the scheme ("Zero Effect Zero Defect", `:182`) but no issuing body/date; **no certificate numbers, issue/expiry dates, or downloads anywhere on the site** (grep: no cert-number/expiry/GSTIN/Udyam strings in `src/`). Sunita's vendor-file task fails here.
- Awards that exist (State Safety 2022/23/24, MSME, PNB) are absent from Profile — they live only in Gallery text/schema (`gallery.astro:177`, `Layout.astro:137-144`).
- Claims needing substantiation: "first choice for order booking" / on-time-delivery USP (`profile.astro:79`) with no OT% or dispatch figure.
- **Zero in-body internal links** (verified in corpus: no internal hrefs in `<main>`) and no closing CTA — a dead end; Rakesh must fall back to the header.
- Reengus unit claimed twice but no address for it on any page; only 2 of 4 unit addresses are published site-wide (`contact.astro:55-56`).

**Persona fit:** Rakesh 55/100 (capacity/cert one-pass check works, no CTA) · Sunita 50/100 (cert facts present, copies/numbers absent) · Arjun 35/100.

### 4. Clients `/clients` — 38/100
**Thinnest trust page (~179 words).**
- Asset: 13 real client logos + names in text/alt (`src/pages/clients.astro:96-147`) — crawlable authority signal, duplicated from Home carousel (`LogoCarousel.tsx:5-19`).
- But logos alone are the weakest form of proof: **no testimonial, no quote, no sector/product-since caption, no permission/date statement** for any client (`clients.astro:88-150`). "Trusted by industry leaders" (`clients.astro:15`) is asserted, never evidenced.
- Intro (`clients.astro:29-34`) duplicates Profile capacity/cert copy verbatim in substance; the six "Why Leading Companies Choose Us" tiles (`clients.astro:37-83`) restate the same facts a third time.
- H1 "Our Esteemed Clients" (`clients.astro:13`) + meta naming only "ISO 9001 & ZED Gold" (`clients.astro:6`, omits 14001/45001) — weak intent match for any query.
- **Zero internal links, no CTA** (verified). A convinced visitor has no next step except the header.

**Persona fit:** Rakesh 45/100 (logo scan works in seconds, nothing quotable to forward internally) · Sunita 40/100 · Arjun 30/100.

### 5. Gallery `/gallery` — 44/100
**Strengths**
- Best E-E-A-T paragraph on the site is buried here: ISO trio "from TUV Rheinland", ZED Gold, MSME, "State Safety Award for 2022, 2023 & 2024 by Factories & Boilers Department Rajasthan" (`src/pages/gallery.astro:176-178`).
- Genuine Experience signals: ESI affiliation + "health check-ups every 2 months" + CPR/safety training (`gallery.astro:60`), ELECRAMA + China visit (`gallery.astro:33`), 11 trees on managing partner Amit Shyamsukha's birthday (`gallery.astro:84`).
**Weaknesses**
- Award tiles are unparseable by users, screen readers, and crawlers: alt text "Award recognition", "MSME Award 2", "Safety Award 2", "PNB Award"… (`gallery.astro:7-16`), no per-tile caption (award, issuer, year), no enlargements labelled. The certificates Sunita needs are, per the persona file's own frustration, "buried in gallery pages" — still true.
- Buyer-irrelevant weighting: Birthday Celebrations, Marathon, Independence Day, Garden (`gallery.astro:114-152`) occupy as much editorial weight as manufacturing; almost no captioned process/facility imagery for Rakesh's trust check.
- No internal links, no CTA (verified) — the awards section never routes to `/profile` (cert details) or `/contact`.
- Unverified superlative: ELECRAMA as "the world's largest electrical and industrial electronics exhibition" (`gallery.astro:33`).

**Persona fit:** Rakesh 45/100 · Sunita 35/100 (cert hunting) · Arjun 55/100 (visual proof) · Negative-persona (student/visit browser) 75/100 — the page serves them best, which is the inversion to fix.

### 6. FAQ `/faq` — 58/100
**Strengths**
- Highest readability on the site (avg sentence ~13 words, ~3% over 25 words) and it answers real blockers: MOQ "trial quantities of 1-5 drums … from 20 drums upward" (`src/pages/faq.astro:8`), lead time "2-3 weeks" (`faq.astro:12`), capacity (`faq.astro:40`), certifications + State Safety Awards (`faq.astro:28`), named clients (`faq.astro:44`).
**Weaknesses**
- The sizes question evades: "We manufacture a wide range of drum sizes… Please contact us" (`faq.astro:19-20`). `[OWNER DATA]` for ranges; a fixable interim exists (state what custom means + the dimension/load inputs to send — copy already used in the form placeholder, `EnquiryForm.astro:50`).
- Missing Rakesh questions entirely: price/rate basis (what drives a quote), delivery/freight scope, scrap-recovery (the 30% claim never appears in FAQ), reuse cycles, refurbished inspection/warranty, export documentation, quote turnaround (form says "reply within 1 business day", `EnquiryForm.astro:117`; FAQ Q12 `faq.astro:51-53` omits it).
- Returnable program is vague present-tense drift: "we are developing a returnable drum program" (`faq.astro:36`) vs Profile's future-plan framing (`profile.astro:229`).
- **Zero internal links** (verified): the email/phone in Q12 (`faq.astro:52`) are plain text, not `mailto:`/`tel:`; no links to `/products`, `/contact`, `/profile` despite answers depending on them.
- No H2s (questions are `<summary>` only, `faq.astro:75-83`) — individual answers cannot be deep-linked or jump-linked from Products.

**Persona fit:** Rakesh 55/100 · Sunita 45/100 (rarely used, but cert answer is her best one-click source) · Arjun 60/100 (MOQ/lead answers in plain language).

### 7. Contact `/contact` — 66/100 (best SXO page)
**Strengths**
- Sunita's 20-second task mostly works: click-to-call landline (`src/pages/contact.astro:78`), two emails incl. a named-person address `amitshyamsukha@sospackaging.com` (`contact.astro:66-67` — the site's only leadership-contact signal), two unit addresses (`contact.astro:55-56`), map embed (`contact.astro:23-32`).
- Form friction is genuinely low: only name/email/consent required; specs optional with "Skip it if you don't…" (`src/components/EnquiryForm.astro:49-50,110-113`); company/designation/quantity/contact-time demoted into an optional collapsed block (`EnquiryForm.astro:53-102`); reply-time promise + WhatsApp alternative under the submit button (`EnquiryForm.astro:115-118`).
**Weaknesses**
- **Mobile order inverts Sunita's task:** form is `order-1`, contact details `order-2` (`contact.astro:42,90`) — on mobile the number she came for sits below the form.
- No visible business hours (hours exist only in schema, `Layout.astro:127-134`; no hours text on any page — grep-verified); no WhatsApp number in body text.
- No links to `/profile` or `/gallery` for certificates, or `/faq` — Sunita's vendor-file errand starts from zero on the page she bookmarks.
- Address completeness: Units 1–2 only; Reengus (Unit 4) and the third Alwar unit have no published address (`contact.astro:55-56` vs `profile.astro:73`).

**Persona fit:** Rakesh 70/100 · Sunita 75/100 desktop / ~55 mobile · Arjun 65/100.

### 8. Cabreel `/cabreel` — 32/100 (thinnest, most orphaned)
- ~168 words: three generic paragraphs (`src/pages/cabreel.astro:39-45`), one-third of which is the tree-planting anecdote (`cabreel.astro:45`, duplicated from `gallery.astro:84`). Duplicate H1/H2 both "Cabreel Drums" (`cabreel.astro:17,36`).
- **Buyer intent is unresolvable from the page:** no distinct product list, capacity, MOQ, lead time, certifications (does Cabreel hold SOSP's ISO/ZED claims?), founding year, or clients. When should a buyer choose Cabreel vs SOSP? Unstated. Cannibalisation/confusion risk with SOSP product intent is unmanaged.
- No enquiry form and no `?product=` CTA — phone/email only (`cabreel.astro:77,86`). Phone lacks country-code formatting ("7976122394", `cabreel.astro:77`, vs `+91-…` elsewhere); email is a consumer Gmail (`cabreeldrums@gmail.com`, `cabreel.astro:86`) against SOSP's corporate domain — a visible trust downgrade.
- **Orphan-adjacent IA:** absent from header nav (`src/components/Header.astro:5-13`) and footer (`src/components/Footer.astro:35-42`); reachable in-body only from Home (`index.astro:319`) and Contact (`contact.astro:85`). Zero internal links out of `<main>` (verified) — no route back to SOSP products/contact/profile except the global header/footer.

**Persona fit:** Rakesh 30/100 · Sunita 25/100 · Arjun 40/100 (tap-to-call works).

---

## Cross-cutting findings

### Internal linking & hub–spoke (verified against corpus `<main>` hrefs)
- **Good base:** header nav gives all 7 main pages 1-click reach from anywhere (`Header.astro:5-13`); footer repeats them + Terms/Privacy (`Footer.astro:35-42`). Nav anchors are descriptive. ≤3-click rule is satisfied for every main page.
- **Broken layer:** in-body linking. Profile, Clients, Gallery, FAQ, Cabreel have **0 internal links in `<main>`**; Products links only to `/contact?product=…` (×6); Home links only to `/contact`, 6× contact-with-product, `/cabreel`, `/privacy`. Five pages are navigational dead ends.
- **Spoke failure:** there are no product spokes at all — no per-product URLs, no section IDs. Deep product intent ("process drums", "MS tie rods") has no landing target; Home cards skip `/products` entirely.
- **Anchor quality:** repeated generic CTAs ("Request Quote" ×6 Home, "Enquire Now" ×6 Products) push all intent signalling into the `?product=` parameter, invisible to anchor-based relevance and to anyone copying the link text.
- **Cabreel depth:** 1 click from Home/Contact body banners, 2 clicks from everywhere else, absent from both navs.

### E-E-A-T evidence matrix
| Claim | Issuer named? | Date/number? | Copy/download? | Where |
|---|---|---|---|---|
| ISO 9001:2015 | Yes — TUV Rheinland (`profile.astro:79,191`) | No | No | Home/Profile/FAQ (`faq.astro:28`) |
| ISO 14001:2015 / 45001:2018 | Only in combined statements (`faq.astro:28`, `gallery.astro:177`); Profile cards omit issuer (`profile.astro:197-205`) | No | No | Home/Profile/Gallery/FAQ |
| ZED Gold ("First … in India") | Scheme named, issuing ministry not (`profile.astro:182`) | No | No | Profile/Home/Gallery |
| State Safety Award 2022/23/24 | Yes — Factories & Boilers Dept, Rajasthan (`gallery.astro:177`) | Years yes | Image tiles only, uncaptioned | Gallery/FAQ/schema |
| MSME / PNB / Tally awards | Name only (`gallery.astro:8-13`, `Layout.astro:138-140`) | No | Image tiles only | Gallery/schema |
| Memberships (CII, Matsya Udhyog Sangh, Alwar Chamber, LUB) | Named, Home only (`index.astro:340-360`) | No | No links | Home |
| Leadership | Amit Shyamsukha = managing partner, named 3× off-Profile (`gallery.astro:84`, `cabreel.astro:45`, `contact.astro:67`) | — | No bio/photo/name on Profile team section | — |
| Company identifiers | Address×2, phone, emails, map, privacy/terms | GST/Udyam/IEC: **absent site-wide** (grep-verified) | Hours schema-only (`Layout.astro:127-134`) | Contact/Footer |
| Testimonials/reviews | **None anywhere** | — | — | — |

### Consistency defects (trust-relevant)
- Scrap recovery: "at least 30%" (Home/Products, `index.astro:97`, `products.astro:46`) vs "30–35%" (ticker + schema, `Header.astro:26`, `Layout.astro:150`). Pick one.
- Reuse cycles: "more than one time!" (`products.astro:46`) vs "REUSABLE UP TO 3 TIMES" (`Header.astro:25`) vs "used multiple times" (`faq.astro:36`).
- Meta cert lists shrink on sub-pages: Clients/Gallery metas claim only "ISO 9001 & ZED Gold" (`clients.astro:6`, `gallery.astro:156`) while body copy claims all three ISOs.
- Capacity facts are consistent everywhere (450–500 MT / ~1500 drums / 45–50 day) — keep.
- `llms.txt` overstates Products as "Full product range with specifications" — there are no specifications.

### Readability (indicative; `<main>` extraction joins headings/labels)
FAQ best (~13 w/sentence); Home/Products acceptable (~18–19); Profile/Cabreel worst (21–28, 29–67% sentences >25 words). No page has publication/last-updated dates (only Terms/Privacy carry "Last updated: July 2026", `src/pages/terms.astro:10`).

---

## Prioritised findings

### Critical
| # | Finding | Evidence | Fix (one line) | Type |
|---|---|---|---|---|
| C1 | **No specifications or prices anywhere** — Rakesh's primary task (spec + rate to forward) cannot be completed on-site; Products page itself pushes him to skip it. | `products.astro:44-155` (qualitative only); `faq.astro:19-20` evasion; no ₹/dimension strings in `src/pages` (grep-verified) | Owner supplies per-product size/load/weight table + indicative rate basis; until then publish an RFQ checklist ("send flange Ø, barrel width, cable OD/weight, qty") on Products + FAQ. | `[OWNER DATA]` numbers; `[FIX NOW]` checklist |
| C2 | **Six product intents collapsed into one URL** with generic title/H1 and no anchors — deep product searches cannot land, Home cards bypass the hub. | `products.astro:6,13`; no section `id=` (grep-verified); `index.astro:98-163` | Add stable IDs + H2 jump-nav now; split into per-product pages (reusing existing copy) once spec data exists. | `[BOTH]` |
| C3 | **Certificates have no numbers, dates, or machine-readable copies** — the major trust asset cannot be filed by Sunita or verified by Rakesh. | `profile.astro:174-211`; `gallery.astro:7-16` generic alts; grep: no cert no./expiry/GST/Udyam in `src/` | Owner supplies cert PDFs + numbers/expiry; web team adds issuer+year captions under every award tile and a cert table on Profile. | `[BOTH]` |

### High
| # | Finding | Evidence | Fix (one line) | Type |
|---|---|---|---|---|
| H1 | **Five pages are link dead ends** (Profile, Clients, Gallery, FAQ, Cabreel: 0 in-body internal links). | Corpus `<main>` href audit; `profile.astro`, `clients.astro`, `gallery.astro`, `faq.astro`, `cabreel.astro` | Add contextual links: Products→FAQ/Profile, Contact→Profile/Gallery certs, FAQ→Contact/Products, Clients→Products/Contact, Profile→Gallery awards, Gallery→Profile. | `[FIX NOW]` |
| H2 | **FAQ misses the buyer blockers** (price basis, delivery, scrap/reuse quantification, quote turnaround) and the sizes answer evades. | `faq.astro:19-20,51-53`; 30% claim absent from FAQ | Add 4–5 answers from existing site facts (1-business-day reply `EnquiryForm.astro:117`, 30% scrap, trial MOQ); linkify email/phone in Q12. | `[FIX NOW]` (price/delivery detail `[OWNER DATA]`) |
| H3 | **Cabreel is orphaned and intent-ambiguous** — absent from nav/footer, no products/certs/capacity/CTA. | `Header.astro:5-13`, `Footer.astro:35-42` (absent); `cabreel.astro:39-45,77,86` | Add footer/nav-adjacent link, distinct offer + cert status one-liner, enquiry CTA; confirm corporate email. | `[FIX NOW]` structure; `[OWNER DATA]` facts |
| H4 | **Clients page is logos-only proof** — "Trusted by industry leaders" with no testimonial, caption, or permission context. | `clients.astro:15,88-150` | Add one-line captions (sector/product supplied) + 1–2 approved quotes when owner obtains them; add Contact CTA now. | `[BOTH]` |
| H5 | **Contact page buries Sunita's task on mobile and hides hours/WhatsApp/certs.** | `contact.astro:42,90` order; hours only `Layout.astro:127-134` | Show phone/address block first on mobile; render hours in text; add "Certificates & profile" links. | `[FIX NOW]` |

### Medium
| # | Finding | Evidence | Fix (one line) | Type |
|---|---|---|---|---|
| M1 | Generic H1s/titles on Products, Profile, Clients, Gallery ("Products", "About Us", "Gallery"). | `products.astro:13`, `profile.astro:17`, `clients.astro:13`, `gallery.astro:163`; `Layout.astro:18-20` | Rewrite H1s with entity+location ("Steel Cable Drums — Process, Corrugated, Export | SOSP, Alwar"). | `[FIX NOW]` |
| M2 | Verbatim duplicate export paragraph on Products. | `products.astro:125-126` = `products.astro:174-175` | Replace band copy with distinct content (export packing/container facts) or delete repeat. | `[FIX NOW]` (facts `[OWNER DATA]`) |
| M3 | Identical generic CTA anchors ×12 ("Request Quote"/"Enquire Now"). | `index.astro:98-163`, `products.astro:51-147` | Make anchors descriptive: "Get a quote — Process Drums". | `[FIX NOW]` |
| M4 | Leadership/team credibility absent: unnamed team photos, partner named only in passing. | `profile.astro:113-129` alts `:116,121,126`; `gallery.astro:84`; `contact.astro:67` | Name MD/partner + roles with photos on Profile; caption team photos. | `[FIX NOW]`+`[OWNER DATA]` names/photos |
| M5 | Inconsistent quantitative claims (30% vs 30–35%; reuse cycles). | `Header.astro:25-26` vs `products.astro:46`, `index.astro:97` | Standardise one figure everywhere incl. ticker/schema/llms.txt. | `[FIX NOW]` |
| M6 | Gallery award evidence uncaptioned; buyer relevance diluted by celebration content. | `gallery.astro:7-16,114-152` | Caption each award (name/issuer/year); reorder so process/awards precede social sections. | `[FIX NOW]` |
| M7 | Home product cards/About/cert strip sequence gives no path to detail pages. | `index.astro:90-209,222-258` | Link card titles→`/products#<id>`, About→`/profile`, cert strip→`/gallery`/cert table. | `[FIX NOW]` (depends C2 IDs) |
| M8 | Only 2 of 4 unit addresses published; Reengus unit addressless. | `contact.astro:55-56` vs `profile.astro:73` | Publish or explicitly omit-with-reason all unit addresses. | `[OWNER DATA]` |

### Low
| # | Finding | Evidence | Fix (one line) | Type |
|---|---|---|---|---|
| L1 | Unsubstantiated superlatives ("world's largest ELECRAMA", "first choice", "zero waste"). | `gallery.astro:33`, `profile.astro:79`, `products.astro:197` | Verify-and-cite or soften to plain claims. | `[FIX NOW]` |
| L2 | Memberships have no links/years/evidence. | `index.astro:337-362` | Link to member bodies or drop to a single text line. | `[FIX NOW]` |
| L3 | Cabreel phone format + Gmail address undermine corporate trust. | `cabreel.astro:77,86` | Format +91; move to corporate domain if owner confirms mailbox. | `[BOTH]` |
| L4 | No last-updated dates on content pages; FAQ answers not deep-linkable (no H2/ids). | `faq.astro:75-83`; only `terms.astro:10` dated | Add "Last reviewed" line + question IDs. | `[FIX NOW]` |
| L5 | Sub-page metas understate certifications vs body copy. | `clients.astro:6`, `gallery.astro:156` | Align metas to ISO trio + ZED Gold. | `[FIX NOW]` |
| L6 | `llms.txt` claims specifications exist. | `sospackaging.com-audit/raw/llms.txt` Products section | Correct wording to match published copy. | `[FIX NOW]` |

## Fix-now sequence (no owner wait)
1. In-body link pass (H1) + descriptive CTAs (M3) + Contact mobile order/hours (H5).
2. FAQ additions from existing facts + linkified contacts (H2); RFQ-spec checklist on Products/FAQ (interim C1).
3. Product section IDs + jump-nav (C2 structure) + Home card/About/cert links (M7); dedupe export copy (M2); H1/title rewrites (M1).
4. Award captions from existing copy (M6/C3 interim); claim consistency pass (M5, L1, L5, L6).
5. Cabreel footer link + CTA + formatting (H3 interim, L3).

**Owner-data blockers (request once, in writing):** per-product dimension/load/weight tables; indicative price basis or rate bands; certificate PDFs with numbers/expiry + GST/Udyam numbers; Reengus/unit-3 addresses; client permission for testimonial captions; leadership names/photos/bios; Cabreel cert status + corporate email.
