# 024 — rAF-throttle the header scroll handler

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: LOW
- **Category**: 5 Performance
- **Estimated scope**: 1 file (`src/components/Header.astro` inline script), trivial

## Problem
The header elevation toggle runs on every scroll event with no throttling, unlike the Layout scroll handlers which rAF-throttle:

```js
// src/components/Header.astro (inline script) — current
const siteHeader = document.getElementById("site-header");
const onScrollHeader = () => siteHeader?.classList.toggle("header-scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScrollHeader, { passive: true });
onScrollHeader();
```

## Target
```js
const siteHeader = document.getElementById("site-header");
let headerTicking = false;
const onScrollHeader = () => {
  if (headerTicking) return;
  headerTicking = true;
  requestAnimationFrame(() => {
    siteHeader?.classList.toggle("header-scrolled", window.scrollY > 8);
    headerTicking = false;
  });
};
window.addEventListener("scroll", onScrollHeader, { passive: true });
onScrollHeader();
```

## Repo conventions to follow
- Exemplar: `src/layouts/Layout.astro` back-to-top + scroll-progress handlers (rAF flag pattern, ~lines 204-231). Copy that shape exactly.

## Steps
1. `Header.astro` inline script: replace the 4-line header-scroll block with the Target block (same element id, same threshold 8, same class name).

## Boundaries
- Do NOT touch menu/ticker logic in the same inline script, the `.header-scrolled` CSS, or Layout handlers.
- If the block doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; grep `headerTicking` present once.
- **Feel check**: scroll slowly past 8px — header shadow transitions once at threshold, no flicker on fast scroll; no console errors.
- **Done when**: handler rAF-throttled, behavior identical, build green.
