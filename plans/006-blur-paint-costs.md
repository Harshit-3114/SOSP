# 006 — Replace blur-filter decorations with gradients; drop inert backdrop-blur

- **Status**: DONE
- **Commit**: f5fe39b
- **Severity**: MEDIUM
- **Category**: 5 Performance
- **Estimated scope**: 3 files, small

## Problem
Four decorative divs use `blur-3xl` (64px filter) on 320–384px circles (`profile.astro:217-218`, `products.astro:166-167`) — the filter repaints while ancestor reveals transform (AUDIT §5: unbounded blur/filter effects are expensive, especially in Safari). Eight more elements carry `backdrop-blur-sm` over solid `bg-primary` (`profile.astro:16,231,236`, `products.astro:180,185,190,195`, `cabreel.astro:13`) where the blur is visually inert (nothing behind varies) but forces backdrop repaint on scroll.

## Target
- Blur circles → equivalent `radial-gradient` backgrounds (no filter property at all).
- `backdrop-blur-sm` removed everywhere listed; the `bg-white/5` tint alone gives the same appearance over solid green.

## Repo conventions to follow
- Existing decorative gradients in the codebase use Tailwind `bg-gradient-to-*` utilities; inline `style="background: radial-gradient(...)"` is acceptable for these one-off blobs.

## Steps
1. `profile.astro:217`: replace `<div class="absolute -right-20 -top-20 w-96 h-96 rounded-full bg-secondary opacity-20 blur-3xl"></div>` with `<div class="absolute -right-20 -top-20 w-96 h-96 rounded-full opacity-20" style="background: radial-gradient(closest-side, var(--color-secondary), transparent);"></div>`.
2. `profile.astro:218`: same for the success-green blob: `style="background: radial-gradient(closest-side, var(--color-success-green), transparent);"`, drop `bg-success-green` + `blur-3xl`, keep `opacity-10`.
3. `products.astro:166-167`: same two replacements (w-80 h-80, opacity-20 / opacity-10).
4. Remove `backdrop-blur-sm` from the 8 listed elements (keep `bg-white/5`); no other class changes.

## Boundaries
- Do NOT change the surrounding sections' layout or colors beyond the blob rendering.
- If plan 005 already removed the `group-hover:scale-*` classes from these divs, keep them removed.

## Verification
- **Mechanical**: `npm run build` passes; grep `blur-3xl|backdrop-blur` in `src/` returns 0.
- **Feel check**: profile/products sections look identical (soft color glow in corners); scrolling through them no longer repaints filter layers (DevTools Performance: no long filter repaints during scroll).
- **Done when**: zero blur-filter utilities remain; visuals unchanged.
