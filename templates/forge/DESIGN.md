# forge — design direction

Demo brand: **Kestrel Works** (`Kestrel Industrial Co., Ltd.`), a 26-cell 5-axis CNC machining, vacuum die-casting and sealed IP68 actuator OEM/ODM export plant. *"Precision CNC housings and sealed actuators, machined to print."*

Everything below is written so an owner's AI can rebrand the plant, replace the catalog parts and machine ledger, and keep the technical brochure system intact.

## Motif: Scandinavian industrial product brochure, orthographic exploded callouts & tolerance spec tiles

Most B2B manufacturing and foreign-trade factory websites undermine buyer trust before an engineer ever downloads a datasheet: blurry dark-warehouse stock photos, spinning badges, fake certification logos, hidden MOQs and dead-end "Contact Sales for Price" forms.

Forge argues the opposite. A serious OEM/ODM precision hardware supplier should read like a **calm Scandinavian technical product brochure and metrology dossier**:

1. **Anodized aluminum ground.** Pale anodized alloy ground (`#F2F4F7`), machined billet secondary panels (`#E5E9F0` and `#D8DFE9`), crisp `1px`–`1.5px` carbon-steel datum borders (`#11161F`), bright inspection-table surfaces (`#FAFBFD`), corner registration ticks and zero drop-shadows anywhere on the site.
2. **Industrial cobalt action vs copper-brass tolerance callouts.** Industrial cobalt (`#1445C0`, `7.8 : 1` on alloy; `#FFFFFF` button ink `>8.5 : 1`) marks primary actions, active callout pins and dispatch commitments. Copper-brass (`#9A4A17`, `5.6 : 1` on alloy) isolates geometric tolerances (`±0.005 mm`, `H6`, `Ra 0.4 µm`), Cpk capability figures and DFM shop-floor rules.
3. **Orthographic engineering drawings (`AssemblySvg.astro`).** Every assembly across the homepage, catalog cards, product spec sheets, quality lab, DFM application notes and Open Graph share plate is an inline orthographic SVG projection or cross-section (`rotary-actuator`, `milled-enclosure`, `oring-gland`, `heatsink-array`, `planetary-gearhead`, `cmm-probe`) with diagonal section hatching, centerlines and six addressable sub-component layers (`data-subpart="01"`–`"06"`). Zero stock photos, zero raster placeholders, zero external asset requests.

## Signature interaction

Forge centers procurement conversion around one unified, keyboard-complete engineering instrument (`ExplodedQuoter.astro`), placed in the homepage hero, at the top of every `/products/[slug]/` specification sheet, and in multi-assembly mode on `/rfq/`:

1. **Interactive Orthographic Exploded Assembly Inspector.**
   - Renders numbered callout pins (`01`–`06`) directly over the orthographic SVG assembly drawing alongside a single-row roving-focus `role="tablist"` selector rail.
   - Clicking or arrowing (`←` / `→` / `Home` / `End`) across pins highlights the exact sub-assembly group inside the vector drawing, traces its copper leader line, and updates the live tolerance readout card (`Sub-Part Code`, `Title`, `Tolerance Band`, `Material & Temper`, and `QC Inspection Gate`).
2. **Live Alloy, Finish & MOQ / Lead-Time BOM Quoter.**
   - Buyers toggle **Alloy & Surface Finish** (`6061-T6 Clear Anodize`, `7075-T6 Hard Black`, `316L Passivated Stainless`) and drag the native accessible `<input type="range">` **Batch Quantity (MOQ) Slider** (or snap across `25 Prototype`, `250 Pilot`, `1,000 Production`, `5,000 Annual Blanket`).
   - Computes in real time: **Unit Piece Price** with volume break savings percentage, **Fixture/Tooling NRE Amortization** (automatically waived at `≥ 2,500 pcs`), **Ex-Works Dispatch Lead Time** (including hardcoat/passivation bath offsets), **Gross Weight & Export Packing** (scaling physical mass by alloy density—`2.92×` for `316L` stainless—plus `12%` VCI/EPE dunnage across cartons vs ISPM-15 pallets), and **Lot Subtotal**.
   - Carries the configured BOM parameters into `/rfq/?part=...&qty=...&finish=...` where the inquiry sheet pre-populates automatically, alongside direct **Engineering Sample Kit** checkout (`site.payments.links` with `/rfq/?kit=...` fallback).

