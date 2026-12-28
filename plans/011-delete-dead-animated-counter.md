# 011 — Delete dead AnimatedCounter component and its imports

- **Status**: DONE
- **Commit**: f5fe39b
- **Severity**: LOW
- **Category**: 5 Performance / dead code
- **Estimated scope**: 3 files, trivial

## Problem
`src/components/AnimatedCounter.tsx` is imported by `index.astro:5` and `profile.astro:5` but never instantiated anywhere in `src/` (grep `<AnimatedCounter` = 0 usages). It also carries latent issues if revived: per-frame `setState` count-up (~120 renders), no reduced-motion branch, no aria handling for the animated number.

## Target
Component and imports removed; zero references to `AnimatedCounter` in `src/`.

## Repo conventions to follow
- Dead-code hygiene: remove in the same change that proves it unused (grep evidence above + re-verify at execution time).

## Steps
1. Delete `src/components/AnimatedCounter.tsx`.
2. Remove its import line from `src/pages/index.astro` and `src/pages/profile.astro` frontmatter.
3. Grep `AnimatedCounter` in `src/` — expect 0 matches. (If a usage HAS appeared since f5fe39b, STOP and report drift instead of deleting.)

## Boundaries
- Do NOT touch `ScrollReveal`/`RevealSection` (plan 002 decides their fate).
- Do NOT add a replacement counter.

## Verification
- **Mechanical**: `npm run build` passes; grep confirms no references.
- **Done when**: file and imports gone, build green, no visual change (component was never rendered).
