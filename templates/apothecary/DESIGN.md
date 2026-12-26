# apothecary: design direction

Demo brand: **Linden & Mortar** (`Linden & Mortar Dispensary LLC`), a licensed small-batch compounding dispensary and standardized botanical pharmacy in Portland, Maine. *"Pharmacist-compounded remedies and batch-tested daily botanicals."*

## Motif: European botanical pharmacopoeia, amber-glass assay monographs & compounding prescription slips

Mainstream supplement and online pharmacy storefronts erode clinical trust with neon discount popups, rendered plastic pill bottles and vague wellness claims. **Apothecary** takes its visual architecture from nineteenth-century European herbal pharmacopoeias paired with modern analytical certificates of analysis (COA):

1. **Unbleached herbarium cotton & pressed linen surfaces.** Warm cotton-rag ground (`#F5F2EA`), pressed-linen monograph cards (`#ECE6D8`), parchment inset slips (`#FAF8F3`), deep apothecary bottle-green structural ink and seals (`#124E35`), and burnt-sienna tincture wax (`#9A4416`) separated by crisp `1px` and double-ruled brass hairlines (`#C8C0AE`). Zero drop-shadows, zero neon gradients.
2. **Bespoke inline botanical & laboratory glassware plate (`TinctureBottleSvg.astro`).** Drawn specifically for compounding pharmacy workflows: an amber-glass graduated dropper bottle with liquid meniscus ticks (`10 mL` to `60 mL`), a cross-sectioned porcelain mortar and pestle, a botanical *Tilia cordata* (linden leaf and bract) herbarium specimen sprig, and a stamped circular `COA #408` wax assay seal. Reused at specimen scale on individual `/remedies/[id]/` monograph sheets.
3. **Monograph-first hierarchy.** Every formulation carries an explicit dispensary lot code (`LM-104` to `LM-312`), circadian dosing window (`Morning`, `Evening`, `Acute`), third-party ICP-MS purity spec, cold-chain flag, and pharmacist caution line.

## Page Architecture (`src/pages/index.astro`, 7 named sections in domain order)

1. **`MonographHero`** (`apothecary/hero/MonographHero` + `TinctureBottleSvg`): Split pharmacopoeia folio opening with batch assay stamp, Fraunces optical-serif display thesis, circadian category jump-pills, and the amber-vial + mortar botanical plate.
2. **`AssayLedgerStrip`** (`apothecary/section/AssayLedgerStrip`): Four-column clinical verification ledger (`USP <795> Non-Sterile Compounding`, `ICP-MS Heavy-Metal Limit <0.05 ppm`, `2-8 C Phase-Change Cold Brick`, `Direct RPh Regimen Review`).
3. **`FormulationShelf`** (`apothecary/section/FormulationShelf`): Six-drawer herbarium formulation index displaying monograph number (`01` to `06`), dosing window badge, cold-pack indicator, active milligram standardization, per-serving cost, and full monograph link.
4. **`RegimenChecker`** (`apothecary/interactive/RegimenChecker`): Integrated **Compounding Counter & Circadian Spacing Bench** styled as a two-part pharmacist dispensing workbench with live AM (`07:30`) vs PM (`21:00`) dosing rail, selection of up to three remedies, refill cadence (`Single`, `30-Day -12%`, `90-Day -20%`), cold-brick courier logic, and daily cost to the cent.
5. **`ColdChainProtocol`** (`apothecary/section/ColdChainProtocol`): Four-step compounding custody timeline from raw botanical FTIR quarantine through small-lot trituration, COA release, and 48-hour phase-change gel dispatch.
6. **`PharmacistFaq`** (`apothecary/section/PharmacistFaq`): Sticky `RPh Consultation Desk` callout paired with native `<details>` clinical answers covering prescription transfers, stability windows, and interaction screening.
7. **`ConsultSlipBand`** (`apothecary/section/ConsultSlipBand`): Double-ruled closing prescription transfer and custom-compounding intake slip routing to `/plans/` and `/contact/`.

