# compass — design direction

Demo brand: **Ridgeline** (`Ridgeline Field Expeditions Ltd.`), a four-principal boutique expedition outfitter leading small-group alpine hut traverses, fjord sea-to-crest crossings and high-pass gravel tours. *"Small-group ridge traverses and coastal crossings, eight walkers max."*

Everything below is documented so a site owner's AI can rename the outfitter, replace the expedition sheets and departure calendar, and preserve the cartographic field-atlas system intact.

## Motif: the Ordnance Survey topographic sheet & elevation field atlas

Most adventure travel and tour-operator websites rely on oversaturated drone stock photography, giant hero carousels, vague "Unforgettable Journeys" slogans and multi-step inquiry modals that hide daily elevation gain, pack weight and remaining berths until after a sales call.

Compass argues the opposite. A serious mountain, coastal or cycling outfitter should read like a **calibrated 1:25,000 topographic survey dossier**:

1. **The survey sheet.** Topographic parchment ground (`#F5F2EA`), secondary contour-buff panels (`#EAE4D6`), crisp card-vellum route dossiers (`#FAF8F2`), `1.5px` obsidian survey rules (`#161916`), UTM datum stamps (`46°14′N · 07°38′E`), stamped difficulty grades (`Grade B+ · Sustained Ridge`) and zero decorative drop-shadows.
2. **Alpine pine vs waypoint terracotta.** Deep alpine pine (`#194D3C` paired strictly with `#FFFFFF` ink at `9.6 : 1` contrast) anchors primary actions, active route selectors, timberline datums and shaded elevation relief. Terracotta waypoint (`#A63D1A`) marks high-pass apexes, refuge pins, limited-berth alerts, stamped route grades and `:focus-visible` rings.
3. **Generative SVG cartography (`TopoMapSvg.astro`).** Every illustration across the homepage, six expedition sheets, leader roster, field-note dispatches, 404 recovery sheet and Open Graph plate is an inline deterministic vector diagram (`contour`, `cross-section`, `compass`, `pack-bars`). Zero stock photos, zero raster maps, zero external CDN requests.

## Signature playable interaction (`ElevationRouteScrubber.astro`)

Featured on `/` (`#scrubber`), `/expeditions/` (`#route-calibrator`) and contextualized on `/book/` (`#booking-calibrator`), driven entirely by typed data in `src/content/scrubber-routes.json`:

1. **Interactive Day-by-Day (`Day 01–08`) SVG Elevation Profile Scrubber.**
   - Switches live between three distinct 8-day profiles (`High Alpine Hut Traverse · 2,840m`, `Fjord Headland Trail · 1,120m`, `Volcanic Plateau Crossing · 1,960m`).
   - Visitors click or pointer-drag directly across the `680×220` SVG elevation ridgeline, drag the accessible `<input type="range" min="1" max="8">` scrubber, or tap `Day 01` through `Day 08` buttons to inspect each day's `Distance (km)`, `Ascent / Descent (+940m / -620m)`, `Overnight Refuge / Camp Altitude`, `Terrain Surface` and `Guide Field Note`, backed by a polite `aria-live` readout.
2. **Season & Pack-Weight Calibrator.**
   - Switches departure windows (`June Snowline`, `August Dry Ridge`, `October Larch`) to recalculate mandatory rucksack base weight (`e.g. 6.8 kg base weight`), redraw the four-part gram breakdown bar (`Storm & Wind Layering`, `Pack & Liner`, `Traction & Compass`, `Hydration & Rations`), list seasonal kit additions (such as June micro-spikes or October belay loft), update live berth availability (`3 of 8 berths open` with 8 allocation pips), and pass `?route=...&season=...&day=...` into `/book/` where the Walker Experience Questionnaire pre-selects the matching route and season automatically.

## Colour

Contrast ratios measured mathematically against `map` (`#F5F2EA`) or paired surface ink.

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `--color-map` | `#F5F2EA` | Primary topographic parchment ground | — |
| `--color-contour` | `#EAE4D6` | Secondary survey bands, table headers, footer ground | — |
| `--color-vellum` | `#FAF8F2` | Elevated expedition dossier cards, SVG sheets & inputs | — |
| `--color-rule` | `#D2CBB9` | `1px` internal survey grid & contour hairlines | decorative |
| `--color-obsidian` | `#161916` | Primary text & `1.5px` structural survey borders | 15.6 : 1 |
| `--color-lichen` | `#4E554E` | Secondary prose, telemetry labels & UTM notes | 7.1 : 1 |
| `--color-pine` | `#194D3C` | Primary CTA fills, active selectors & elevation lines (`#FFFFFF` text) | 9.6 : 1 (white on pine) |
| `--color-pine-wash` | `#E2EBE7` | Fjord water fill & confirmation status banners (`#161916` text) | 13.8 : 1 |
| `--color-waypoint` | `#A63D1A` | High-pass pins, grade stamps, links & `:focus-visible` outlines | 5.8 : 1 on map / 6.3 : 1 with white |
| `--color-waypoint-wash` | `#F3E4DD` | Stamped grade background & `:user-invalid` field tint | — |

## Typography

All three typefaces are self-hosted via local `@fontsource-variable` packages (`Lora` and `Plus Jakarta Sans` Latin WOFF2 preloaded in `Base.astro`):

- **Display & Literary Headings — Lora Variable** (`500`–`600`, normal & italic), `-0.018em` tracking, pairing authoritative cartographic serif titles with italicised geographic clauses. Always keep explicit spaces around inline `<span>` tags inside headings.
- **Body & Itinerary Copy — Plus Jakarta Sans Variable** (`400`–`650`), `1rem`–`1.0625rem` at `1.65`–`1.78` line-height, capped at `68ch` in expedition notes and policies.
- **Telemetry, Coordinates & Grades — JetBrains Mono Variable** (`500`–`600`), uppercase UTM stamps (`46°14′N · 07°38′E`, `EXP-01`, `DEP-2707`), elevation gains (`+940m / -620m`), gram budgets and tariffs with `font-variant-numeric: tabular-nums`.

`scripts/make-og.mjs` converts every glyph on `public/og.png` (`1200×630`) into vector `<path>` outlines with `opentype.js` using static `@fontsource/lora` and `@fontsource/jetbrains-mono` WOFF files before rasterizing with `sharp`, ensuring deterministic headless builds.

## Grid, 320px responsiveness & accessibility

- **12-column survey grid**, `max-width: 1408px` (`88rem`), fluid gutters `clamp(1rem, 3.5vw, 2.75rem)`.
- **Zero horizontal overflow at 320px**: `@layer base` enforces `overflow-x: clip;` on both `html` and `body` plus `.grid > * { min-width: 0; }`. Departure ledgers wrap inside `.survey-table-wrap` (`overflow-x: auto; max-inline-size: 100%`) with `tabindex="0"` and `role="region"`.
- **Accessibility & Modern Web Guidance compliance**: single `<h1>` per page, native `<details>` FAQ accordions without headings nested inside `<summary>`, post-interaction `:user-invalid` validation synchronized with `aria-invalid` and dynamic `aria-describedby` error links (`src/lib/form-a11y.ts`), and complete `prefers-reduced-motion: reduce` support.