## Colour

Contrast ratios verified against `alloy` (`#F2F4F7`) and `surface` (`#FAFBFD`).

| Token | Value | Use | Contrast on Alloy |
| --- | --- | --- | --- |
| `alloy` | `#F2F4F7` | Primary anodized aluminum page ground | — |
| `surface` | `#FAFBFD` | Inspection cards, drawing viewports, table cells | — |
| `plate` | `#E5E9F0` | Secondary machined panels, table headers | — |
| `billet` | `#D8DFE9` | Closing RFQ band, heavy structural bays | — |
| `rule` | `#C2CBD8` | `1px` internal datum dividers | decorative |
| `track` | `#7F8C9F` | Native range slider unfilled track (`> 3.1 : 1` WCAG 1.4.11) | 3.15 : 1 |
| `steel` | `#11161F` | Primary ink, `1.5px` structural borders, dark footer | 16.6 : 1 |
| `gunmetal` | `#4A5362` | Secondary technical prose, dimension labels | 7.1 : 1 |
| `cobalt` | `#1445C0` | Primary CTA buttons (`#FFFFFF` text), active pins, focus rings | 7.8 : 1 |
| `cobalt-wash` | `#DCE5FA` | Selected tab/radio highlight tint behind steel ink | — |
| `brass` | `#9A4A17` | Tolerance chips, Cpk metrics, DFM rules, leader accents | 5.6 : 1 |
| `brass-wash` | `#F4E6DC` | Warm tolerance badge & validation error tint | — |

## Typography

All three families are self-hosted via local Fontsource packages (`font-display: swap`, primary Latin WOFF2 files preloaded in `Base.astro`):

- **Display & Section Headings — Space Grotesk Variable** (`500`–`600`), tight tracking (`-0.025em` to `-0.035em`), technical geometric construction suited to drawing title blocks and `tabular-nums` unit price / telemetry readouts.
- **Engineering Prose & Tables — Inter Variable** (`400`–`650`), `1rem`–`1.035rem` at `1.62`–`1.74` line-height, capped at `68ch` in DFM notes and supply policies.
- **Tolerances, Part Codes & BOM Readouts — IBM Plex Mono** (`400`, `500`, `600`), uppercase drawing codes (`KW-408`, `DFM-01`, `BAY-B2`), `±0.005 mm` bands, HS tariff codes, lead times and gross pallet weights with `font-variant-numeric: tabular-nums`.

The Open Graph share plate (`scripts/make-og.mjs` → `public/og.png`) converts all typography to SVG `<path>` outlines via `opentype.js` using static `@fontsource/space-grotesk` and `@fontsource/ibm-plex-mono` WOFF files before rasterizing through `sharp`, ensuring identical headless builds without system fonts.

## Grid, geometry and 320px responsive discipline

- **12-column technical grid**, `max-width: 1440px` (`90rem`), fluid gutters `clamp(1rem, 3.4vw, 2.75rem)`, section cadence `clamp(3.5rem, 6.5vw, 6.5rem)`.
- **Zero horizontal overflow down to 320px**: both `html` and `body` enforce `overflow-x: clip`, `.grid > *` sets `min-width: 0`, data tables sit inside keyboard-scrollable `.spec-table-wrap` (`role="region" tabindex="0"`), callout tab strips scroll horizontally on a single row without wrapping, and mobile navigation uses a zero-overflow `<details>` disclosure panel.
- **Square machined geometry (`border-radius: 0`)**: every button, chip, input, range thumb and specification tile uses sharp 90° corners and solid `1px`–`1.5px` borders.

## Motion & accessibility

- Single mechanical easing curve (`cubic-bezier(0.22, 1, 0.36, 1)`), `140ms`–`200ms` state transitions, zero scroll-jacking and zero auto-advancing carousels.
- Under `prefers-reduced-motion: reduce`, transitions and smooth scrolling collapse immediately while all callout pins, range sliders and form controls remain 100% functional.
- Skip link, `2px` cobalt `:focus-visible` outlines, single `<h1>` per page, shape-indicated `[aria-selected="true"]` tabs and `[aria-current="page"]` navigation links (never color alone), separate WebKit/Firefox range pseudo-elements, post-interaction `:user-invalid` validation with ARIA error synchronization, and polite `aria-live` updates.
