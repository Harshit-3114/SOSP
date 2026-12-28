# 009 — Give form status and product chip a brief confirmation motion

- **Status**: DONE
- **Commit**: f5fe39b
- **Severity**: LOW
- **Category**: 8 Missed opportunity
- **Estimated scope**: 1 file, small

## Problem
`EnquiryForm.astro` feedback teleports: `showStatus()` swaps text/class instantly, the submit label flips to "Sending…" abruptly, and the prefilled "Enquiring about" chip pops in with no transition. Submission success is a rare, high-emotion moment with no confirmation beat (AUDIT §8).

## Target
- Status line: `opacity 0 + translateY(4px)` → visible, **200ms `cubic-bezier(0.23, 1, 0.32, 1)`**, `filter: blur(2px)` cleared by end of transition (AUDIT §7 crossfade mask — keep blur ≤2px, §5).
- Submit label crossfade masked with the same 2px blur over 150ms.
- Product chip: fade/slide in 200ms same curve when unhidden.
- No bounce, no movement beyond 4px (crisp industrial personality).

## Repo conventions to follow
- Status element: `<p id={statusId} role="status" aria-live="polite">` in `EnquiryForm.astro`; `showStatus()` sets `className` wholesale — extend it rather than adding a parallel system.
- Button label swap lives in the same component script (`originalText` restore in `finally`).

## Steps
1. Status element: add classes `transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] opacity-0 translate-y-1 blur-[2px]` initially (it starts `hidden` — adjust: keep `hidden` until first show, then in `showStatus` remove `hidden`, force reflow (`void status.offsetHeight`), then swap to `opacity-100 translate-y-0 blur-0`). Implement helper `showStatusAnimated(text, ok)` used by success/error/throttle paths; keep existing color class logic (`text-primary` / `text-red-600`).
2. Submit button: in the sending state, wrap label swap: add `blur-[2px] opacity-70` classes to the button at send start, remove on completion (150–200ms transitions already present via `transition-all` — if plan 005 changed the button to a targeted list, include `filter`/`opacity` in that list).
3. Chip: give `#${formId}-chip` (both instances render from the one component) classes `transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] opacity-0 translate-y-1`; in the prefill code, after removing `hidden`, requestAnimationFrame-remove `opacity-0 translate-y-1`. On success reset, re-add `hidden` (instant hide on reset is fine).
4. Reduced motion: plan 010's global block neutralizes movement; ensure this plan's classes don't fight it (transitions only).

## Boundaries
- Do NOT change validation logic, fetch payload, tracking calls, or status copy.
- Do NOT add a toast/notification system — motion on the existing status line only.

## Verification
- **Mechanical**: `npm run build` passes.
- **Feel check**: submit valid and invalid forms — status fades/slides in (≤4px travel), label change is masked, no layout jump; spam submit during Sending — state stays coherent. Prefilled `?product=process-drum` chip eases in on load.
- **Done when**: all form feedback changes animate at 200ms ease-out with no positional teleports.
