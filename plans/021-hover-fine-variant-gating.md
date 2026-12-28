# 021 — Gate Tailwind hover motion behind (hover:hover) and (pointer:fine)

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: LOW
- **Category**: 6 Accessibility
- **Estimated scope**: 3 files, small

## Problem
Custom CSS hovers are correctly wrapped in `@media (hover: hover) and (pointer: fine)` (`global.css:141-147` etc.), but Tailwind `hover:` utilities compile to `@media (hover: hover)` **without** `pointer: fine` (verified in built CSS). On coarse-pointer devices that also report hover (tablets/foldables with stylus/mouse), taps fire and stick false-hover motion: WhatsApp `hover:-translate-y-1` (`Layout.astro:180`), hero CTA `hover:-translate-y-0.5` (`index.astro:29`), form submit (`EnquiryForm.astro:118`), gallery `group-hover:scale-105` (`gallery.astro:188,230`), and `.nav-link:hover::after` (`global.css:166`, missing the `and (pointer: fine)` its siblings have).

## Target
- New custom variant in `global.css` (Tailwind v4): `@custom-variant finehover (@media (hover: hover) and (pointer: fine));`
- Affected classes swapped: `hover:-translate-y-1` → `finehover:-translate-y-1`; `hover:-translate-y-0.5` → `finehover:-translate-y-0.5`; `group-hover:scale-105` → `finehover:group-hover:scale-105` (gallery templates).
- `.nav-link:hover::after` media query gains `and (pointer: fine)`.
- Color-only hovers (`hover:bg-*`, `hover:text-*`) are **not** swapped — they cause no movement and are safe on touch.

## Repo conventions to follow
- Sibling custom rules already use the exact query `@media (hover: hover) and (pointer: fine)` (`global.css:136,141,163,188`) — the custom variant must match it character-for-character in effect.

## Steps
1. `global.css`: add the `@custom-variant finehover …` line near the top (after the Tailwind import/@source lines). Change `@media (hover: hover)` at `.nav-link:hover::after` (~line 166) to `@media (hover: hover) and (pointer: fine)`.
2. Grep `hover:-translate-y` and `group-hover:scale` in `src/`; swap each movement utility to its `finehover:` form (known: `Layout.astro:180`, `index.astro:29`, `EnquiryForm.astro:118`, `gallery.astro:188` + `:230`).
3. Leave all color-only hover utilities untouched.
4. Build and grep dist CSS: the swapped utilities must appear inside a `pointer:fine` media query; the custom-CSS rules must remain JPEG.

## Boundaries
- Do NOT gate color/opacity hovers. Do NOT change durations/easings (plan 019 owns curves).
- If `finehover:group-hover:` stacking fails to compile to the expected media query in dist, STOP and report (fallback: custom CSS class for gallery zoom inside the existing gated block).
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; dist CSS contains `@media (hover:hover) and (pointer:fine)` wrapping translate/scale utilities; grep src for `hover:-translate` / `group-hover:scale` returns 0.
- **Feel check**: desktop mouse hover still lifts CTAs/zooms gallery thumbs; device-toolbar touch emulation (coarse pointer) — tapping no longer sticks hover lifts after release.
- **Done when**: all movement hovers gated by pointer:fine, desktop hover feel unchanged, build green.
