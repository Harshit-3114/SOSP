# 015 — Remove the fixed full-viewport grain overlay

- **Status**: DONE
- **Commit**: 2f0a818
- **Severity**: MEDIUM
- **Category**: 5 Performance (+6 Accessibility, reduced-transparency gap)
- **Estimated scope**: 1 file (`src/styles/global.css`), trivial

## Problem
`body::after` is a fixed, full-viewport, `z-index: 60` layer (above the z-50 header and every glass surface) carrying an SVG feTurbulence noise tile. It composites into every repaint/scroll alongside all backdrop-filters, for a texture at `opacity: .028` that is effectively invisible. It is also not covered by the `prefers-reduced-transparency` block.

```css
/* src/styles/global.css:179 — current */
body::after { content: ""; position: fixed; inset: 0; z-index: 60; pointer-events: none; opacity: .028; background-image: url("data:image/svg+xml,…feTurbulence…"); }
```

## Target
The `body::after` rule is deleted entirely. No replacement texture. (If texture is ever reintroduced, scope it to a single section pseudo-element — never a fixed full-viewport layer.)

## Repo conventions to follow
- Performance guardrail already applied elsewhere: blur decorations replaced with gradients (plan 006), header made solid (no backdrop cost). This extends the same rule to overlays.

## Steps
1. Delete the entire `body::after { … }` rule from `src/styles/global.css`.
2. Nothing else changes. (The reduced-transparency gap for grain disappears with the rule.)

## Boundaries
- Do NOT add any replacement overlay, noise, or texture anywhere.
- Do NOT touch glass classes, z-index scale, or header rules.

## Verification
- **Mechanical**: `npm run build` passes; `grep -n "body::after" src/styles/global.css` returns nothing.
- **Feel check**: scroll every page — visuals identical at a glance (grain was .028 opacity); DevTools Performance recording while scrolling shows no fixed-layer composite cost over the header.
- **Done when**: rule deleted, build green, no visual change other than (imperceptible) texture removal.
