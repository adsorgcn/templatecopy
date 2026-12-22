# gallery — design direction

Demo brand: **Northlight** (`Northlight Kunsthalle & Editions Trust`), an independent contemporary kunsthalle, paper conservation studio and limited-edition print room in Basel. *"Works on paper, light and stone from the last twenty years."*

Everything below is written so an owner's AI can rename the gallery, replace the exhibitions and numbered print editions, and preserve the Swiss kunsthalle catalogue system intact.

## Motif: Swiss kunsthalle white cube, 64 mm museum wall labels & poster vermilion

Most gallery and museum templates collapse into two clichés: austere empty white pages devoid of curatorial substance, or cluttered e-commerce grids that sell fine-art prints like novelty posters with rounded pill badges and drop shadows.

Gallery builds a **calibrated Swiss kunsthalle exhibition catalogue and print viewing room**:

1. **The daylit gallery wall.** Warm lime-plastered wall ground (`#FAF8F4`), travertine plinth panels (`#EFECE5`), archival cotton-mat framing (`#F5F2EB`), razor-sharp 1px–2px carbon ink rules (`#131312`), zero rounded corners (`border-radius: 0`) and zero drop shadows anywhere on the site.
2. **64 mm museum didactic plaques (`WallPlaque.astro`).** Modelled on flush cotton-board museum wall plaques: maker & origin in crisp grotesque sans, work title & year in Cormorant Garamond italic, accurate material chemistry, physical sheet size in centimetres (`140 × 110 cm`) and tabular registrar accession numbers (`NL-ED-2026.01`).
3. **Exhibition poster vermilion (`#C4291C`).** Reserved strictly for active exhibition status plaques (`#FFFFFF` text on `#C4291C`), italic poster display inflections, focus rings and primary collector actions.
4. **Generative framed works on paper (`ArtworkPlate.astro`).** Six museum-grade inline SVG compositions (`chromatic-grid`, `basalt-fold`, `meridian-arc`, `paper-relief`, `eclipse-study`, `vertical-cadence`) rendered inside calibrated shadowless archival mats and live-switchable frame moldings (`aluminium`, `oak`, `unframed`). Zero stock photos and zero third-party image requests.

## Signature interactions

1. **Gallery Wall Lighting, 1.75m Human Scale & Framing Viewing Room (`ViewingRoomConsole.astro`).**
   - Featured on `/` (`#viewing-room`), `/collection/` (`#viewing-room`) and locked to each specific work on `/collection/[slug]/`.
   - **Ambient Wall Illumination**: Switches the gallery stage live between `5500K North Skylight (#FAF8F4)`, `3000K Warm Halogen Track (#F2E8D8)` and `Dark Projection Room (#141413)` with matching spotlight cones and dark-adapted didactic plaque contrast.
   - **True Physical Scale (`1.75m Visitor Silhouette`)**: Scales the hung work strictly against a `280 cm` gallery ceiling datum (`(heightCm + frameMargin) / 280`) at a `145 cm` eye-level centerline right beside a `1.75 m` (`62.5%`) architectural human visitor silhouette—making the leap from a monumental `140 × 110 cm` photogram to an intimate `42 × 30 cm` blind relief immediately perceptible.
   - **Edition & Framing Selector**: Switches live between `Unframed Archival Print (+$0)`, `Raw Oak Float Frame (+$220)` and `Blackened Aluminium Museum Frame (+$290)`, updating the rendered molding on the wall, the `tabular-nums` acquisition total, the numbered edition availability readout, and the checkout / registrar inquiry link (`/contact/?inquiry=acquisition&work=...&frame=...`).
2. **Interactive Architectural Gallery Floor Map (`FloorPlan.astro`).**
   - Featured on `/visit/` (`#floor-map`). Clicking `Rooms I–IV`, `Print Cabinet`, `Reading Room` or `Courtyard` either in the vector plan or inspector bar highlights the space and displays floor area, skylight/lux rating, current installation and step-free 140 cm threshold access details.

## Colour

Contrast ratios measured against `wall` (`#FAF8F4`) and respective solid fills.

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `wall` | `#FAF8F4` | Primary lime-white gallery wall ground | — |
| `plinth` | `#EFECE5` | Travertine plinth panels, table headers, colophon | — |
| `mat` | `#F5F2EB` | Archival rag window mats & secondary drawers | — |
| `halogen` | `#F2E8D8` | 3000K warm track wall wash inside Viewing Room | — |
| `darkroom` | `#141413` | 45-lux dark projection chamber inside Viewing Room | — |
| `rule` | `#DAD5CA` | 1px internal plaque & catalogue hairlines | decorative |
| `carbon` | `#131312` | Primary ink, structural frames & solid dark buttons | 17.6 : 1 |
| `ash` | `#57544F` | Secondary curatorial notes, captions & dimensions | 7.2 : 1 |
| `vermilion` | `#C4291C` | Exhibition poster accent (`#FFFFFF` text on fill: `5.8 : 1`) | 5.5 : 1 |

## Typography

All three variable font families are self-hosted via local `@fontsource-variable` packages (`font-display: swap`, primary Latin WOFF2 files preloaded in `Base.astro`):

- **Exhibition Titles & Monograph Display — Cormorant Garamond Variable** (`400`–`600`, roman & italic), monumental exhibition poster proportions (`-0.02em` to `-0.024em` tracking) and titled italic artwork lines.
- **Curatorial Wall Text & Interface — Inter Variable** (`400`–`600`), clean grotesque legibility at `1rem`–`1.0625rem` (`1.65`–`1.78` line-height), capped at `66ch` in essays and policies.
- **Didactic Plaques & Registrar Coordinates — JetBrains Mono Variable** (`500`), uppercase room markers (`ROOM I`, `EXH-2026.04`, `NL-ED-2026.01`), `cm` dimensions, edition fractions and prices with `font-variant-numeric: tabular-nums`.

`scripts/make-og.mjs` renders `public/og.png` (`1200×630`) deterministically by converting all glyphs to `<path>` outlines via `opentype.js` using static `@fontsource/cormorant-garamond` and `@fontsource/jetbrains-mono` WOFF files before rasterizing with `sharp`.

## Grid, responsive & accessibility discipline

- **12-column architectural grid**, `max-width: 1440px` (`90rem`), fluid gutters `clamp(1rem, 3.6vw, 3rem)`, `overflow-x: clip` on both `html` and `body`, and `.grid > * { min-width: 0 }`.
- **Zero overflow down to 320px**: mobile navigation uses a progressive `<details>` sheet; multi-column framing, opening-hours and patronage comparison tables sit inside keyboard-scrollable `<div tabindex="0" role="region">` wrappers.
- **Accessibility**: single `<h1>` per page with explicit whitespace around inline `<span>` elements, skip link, 2px vermilion `:focus-visible` outlines, native `<details>` accordions without nested headings inside `<summary>`, polite `aria-live` announcements in the Viewing Room and filter bars, and full `prefers-reduced-motion: reduce` support.
