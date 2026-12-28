# 023 — Hover restraint: non-interactive lift/zoom, sheen duration, tile hovers

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: LOW
- **Category**: 1 Purpose & frequency + 2 Easing & duration
- **Estimated scope**: 2 files (`src/styles/global.css`, `src/pages/index.astro`), small
- **Note for executor**: these motions were added in the later liquid-glass pass at the site owner’s direction (richer feel). This plan records the playbook-preferred end state; the owner may reject individual items at review — execute exactly as written, flag every deviation in the report.

## Problem
Three decorative hover motions sit on non-interactive surfaces seen tens of times per session (playbook §1: remove or drastically reduce; §2: UI under 300ms):
1. Product/affiliation cards lift (`translateY(-4px)`) and their photos zoom (`scale(1.06)`) on hover even though the card surface itself is not clickable (the quote link below the image is) — `index.astro:90-91` cards with `.card-lift`/`.zoom-host`.
2. CTA sheen sweep runs 450ms on every primary-CTA hover (`global.css:135`), over the 300ms UI budget; hover is already signalled by background change + lift + press.
3. Non-interactive feature/stat tiles move/lighten on hover (`.feature-cell:hover` translate, `.glass-tile:hover` lighten) — fake affordance on tiles that do nothing when clicked.

## Target
- `.card-lift:hover/.zoom-host:hover img` rules: **deleted** (cards keep shadow/border-color hover via `.card-lift` transition list minus transform; remove `transform` from the `.card-lift` transition property list too: `transition: box-shadow 250ms var(--ease-out), border-color 250ms var(--ease-out)`).
- `.btn-sheen::after` transition: `transform 450ms` → `transform 300ms var(--ease-out)`.
- `.feature-cell:hover`: transform removed (keep `background-color: rgba(255,255,255,.10)` hover wash); `.glass-tile:hover` background change kept (color-only, no movement) — delete nothing there. `.zoom-host img` transition property removed with its hover rule (keep class on markup harmlessly, or leave classes in place — do not edit markup for class removal).

## Repo conventions to follow
- Gallery clickable-image zoom (`gallery.astro:188,230`, 250ms) is the sanctioned affordance case — untouched by this plan.
- Shadow-only card hovers elsewhere (profile/clients grids, `transition-[box-shadow] duration-200`) are the settled pattern being restored here.

## Steps
1. `global.css` `.card-lift`: change transition list to `box-shadow 250ms var(--ease-out), border-color 250ms var(--ease-out)`.
2. `global.css` hover media block: delete the `.card-lift:hover, .card-lift:focus-within { … }` transform/box-shadow rule and the `.zoom-host:hover img { transform: scale(1.06); }` rule. Keep `.btn-icon`, `.glass-tile:hover`, `.quote-link:hover svg`, `.feature-cell:hover` rules in that block.
3. `global.css` `.zoom-host img { transition: transform 300ms var(--ease-in-out); }`: delete the rule (no longer any transform to transition).
4. `global.css` `.btn-sheen::after`: `450ms` → `300ms`.
5. `global.css` `.feature-cell:hover`: remove `transform: translateY(-3px);`, keep background-color. Also remove `transform` from `.feature-cell` transition list → `transition: background-color 250ms var(--ease-out)`.
6. Reduced-motion block: remove now-dead `.card-lift:hover… .zoom-host:hover img` selectors from the `transform: none` list if present (harmless to leave, but clean them).

## Boundaries
- Do NOT touch gallery zoom, quote-link arrow/underline, nav underline, or any active/press states.
- Do NOT remove `card-lift`/`zoom-host` classes from markup (dead classes are harmless; removing them is a separate cleanup).
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; grep `translateY(-4px)` and `scale(1.06)` in `global.css` return nothing; sheen shows 300ms.
- **Feel check**: hover product/member/feature cards — only shadow/border respond, nothing moves; CTA sheen still sweeps but briskly; gallery thumbnails still zoom on hover (clickable affordance preserved).
- **Done when**: no lift/zoom on non-interactive cards, sheen ≤300ms, build green.
