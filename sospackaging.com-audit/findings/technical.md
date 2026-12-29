# Technical SEO + Sitemap Audit — https://www.sospackaging.com

Date: 2026-12-30. Method: raw corpus (`sospackaging.com-audit/raw/`, 8 pages crawled HTTP 200 — `crawl-summary.json:1-54`), repo source (`src/`, `astro.config.mjs`, `vercel.json`, `public/`), given Lighthouse lab runs, plus read-only live spot-checks (`curl -I`, 2026-12-29/30 GMT). No site source edited.

## Summary

| Check | Status | Evidence |
|---|---|---|
| robots.txt exists, valid, allows crawling | Pass | `raw/robots.txt:1-2,23` — `User-agent: * Allow: /`, sitemap declared; `public/robots.txt:1-23` identical |
| AI crawlers explicitly allowed | Warn | `raw/robots.txt:5-21` GPTBot/OAI-SearchBot/ChatGPT-User/PerplexityBot/Google-Extended/ClaudeBot allowed; Claude-SearchBot, Bytespider, CCBot, Applebot-Extended not named (fall under `* Allow:/`, so currently allowed) |
| Sitemap discovery (robots → index → child) | Pass | `raw/robots.txt:23` → `raw/sitemap-index.xml:1` → live `https://www.sospackaging.com/sitemap-0.xml` (200) |
| Sitemap coverage: all indexable pages | Pass | Live `sitemap-0.xml`: 10 URLs (`/`, cabreel, clients, contact, faq, gallery, privacy, products, profile, terms) = all 10 indexable routes in `src/pages/`; the 11th route `src/pages/404.astro` correctly excluded |
| Sitemap URLs match canonical URLs | Fail | Sitemap `<loc>`s end `/products/` etc.; canonicals/links are `/products` (see H1) |
| Sitemap staleness / junk URLs | Pass | No stale, redirected-apex, http, or noindexed URLs in live `sitemap-0.xml`; all 10 map to real routes |
| Sitemap `<lastmod>` | Warn | Zero `<lastmod>` in live `sitemap-0.xml` / `dist/sitemap-0.xml` (Astro `@astrojs/sitemap` default, `astro.config.mjs:12`) |
| Canonicals self-referencing, single www origin | Pass | `src/layouts/Layout.astro:33`; per-page props e.g. `src/pages/products.astro:6`; corpus `<link rel="canonical">` on all 8 pages, all `https://www.…` no-trailing-slash (home `/`) |
| www vs apex duplication | Pass | Live: `https://sospackaging.com/products` → 308 → `https://www.sospackaging.com/products`; rule `vercel.json:3-15` |
| Redirect chains / loops | Pass | Live: https www `/products` 0 redirects; http www 1 hop; http apex 2 hops (edge only: http→https + apex→www); no loops |
| Trailing-slash duplication | Fail | Live: `/products/` and `/products` both HTTP 200 (see H1) |
| HTTPS enforced / HSTS | Pass | Live home: `Strict-Transport-Security: max-age=63072000; includeSubDomains`; `vercel.json:25`; http→https verified live |
| Security headers (XFO/XCTO/Referrer/Permissions) | Pass | Live home response carries all four; `vercel.json:21-24` |
| CSP as response header | Warn | Live home has **no** `Content-Security-Policy` header; CSP is `<meta>` only (`Layout.astro:161`); `public/_headers:1-6` is dead/divergent config on Vercel (see M3) |
| Meta robots / accidental noindex | Warn | All corpus pages `index, follow` (`Layout.astro:32`), no `noindex` anywhere in corpus — but 404 page also gets `index, follow` (see M4) |
| Crawl depth | Pass | Nav (`Header.astro:5-13`) + footer terms/privacy (`Footer.astro:41-42`) = 1 click; `/cabreel` 1 click via body links (`index.astro:319`, `contact.astro:85`) |
| Key content in initial HTML (SSR/SSG, no CSR dependency) | Pass | Astro static; corpus HTML contains full copy/forms; `EnquiryForm.astro:16` server-rendered; `ScrollReveal.tsx:50-53` SSR-visible; `LogoCarousel` SSR'd (`raw/home.html:40` astro-island `ssr`) |
| Core Web Vitals (lab) | Warn | Mobile: LCP 3.3s **fail**, CLS 0, TBT 90ms, TTFB ~50ms pass (`raw/lighthouse-mobile.json:64-77,158-194,232-244`); desktop LCP 1.0s pass (`raw/lighthouse-desktop.json:64-77`) |
| LCP resource hints (preload/fetchpriority) | Warn | `fetchpriority=high` home hero only (`HeroCarousel.astro:22`); zero `<link rel="preload">` in `src/` (see M1/M2) |
| URL structure | Pass | Short single-word slugs, no query-param content URLs, all <<100 chars; consistent no-trailing-slash in links/canonicals |
| Pagination | Pass (n/a) | Static 10-page site, no paginated sections |
| Hreflang | Pass (n/a) | Single `en-IN` site, one language/region — hreflang not needed; `lang="en"` vs en-IN signals is cosmetic (L4) |
| Cabreel cannibalisation risk | Pass (Low risk) | Distinct title/H1/contacts (`cabreel.astro:6,17,67-86`) vs SOSP `/products`; thematic overlap only (L3) |
| IndexNow | Warn (Low) | Live `https://www.sospackaging.com/indexnow.txt` → 404; no key file in `public/` |
| Image sitemap | Warn (Low) | `xmlns:image` declared in sitemap-0 but zero `<image:image>` entries despite image-heavy site |

