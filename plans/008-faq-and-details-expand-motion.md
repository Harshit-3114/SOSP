# 008 — Animate FAQ and form-details expansion instead of teleporting

- **Status**: DONE
- **Commit**: f5fe39b
- **Severity**: MEDIUM
- **Category**: 4 Interruptibility (+8 Missed opportunity)
- **Estimated scope**: 2 files, small

## Problem
Native `<details>` toggles content instantly while the chevron rotates 300ms (`faq.astro:75,78,80-82`) — mismatched, non-reversible motion (AUDIT §4: expand/collapse must use retargeting transitions). The same seam exists in `EnquiryForm.astro`'s optional-details `<details>` (summary + grid content appears instantly).

## Target
Content expands/collapses via `grid-template-rows: 0fr ↔ 1fr` + opacity, **250ms `cubic-bezier(0.23, 1, 0.32, 1)`** (AUDIT §2 dropdown budget 150–250ms), retargetable mid-motion because it's a transition, not keyframes.

## Repo conventions to follow
- FAQ items are server-rendered from the `faqs` array — markup change applies to the single template.
- Chevron rotation (`group-open:rotate-180 transition-transform duration-300`) stays; only the content side changes. Optionally retime chevron to 250ms to match.

## Steps
1. `faq.astro` template: wrap the answer `<div class="px-5 ..."><p>…</p></div>` as:
   ```html
   <div class="faq-answer"><div class="overflow-hidden px-5 md:px-6 pb-5 md:pb-6"><p class="…">{faq.a}</p></div></div>
   ```
   Adding the wrapper's padding: move padding classes from the outer answer div to the inner div as shown (visual spacing unchanged when open).
2. `faq.astro` `<style>` (add one if none exists in the file): 
   ```css
   .faq-answer { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 250ms cubic-bezier(0.23, 1, 0.32, 1); }
   details[open] .faq-answer { grid-template-rows: 1fr; }
   .faq-answer > div { min-height: 0; }
   ```
3. `EnquiryForm.astro`: apply the same wrapper pattern to the optional-details content: wrap the inner grid div in `<div class="details-answer"><div class="overflow-hidden">…grid…</div></div>` with matching CSS (class `details-answer`, same 250ms curve) in the component's `<style>` — note the component currently has no style block; add one. The `<details>` element there needs the same `details[open]` selector scoped by class (e.g. `.enquiry-details[open] .details-answer`).
4. Search engines/no-JS: content remains in DOM and reachable (details semantics unchanged; grid 0fr only affects visual height). No JS changes.

## Boundaries
- Do NOT convert `<details>` to JS accordions or change FAQ copy/data.
- Do NOT touch the chevron rotation direction or summary styles beyond step 1.

## Verification
- **Mechanical**: `npm run build` passes; FAQ answers present in static HTML.
- **Feel check**: open/close FAQ items mid-animation (spam clicks) — height retargets from current position, chevron and content agree. Same for form "Add company details". With JS disabled, details still toggle (native) with the CSS transition.
- **Done when**: both expand/collapse seams animate smoothly and reversibly at 250ms.
