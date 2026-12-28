# 019 — Consolidate easing/duration tokens (kill hand-typed cubic-beziers)

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: MEDIUM
- **Category**: 7 Cohesion & tokens
- **Estimated scope**: ~8 files, mechanical replacements

## Problem
The three easing tokens exist in `@theme` (`--ease-out/ease-in-out/ease-drawer`, `src/styles/global.css:69-71`), but 16 hand-typed `cubic-bezier(0.23, 1, 0.32, 1)` duplicates live outside it (Tailwind arbitrary values + raw CSS, with spacing variants) — drift risk if the house curve ever changes. Same-tier surfaces also split across 200/250/300ms with unnamed (Tailwind-default) easings, e.g. desktop nav `duration-200` vs mobile nav no duration named.

```html
<!-- examples of current duplicates -->
class="… duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"   (Header.astro mobile menu)
transition: grid-template-rows 250ms cubic-bezier(0.23, 1, 0.32, 1);   (faq.astro:89)
```

## Target
- Zero `cubic-bezier(0.23` / `cubic-bezier(0.77` / `cubic-bezier(0.32` occurrences outside the `@theme` token definitions in `src/styles/global.css`.
- Everywhere else uses the utilities generated from the tokens: `ease-out`, `ease-in-out`, `ease-drawer` (Tailwind v4 generates these from `--ease-*` theme keys).
- Raw-CSS sites use `var(--ease-out)` / `var(--ease-in-out)` / `var(--ease-drawer)`.
- Every `transition-*` utility that names a duration also names its easing utility (no unnamed-default-curve transitions remain).

## Repo conventions to follow
- Correct exemplars already token-based: `.card-lift`/`.btn-sheen`/press rules in `global.css` use `var(--ease-out)`; `ease-[cubic-bezier(0.23,1,0.32,1)]` in `ScrollReveal` call sites (`index.astro:51`) becomes `ease: [0.23, 1, 0.32, 1]` unchanged (Framer arrays are values, not CSS — leave Framer arrays alone).
- Do not rename tokens or add new ones.

## Steps
1. Grep `cubic-bezier` in `src/`; for each hit outside `global.css` @theme lines: replace the arbitrary value with the matching utility (`ease-[cubic-bezier(0.23,1,0.32,1)]` → `ease-out`; `(0.77,0,0.175,1)` → `ease-in-out`; `(0.32,0.72,0,1)` → `ease-drawer`) or `var(--ease-*)` in raw CSS. Known sites: `Layout.astro:189` (back-to-top), `Header.astro:86,88` (overlay/menu), `gallery.astro` lightbox CSS (~244-258), `faq.astro:89`, `EnquiryForm.astro:126` + arbitrary easings at :20,121, `HeroCarousel.astro:39`, `index.astro` chip/quote classes if present.
2. For every `duration-200`/`duration-300` transition utility lacking an easing utility, add the tier-correct one: entering/exiting & hover-lift → `ease-out`; on-screen movement (rotate chevron already correct) → `ease-in-out`. Known sites: desktop nav (`Header.astro:52-58`, duration-200), mobile nav links (`Header.astro:91ff`, add `duration-200 ease-out`), card shadow hovers in profile/clients/gallery (add `ease-out`).
3. Re-grep: `cubic-bezier` outside @theme = 0; `duration-` utilities without a sibling `ease-` = reviewed list = 0 (document any deliberate exception in the PR).

## Boundaries
- Do NOT change any duration value, just name/map the curve. Do NOT touch Framer `ease: [...]` arrays or `"linear"` constants (marquee/ticker are correct linear).
- Do NOT touch `plans/` docs (historical).
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; both greps from Step 3 come back clean; visual spot-check that menu/lightbox/back-to-top still animate identically.
- **Feel check**: open/close mobile menu, lightbox, FAQ — motion curves feel identical to before (this is a rename, not a retime).
- **Done when**: zero hand-typed cubic-beziers outside `@theme`, zero unnamed-easing transitions, build green.