## Prioritised findings

### Critical
None found.

### High

**H1 — Trailing-slash duplicates + sitemap/canonical conflict (9 of 10 URLs).**
Live: `GET /products/` → 200 and `GET /products` → 200, same document, whose canonical is the no-slash form (`Layout.astro:33`, `products.astro:6`; corpus `raw/products.html:1`). But live `sitemap-0.xml` lists slash forms (`https://www.sospackaging.com/products/` … `…/terms/`, home excepted) — generated by `@astrojs/sitemap()` (`astro.config.mjs:12`, `site` at `:7`). Internal links are all no-slash (`Header.astro:5-13`, `Footer.astro:35-42`), so the site sends Google conflicting signals: sitemap votes slash, canonicals+links vote no-slash, and both URLs serve 200. Google will likely honour the canonical, but the sitemap signal is wasted and both variants stay crawlable indefinitely.
Fix: align everything to no-slash — set `trailingSlash: 'never'` in `astro.config.mjs` (and/or `serialize()` in the sitemap integration to strip trailing `/`), rebuild, and confirm every sitemap `<loc>` exactly equals its page canonical; optionally 308-redirect `/path/` → `/path` in `vercel.json` as belt-and-braces.

### Medium

**M1 — Mobile LCP 3.3s (lab fail >2.5s); hero image not preloaded.**
`lighthouse-mobile.json:64-77` LCP 3.3s (score 0.69) vs FCP 1.3s — the gap is the hero image (`hero_6`, snippet at `lighthouse-mobile.json:4993`). Home hero has `loading="eager" fetchpriority="high"` (`HeroCarousel.astro:21-22`) and a good 828w WebP candidate (74KB, `public/images/actual/hero_6-828.webp`), but there is no `<link rel="preload" as="image">` anywhere in `src/`, so discovery waits until the parser reaches `<body>` — after the full inline stylesheet (`astro.config.mjs:10`) and the inlined base64 header logo (`Header.astro:38`). Render-blocking itself is clean (insight score 1, `lighthouse-mobile.json:5428-5462`); unused-JS savings are trivial (23KiB, LCP savings 0, `:3419-3431`).
Fix: add a head preload for the hero (`imagesrcset`/`imagesizes="100vw"` matching the `<picture>`) on the homepage so the download starts during head parse.

**M2 — Inner-page hero (LCP) images serve full-size files to mobile, no responsive variants/hints.**
Products (`products.astro:10`), profile (`profile.astro:10`), gallery (`gallery.astro:160`) and cabreel (`cabreel.astro:10`) heroes are single full-size WebP/JPG `<picture>`s with no `srcset` 828w variant, no `width/height`, no `fetchpriority`, no preload — e.g. `hero_6.webp` full = 306KB vs 74KB mobile variant. These pages were not Lighthouse-tested; their mobile LCP is very likely worse than the homepage's 3.3s.
Fix: give every page hero the HeroCarousel treatment — 828w WebP/JPG `srcset` + `sizes`, explicit dimensions, `fetchpriority="high"`, and a matching preload.

**M3 — CSP is meta-only; `public/_headers` is dead, divergent config.**
Live response headers (home) include HSTS/XFO/XCTO/Referrer/Permissions-Policy from `vercel.json:17-27`, but no CSP header — CSP exists only as `<meta http-equiv="Content-Security-Policy">` (`Layout.astro:161`), which cannot express `frame-ancestors`/reporting directives and relies on `'unsafe-inline'`. `public/_headers:4` declares a *different* HSTS (`max-age=31536000; …; preload`) that never applies on Vercel (live: `max-age=63072000; includeSubDomains`, no preload) — misleading source of truth.
Fix: move CSP into `vercel.json` headers (keep meta during transition), delete or align `public/_headers`, and decide HSTS `preload` deliberately.

**M4 — 404 page ships `index, follow` + self-canonical `/404`.**
`Layout.astro:32` hard-codes `<meta name="robots" content="index, follow">` for every page including `404.astro:5` (canonical `https://www.sospackaging.com/404`). Mitigated: live bogus URLs return a true HTTP 404, and sitemap correctly excludes it — so impact is low, but the markup contradicts the status.
Fix: add a `robots` prop to Layout and pass `noindex` for the 404 page (drop its canonical).

