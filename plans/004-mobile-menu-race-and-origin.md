# 004 — Fix mobile menu close-timer race; add origin-connected entry

- **Status**: DONE
- **Commit**: f5fe39b
- **Severity**: MEDIUM
- **Category**: 4 Interruptibility (+8 Missed opportunity: menu origin)
- **Estimated scope**: 1 file, small

## Problem
1. Race: `closeMenu()` in `src/components/Header.astro` schedules `setTimeout(..., 300)` that unconditionally hides the menu and restores scroll. Reopening within 300ms leaves the timer armed — it then hides the open menu while `aria-expanded="true"`. `openMenu()` never clears a pending timer.
2. Entry: the panel drops with `-translate-y-2 opacity-0` + `transition-all duration-300` and no connection to the hamburger trigger (top-right).

## Target
- Opening always cancels any pending close timer; the close callback also guards on `aria-expanded="false"` before hiding.
- Entry: `scale(0.97 → 1)` + opacity + existing translate, `transform-origin: top right`, 300ms `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` (plan 001 token; if 001 not yet applied use the literal cubic-bezier in arbitrary classes).

## Repo conventions to follow
- Existing `openMenu`/`closeMenu` functions and class toggles in `Header.astro` script — extend them, keep the rAF class-removal pattern.
- Esc-to-close + focus return already implemented in the same script — do not regress.

## Steps
1. Add `let closeTimer;` near `btn/menu/overlay` consts. In `closeMenu()`: `clearTimeout(closeTimer); closeTimer = setTimeout(() => { if (btn.getAttribute("aria-expanded") === "true") return; ...hide... }, 300)`.
2. In `openMenu()`: first line `clearTimeout(closeTimer);`.
3. Panel classes: replace `-translate-y-2 opacity-0` initial state with `-translate-y-2 opacity-0 scale-[0.97]` plus inline origin via class `[transform-origin:top_right]`; change `transition-all duration-300` → `transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]`. In `openMenu`'s rAF also remove `scale-[0.97]`; in `closeMenu` re-add it.
4. Reduced motion: plan 010 handles global reduced-motion CSS; also here compute `const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches` in the script and use delay `reduceMotion ? 0 : 300` for the close timer if plan 010 has not already centralized this — coordinate at execution time, do not duplicate logic if 010 landed first.

## Boundaries
- Do NOT change menu content, links, or the overlay element.
- Do NOT touch desktop nav or ticker JS (except reading the existing script).

## Verification
- **Mechanical**: `npm run build` passes.
- **Feel check**: open menu, close it, reopen within 300ms repeatedly — menu must never vanish while expanded=true and scroll must stay locked while open. Spam the hamburger 5× fast — final state always matches `aria-expanded`. Panel grows from the hamburger corner (top-right), never from nothing.
- **Done when**: race reproduced-then-fixed; entry connects to trigger.
