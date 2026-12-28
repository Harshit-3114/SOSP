# 020 — Press feedback on remaining button-styled anchors/tiles

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: LOW
- **Category**: 3 Physicality & origin (+8 Missed opportunity)
- **Estimated scope**: 5 files, trivial class additions

## Problem
`.pressable` (`scale(0.97)` on `:active`, 160ms `var(--ease-out)`, `global.css:112-118`) is applied to main CTAs, but several button-styled anchors/tiles sit outside the system so taps give no press confirmation — two of them (`products.astro` Enquire buttons, `404.astro` CTA) even list `scale` in their transition classes with nothing to animate:

```html
<!-- src/components/Header.astro:98 — current -->
<a href="/brochure.pdf" data-brochure="header_mobile" class="block mt-4 border …" download>
<!-- src/pages/products.astro:51 — current -->
<a href="/contact?product=…" class="inline-flex items-center gap-2 bg-success-green text-white … transition-[background-color,transform,scale] duration-200">
```

## Target
Each listed element gains the existing `pressable` class (no other class changes): mobile brochure (`Header.astro:98`), Enquire Now ×6 (`products.astro:51,67,91,107,131,147`), 404 CTA (`404.astro:13`), footer icon anchors ×2 (`Footer.astro:19,26` — add `pressable` alongside existing classes), gallery tiles (awards + initiatives templates, `gallery.astro:180,211` — the tile `<div>`s that JS makes clickable/`cursor:pointer`).

## Repo conventions to follow
- Exemplar: desktop Get a Quote (`Header.astro:74`) already carries `pressable btn-sheen btn-primary-grad`.
- `.pressable` transition is `scale 160ms var(--ease-out)` — where an element also has a Tailwind `transition-[…]` utility, the utility layer wins for `transition` property; both already include `scale` in their lists on products/404, and on gallery tiles add `pressable` only (their existing `transition-[box-shadow]` on the tile div stays for shadow; the img zoom is separate).

## Steps
1. `Header.astro:98`: add `pressable` to the mobile brochure anchor class list.
2. `products.astro`: add `pressable` to all six Enquire Now anchors.
3. `404.astro:13`: add `pressable` to the Back-to-Home anchor.
4. `Footer.astro:19,26`: add `pressable` to both social/contact icon anchors.
5. `gallery.astro`: add `pressable` to the awards tile template div (~line 180) and initiatives tile template div (~line 211).
6. Verify no element already has `pressable` twice; do not add it to text links (nav, inline links, footer text links) or `<summary>` toggles.

## Boundaries
- Do NOT add scale to text links, nav links, FAQ summaries, or lightbox prev/next (native `<button>` already covered by the global `button:active` rule).
- Do NOT change any element’s layout classes beyond appending `pressable`.
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; grep `pressable` count in src increases by exactly the listed sites (1 + 6 + 1 + 2 + 2 = 12 additions).
- **Feel check**: on touch device (or DevTools device toolbar), press each: immediate subtle scale-down on finger-down, spring back on release; holding-and-dragging-off cancels cleanly.
- **Done when**: all listed elements scale on `:active`, no duplicates, build green.
