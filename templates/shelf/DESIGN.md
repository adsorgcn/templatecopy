# Shelf — design direction

Shelf is a storefront for a small brand that makes physical things by hand. The demo brand is
**Fettlework**, a two-person stoneware studio that fires forty pieces at a time. Every decision
below comes from that one fact: things made by hand, in batches, from a material you can see.

## Motif: the dip line

A potter holds a pot by its foot and dips it rim-first into a bucket of glaze. Where the glaze
stops, a wavy line runs round the pot and the raw clay shows underneath. That line is the motif.

- **Every product drawing is generated from a potter's profile** (a half cross-section, the
  same thing a potter cuts into a wooden rib). `src/lib/pottery.ts` turns the profile into a
  front view, a top view, a close-up of the glaze edge and a dimensioned section drawing.
- **Glaze over raw clay**: each drawing has a glazed body, a bare foot, iron speckle, a lighter
  "break" where glaze thins on the rim, and glaze pooling darker in the bottom of open forms.
- **The test tile**: potters test glazes on small hanging tiles. Glaze choices across the site
  (hero, product page, shop filter, glaze library) are drawn as test tiles, with the hole for
  the nail and the dip line across the bottom.
- **The kiln card**: each product carries a firing number, cone, clay body, glaze code, pieces
  made and pieces left, set like a kiln-log label.
- **The chop mark**: the studio seal stamped into every foot. Used as logo, favicon and the
  stamp that lands when something goes on your shelf.
- **The shelf**: the cart is "your shelf". Pieces you add stand on a plank at the top of the
  drawer.

## The one interaction only this template has: glaze dip

Pick a glaze (a test tile) and the drawing is dipped again: a wavy curtain of the new glaze
runs from the rim down to the dip line, across every view in the gallery at once, interior
included. The foot stays raw. It runs on the home hero (the pot starts as bare bisque and is
dipped once on load), on product pages, and from the glaze dots on shop cards. With
`prefers-reduced-motion` the colour swaps instantly. Without JavaScript the tiles still work as
plain radio buttons inside the add-to-cart form.

## Palette

Few colours. Glaze colours belong to the products, not the interface.

| Token | Value | Use |
| --- | --- | --- |
| bisque | `#F2ECE3` | page ground (unglazed, once-fired clay) |
| clay | `#E7DDCF` | raised surfaces, product stages |
| espresso | `#2A1D15` | text, dark sections (13.9:1 on bisque) |
| umber | `#665040` | secondary text (6.4:1 on bisque, 5.6:1 on clay) |
| terracotta | `#9E421C` | the single accent: buttons, links, prices on sale (5.5:1 on bisque) |
| ember | `#D08A62` | the accent on espresso only (5.8:1) |
| oat-on-dark | `#C9B8A6` | secondary text on espresso (8.5:1) |

## Type

- **Fraunces Variable** (local, `@fontsource-variable/fraunces`, full axes) for display and
  reading. Headlines use `SOFT 100` and a high optical size so the serifs look pressed rather
  than cut; italic `WONK 1` for the single emphasised word in a headline.
- **Albert Sans Variable** (local, `@fontsource-variable/albert-sans`, weight axis) for
  interface, body copy, labels, prices and tables. Its open, slightly geometric shapes sit
  between the soft serif and the kiln-log labels. It has proportional figures only (no `tnum`
  feature), so `tabular-nums` on prices and kiln data has no effect with this face; the kiln
  card and size tables keep their numbers in a single left-aligned column instead.
- Fluid scale (rem, clamp): −1 `0.8125` · 0 `1.0625` · 1 `1.25→1.5` · 2 `1.6→2.25` ·
  3 `2.1→3.5` · 4 `2.75→6` · 5 `3.25→10`. Body line height 1.6, display 0.92–1.02.
- Small caps labels: Albert Sans 600, 0.75rem, letter-spacing 0.14em, uppercase.

## Grid and spacing

- 12 columns, gutter `clamp(16px, 2vw, 32px)`, outer margin `clamp(20px, 5vw, 96px)`,
  content max width 1680px (pages stay composed at 2560 wide).
- 8px spacing base: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192.
- Sections are separated by a "throwing line": three hand-drawn hairlines like the ridges a
  finger leaves on a wheel-thrown wall.

## Motion

- Dip: 1000ms ease-in-out curtain with a decaying wave.
- Reveal on scroll: 600ms rise of 16px, used sparingly (section heads, the kiln curve drawing
  itself in). All off under `prefers-reduced-motion`.
- Buttons press to 98%, links grow a wavy underline, the cart badge bumps, added pieces drop
  onto the shelf with a short settle.

## Accessibility and performance

- Skip link, visible terracotta focus ring, dialog-based drawer and zoom (Esc closes, focus
  returns), radios for every option, `aria-live` for cart and glaze changes.
- No third-party requests. Two local variable fonts, both preloaded, with metric-matched
  fallbacks so the first screen does not jump (Albert Sans over Arial: size-adjust 103.4%,
  ascent 91.9%, descent 24.2%, measured from the font files).
- Product drawings are inline SVG with fixed viewBoxes: no image requests, no layout shift.
- Share images: `public/og.png` (drawn by `npm run og`) and one card per product at
  `/og/products/<slug>.png`, rendered at build time from the same drawings with sharp. Their
  text is turned into outlines in the site's own faces (`src/lib/outline.ts`, opentype.js
  1.3.4 reading the static `@fontsource/fraunces` and `@fontsource/albert-sans` files, dev
  dependencies only), so they match the pages on any machine. The static Fraunces has no
  SOFT axis, so its serifs in the images are a little crisper than on the page.
  `public/apple-touch-icon.png` is the chop mark alone and has no text.
