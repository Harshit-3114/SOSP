# 018 — Solidify glass-light surfaces and glass tiles (drop inert backdrop blur)

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: MEDIUM
- **Category**: 5 Performance
- **Estimated scope**: 1 file (`src/styles/global.css`), small

## Problem
`.glass-light` carries `backdrop-filter: blur(20px) saturate(160%)` but is used on (a) the transform-animated mobile menu panel — backdrop repaint through its 300ms scale/translate transition — and (b) 40px icon orbs over uniform backgrounds where blur is visually inert yet still forces backdrop sampling. `.glass-tile` similarly keeps `blur(12px)` over smooth radial gradients on static cards.

```css
/* src/styles/global.css:125,128 — current (abridged) */
.glass-light { background: linear-gradient(135deg, rgba(255,255,255,.92), rgba(255,255,255,.78)); backdrop-filter: blur(20px) saturate(160%); … }
.glass-tile { background-color: rgba(255,255,255,.10); backdrop-filter: blur(12px) saturate(150%); … transition: background-color 250ms var(--ease-out); }
```

## Target
```css
.glass-light { background: linear-gradient(135deg, rgba(255,255,255,.97), rgba(255,255,255,.93)); border: 1px solid rgba(255,255,255,.8); box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 16px 40px rgba(0,60,30,.12); }
.glass-tile { background-color: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.28); box-shadow: inset 0 1px 0 rgba(255,255,255,.22); transition: background-color 250ms var(--ease-out); }
```
(No `backdrop-filter` declarations remain in either rule; fills raised so contrast over imagery is unchanged.)

## Repo conventions to follow
- Header already went solid for the same reason (`global.css:130` `.glass-header { background: #ffffff; }`) — this plan aligns the remaining light glass with that decision.
- Reduced-transparency block (`global.css:189-192`) already forces solid fills — after this change those overrides become no-ops for these classes; leave the block untouched.

## Steps
1. `src/styles/global.css` `.glass-light`: replace background alphas (.92/.78 → .97/.93) and delete both `backdrop-filter` declarations.
2. `src/styles/global.css` `.glass-tile`: raise background-color .10 → .14, delete both `backdrop-filter` declarations. Keep border/shadow/transition lines.
3. No markup changes (`glass-light`/`glass-tile` class names stay).

## Boundaries
- Do NOT touch `.glass-dark`/`.glass-chip-dark` (plan 013), `.glass-card` (already gradient-only), or the reduced-transparency block.
- Do NOT change any usage sites.
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; `grep -n "backdrop-filter" src/styles/global.css` returns only `.glass-dark` and `.glass-chip-dark` lines.
- **Feel check**: open mobile menu while scrolling behind it — panel is a clean near-white sheet, no ghosting; contact icon orbs and green-band tiles look unchanged; DevTools Performance scroll recording shows no backdrop-filter repaint warnings.
- **Done when**: zero backdrop-filter on light surfaces/tiles, visuals unchanged, build green.
