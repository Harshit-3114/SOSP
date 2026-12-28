# 022 — Align ScrollReveal defaults to token curve; delete unused RevealSection

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: LOW
- **Category**: 5 Performance + 7 Cohesion (latent)
- **Estimated scope**: 3 files, small

## Problem
`ScrollReveal`’s default transition is Framer’s built-in weak curve at 600ms — not the house token (300ms, `cubic-bezier(0.23,1,0.32,1)`) that every live call site passes explicitly. `RevealSection.tsx` carries the same stale default and is now unused anywhere (verified: only its own definition matches in `src/`). Default variants/targets also use Framer `y` shorthands, which are not hardware-accelerated under load (playbook §5 prefers full transform strings).

```tsx
// src/components/ScrollReveal.tsx:25-28 — current
const defaultVariants = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
// src/components/ScrollReveal.tsx:63 — current
transition ?? { duration: 0.6, ease: "easeOut" }
```

## Target
- `ScrollReveal` default transition: `{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }`.
- Default variants use full transform strings: `hidden: { opacity: 0, transform: "translateY(16px)" }`, `visible: { opacity: 1, transform: "translateY(0px)" }`.
- Live call sites (`index.astro` features ×3, currently `variants={{ hidden: { opacity: 0, y: 16 }, … }}`) updated to the same transform-string form (values unchanged: 16px, 300ms, delays 0/0.06/0.12).
- `src/components/RevealSection.tsx` deleted (zero imports — re-verify with grep before deleting).

## Repo conventions to follow
- Exemplar: the features call sites themselves (`index.astro:51,60,69`) — 300ms, `[0.23, 1, 0.32, 1]`, `y: 16`, delays 0/60/120ms. This plan makes the library default match its only live usage.
- Reduced-motion branch (`useReducedMotion` → visible immediately, duration 0) is settled — do not alter its logic.

## Steps
1. Grep `RevealSection` in `src/` — expect hits only inside `RevealSection.tsx` itself. If any import exists, STOP and report drift instead of deleting.
2. Delete `src/components/RevealSection.tsx`.
3. `ScrollReveal.tsx`: change `defaultVariants` to the Target transform-string form; change the default transition to `{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }`.
4. `index.astro` features ×3: replace `y: 16` / `y: 0` in their inline variants with `transform: "translateY(16px)"` / `transform: "translateY(0px)"`. Keep delays/durations/easings byte-identical.

## Boundaries
- Do NOT change the features stagger timing, reduced-motion logic, or `once: true` behavior.
- Do NOT delete `ScrollReveal.tsx` (live on homepage features).
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; grep `RevealSection` in src = 0; grep `"easeOut"` in src/components = 0.
- **Feel check**: scroll homepage features into view — identical subtle rise/stagger as before; at 10% playback in DevTools the motion is transform-driven.
- **Done when**: defaults match token curve/duration, no dead component, no `y` shorthands in reveal variants, build green.
