# 005 — Replace transition-all and decorative hover motion with targeted transitions

- **Status**: DONE
- **Commit**: f5fe39b
- **Severity**: MEDIUM
- **Category**: 1 Purpose & frequency + 5 Performance
- **Estimated scope**: 8 files, mechanical replacements

## Problem
`transition-all` appears ~60 times in `src/` (cards, inputs, buttons, floating actions). It animates every changing property including `box-shadow` paint on large cards for 200–300ms per hover — AUDIT §5: "`transition: all` animates unintended properties off-GPU — always a finding." Separately, decorative hover zooms/lifts run on non-interactive `<div>` cards (clients/profile grids) and 500ms image scales everywhere — motion with no state purpose at tens/day frequency (AUDIT §1).

## Target
- Every `transition-all` replaced by an explicit property list naming only what that element changes (transform/opacity/background-color/border-color/box-shadow as applicable).
- Hover lift (`hover:-translate-y-1`) removed from **non-interactive** card divs; shadow-only hover retained where it already exists, transitioned via `box-shadow` only.
- Image zooms (`group-hover:scale-105`): keep only on clickable gallery images (lightbox affordance), shortened to 250ms with `ease-[cubic-bezier(0.77,0,0.175,1)]`; remove from static product/team images (index product cards, profile team photos — their cards' links are below the image, zoom carries no information).
- Decorative circle zooms (`group-hover:scale-150/110` on profile/products background divs): delete those hover classes entirely (plan 006 removes the blur divs themselves; coordinate so this plan drops the hover classes, 006 replaces the divs).

## Repo conventions to follow
- Tailwind v4: targeted lists use arbitrary syntax `transition-[transform,box-shadow] duration-200` — commas inside arbitrary values need no spaces.
- Runtime shadow hover on interactive cards is the existing pattern (`hover:shadow-md` on index product cards) — keep the shadow, just transition it explicitly.

## Steps
1. Grep `transition-all` in `src/` and classify each site: (a) inputs/selects/textarea → `transition-[border-color,box-shadow] duration-200`; (b) buttons/CTAs → `transition-[background-color,transform,scale] duration-200` (plan 001 press scale rides the `scale` property); (c) cards → `transition-[box-shadow,transform] duration-300` only if interactive/retained lift, else remove lift classes and use `transition-[box-shadow] duration-200`; (d) floating buttons → `transition-[transform,opacity,background-color] duration-300`.
2. Remove `hover:-translate-y-1` / `hover:-translate-y-0.5` from non-interactive div cards (clients.astro grid cards, profile stat/info divs, gallery award divs that are not click targets). Keep `hover:shadow-*` where present.
3. `group-hover:scale-105 duration-500` images: index product cards + profile team → remove the scale classes entirely (keep `transition-none` off; just delete scale+duration classes). Gallery images (clickable) → `group-hover:scale-105 duration-250 ease-[cubic-bezier(0.77,0,0.175,1)]`.
4. Profile/products decorative circles: delete `group-hover:scale-150` / `group-hover:scale-110` classes (divs themselves handled in plan 006).
5. Verify zero `transition-all` remains in `src/` (grep) except any site you explicitly document in the PR description with reason.

## Boundaries
- Do NOT change layout, copy, or which elements are clickable.
- Do NOT touch hero carousel crossfade (plan 012) or ticker/logo marquees (constant linear motion is correct).

## Verification
- **Mechanical**: `npm run build` passes; `grep -r "transition-all" src` returns only documented exceptions.
- **Feel check**: hover a product card — no lift, no image zoom, shadow still responds; hover a gallery image — gentle 250ms zoom signals clickability; focus an input — border/ring transitions only, no size shift.
- **Done when**: no `transition-all` in runtime code; non-interactive cards don't move on hover.
