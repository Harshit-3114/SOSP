# 003 — Make logo carousel resume without restarting from zero

- **Status**: DONE
- **Commit**: f5fe39b
- **Severity**: MEDIUM
- **Category**: 4 Interruptibility (+5 Performance resize)
- **Estimated scope**: 1 file, small

## Problem
`src/components/LogoCarousel.tsx` `startAnimation()` always runs `animate(x, [0, -halfWidth], { duration: 20, ease: "linear", repeat: Infinity })`. It is called on every resume (mouseleave/focusout) and on every `ResizeObserver` fire, so pausing then resuming — or any container resize — snaps the track back to position 0. AUDIT §4: transitions/springs must retarget from current state; keyframe-style restarts from zero are the defect.

## Target
- Resume continues from the current `x` value toward `-halfWidth` with duration proportional to remaining distance at the same linear speed: `duration = 20 * (remainingDistance / halfWidth)`.
- Resize: recompute `halfWidth` (debounced ~150ms), restart only if it changed by >1px, again from current `x` normalized into `[-halfWidth, 0]`.
- Keep: `ease: "linear"`, hover/focus pause, reduced-motion early return, duplicate-set `aria-hidden`.

## Repo conventions to follow
- Pause/resume handlers already exist (`LogoCarousel.tsx` `handlePause`/`handleResume`); extend them, don't restructure the component.
- MotionValue `x` is the existing state source (`useMotionValue(0)`).

## Steps
1. In `startAnimation`, capture `const current = x.get()`, normalize: `const start = ((current % halfWidth) - halfWidth) % halfWidth` → value in `(-halfWidth, 0]`; set `x.set(start)` only if different.
2. Animate from `start` to `-halfWidth` with `duration: 20 * (Math.abs(start) / halfWidth)` (guard halfWidth 0 → return).
3. `ResizeObserver`: wrap the callback in a 150ms debounce; store last halfWidth in a ref; skip restart when |new − last| ≤ 1.
4. `repeat` handling: single-run animation to `-halfWidth`, then `onComplete` restarts from 0 (seamless because content is duplicated) — i.e. replace `repeat: Infinity, repeatType: "loop"` with a completion callback that calls the start function again. Pause (`controls.stop()`) already freezes at current x — keep.

## Boundaries
- Do NOT change markup, client list, styles, or the 20s full-loop speed.
- Do NOT touch HeroCarousel/Header ticker (their pause already preserves position via CSS/animation state).

## Verification
- **Mechanical**: `npm run build` passes.
- **Feel check**: hover the carousel to pause, move away — motion resumes from where it stopped, no snap to the start. Resize the browser window — no jump. Keyboard-focus the region, tab away and back — same continuity.
- **Done when**: pause/resume and resize never reset position; loop remains seamless.
