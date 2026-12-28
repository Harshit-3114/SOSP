# 002 — Remove routine scroll reveals, keep one staggered focal entrance

- **Status**: DONE
- **Commit**: f5fe39b
- **Severity**: HIGH
- **Category**: 1 Purpose & frequency (+7 Cohesion stagger)
- **Estimated scope**: 3 files, medium

## Problem
Every section on index/profile animates in with the same generic fade-rise (`ScrollReveal.tsx:61` `{ duration: 0.6, ease: "easeOut" }`, hidden `{ opacity: 0, y: 24 }`; `RevealSection.tsx:13-24` y/x ±32). AUDIT §1: animations seen tens of times/day must be removed or drastically reduced — "It looks cool" is not a purpose. The reveals carry no state or spatial information.

## Target
- Section reveals deleted everywhere **except** the homepage features strip, which becomes the single focal entrance with per-card stagger (30–80ms steps, decorative only, never blocking interaction).
- Retained reveal: duration ≤300ms, `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, travel ≤16px.

## Repo conventions to follow
- `ScrollReveal` SSR renders visible (no opacity:0 in static HTML) — preserve that: content must never depend on JS to be seen.
- `RevealSection` API: `className`, `delay`, `direction` props (`RevealSection.tsx:11`).

## Steps
1. `src/pages/index.astro`: remove `RevealSection` wrappers from all sections **except** the features strip (currently used at lines ~43, 73, 167, 210, 259, 271, 322 — grep to confirm current lines). Unwrap: keep the inner markup/classes exactly, drop only the wrapper component (its inner `<div className={className}>` content stays in place).
2. Features strip restructure for stagger: keep the outer container div; inside the 3-column grid, wrap each of the three feature cards in its own `ScrollReveal` with `transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1], delay: i * 0.06 }}` (i = 0,1,2) and variants `hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 }`. Card markup/classes unchanged.
3. `src/pages/profile.astro`: remove both `RevealSection` wrappers (confirm via grep), preserving inner markup.
4. Remove now-unused `RevealSection` imports from both pages (keep `ScrollReveal` import on index if step 2 uses it; remove from profile if unused). Do NOT delete `RevealSection.tsx`/`ScrollReveal.tsx` files in this plan (plan 010 touches reduced-motion inside ScrollReveal).
5. If any other page imports RevealSection and grep shows zero remaining usages site-wide after steps 1–3, leave the component files in place (plan 011 handles dead code separately only for AnimatedCounter).

## Boundaries
- Do NOT change section copy, order, or layout classes beyond wrapper removal / features restructure.
- Do NOT touch HeroCarousel, LogoCarousel, or page-transition fade.

## Verification
- **Mechanical**: `npm run build` passes; homepage HTML contains all section content server-rendered.
- **Feel check**: load homepage — content is simply there (no staggered sections rising on every scroll); features cards enter once, quickly, in sequence. Scroll fast: no blank sections waiting for animation.
- **Done when**: only the features strip animates on the homepage; no reveals anywhere on profile; build green.
