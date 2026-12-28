# 026 — Document the accordion grid-rows exception; contain its reflow

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: LOW
- **Category**: 5 Performance (accepted tradeoff, made explicit)
- **Estimated scope**: 2 files, trivial (comments + one containment property)

## Problem
FAQ (`faq.astro:89`) and form-details (`EnquiryForm.astro:126`) animate `grid-template-rows 0fr↔1fr` — layout animation that reflows content per frame, against the transform/opacity-only rule. For accordions/expands specifically this is the sanctioned exception (there is no transform-only way to animate intrinsic height without distorting content — a `scaleY` expand would squash text, which is worse). The tradeoff is currently implicit; this plan makes it explicit and contains the reflow to the card.

```css
/* src/pages/faq.astro:89 — current */
.faq-answer { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 250ms cubic-bezier(0.23, 1, 0.32, 1); }
details[open] .faq-answer { grid-template-rows: 1fr; }
```

## Target
Same mechanism, documented + contained:
```css
/* Accordion exception (AUDIT §5): intrinsic-height animation has no transform-only equivalent;
   scaleY would distort text. Grid-rows reflow is contained to this card via overflow:hidden + contain. */
.faq-answer { display: grid; grid-template-rows: 0fr; overflow: hidden; contain: layout; transition: grid-template-rows 250ms var(--ease-out); }
```
(EnquiryForm equivalent gets `overflow: hidden` on its grid wrapper if not already present via the inner div, plus the same comment. Curve written as `var(--ease-out)` — if plan 019 already tokenized it, keep its form and only add comment + containment.)

## Repo conventions to follow
- The 250ms `--ease-out` timing/shape is settled (plan 008) — this plan changes no values, only containment + documentation.
- Cards already have `overflow-hidden` (`card-pop … overflow-hidden` on FAQ items) — containment complements that, not replaces it.

## Steps
1. `faq.astro` style block: add the exception comment above `.faq-answer`; add `overflow: hidden; contain: layout;` to `.faq-answer`.
2. `EnquiryForm.astro` details CSS: add the same comment + `overflow: hidden; contain: layout;` to its grid-rows wrapper class.
3. No timing/curve/markup changes.

## Boundaries
- Do NOT convert accordions to JS, `scaleY`, or keyframe height animation.
- Do NOT change native `<details>` semantics (no-JS/SEO behavior is settled).
- If a step doesn’t match the code you find (drift), STOP and report.

## Verification
- **Mechanical**: `npm run build` passes; grep `Accordion exception` in src = 2 (faq + form).
- **Feel check**: open/close FAQ items and form details mid-animation (spam clicks) — identical smooth retargeting as before; content below the card does not shift beyond the card’s own growth (expected for an expanding accordion).
- **Done when**: exception documented in both places, reflow contained, behavior unchanged, build green.
