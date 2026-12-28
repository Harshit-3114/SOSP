# SOS Packaging — Design System

## Brand Overview

- **Company**: SOS Packaging (Shree Om Sai Packaging)
- **Industry**: Industrial manufacturing — steel cable drums, corrugated steel drums, M.S spools/bobbins, process drums, M.S tie rods
- **Tagline**: "Save Wood, Go Green"
- **Target Audience**: Cable industry manufacturers, electrical wire companies, industrial packaging buyers
- **Tone**: Professional, industrial, trustworthy, eco-conscious, established (since 2008)

## Visual Identity

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary` | `#006b31` | Deep green — main brand color, headers, links (6.67:1 on white) |
| `--color-primary-container` | `#00873f` | Lighter green — icon chips, accents (4.63:1 on white) |
| `--color-success-green` | `#007d38` | CTA green — darkened from `#00A54F` so white button text passes WCAG AA (5.26:1) |
| `--color-outline` | `#5f6f60` | Muted green-gray — labels/borders (≥4.85:1 on light surfaces) |
| `--color-industrial-black` | `#1a1a1a` | Near-black — footer background |
| `--color-surface-gray` | `#f5f5f5` | Light gray — section backgrounds |
| `--color-border-gray` | `#e1e1e1` | Border gray — input borders, dividers |

Gold (`#E8B830`) appears only on the brand-kit board (`brandkit/`), not in shipped site tokens. Tokens are defined in `src/styles/global.css` (`@theme`) — keep this table in sync with that file.

**Rationale**: Green represents eco-friendliness (the core value proposition — replacing wood with steel). The palette is industrial but approachable.

### Typography

- **Display/headings**: Hanken Grotesk (self-hosted, 600–800) — the brand voice
- **Body**: Inter (self-hosted, system-ui fallback) — intentional pairing: Hanken for voice, Inter for text
- **Labels**: JetBrains Mono (self-hosted)
- **Headings**: Extra Bold (800) / Bold (700)
- **Body**: Regular (400), Medium (500)
- **Scale**:
  - H1: 3rem–4rem (48px–64px)
  - H2: 1.875rem–2.25rem (30px–36px)
  - H3: 1.25rem–1.5rem (20px–24px)
  - Body: 0.875rem–1rem (14px–16px)
  - Small: 0.75rem–0.875rem (12px–14px)

### Spacing

- Section padding: `py-16` (64px) / `py-24` (96px)
- Max content width: `max-w-7xl` (1280px)
- Card gap: `gap-6` / `gap-8`
- Form elements: `px-4 py-2.5`

### Components

| Component | Style |
|-----------|-------|
| **Header** | Fixed top, white bg, shadow-sm, logo left, nav center, CTA right |
| **Buttons** | Rounded-md, 14px semibold, 12px/16px padding |
| **Cards** | White bg, rounded-lg, shadow-sm, hover:shadow-md |
| **Hero sections** | Gradient bg (`from-primary to-primary-light`), white text |
| **Forms** | White bg, gray border, rounded-md, focus:ring-primary |
| **Footer** | `#1a1a1a` bg, white text, 3-column grid |
| **Floating buttons** | Fixed bottom-right, circular, shadow-lg |

### Page Layouts

| Page | Layout |
|------|--------|
| Home | Hero → 3 feature cards → Products grid → Company profile → Memberships → Clients → Contact with form |
| Profile | Hero banner → About text with stats grid → Future plan section |
| Products | Hero banner → Product description blocks (alternating image/text) → Product range grid |
| Clients | Hero banner → About text → Features list |
| Contact | Hero banner → 2-column: contact info (left) + form (right) |

## Images & Media

Product images are placeholder colored divs (`bg-gradient-to-br from-primary/20 to-primary/5`) and should be replaced with actual product photography. The style for product images should be clean, well-lit industrial photography on neutral backgrounds.

---

## Stitch UI Redesign Prompt

```
Redesign the SOS Packaging website UI. This is an industrial manufacturing company that produces eco-friendly steel cable drums, corrugated steel drums, M.S spools, process drums, and M.S tie rods for the cable industry.

Brand context:
- Tagline: "Save Wood, Go Green" — eco-friendly value proposition
- Established November 2008, ISO 9001:2015 certified (TUV Rheinland)
- Based in Alwar, Rajasthan, India, with 4 units - 3 in Alwar, 1 in Reengus
- Monthly capacity: 450-500 MT, roughly 1,500 drums per month, daily: 45-50 drums

Design tokens to follow:
- Primary: Deep green (#1a5632) — represents eco-friendliness and nature
- Accent: Gold (#e8b830) — represents quality and trust
- Background sections alternate between white and light gray (#f5f5f5)
- Typography: Inter font family (headings bold/extrabold, body regular)

Pages to design:
1. HOME — Hero section with tagline, 3 feature cards (Custom Requests, ISO Certified, Capacity), products grid (6 products), company profile summary, memberships section, client section, contact info + quote form
2. PROFILE — Company background, stats (450-500 MT, ~1500 drums/month, 45-50/day, 2008, ISO, 4 units), future plan
3. PRODUCTS — Product descriptions with alternating layout, product category grid
4. CLIENTS — Company intro, bullet-point features list
5. CONTACT — Address/phone/email on left, quote form on right

Design goals:
- Look professional and trustworthy (industrial B2B audience)
- Feel environmentally conscious without being overly "nature" themed
- Clean, modern industrial aesthetic
- Easy navigation between products and contact/quote
- Mobile-responsive, accessible
```

---

## Keeping this document honest

The figures above are the ones the site actually shows. When the site's
content changes — capacity, unit count, certifications — update this file in
the same change, or the two drift apart and the redesign prompt ends up
quoting numbers the company no longer publishes.