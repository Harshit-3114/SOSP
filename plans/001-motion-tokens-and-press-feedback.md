# 001 — Add motion tokens and standardize press feedback

- **Status**: DONE
- **Commit**: f5fe39b
- **Severity**: LOW
- **Category**: 7 Cohesion & tokens (+3 Physicality)
- **Estimated scope**: 4 files, small

## Problem
No motion tokens exist. Durations/easings are hand-typed per component (`src/styles/global.css:14-70` @theme has colors/fonts only; grep `cubic-bezier` in `src/` = 0). Button press feedback timing is inconsistent because utility `transition-all duration-200/300` on individual buttons overrides the global `button { transition: scale 100ms ease-out }` (`global.css:102-108`), and primary CTAs are `<a>` elements with no `:active` feedback at all.

## Target
```css
/* in @theme in src/styles/global.css */
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
```
Press feedback (AUDIT §3 target): `transform: scale(0.97)` on `:active` with `transition: transform 160ms ease-out` — implemented via the independent `scale` property so it composes with Tailwind translate utilities:
```css
button, .pressable { transition: scale 160ms cubic-bezier(0.23, 1, 0.32, 1); }
button:active, .pressable:active { scale: 0.97; }
```

## Repo conventions to follow
- Tokens live in `@theme` in `src/styles/global.css` (colors/fonts there today); add `--ease-*` there.
- Existing exemplar: `global.css:102-108` button press recipe (0.97 scale) — keep the value, fix only timing/source.

## Steps
1. `src/styles/global.css` `@theme`: add the three `--ease-*` tokens exactly as above.
2. `src/styles/global.css` button rules: change `transition: scale 100ms ease-out` → `transition: scale 160ms var(--ease-out)`; add `.pressable { transition: scale 160ms var(--ease-out); } .pressable:active { scale: 0.97; }`.
3. Add class `pressable` (keeping existing classes) to primary anchor CTAs only: Header desktop Get a Quote (`Header.astro`), mobile menu Get a Quote, hero Get a Quote (`index.astro`), floating WhatsApp + back-to-top (`Layout.astro`). Do NOT add to text nav links.
4. Menu/lightbox/back-to-top easing: replace `duration-300` on the mobile menu panel + overlay (`Header.astro:86,88`), lightbox overlay (`gallery.astro` overlay className), and back-to-top (`Layout.astro`) with `duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]` for the menu and `ease-[cubic-bezier(0.23,1,0.32,1)]` for lightbox/back-to-top. Durations unchanged (300ms is in budget for drawers/modals).

## Boundaries
- Do NOT touch HeroCarousel crossfade duration (plan 012), scroll reveals (plan 002), or hover zooms (plan 005).
- Do NOT add dependencies. Motion properties only — no markup restructuring beyond adding `pressable` classes.

## Verification
- **Mechanical**: `npm run build` passes (prepend Node 22.24 dir to PATH first — see README).
- **Feel check**: press a primary CTA slowly — scale responds on finger-down, springs back on release; press the form submit (200ms utility) and confirm it no longer feels slower than a header button. Menu opens with drawer curve.
- **Done when**: tokens exist in `@theme`; all primary CTAs give 160ms press feedback; menu uses drawer curve.
