# 012 — Mask hero crossfade double-exposure; keep 1000ms marketing duration

- **Status**: DONE
- **Commit**: f5fe39b
- **Severity**: LOW
- **Category**: 7 Cohesion (+2 Easing uncertainty)
- **Estimated scope**: 1 file, small

## Problem
Hero slides crossfade with plain `transition-opacity duration-1000` (`HeroCarousel.astro:23`): both images are partially visible mid-transition (double-exposure). AUDIT §7: mask jarring crossfades with subtle `filter: blur(2px)` during the transition. The 1000ms duration itself is acceptable here — AUDIT §2 allows longer for marketing/focal content, and this is the page's focal surface; `uncertain` from the audit, resolved by keeping duration and only masking the blend.

## Target
- During each slide change, outgoing + incoming slides carry `filter: blur(2px)`; blur clears by transition end. Net effect: soft blend instead of ghosting.
- Easing: use plan 001's `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for the opacity transition (replace Tailwind default curve).

## Repo conventions to follow
- Slide state lives in `HeroCarousel.astro` script (`showSlide` sets `style.opacity`); extend it — no new JS systems.
- Blur budget: AUDIT §5 — keep transition-time blur under 20px; 2px is the §7-prescribed value.

## Steps
1. `HeroCarousel.astro` CSS (add a `<style>` block in the component or extend existing): `.hero-slide { transition: opacity 1000ms cubic-bezier(0.23, 1, 0.32, 1), filter 300ms ease-out; } .hero-slide.crossfading { filter: blur(2px); }` — remove `duration-1000` from the img class (keep `transition-opacity` off; the stylesheet rule above governs).
2. In `showSlide(index)`: before changing opacities, add `crossfading` to the outgoing (current) and incoming slides; `setTimeout` 300ms to remove the class from both (store timeout, clear on rapid changes). Reduced-motion: autoplay already disabled under reduced motion (no crossfades occur) — no extra branch needed; manual pause unaffected.
3. Verify no other code sets `.hero-slide` opacity.

## Boundaries
- Do NOT change slide interval (4000ms), slide order, pause/hover/focus behavior, or image assets.
- Do NOT lengthen/shorten the 1000ms duration.

## Verification
- **Mechanical**: `npm run build` passes.
- **Feel check**: watch 2–3 hero transitions — mid-blend is soft with no sharp double-exposure ghosting; at 10% playback speed the blur is visible only mid-fade and fully clears. Pause button still works; rapid pause/resume doesn't strand a blurred slide.
- **Done when**: crossfades are blur-masked at 2px and clear cleanly every cycle.
