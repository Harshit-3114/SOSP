# 028 — Success check icon in form status line

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: LOW
- **Category**: 8 Missed opportunity (Delight/Feedback, rare tier)
- **Estimated scope**: 1 file (`src/components/EnquiryForm.astro`), small

## Problem
Form success is plain text in the status `<p id={statusId} role="status">` (`EnquiryForm.astro:121`) animated in by `showStatusAnimated` (:172). A successful enquiry is the site’s rare, high-emotion moment — the one place the delight budget is allowed — but renders with no confirmation marker. Purpose: **Delight + Feedback**. Frequency: rare.

## Target
- Status `<p>` contains a leading inline check icon span: `<span class="status-icon" aria-hidden="true">✓svg</span>` using the existing inline-SVG icon system (`Icon.astro` name `check_circle` or `check`) — check what the component already imports; do not add an icon font.
- Icon hidden (`display:none` via class `hidden`) for error/throttle states; shown only when `showStatusAnimated(text, ok)` is called with `ok === true`.
- On success show: WAAPI entrance on the icon span — `[{ transform: 'scale(.95)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }]`, `{ duration: 200, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'backwards' }` — same moment the status text fades in (no added delay).
- Reduced motion: opacity-only entrance (`[{opacity:0},{opacity:1}]`, 200ms) — branch on `matchMedia("(prefers-reduced-motion: reduce)")` in the helper.

## Repo conventions to follow
- Status entrance exemplar: existing `showStatusAnimated` (remove `hidden` → reflow → visible classes, `global.css` tokens, 200ms) at `EnquiryForm.astro:172-183` — the icon animation hooks into that same call; error calls pass `ok=false` and must not show the icon.
- Icons are inline SVG via `Icon.astro`/`icon-paths.ts` (no icon font since the font elimination) — reuse `check_circle` if present in `icon-paths.ts`, else `check`.

## Steps
1. `EnquiryForm.astro` status `<p>`: insert `<span class="status-icon hidden" aria-hidden="true"><Icon name="check_circle" class="inline-block align-[-2px] mr-1" /></span>` as first child (adjust icon name to one present in `icon-paths.ts`; if neither `check_circle` nor `check` exists, STOP and report).
2. In `showStatusAnimated(text, ok)`: after existing show logic, if `ok` → unhide icon span (remove `hidden`) and run the WAAPI scale/opacity entrance (or opacity-only under reduced motion); if not `ok` → add `hidden` back to the icon span.
3. Ensure the icon does not affect the status text content for screen readers (`aria-hidden="true"` on the span; the `<p role="status">` text remains the announcement).

## Boundaries
- Do NOT change status copy, color logic, validation, fetch payload, or tracking calls.
- Do NOT animate error/throttle states with the icon. No bounce/spring overshoot (crisp industrial personality).
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; grep `status-icon` in EnquiryForm.astro present in markup + helper.
- **Feel check**: submit a valid enquiry (test endpoint) — check pops in sync with the status fade, ≤200ms, no layout shift; submit invalid (empty required) — red status text only, no icon; resubmit valid after error — icon appears correctly.
- **Done when**: success shows animated check within the existing 200ms entrance, errors unchanged, build green.
