# DESIGN.md — `commons` ("Commons" · Watershed Trust)

## 1. Visual Archetype & Editorial Concept

**Commons** is designed for **nonprofit foundations, environmental and riparian trusts, open-source public-goods grant funds, and civic community associations**. Rather than relying on emotional stock photography or opaque fundraising rhetoric, the aesthetic draws from **printed civic annual reports, ordnance hydrological survey sheets, and double-entry public ledgers**:

- **Tactile Rag-Paper Surfaces:** Warm cotton-rag ground (`#F7F6F1`) paired with recessed ledger panels (`#EAE7DD`), crisp voucher cards (`#FCFBF8`), and sharp `1px` / `2px` ink rules (`#151D21` and `#CFCBC0`).
- **Radical Fiscal Legibility:** Tabular monospace numerals (`tabular-nums`) align dollar receipts, exact-cent gift splits, linear riverbank metres, and dissolved-oxygen telemetry readings.
- **Zero Stock Photography, 100% Generative Technical Plates:** Every illustration is rendered inline via original cartographic and bio-engineering SVGs (`WatershedMapSvg.astro`).

## 2. Color System & Contrast Ratios

| CSS Variable | Hex | Role | Contrast Notes |
| --- | --- | --- | --- |
| `--color-paper` | `#F7F6F1` | Primary rag-paper canvas | Base surface |
| `--color-ledger` | `#EAE7DD` | Secondary ledger band & table header | Subtle recessed wash |
| `--color-card` | `#FCFBF8` | Voucher cards & schematic frames | High-luminance sheet |
| `--color-slate` | `#151D21` | Primary ink, rules & structural borders | **15.8:1** on `--color-paper` (WCAG AAA) |
| `--color-muted` | `#4A555B` | Secondary editorial copy & captions | **7.2:1** on `--color-paper` (WCAG AAA) |
| `--color-rule` | `#CFCBC0` | Hairline dividers & ledger gridlines | Non-text divider |
| `--color-emerald` | `#135D47` | Primary River Emerald accent & CTAs | **7.9:1** with `#FFFFFF` button text |
| `--color-ochre` | `#A65214` | Survey marker Ochre & sensor highlights | **5.2:1** on `--color-card` (WCAG AA+) |

## 3. Typography (100% Local Fontsource Variable)

- **Display & Editorial Headings (`--font-serif`):** `Lora Variable` — authoritative book serif with expressive italic contrast for annual-report headlines and section titles.
- **Body & Interface Copy (`--font-sans`):** `Plus Jakarta Sans Variable` — clean, open-aperture humanist sans-serif for grant summaries, governance disclosures, and forms.
- **Ledger Figures & Telemetry (`--font-mono`):** `JetBrains Mono Variable` — strict tabular alignment for dollar vouchers, exact-cent splits, station codes (`NORTHFORK // S-11`), and dates.

## 4. Generative SVG Plates (`src/components/WatershedMapSvg.astro`)

1. **`basin-network`:** Hydrological river-basin tributary network across *Alderbrook Catchment*, *Kestrel Marsh*, and *Northfork Weir*, complete with topographic elevation contours, public towpath dashes, and live sensor callouts.
2. **`willow-revetment`:** Bio-engineering cross-section showing dormant *Salix viminalis* stakes at a 35° bank batter, sweet-chestnut piles, biodegradable coir toe roll, winter spate datum, and 3.5m setback oak footpath.
3. **`telemetry-buoy`:** Open-hardware Revision-3 solar dissolved-oxygen and turbidity buoy schematic showing the 12W monocrystalline cap, LoRaWAN 868/915 MHz mast, and optical sonde at 1.20 m depth.
4. **`allocation-plate`:** Audited charter expenditure bar locking unrestricted gifts at `84.0%` Field Works, `11.0%` CC0 Sensor Network, and `≤ 5.0%` Independent Audit & Operations.

## 5. Signature Playable Interaction (`src/components/ImpactSplitter.astro`)

Featured on `/` and `/donate/`, the **Penny-for-Penny Donation & Grant Impact Splitter** lets prospective stewards:

- Switch between **Monthly Steward** (12-month annualized field horizon) and **Single Contribution**.
- Choose presets (`$25`, `$75`, `$250`, `$1,000`) or drag/type any custom figure (`$15–$2,500`).
- Inspect the live **exact-cent split** (`fieldCents + sensorCents + opsCents === totalCents`) alongside a **morphing SVG reach benchmark bar** and three tangible outputs: linear metres of native willow bank planted, oak footpath planks/stiles installed, and station-days of CC0 water telemetry funded.
- Proceed directly to `site.payments.links` via `BuyButton.astro` (or gracefully pre-fill `/contact/?tier=...&amount=...&cadence=...` when payment links are blank).

## 6. Responsive & Accessibility Architecture (320px Zero-Overflow)

- `html, body { overflow-x: clip; }` and `.grid > * { min-width: 0; }` prevent horizontal bleed at 320px viewports.
- Mobile header wordmark scales to `text-base sm:text-lg` with compact `px-3` padding so it never collides with the Menu button on narrow 320px screens.
- Every financial ledger, 5-year ratio history, and trustees governance table is wrapped in a keyboard-scrollable `<div tabindex="0" role="region" aria-labelledby="...">` container.
- FAQ disclosures use native `<details>` / `<summary>` elements without nested headings inside `<summary>` for reliable screen-reader button semantics.
