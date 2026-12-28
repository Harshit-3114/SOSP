# 030 — Fade the lightbox counter with image changes

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: LOW
- **Category**: 8 Missed opportunity (State indication)
- **Estimated scope**: 1 file (`src/pages/gallery.astro`), trivial

## Problem
The lightbox image transitions directionally (200ms, settled plan 007) but the position counter swaps instantly:

```js
// src/pages/gallery.astro:306 — current
counter.textContent = `${currentIndex + 1} / ${currentImages.length}`;
```

Purpose: **State indication** (current position). Frequency: occasional (within a lightbox session; rapid next-clicks must retarget, hence transitions not keyframes).

## Target
- `#lb-counter` gets `transition: opacity 150ms var(--ease-out);` in the page `<style>` (alongside existing `#lb-img` rules ~line 241).
- In `showImage()` where `counter.textContent` is set: fade out-in via WAAPI retargeting-safe: `counter.animate([{ opacity: 1 }, { opacity: 0.35 }], { duration: 75, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'forwards' })` then set text and animate back — or simpler CSS-only: set `counter.style.opacity = '0.35'`, update text after 75ms timeout, restore `''`. Prefer WAAPI two-step with `cancel` of prior animation (`counter.getAnimations().forEach(a => a.cancel())` first) so rapid clicks never strand the counter invisible.
- Reduced motion: existing universal block zeroes the CSS transition; WAAPI path must branch: if `matchMedia("(prefers-reduced-motion: reduce)").matches`, set text directly with no animation.

## Repo conventions to follow
- Lightbox motion exemplar: `#lb-img` 200ms `cubic-bezier(0.23, 1, 0.32, 1)` entry + directional classes (`gallery.astro:241-247`) — counter uses the same curve at 150ms total.
- All lightbox JS is vanilla in the page `<script>` — keep it there, no new files.

## Steps
1. `gallery.astro` `<style>`: add `#lb-counter { transition: opacity 150ms cubic-bezier(0.23, 1, 0.32, 1); }` next to the `#lb-img` rules (or `var(--ease-out)` if plan 019 has tokenized page CSS by then — either is correct; do not mix both in one rule).
2. `gallery.astro` `showImage()`: replace the bare `counter.textContent = …` line with the Target WAAPI sequence (cancel prior animations → fade to .35 over 75ms → set text → fade to 1 over 75ms; reduced-motion direct set).
3. Confirm counter final opacity is 1 after rapid next/prev spam (cancel + fill handling).

## Boundaries
- Do NOT change image transition logic, counter format (`n / total`), or lightbox keyboard handling.
- Do NOT animate counter position/size — opacity only.
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; grep `lb-counter` shows transition rule + WAAPI call.
- **Feel check**: open lightbox, click next/prev rapidly 10× — counter fades in sync, never sticks invisible or shows stale number at rest; Esc/close unchanged; reduced-motion → instant counter updates.
- **Done when**: counter fades with image changes, rapid navigation safe, build green.