### Low

**L1 — robots.txt AI-crawler list incomplete vs stated intent.** `raw/robots.txt:4-21` welcomes AI search crawlers but names only ClaudeBot (training), not Claude-SearchBot (Claude search citability — distinct per crawler taxonomy); Bytespider/CCBot/Applebot-Extended also unnamed. All are allowed via `User-agent: * Allow: /` (`:1-2`), so nothing is blocked today. Fix: add explicit `Allow: /` blocks for Claude-SearchBot (and others if intended).

**L2 — No `<lastmod>` in sitemap.** Live `sitemap-0.xml` has zero `<lastmod>` (Astro default). Not an error — Google only honours accurate lastmod. Fix (optional): emit real per-page last-modified dates via sitemap `serialize()`; do not fabricate.

**L3 — `/cabreel` discoverability + cannibalisation (low risk).** Cabreel is absent from nav (`Header.astro:5-13`) and footer (`Footer.astro:33-43`); linked only in body copy (`index.astro:319`, `contact.astro:85`) — still 1 click from home, so crawlable. Cannibalisation vs `/products` is unlikely: distinct title/description/H1 and its own address/phone/email (`cabreel.astro:6,17,67-86`), framed as sister company throughout. Fix (optional): add a footer/header link; keep titles differentiated.

**L4 — `<html lang="en">` vs en-IN signals.** `Layout.astro:24` `lang="en"` while `og:locale` is `en_IN` (`:47`) and WebSite schema `inLanguage: en-IN` (`:102`). Hreflang is correctly absent for a single-language site. Fix (cosmetic): `lang="en-IN"`.

**L5 — Base64 data-URI logo bloats every HTML page.** `Header.astro:38` inlines the full SOSP logo as `data:image/jpeg;base64,…` before `<main>` on all pages (corpus pages 168–236KB, `crawl-summary.json:2-41`) — well under Googlebot's 2MB first-fetch limit, but it delays hero discovery (feeds M1) and defeats caching; the footer already uses the external file (`Footer.astro:11`). Also favicon `type="image/jpeg"` points at a `.webp` (`Layout.astro:34-35`). Fix: serve the header logo as the external WebP file; correct favicon type.

**L6 — IndexNow not implemented.** No key file (`public/` has none; live `/indexnow.txt` 404). Only affects Bing/Yandex/Naver pickup speed; Google uses sitemap + GSC. Fix (optional): add IndexNow key file + ping on deploy.

**L7 — No image sitemap entries.** Sitemap-0 declares `xmlns:image` but contains no `<image:image>` despite gallery/product imagery being a plausible image-search asset for this B2B catalogue. Fix (optional): enable image entries in `@astrojs/sitemap` customisation.

**L8 — Query-param entry points to /contact.** Product CTAs link `/contact?product=…` (`index.astro:98-163`); canonical correctly resolves to `/contact` (`contact.astro:7`), so duplicate-index risk is negligible. No action needed; noted for completeness. Similarly, http apex takes 2 redirects (http→https→www) — edge-only, internal links are direct https+www.

## Not verified

- **Field CWV (CrUX/ranking data):** only lab Lighthouse supplied (mobile LCP 3.3s fail, rest pass; desktop LCP 1.0s). Real-user LCP/INP/CLS at p75 unavailable — site indexed 2026-12-27 with minimal traffic, so CrUX likely has no/insufficient data. INP field verdict unknown (lab TBT 90ms is only a proxy).
- **Google's chosen canonical / GSC coverage:** whether Google indexes the no-slash form for all pages, or holds slash variants as "Alternate page with proper canonical tag", cannot be confirmed without GSC/CrUX access (out of corpus scope).
- **Rendered-DOM parity after JS navigation:** raw HTML verified server-rendered (canonical/title/JSON-LD in initial HTML, `Layout.astro:30-52`), but Astro `ClientRouter` (`Layout.astro:37`) head-swap behaviour on client-side navigation was not browser-tested; no evidence of canonical/meta conflict in source.
- **Per-URL live status for all 10 sitemap URLs:** verified live for home headers, `/products` + `/products/` (both 200), apex 308, http chains, bogus-path 404, and `sitemap-0.xml` content; remaining pages rest on corpus 200s (`crawl-summary.json`) and `src/pages/` presence. Terms/privacy HTML not in corpus (canonicals from source only: `privacy.astro:5`, `terms.astro:5`).
- **TLS certificate details:** HTTPS + HSTS verified live (curl succeeds, `Server: Vercel`); cert expiry/hostname/preload-list inclusion not inspected.
- **Security headers on every page:** sampled home + `/products/` + apex redirect; `vercel.json:19` applies headers to `/(.*)` by configuration.