*(Optional monetization `AdSlot` sits unobtrusively above `ConsultSlipBand` and renders nothing when `site.ads.adsenseClient` is empty.)*

## Typography (Self-Hosted via Fontsource, unique display face among the five)

- **Display & Monograph Titles (`--font-head`)**: `@fontsource-variable/newsreader` (`Newsreader Variable`, weights `500` to `700`, optical serif with soft terminal curves and italic emphasis, `-0.022em` tracking).
- **Clinical Prose & Controls (`--font-sans`)**: `@fontsource-variable/instrument-sans` (`Instrument Sans Variable`, `400` to `600`, `1rem` at `1.65` line-height, `65ch` max measure).
- **Lot Codes, Dosages & Tabular Pricing (`--font-code`)**: `@fontsource-variable/jetbrains-mono` (`JetBrains Mono Variable`, `font-variant-numeric: tabular-nums`).

## Colour System (`@theme`)

| Token | Hex | Role | Contrast on `#F5F2EA` |
| --- | --- | --- | --- |
| `--color-apoth-bg` | `#F5F2EA` | Unbleached herbarium cotton ground | base |
| `--color-apoth-ivory` | `#FAF8F3` | Raised prescription slip & monograph paper | subtle surface |
| `--color-apoth-panel` | `#ECE6D8` | Pressed-linen drawer cards & masthead strip | card surface |
| `--color-apoth-line` | `#C8C0AE` | `1px` and double-ruled brass hairlines | decorative border |
| `--color-apoth-ink` | `#132119` | Deep botanical charcoal primary ink | `15.4 : 1` (AAA) |
| `--color-apoth-muted` | `#46584E` | Secondary assay captions & footnotes | `6.8 : 1` (AA) |
| `--color-apoth-brand` | `#124E35` | Apothecary bottle-green primary actions & active seals | `8.9 : 1` (AAA) |
| `--color-apoth-accent` | `#9A4416` | Burnt-sienna tincture wax eyebrows & cold-chain alerts | `5.7 : 1` (AA) |
| `--color-apoth-on-brand` | `#FAF8F3` | Crisp ivory label ink on bottle-green buttons | `9.4 : 1` on brand |

## Motion, Micro-Interactions & Reduced-Motion Fallback

- Tactile drawer hover lift (`translateY(-2px)` over `180ms cubic-bezier(0.22, 0.68, 0.12, 1)`), subtle meniscus highlight and circadian AM/PM pill transitions inside `RegimenChecker`, and crisp `2px` bottle-green `:focus-visible` rings.
- Under `@media (prefers-reduced-motion: reduce)`, all CSS motion durations drop to `0.01ms` while interactive checkbox selection, circadian timeline updates, and `<details>` disclosures remain 100% instant and accessible.

## Review Passes
- Pass 1 (1440x900 & 390x844 Chrome inspection): Caught double-escaped `&amp;` inside `MonographHero` `TinctureBottleSvg` prop string (`SMALL-BATCH TINCTURE &amp; TRITURATION`), generic `Interactive Tool` nav label, and two-row unwrapped link crowding in the `390x844` mobile header pushing hero assay counters below the fold.
- Pass 2 (1440x900 & 390x844 Chrome inspection): Fixed `TinctureBottleSvg` caption escaping, renamed `site.config.ts` nav link to `Spacing Bench`, and introduced a `<details>` mobile `Dispensary Menu`; spotted `flex-wrap` still wrapping `Dispensary Menu` below the brand mark on `390px` and the 3-column hero KPI row clipping at the bottom edge of `844px`.
- Pass 3 (1440x900 & 390x844 Chrome inspection): Aligned `Dispensary Menu` top-right inline with the brand mark on `390px` and tightened mobile hero vertical rhythm so the masthead, headline, dual CTAs, and all three assay KPI counters sit crisp and unclipped above the `844px` fold.
