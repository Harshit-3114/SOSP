# 013 — Cap hero glass blur and drop filter from hero-rise

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: HIGH
- **Category**: 5 Performance (+3 Physicality scale nitpick)
- **Estimated scope**: 1 file (`src/styles/global.css`), small

## Problem
The hero panel uses `backdrop-filter: blur(26px) saturate(175%)` — above the <20px transition-time blur cap — over a backdrop that crossfades every 4 seconds, with nested chip blurs compounding the repaint cost. `hero-rise` also animates `filter: blur(6px)`, repainting the whole panel subtree every frame for 500–600ms, and starts at `scale(.985)`, outside the .90–.97 entrance band used elsewhere (menu .97, lightbox .95).

```css
/* src/styles/global.css:126 — current (abridged) */
.glass-dark { background: linear-gradient(135deg, rgba(0,52,26,.64), rgba(0,90,45,.48)); backdrop-filter: blur(26px) saturate(175%); … }
@keyframes hero-rise { from { opacity: 0; transform: translateY(16px) scale(.985); filter: blur(6px); } to { opacity: 1; transform: none; filter: blur(0); } }
```

## Target
```css
.glass-dark { background: linear-gradient(135deg, rgba(0,52,26,.72), rgba(0,90,45,.58)); backdrop-filter: blur(16px) saturate(160%); -webkit-backdrop-filter: blur(16px) saturate(160%); border: 1px solid rgba(255,255,255,.38); box-shadow: inset 0 1px 0 rgba(255,255,255,.32), 0 24px 60px rgba(0,30,15,.28); color: #ffffff; }
@keyframes hero-rise { from { opacity: 0; transform: translateY(16px) scale(.97); } to { opacity: 1; transform: none; } }
```
Opacity raised .64/.48 → .72/.58 to hold text contrast at the lower blur. Nested `.glass-chip-dark` stays `blur(14px)` (under cap, small chips).

## Repo conventions to follow
- Hero crossfade blur mask is 2px for 300ms (`HeroCarousel.astro:39-40`) — the house pattern of minimal transition blur; this plan extends it to the panel.
- Entrance scale band exemplar: mobile menu `scale-[0.97]` (`Header.astro:86`), lightbox `scale(0.95)` (`gallery.astro`).

## Steps
1. `src/styles/global.css` `.glass-dark`: replace background alphas and blur exactly as Target (keep border/shadow/color lines unchanged).
2. `src/styles/global.css` `@keyframes hero-rise`: replace with Target version (drop both `filter` declarations, `.985` → `.97`).
3. No other files. `.hero-in`/`.hero-chip` animation declarations unchanged.

## Boundaries
- Do NOT touch `.glass-light`, `.glass-tile`, `.glass-chip-dark` (plan 018), hero crossfade timing (plan 012, settled), or hero markup/copy.
- Do NOT change panel padding/radius/size.
- If a step doesn’t match the code you find (drift since the commit stamp), STOP and report instead of improvising.

## Verification
- **Mechanical**: `npm run build` passes; `grep -n "blur(26px)" src/styles/global.css` returns nothing; `filter:` absent from `@keyframes hero-rise`.
- **Feel check**: load homepage at 10% playback (DevTools Animations panel) — panel rises/scales with no visible blur wash; text stays crisp throughout; contrast over bright photo areas still passes a quick eyeball (white on deep green).
- **Done when**: panel blur ≤16px, no animated filter in hero-rise, entrance scale .97, build green.
