# Design System: Shree Om Sai Packaging (SOSP)

> Stitch generation source of truth. The production site tokens live in
> `src/styles/global.css` (`@theme`); this file translates them into
> Stitch's semantic design language. Where they conflict, the shipped
> tokens win.

## 1. Visual Theme & Atmosphere

A restrained, plant-floor industrial interface — like a well-kept factory
office: deep machinery green, steel grays, generously spaced product
photography, and short factual copy that a purchase manager can forward
internally. Density 4/10 "Daily App Balanced": readable marketing pages,
never a cockpit. Variance 6/10 "Offset Asymmetric": left-aligned heroes
over real plant photography, alternating product rows, no centered hero.
Motion 5/10 "Fluid CSS": fast ease-out responses and spring-like press
feedback, no theatrical animation. Trust comes from real drums, real
certifications and real numbers — never decoration.

## 2. Color Palette & Roles

One accent hue only (deep industrial green scale). Saturation discipline
comes from the dark value and neutral dominance, not from hue variety.

- **Canvas Mist** (#F8F9FA) — Page background, alternate section fill
- **Pure Surface** (#FFFFFF) — Cards, header, form fields
- **Deep Industrial Green** (#006B31) — The single accent: primary brand, headings, links, active states, focus rings (6.67:1 on white)
- **CTA Green** (#007D38) — Primary button fill only, darkened so white label text passes WCAG AA (5.26:1)
- **Charcoal Ink** (#1A1A1A) — Footer background, deepest neutral. Never pure black (#000000 is banned)
- **Moss Gray** (#3D4A3E) — Secondary body text on light surfaces (9.34:1 on white)
- **Whisper Border** (#E1E1E1) — 1px structural borders, input outlines
- **Steel Surface** (#F3F4F5) — Recessed panels, icon chips, skeleton fills

Rules: neutrals dominate every screen (≥80% of pixels). Green appears as
accent, CTA fill, active states and thin rules — never as large-area
image filters or gradients behind body text (except the dark green
footer and green essence panel). No purple/blue neon, no glow shadows,
no warm/cool gray mixing within a screen.

## 3. Typography Rules

- **Display / Headings:** Hanken Grotesk — track-tight (-0.02em), weight-driven hierarchy (700–800 headings, color does the rest). Scale: H1 clamp(2.5rem, 5vw, 4rem), H2 clamp(1.75rem, 3vw, 2.25rem), H3 1.25rem.
- **Body:** Hanken Grotesk 400/500 — relaxed leading (1.6–1.75), maximum 65ch line length, minimum 1rem. (The current production site uses Inter for body text as a legacy exception; all new Stitch screens use Hanken throughout for one-family cohesion.)
- **Mono / Labels:** JetBrains Mono — uppercase micro-labels, spec chips, timestamps, form metadata. Letter-spaced +0.08em, never below 12px.
- **Banned:** Inter for new screens, generic serif families (Times New Roman, Georgia), system-only stacks as a design voice, uppercase body paragraphs, text smaller than 12px anywhere.

## 4. Component Stylings

- **Buttons:** Flat industrial rectangles with slight 6px radius, no glow. Primary = CTA Green fill, white 14px semibold uppercase label. Tactile press: scale(0.97) on :active over 160ms ease-out — feedback on press, never on release. Exactly **one** primary button per view; secondary actions are outline/ghost buttons in Deep Industrial Green.
- **Cards:** Used only where elevation communicates hierarchy (product cards). 12px radius, 1px Whisper Border, whisper shadow tinted green-gray (0 4px 16px rgba(0,80,40,0.08)). No nested cards. Product imagery is real plant photography, full-bleed top, with the product name as a real heading — never text baked over busy photo areas.
- **Inputs:** Label above input (12px uppercase mono-green), 16px text (prevents iOS zoom), 1px Whisper Border, focus ring 2px Deep Industrial Green. Helper text below in Moss Gray. Errors inline under the field in red-600 with icon; summary status announced via a polite live region.
- **Chips & badges:** Small mono uppercase spec chips (size, capacity, certifications) — factual numbers only, never invented prices or fake ratings.
- **Loaders:** None decorative. Page transitions are a simple 180ms fade; content must never depend on JavaScript to become visible.
- **Empty states:** Composed explanation + one clear action (e.g. "No downloads yet — view the product brochure").

## 5. Layout Principles

- Max-width containment 1280px centered, generous side padding (16px mobile → 32px desktop).
- CSS Grid for product/feature layouts; no flex percentage math, no overlapping elements — every element occupies its own clean zone; photography and text never visually collide (scrim panels carry text, minimum 85% opacity at the text edge).
- Hero: left-aligned over real plant photography, asymmetric whitespace, one primary CTA + one outline secondary. Never centered. Never a filler scroll cue.
- No generic rows of 3 identical cards: product showcases use asymmetric grids or alternating zig-zag rows with spec chips.
- Sections breathe: vertical rhythm `clamp(3rem, 8vw, 6rem)`, more space above headings than below.
- Full-height sections use `min-h-[100svh]`-style small-viewport units, never `h-screen`.

## 6. Motion & Interaction

- Curves are tokens, not improvisation: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- Springs for interactive elements: stiffness 100, damping 20 (weighty, no bounce) where a spring system is used; CSS ease-out elsewhere. Durations: press 160ms, dropdowns/menus 200–300ms, page fade 180ms. Nothing interactive exceeds 300ms except the hero image crossfade (1000ms, marketing focal).
- Entrances are rare, not routine: at most one focal reveal per page, staggered 50ms steps, ≤16px travel. Scroll-triggered fade-up on every section is banned.
- Perpetual motion only where it carries content: the claims ticker and client logo marquee (both linear, both pausable). Everything else is still at rest.
- Animate `transform` and `opacity` only — never layout properties, never `filter: blur()` above 2px transiently.
- `prefers-reduced-motion`: drop all position changes, keep opacity/color state feedback, disable ticker/carousel autoplay. This is mandatory, not optional polish.

## 7. Responsive Rules

- Mobile-first collapse below 768px: every multi-column layout becomes a single column, no exceptions; no horizontal scroll ever.
- Headline sizes scale with `clamp()`; body never below 1rem.
- All interactive elements ≥44px tap targets; inputs ≥16px font.
- Inline hero imagery stacks below the headline on mobile.
- Desktop nav collapses to a full-width menu panel anchored under the header; it must never dim itself, trap focus incorrectly, or cover the header bar.
- Safe areas: honor `env(safe-area-inset-*)` on fixed header, footer and floating actions (`viewport-fit=cover` always set).

## 8. Anti-Patterns (Banned)

NEVER DO:
- No emojis anywhere; icons are inline SVG only (the site ships no icon font)
- No Inter in new screens; no generic serif fonts; no system-font design voice
- No pure black `#000000`; no neon/outer glow shadows; no purple-blue gradients
- No oversaturated accents beyond the single Deep Industrial Green scale
- No gradient text on large headers (weight and color carry hierarchy)
- No overlapping elements — text never sits on busy photography without a solid scrim
- No centered hero layout; no "3 equal cards" feature rows; no nested cards
- No filler UI text ("Scroll to explore", swipe hints, bouncing chevrons)
- No fake round numbers, invented prices, star ratings or reviews
- No AI copywriting clichés ("Elevate", "Seamless", "Unleash", "Next-Gen", "revolutionize")
- No generic placeholder names ("John Doe", "Acme Corp") — use real client/company names only
- No broken image links; every image is a real asset with descriptive alt text and explicit dimensions
- No animation on keyboard-initiated or high-frequency actions; no `ease-in` curves on UI
- No `scale(0)` entrances; nothing appears from nothing
- No `user-scalable=no` or `maximum-scale=1` — fix input font size instead
