# 025 — Blur-mask the Astro page fade transition

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: LOW
- **Category**: 7 Cohesion & tokens
- **Estimated scope**: 1 file (`src/styles/global.css`), small

## Problem
The router fade (`transition:animate="fade"` on `<html>`, `Layout.astro:24`) crossfades two full pages with visible double-exposure — inconsistent with the house pattern where crossfades are blur-masked (hero slides `blur(2px)`, form status `blur(2px)`).

## Target
View-transition pseudo-elements get the house mask:
```css
::view-transition-old(root) { animation: page-fade-out 200ms var(--ease-out) both; }
::view-transition-new(root) { animation: page-fade-in 200ms var(--ease-out) both; }
@keyframes page-fade-out { from { opacity: 1; filter: blur(0); } to { opacity: 0; filter: blur(2px); } }
@keyframes page-fade-in { from { opacity: 0; filter: blur(2px); } to { opacity: 1; filter: blur(0); } }
```
Reduced motion: inside the existing `@media (prefers-reduced-motion: reduce)` block add:
```css
  ::view-transition-old(root), ::view-transition-new(root) { animation: none !important; }
```
(filter blur stays ≤2px per §5 cap; duration 200ms = dropdown/transition tier, under 300ms budget.)

## Repo conventions to follow
- House mask exemplar: `HeroCarousel.astro:40` `.crossfading { filter: blur(2px); }` and form status `blur-[2px]` (`EnquiryForm.astro:121`).
- Keep Astro's `transition:animate="fade"` attribute as-is; this CSS only styles its pseudo-elements.

## Steps
1. `global.css`: add the Target keyframes + pseudo-element rules (place near the reduced-motion blocks so the override order works).
2. `global.css` reduced-motion block: add the Target override line.

## Boundaries
- Do NOT remove/change `transition:animate="fade"` in Layout.astro.
- Do NOT add custom router JS or change ClientRouter usage.
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; grep `view-transition` in src/styles = 4 rules + keyframes.
- **Feel check**: click through 3–4 pages — transitions show a soft 2px blur mid-fade instead of ghosted double text; at 10% playback the blur peaks mid-transition and fully clears; reduced-motion emulation → plain instant swap.
- **Done when**: page fades are blur-masked at 2px/200ms, reduced-motion unaffected, build green.
