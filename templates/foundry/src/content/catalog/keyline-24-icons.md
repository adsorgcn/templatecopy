---
title: Keyline 24 Interface Icons
category: Icon Sets
price: 52
summary: 480 optically balanced 24x24px vector interface icons engineered with currentColor strokes, zero transform matrices and a 48-icon free sampler.
tagline: Mathematical optical volume across circles, squares and diagonals.
specimenMode: icons
artVariant: keyline-24
sampleText: 24px Keyline Grid · 480 Vector Paths · Stroke 1.25–2.25px
formats:
  - .svg
  - .woff2
  - .zip
itemCount: 480 icons
packageSize: 310 kB
version: 4.0.0
released: 2026-12-15
axes: 24x24px viewBox · live stroke-width 1.25px–2.5px
features:
  - Live stroke SVG
  - Outlined SVG
  - Symbol sprite
  - Astro props wrapper
  - 48-icon trial pack
freeTrial: true
featured: true
order: 4
paymentKey: keyline-24-icons
specs:
  - label: Master grid
    value: 24×24px with 2px outer safe margin
  - label: Keyline templates
    value: Ø20px circle · 18×18px square · 20×16px & 16×20px rectangles
  - label: Stroke architecture
    value: Non-destructive currentColor center-stroke (1.75px default)
  - label: Categories
    value: 14 sets (Navigation, Typography, Files, Media, Commerce, System...)
  - label: Average SVG weight
    value: 240 bytes per icon (hand-flattened path coordinates)
changelog:
  - version: 4.0.0
    date: 2026-12-15
    note: Added 60 typography, Bezier node, baseline grid and file-archive glyphs; reduced average SVG path payload by 22%.
  - version: 3.4.0
    date: 2026-07-03
    note: Shipped zero-runtime Astro component wrapper accepting size, strokeWidth and title props.
  - version: 3.0.0
    date: 2025-12-12
    note: Re-audited all 420 icons against optical area parity so triangular warning signs match square document icons in visual weight.
---

If you draw a `20×20px` square beside a `20×20px` circle, the square covers 27% more surface area and dominates the toolbar. **Keyline 24 Interface Icons** solves optical unevenness at the root by locking every glyph to four calibrated geometric containers: a `20px` diameter circle, an `18×18px` square, and `20×16px` / `16×20px` aspect rectangles.

## Hand-Minimized `<path>` Geometry

Automated vector exports litter SVGs with nested `<g>` groups, `transform="matrix(...)"` wrappers and six-decimal floating points. Every single icon in Keyline 24 is normalized to integer and half-pixel coordinates inside `viewBox="0 0 24 24"`:

- **Live Stroke Flexibility:** Scale `stroke-width` in CSS from `1.25px` (hairline editorial) to `2.25px` (compact 16px dense toolbars) and flip `stroke-linecap` between `round` and `square` without breaking path joins.
- **Three Production Formats:** Ships as individual live-stroke `.svg` files, merged `<symbol>` sprites, outlined fill `.svg` masters for print layout, and a tree-shakable `.astro` component map.
