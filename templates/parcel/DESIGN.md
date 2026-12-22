# Parcel — design direction

Parcel is an architectural real-estate brokerage, commercial space leasing and neighbourhood guide template. The fictional demo practice is **Cornerstone** (`Cornerstone Estates Ltd.`), a surveyor-led brokerage selling and letting design-led apartments, limestone townhouses and studio workshops across four fictional districts (`Canal Quarter`, `Linden Hill`, `Foundry Wharf` and `Old Observatory`).

Every visual decision follows one governing premise: **treat a property listing like a calibrated architectural survey sheet rather than a glossy lifestyle brochure.**

## Motif: the architectural survey sheet, $/m² ledger & sun-path compass

- **Dimensioned inline floorplans (`src/lib/floorplans.ts` & `src/components/Floorplan.astro`)**: Every listing renders a vector architectural plan with thick structural envelope walls (`4px`), internal partitions, doorway swing arcs, structural columns, overall dimension ticks (`13.20 m × 9.80 m`) and cobalt-outlined glazed window bays.
- **Architectural facade elevations (`src/components/ElevationArt.astro`)**: Instead of stock photography, cards and dossiers carry orthographic building elevations (`warehouse`, `townhouse`, `courtyard-frame`, `modernist-villa`) complete with floor datum heights (`+11.2m`), soffit clearance stamps and a `5m` graphic scale bar.
- **Urban figure-ground maps (`src/components/DistrictMap.astro`)**: Each neighbourhood guide opens with a figure-ground street and plot diagram showing canal locks, crescent contours, drydock basins or botanical domes.
- **Price per square metre (`$/m²`) as a first-class metric**: Every card, dossier masthead and district table pairs headline guide price or monthly rent with net internal `m²`, `$/m²` (or `$/m² · mo`) and the percentage spread against that district's quarterly median.

## Signature interaction: Sun-Path Floorplan Daylighting Compass & Financial Ledger

Mounted on the home showcase (`/`) and every property dossier (`/listings/[slug]/`), `src/components/SunPathSurvey.astro` turns a static floorplan into a playable spatial and financial instrument:

1. **Time-of-Day Solar Scrubber (`07:00` → `13:00` → `19:30`)**:
   - Uses a native keyboard-accessible `<input type="range" class="vernier-slider">` with five quick-jump solar presets.
   - Rotating cardinal markers (`N / E / S / W`) around the SVG perimeter align automatically to each property's `aspectDegrees` frontmatter (`0°–359°`), so Plan Top always corresponds to the primary glazed facade while the sun orb travels along its true compass bearing from `076° ENE` at dawn through `180° S` at solar noon to `284° WNW` at dusk.
   - Real 2D raycasting checks the inward normal of every window bay (`top`, `right`, `bottom`, `left`). Whenever the sun stands in front of a glazed wall, translucent golden daylight polygons (`#F5C344`, clipped to the building interior) project across the rooms at the exact azimuth angle, lengthening in early morning and late afternoon (`tan(altitude)`) and shortening at high midday.
   - An `aria-live="polite"` readout and per-room chips report live daylight penetration depth in metres alongside quiet shaded rooms.
2. **Mortgage Principal+Interest & Gross Rental Yield Calculator**:
   - Lets buyers scrub **Down Payment (`10%–50%`)**, **Interest Rate (`2.5%–6.5%`)** and **Term (`15y / 25y / 30y`)** to inspect live monthly principal+interest, loan principal, closing estimate and total cash required at completion.
   - Switches cleanly to a **Rental Yield & Lease Horizon** tab (`12 / 24 / 36 months`) calculating gross annual yield, net yield after operating reserve and total lease commitment.
   - Respects `prefers-reduced-motion: reduce` and runs 100% client-side with an explicit non-advisory financial disclaimer.

## Palette & measured WCAG contrast ratios

All surfaces enforce light-mode architectural paper and stone tones. `--color-solar` (`#F5C344`) is strictly restricted to translucent SVG daylight cone fills and dark-stroked sun orb indicators — never used for text or UI borders.

| Token | Hex | Role & Measured Contrast |
| --- | --- | --- |
| `--color-limestone` | `#F4F3EE` | Primary page ground |
| `--color-plaster` | `#E8E6DF` | Raised survey mastheads, table headers, control plates |
| `--color-vellum` | `#FAF9F5` | Drawing sheet paper & card interiors |
| `--color-carbon` | `#131413` | Primary survey ink (**16.6:1** on limestone, **14.9:1** on plaster — AAA) |
| `--color-mortar` | `#525550` | Secondary copy & metadata (**6.8:1** on limestone, **6.1:1** on plaster — AA+) |
| `--color-rule` | `#D3D0C6` | `1px` internal hairline dividers |
| `--color-rule-strong` | `#6B6E68` | Vernier slider tracks & dimension strokes (**4.8:1** on limestone — passes WCAG 1.4.11 3:1 non-text contrast) |
| `--color-blueprint` | `#1A43B5` | Primary cobalt accent, links, window mullions & primary buttons (**8.2:1** on limestone; `#FFFFFF` button text on `#1A43B5` is **9.1:1** — AAA) |
| `--color-verdigris` | `#1F5E43` | Energy Rating A/B & below-median `$/m²` badges (**7.4:1** on `#E3EFE9` wash) |
| `--color-solar` | `#F5C344` | Translucent SVG sun-cone washes only |

## Zero-radius hairline discipline

- Every container, button, input, chip, slider thumb and drawing frame enforces **`border-radius: 0`** (`0px`).
- Hierarchy comes from `1px` and `2px` carbon rules, hairline `gap-px` fact grids and monospace sheet stamps (`SHEET 02 / LOT-01`) rather than drop shadows, rounded cards or decorative pills.

## Typography

All typefaces are bundled locally via Fontsource with zero external font requests:

- **Sora Variable** (`@fontsource-variable/sora`) — Geometric architectural display headings and room titles (`letter-spacing: -0.028em`, weight `600`).
- **Inter Variable** (`@fontsource-variable/inter`) — Neutral editorial prose for survey notes, neighbourhood guides and legal clauses (`line-height: 1.6–1.75`).
- **JetBrains Mono Variable** (`@fontsource-variable/jetbrains-mono`) — Tabular figures (`tabular-nums`) for `LOT-01` codes, `m²`, `$/m²`, compass bearings (`215° SW`) and monthly payment ledgers.
- **Share card outlines (`scripts/make-og.mjs`)** — Uses `opentype.js` + `sharp` against static `@fontsource/sora` and `@fontsource/jetbrains-mono` `.woff` files to convert text into pure SVG `<path>` outlines when generating `public/og.png` (`1200×630`).

## Accessibility & responsive behaviour

- Single `<h1>` per page, semantic landmarks, skip link, visible `2px` cobalt `:focus-visible` outlines, labeled native form controls and `aria-live="polite"` regions on every interactive filter and calculator.
- Ledger tables use `@container (width < 580px)` queries (`.ledger-table.is-stackable`) so multi-column `$/m²` and room dimension schedules stack cleanly with injected column labels down to `320px` viewports without horizontal page overflow.
