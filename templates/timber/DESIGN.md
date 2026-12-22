# timber — design direction

Demo brand: **Joinery & Stone** (`Joinery & Stone Workshop Ltd.`), an eleven-person residential renovation contractor, architectural cabinetmaking bench, glulam oak extension builder and dry-stone courtyard workshop. *"Kitchens, extensions and courtyards built to architectural drawings."*

Everything below is written so an owner's AI can rename the workshop, replace the commission sheets and swatch library, and keep the tactile craft monograph intact.

## Motif: the joiner's millwork sheet & numbered swatch board

Most residential contractor and kitchen-studio websites fall into one of two traps: either glossy dark-mode luxury showrooms with zero pricing transparency and zero technical substance, or cluttered local-trades landing pages full of stock interiors, rounded SaaS badges and vague "Request a Free Quote" popups.

Timber takes a third path—a **tactile craft monograph & joiner's shop-drawing ledger**:

1. **Tactile limestone & raw oak surfaces.** Warm limestone paper (`#F6F3EE`), raw planed oak panels (`#EAE3D6`), pale ash cells (`#EFEAE1`), crisp charcoal rules (`#1A1917`) and stepped mortise-and-tenon corner registration shoulders (`.millwork-sheet`, `.millwork-sheet-heavy`). Zero drop-shadows, zero rounded bento cards, zero gradient text.
2. **Forest moss & terracotta limewash ink.** Forest moss (`#244A36` paired with `#FAF8F4` lime-white ink at `>9.1 : 1` contrast) marks completed bench joinery, active swatches and primary actions. Terracotta clay (`#9E4224`) marks pre-renovation strip-out masonry surveys, millimetre dimension callouts (`2,840 mm`, `3.0 mm ±0.5`) and contract gates.
3. **Architectural shop elevations (`JoineryElevationSvg.astro`) & procedural swatches (`MaterialSwatchSvg.astro`).** Every commission plate, joinery cross-section, courtyard drainage plan, material texture and craftsperson crest is an inline generative SVG drawing (`kitchen-elevation`, `timber-extension`, `joinery-detail`, `courtyard-plan`, `wardrobe-wall`, `utility-bootroom`). Zero stock photography, zero raster hero bloat, zero external network requests.

## Signature interactions

Timber includes two playable, keyboard-accessible instruments driven by typed files in `src/content/`:

1. **Interactive Renovation Scope, Area (`8–120 m²`) & Material Tier Estimator (`RenovationEstimator.astro`).**
   - Featured on `/` (`#estimator`) and `/estimator/`, reading project scopes from `src/content/scopes.json` and swatch tiers from `src/content/tiers.json`.
   - Visitors select one of four project scopes (`Bespoke Kitchen & Pantry`, `Timber-Frame Rear Extension`, `Whole-Floor Joinery Refit`, `Limestone & Cedar Courtyard`), scrub the native `<input type="range">` footprint slider between `8 m²` and `120 m²` (with `±2 m²` step buttons, quick area presets and live `m²` / `sq ft` dual readouts), and click tactile material swatch cards (`Baltic Birch & Honed Concrete`, `Quarter-Sawn White Oak & Limestone`, `Smoked Walnut & Brushed Brass`).
   - Computes itemised `Millwork & Materials`, `Site Labour & MEP`, a two-tone proportional cost bar, `Estimated Build Weeks` split between Stroudwater bench joinery and on-site installation, and the fixed `£950` On-Site Measured Survey fee—passing all parameters cleanly to `/contact/?type=...&area=...&tier=...` to pre-fill the survey specification form.
2. **Architectural Strip-Out vs Completed Joinery Elevation Scrubber (`BeforeAfterElevation.astro`).**
   - Featured in the homepage hero, on `/estimator/` and at the head of every `/projects/[slug]/` commission sheet.
   - Registers `mode="stripout"` (terracotta dashed structural survey: trapped damp, floor falls, Acrow props, steel lintels) directly beneath `mode="finished"` (completed oak cabinetry, glulam portals, limestone slabs and `3.0 mm` shadow reveals).
   - Visitors drag the native `<input type="range">` bar (`0%–100%`), click `0% Strip-Out Shell` / `50% Half-Section` / `100% Completed Oak & Stone`, or scrub directly across the drawing viewport while three verified tolerance & moisture readouts update dynamically.

## Colour

Contrast ratios verified against `limestone` (`#F6F3EE`).

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `limestone` | `#F6F3EE` | Primary monograph paper ground | — |
| `oak` | `#EAE3D6` | Raw oak panels, table headers, swatch tags | — |
| `ash` | `#EFEAE1` | Secondary specification cells & prose code blocks | — |
| `grain` | `#D4CBB9` | 1px internal joinery hairline dividers | decorative |
| `charcoal` | `#1A1917` | Primary timber ink, structural rules, dark buttons | 15.6 : 1 |
| `bark` | `#555049` | Weathered slate secondary prose & dimension notes | 7.1 : 1 |
| `moss` | `#244A36` | Forest moss accents, active states, focus rings (`#FAF8F4` text on moss = `9.3 : 1`) | 9.4 : 1 |
| `moss-wash` | `#E2EBE5` | Completed-elevation note tint behind charcoal/moss ink | — |
| `clay` | `#9E4224` | Terracotta limewash strip-out notes & dimension codes | 5.7 : 1 |
| `clay-wash` | `#F2E3DC` | Strip-out survey tint & `:user-invalid` field wash | — |

## Typography

All three variable families are self-hosted via local `@fontsource-variable` packages (`font-display: swap`, primary Latin WOFF2 files preloaded in `Base.astro`):

- **Display & Editorial Headings — EB Garamond Variable** (`500`–`600`, roman paired with forest-moss `italic` emphasis), evoking printed architectural monographs.
- **Body & Controls — DM Sans Variable** (`400`–`600`), clean low-contrast geometric legibility at `1rem`–`1.0625rem` (`1.64`–`1.78` line-height, `68ch` measure).
- **Dimensions, Swatch Codes & Schedules — JetBrains Mono Variable** (`500`–`600`), `tabular-nums` for `m²` areas, millimetre tolerances (`3.0 mm ±0.5`), kiln moisture (`MC 8.5%`) and cost bands.

`scripts/make-og.mjs` converts `site.name` and `site.tagline` to SVG `<path>` outlines with `opentype.js` using static `@fontsource/eb-garamond` and `@fontsource/jetbrains-mono` WOFF files before rasterizing `public/og.png` (`1200×630`) via `sharp`.

## Grid, responsive discipline & accessibility

- **4-column & 12-column millwork sheet**, `max-width: 1440px` (`90rem`), fluid gutters `clamp(1rem, 3.5vw, 2.75rem)`, section rhythm `clamp(3.75rem, 7vw, 6.75rem)`.
- **Zero horizontal overflow at `320px`**: `overflow-x: clip` on both `html` and `body`, `.grid > * { min-width: 0 }`, mobile `<details>` navigation sheet, and keyboard-focusable `<div tabindex="0" role="region">` wrappers around every Bill of Quantities and specification table.
- **Accessible native primitives**: single `<h1>` per page (with explicit whitespace before inline `<span>` accents), native `<input type="range">` controls with separate WebKit/Firefox pseudo-element rules and `aria-valuetext`, native `<details>` FAQs without headings inside `<summary>`, `:user-invalid` form validation and complete `prefers-reduced-motion: reduce` support.
