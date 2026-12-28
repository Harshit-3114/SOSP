# 016 — Logo marquee: CSS keyframes + static wrap under reduced motion

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: MEDIUM
- **Category**: 5 Performance + 6 Accessibility (same component)
- **Estimated scope**: 1 file (`src/components/LogoCarousel.tsx`), medium

## Problem
The marquee is driven forever by a Framer Motion rAF `animate()` loop (`client:load`), with synchronous `scrollWidth` reads and a ResizeObserver restart — main-thread work a predetermined `translateX(-50%)` loop could do on the compositor. Worse, under `prefers-reduced-motion` the effect returns early (`LogoCarousel.tsx:32`) leaving `x=0` with the duplicated logo set clipped off-canvas in `overflow-hidden` — unreachable, unlike the header ticker which wraps statically.

```tsx
// src/components/LogoCarousel.tsx:31-51 — current (abridged)
const startAnimation = () => { if (mq.matches) return; … const halfWidth = track.scrollWidth / 2; …
  controlsRef.current = animate(x, [start, -halfWidth], { duration: 20 * (remainingDistance / halfWidth), ease: "linear", onComplete: … }); };
```

## Target
- Track is plain CSS: `animation: logo-scroll 20s linear infinite;` with `@keyframes logo-scroll { to { transform: translateX(-50%); } }` (content is duplicated once, so -50% loops seamlessly at any container width — no measuring).
- Pause on hover/focus via `animation-play-state: paused` class toggled by the existing handlers (position preserved automatically, like the ticker at `Header.astro:114-124`).
- Reduced motion: animation off, track becomes a wrapping static row: container `overflow: visible`, track `flex-wrap: wrap`, animation `none` — all logos reachable by scroll/focus.

## Repo conventions to follow
- Ticker exemplar: `Header.astro:114-124` (`.ticker-track` keyframes + `.paused` play-state + reduced wrap rules in `global.css:217-225`). Mirror that pattern exactly.
- Pause/resume handlers already exist (`handlePause`/`handleResume` calling `controls.stop()`) — keep their triggers, change only the mechanism.

## Steps
1. `LogoCarousel.tsx`: remove `animate`/`useMotionValue` usage, `controlsRef`, `lastHalfWidthRef`, the ResizeObserver and `startAnimation` logic. Keep: `clients` data, pause-on-hover/focus handlers (now toggling a `paused` boolean state that sets `animationPlayState`), reduced-motion `change` listener (now toggling a `reduced` boolean state).
2. Track element: replace `style={{ x }}` motion.div with a plain `<div>` whose className adds `logo-track` and style `animationPlayState: paused.current ? 'paused' : 'running'` (or a `paused` class — match ticker pattern: class `paused` with CSS `.logo-track.paused { animation-play-state: paused; }`).
3. Add CSS (component `<style>` or global.css — global.css preferred, next to ticker rules): `.logo-track { animation: logo-scroll 20s linear infinite; } @keyframes logo-scroll { to { transform: translateX(-50%); } } .logo-track.paused { animation-play-state: paused; }`
4. Reduced motion: when `reduced` is true, container className swaps `overflow-hidden` → `overflow-visible`, track gets `flex-wrap: wrap` and animation disabled (inline style or conditional class). Implement via the existing `mq` listener setting state; initial state from `mq.matches` on mount.
5. Keep `tabIndex={0}`, `role="region"`, aria-label, duplicated-set `aria-hidden`, and logo markup unchanged.

## Boundaries
- Do NOT change the client list, logo assets, track speed (20s per set-width), or pause triggers.
- Do NOT touch HeroCarousel/Header ticker (settled patterns).
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; `grep -n "animate(" src/components/LogoCarousel.tsx` returns nothing; no `scrollWidth` reads remain.
- **Feel check**: logos scroll seamlessly (no jump at loop point); hover/focus pauses in place and resumes from the same spot (no snap to start — regression-check the old plan-003 bug); resize window — no jump/restart; emulate reduced motion → all logos laid out statically and reachable by scrolling the page.
- **Done when**: no rAF marquee, no layout reads, reduced-motion logos all reachable, loop seamless at any width.
