# 014 — Complete reduced-motion end-states/delays; add prefers-contrast block

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: MEDIUM
- **Category**: 6 Accessibility (two findings, same CSS block)
- **Estimated scope**: 1 file (`src/styles/global.css`), small

## Problem
1. The reduced-motion block zeroes durations (`0.01ms !important`) but leaves animation-delay intact and leaves end-state transforms in place: hovers/press still jump-apply (press `scale(0.97)`, FAQ chevron `rotate-180` at `faq.astro:79`, Tailwind hover translates), and `both`-filled entrances sit invisible for their full delay (hero chips 460ms at `global.css:182-184`, menu links 300ms at `:170-178`) then pop.
2. No `prefers-contrast: more` handling exists anywhere (grep: 0 matches), so glass surfaces stay translucent under forced-contrast mode.

```css
/* src/styles/global.css:212-213 — current (abridged) */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
```

## Target
Inside the existing `@media (prefers-reduced-motion: reduce)` block add:
```css
  *, *::before, *::after { animation-delay: 0s !important; transition-delay: 0s !important; }
  .card-lift:hover, .card-lift:focus-within, .feature-cell:hover, .zoom-host:hover img, .quote-link:hover svg,
  .group:hover .btn-icon, button:active, .pressable:active, .nav-link:hover::after, .quote-link:hover::after,
  .group-open\\:rotate-180 { transform: none !important; }
  .nav-link::after, .quote-link::after { transform: scaleX(1) !important; }
```
Wait — underlines: `transform:none` would kill the resting `scaleX(0)`, so exclude underlines from the `none` list and keep the explicit `scaleX(1)` rule above them (do not include `.nav-link:hover::after`/`.quote-link:hover::after` in the `none` list; the final `scaleX(1) !important` rule already covers hover+resting states).

New block after the reduced-transparency block:
```css
@media (prefers-contrast: more) {
  .glass-dark, .glass-chip-dark { background: #06351c; backdrop-filter: none; -webkit-backdrop-filter: none; }
  .glass-light, .glass-card, .glass-tile { background: #ffffff; backdrop-filter: none; -webkit-backdrop-filter: none; border-width: 2px; }
}
```

## Repo conventions to follow
- Existing reduced block (`global.css:212-230`) already sets `transform:none` for `.card-lift:hover` etc. and `scaleX(1)` for `.nav-link::after` — extend that exact list/style, don’t restart it.
- Reduced-transparency block (`global.css:189-192`) is the exemplar format for the new contrast block.

## Steps
1. `src/styles/global.css` reduced-motion block: add the two rules from Target (delay reset; transform-none list **without** underline pseudos; keep existing underline `scaleX(1)` rule — verify it still exists at ~line 228 and don’t duplicate it).
2. Add the `prefers-contrast: more` block immediately after the `prefers-reduced-transparency` block.
3. No markup/JS changes.

## Boundaries
- Do NOT change the universal `0.01ms` timing reset or remove any existing reduced rules.
- Do NOT touch JS reduced-motion branches (settled, plan 010).
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; grep `prefers-contrast` in src returns the new block; grep `animation-delay: 0s` present.
- **Feel check**: DevTools Rendering → emulate reduced motion → reload homepage: hero chips and (mobile viewport) menu links are visible immediately (no invisible-then-pop), FAQ chevron flips instantly without rotation tween, buttons give color-only press feedback. Emulate `prefers-contrast: more` → glass panel/chips render near-solid with no blur.
- **Done when**: no positional end-states apply under reduced motion, no delayed invisible content, contrast-more media query present, build green.
