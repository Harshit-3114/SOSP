# 029 — 404 page one-shot entrance

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: LOW
- **Category**: 8 Missed opportunity (Preventing a jarring change + Delight, rare tier)
- **Estimated scope**: 1 file (`src/pages/404.astro`), trivial

## Problem
The 404 section (`404.astro:7-16`) teleports in fully rendered on a cold landing from a dead link/search result. It’s the site’s rarest page — the one place a brief entrance is allowed — but currently has none (CTA hover only).

## Target
The section content gets the house one-shot entrance, shortened for err-page context:
```html
<section class="… hero-in-404 …">
```
with CSS added to `src/styles/global.css`:
```css
.hero-in-404 { animation: hero-rise 400ms var(--ease-out) both; }
```
`hero-rise` (existing keyframes: opacity 0 + translateY(16px) + scale(.97) → settled; blur term removed by plan 013 if executed — this plan works with either version). No stagger (single block). Reduced motion: existing universal block collapses duration to 0.01ms with `both` fill → ends visible instantly; verify no rule makes it start hidden permanently.

## Repo conventions to follow
- `hero-rise`/`hero-in` is the house mount entrance (`global.css:151-152`, used by hero panel `index.astro:17`). At 400ms this stays in marketing tier; do not invent a new keyframe.
- Page is `band-green` (post contrast-scheme) — entrance is opacity/transform only, readable at every frame.

## Steps
1. `global.css`: add `.hero-in-404 { animation: hero-rise 400ms var(--ease-out) both; }` adjacent to `.hero-in`.
2. `404.astro:7`: add class `hero-in-404` to the `<section>` class list. Nothing else changes.

## Boundaries
- Do NOT add JS, delays, loops, or stagger. Do NOT change copy, colors, or the CTA.
- If `hero-rise` keyframes have drifted (plan 013 status), verify they still end at `opacity: 1; transform: none` before applying; if not, STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; grep `hero-in-404` in src = 2 (css + 404 class).
- **Feel check**: visit `/nonexistent-page` — content materializes once in ~400ms, no blank-flash of hidden content afterwards; reload — same single entrance; reduced-motion emulation → content immediately visible (no 400ms invisibility, since duration collapses and fill ends visible).
- **Done when**: 404 mounts with one 400ms rise, no-JS/reduced paths fully visible, build green.
