# 007 — Gallery: stop auto-preloading 10 videos; animate lightbox image transitions

- **Status**: DONE
- **Commit**: f5fe39b
- **Severity**: MEDIUM
- **Category**: 5 Performance + 3 Physicality (+8 Missed opportunity: lightbox navigation)
- **Estimated scope**: 1 file, small

## Problem
1. The gallery template renders `<video preload="auto">` for every `video:true` item (10 items, `gallery.astro` data lines ~66–140, template ~214-222) — ten below-fold MP4s fetch/decode metadata on page load.
2. Lightbox entry is opacity-only (no initial transform — AUDIT §3 hunt: "pure-fade entrances with no initial transform"; target `scale(0.9–0.97)` + opacity 0). Prev/next swaps are instant `src` changes with no directional motion (AUDIT §8 seam).

## Target
- Videos: `preload="none"` + `poster` from the item's existing image field when the data shape provides one (inspect the item objects first; if a video item has no image field, omit poster rather than inventing one).
- Lightbox image: entry `opacity:0; transform: scale(0.95)` → `opacity:1; scale(1)`, 200ms `cubic-bezier(0.23,1,0.32,1)`, origin center (correct for modals). Prev/next: directional `translateX(±24px)→0` + opacity, 200ms `cubic-bezier(0.77,0,0.175,1)`.

## Repo conventions to follow
- Lightbox DOM is built in the client script (`gallery.astro` overlay creation + `svgIcon` helper from f5fe39b) — extend that script, keep its structure.
- Existing reduced-motion handling is centralized in plan 010; this plan's transitions are CSS-opacity/transform only and will be neutralized by plan 010's block — do not add separate JS reduced-motion branches here.

## Steps
1. In the video template: `preload="auto"` → `preload="none"`; add `poster={item.poster || item.image || undefined}` only if the data objects actually carry such a field (verify by reading the arrays; adapt the field name to reality and note it).
2. Lightbox CSS (in the page `<style>` or the overlay's generated markup): give `#lb-img` `transition: opacity 200ms cubic-bezier(0.23,1,0.32,1), transform 200ms cubic-bezier(0.23,1,0.32,1); transform: scale(0.95); opacity: 0;` and an `.lb-shown` state (`opacity:1; transform: scale(1)`) toggled in `showImage()`; for prev/next add a temporary directional class (`lb-from-left`/`lb-from-right` setting `transform: translateX(-24px)` / `translateX(24px)` before swap, cleared on next frame). Implement with the smallest JS changes that achieve this; keep counter/close/Esc behavior unchanged.
3. Keep overlay fade (300ms) as-is.

## Boundaries
- Do NOT change gallery data, grid markup, or video `controls/muted/playsinline` attributes.
- Do NOT add a video poster asset that doesn't already exist in the item data.

## Verification
- **Mechanical**: `npm run build` passes; network panel on `/gallery` shows no MP4 fetched before interaction.
- **Feel check**: open lightbox — image scales gently from 0.95; rapid prev/next clicks slide directionally and retarget cleanly (no restart-from-zero jumps); Esc/close unchanged.
- **Done when**: no video bytes on initial load; lightbox has transform-based entry + directional navigation.
