# 010 — Complete prefers-reduced-motion coverage (JS reveals, scrolls, toggles)

- **Status**: DONE
- **Commit**: f5fe39b
- **Severity**: MEDIUM
- **Category**: 6 Accessibility
- **Estimated scope**: 5 files, small-medium

## Problem
Reduced-motion handling is partial: CSS covers ticker/hero only (`global.css:130-140`); JS-driven motion ignores it — `ScrollReveal`/`RevealSection` (600ms y/x travel, survived as the one focal reveal from plan 002), `AnimatedCounter` (deleted in plan 011 — if that lands first, skip its part), hardcoded `behavior: "smooth"` in `Layout.astro` back-to-top and `EnquiryForm.astro` `scrollIntoView`, mobile-menu 300ms timer/transitions (`Header.astro`), and one-shot `matchMedia` reads in HeroCarousel/LogoCarousel (OS toggle mid-session never applies; hero toggle stays misleadingly labelled).

## Target
- Reduced-motion users: no position changes; opacity/color feedback preserved (AUDIT §6: "keep transitions that aid comprehension, remove position changes" — not a blanket kill).
- JS: `useReducedMotion()` (Framer) / `matchMedia` branches per component.
- CSS: one block covering transform-based hover/press motion while preserving opacity/color transitions.

## Repo conventions to follow
- Existing exemplars to imitate: `HeroCarousel.astro` autoplay guard (`reducedMotion` const) and `LogoCarousel.tsx` early return — extend those patterns rather than inventing new ones.
- Framer Motion `useReducedMotion` is the library-standard hook (already a dependency via framer-motion).

## Steps
1. `ScrollReveal.tsx`: `const reduce = useReducedMotion();` — when true, force `initial="visible"` behavior (render visible immediately, no hidden state) and `transition={{ duration: 0 }}`. Keep SSR-visible behavior unchanged.
2. `global.css` reduced-motion block: after existing rules add:
   ```css
   @media (prefers-reduced-motion: reduce) {
     *, *::before, *::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
     .ticker-track { animation: none !important; }
     #ticker-toggle, #hero-toggle { display: none; }
   }
   ```
   (Place the universal rule first, specific overrides after; opacity state changes still occur instantly — state is preserved, movement is removed.)
3. `Layout.astro` back-to-top click: `behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"`.
4. `EnquiryForm.astro` prefill `scrollIntoView`: same ternary for `behavior`.
5. `Header.astro` mobile menu: compute `const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches` in the script; close timer delay uses `reduceMotion ? 0 : 300` (coordinate with plan 004's timer changes — apply on top of its final code).
6. `HeroCarousel.astro` + `LogoCarousel.tsx`: subscribe to the media query `change` event — on change, re-evaluate (stop autoplay/animation if now reduced; restart if no longer reduced and not manually paused). Hide hero toggle under reduced motion via CSS in step 2 (`#hero-toggle` covered there); ticker toggle likewise.
7. Ticker under reduced motion: with animation none, messages 2–3 are clipped by `overflow-hidden h-9` — inside the same media block add `.ticker-track { flex-wrap: wrap; white-space: normal; }` and allow the ticker bar height to grow (`height: auto` on its container is not directly targetable — instead scope: the ticker container has no id; add CSS targeting it via a new utility class added in markup `ticker-bar` in this step: `.ticker-bar { height: auto; min-height: 2.25rem; padding-block: 0.25rem; }` under reduce only). Add `ticker-bar` class to that container div in `Header.astro`.

## Boundaries
- Do NOT remove the pause controls for non-reduced users.
- Do NOT add a manual reduced-motion toggle in UI — honor the OS setting only (AUDIT §6).
- If plan 002 already deleted ScrollReveal usages except the focal features reveal, step 1 still applies to that remaining usage.

## Verification
- **Mechanical**: `npm run build` passes.
- **Feel check**: DevTools Rendering → emulate `prefers-reduced-motion: reduce`, reload: no section travel, no ticker scroll (all messages readable, bar may wrap taller), hero static on slide 1 with no toggle button, carousel static, back-to-top jumps instantly, menu opens instantly. Toggle the emulation off/on mid-session — loops stop/start accordingly. Opacity/color feedback (hover states, status text) still visible.
- **Done when**: zero positional animation under reduced motion on all pages; state feedback preserved.
