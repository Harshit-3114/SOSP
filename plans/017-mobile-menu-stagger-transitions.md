# 017 — Mobile menu link stagger: transitions, capped total entry

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: MEDIUM
- **Category**: 4 Interruptibility + 2 Easing & duration
- **Estimated scope**: 2 files (`src/styles/global.css`, `src/components/Header.astro`), small-medium

## Problem
Links animate via `@keyframes menu-link-in` applied while `:not(.hidden)`: keyframes restart from zero on every reopen, keep running forward during close, and leave late links invisible-but-tappable during their delay (`animation-delay` up to 300ms + 350ms duration = last link settles at 650ms, over the 200–500ms drawer budget).

```css
/* src/styles/global.css:168-178 — current */
@keyframes menu-link-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
#mobile-menu:not(.hidden) a { animation: menu-link-in 350ms var(--ease-out) both; }
#mobile-menu:not(.hidden) a:nth-child(9) { animation-delay: 300ms; }
```

## Target
Transition-based stagger driven by a `menu-open` class (retargets mid-flight both directions):
```css
#mobile-menu a { opacity: 0; transform: translateY(10px); transition: opacity 300ms var(--ease-out), transform 300ms var(--ease-out); }
#mobile-menu.menu-open a { opacity: 1; transform: none; }
#mobile-menu.menu-open a:nth-child(1) { transition-delay: 0ms; }
… nth-child(2) 25ms, (3) 50ms, (4) 75ms, (5) 100ms, (6) 125ms, (7) 150ms, (8) 175ms, (9) 200ms …
#mobile-menu:not(.menu-open) a { transition-delay: 0s; }
```
Total worst-case entry = 200ms delay + 300ms = 500ms (drawer budget ceiling). On close, delays reset to 0 so links fade with the panel (300ms) instead of staggering backwards.

## Repo conventions to follow
- Panel itself already uses class-toggle transitions + rAF (`Header.astro:164-186` `openMenu`/`closeMenu`) — links follow the same mechanism.
- Token: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (`global.css` @theme).

## Steps
1. `global.css`: delete `@keyframes menu-link-in` and all `#mobile-menu:not(.hidden) a…` rules; add the Target rules (base state, `.menu-open` state, 9 nth-child delays at 25ms steps, `:not(.menu-open)` delay reset).
2. `Header.astro` `openMenu()`: inside the existing `requestAnimationFrame`, also `menu.classList.add("menu-open")`.
3. `Header.astro` `closeMenu()`: first line `menu.classList.remove("menu-open")` (before adding opacity classes) so links fade out with the panel via retargeted transitions.
4. Reduced motion: existing universal block zeroes durations/delays (plan 014 also resets delays explicitly) — no extra code.

## Boundaries
- Do NOT change panel/overlay timing (300ms drawer), the close-timer race fix, link markup, or focus/Esc handling.
- Do NOT stagger by JS timers.
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; `grep -n "menu-link-in" src/styles/global.css` returns nothing.
- **Feel check**: open menu — links cascade in quickly, all settled by ~500ms, none tappable-while-invisible; close mid-stagger (spam the hamburger 5×) — links fade out smoothly with the panel, never restart from zero; Esc closes cleanly.
- **Done when**: stagger is transition-driven, reverses mid-flight, total entry ≤500ms, build green.
