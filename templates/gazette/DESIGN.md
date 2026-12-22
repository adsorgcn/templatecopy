# Gazette — Design System & Editorial Architecture

**Template ID:** `gazette`  
**Archetype:** High-Density Industry News Portal, Supply-Chain Wire & `06:00 UTC` Morning Briefing Publication  
**Fictional Demo Publication:** **Morningwire** (*Morningwire Dispatch Press Ltd.*)  
**Tagline:** *"Shipping, energy, chips and policy — filed before markets open"*

---

## 1. Aesthetic Point of View: Modern Financial Broadsheet

`gazette` rejects generic card-blog grids and stock-photo hero banners in favor of a **rotary-press financial broadsheet** fused with a physical-commodity terminal:

- **Broadsheet Masthead & Edition Ears:** Framed by an edition stamp (`ISSUE NO. 418 · 06:00 UTC`), ISSN ledger, double press rules (`.double-rule-top`), and a live six-benchmark market index tape (`IndexTape.astro`).
- **Crisp Column Hairlines & Zero-Shadow Discipline:** Structural hierarchy comes from `1px` `#CFCBC0` column dividers, `1.5px–2px` `#121315` press frames, recessed `#ECEAE2` ledger boxes, and `#FFFFFF` data cells on warm `#F7F6F1` newsprint.
- **Respect for Executive Reading Budgets:** Every dispatch is structured simultaneously in three densities—`2-Min Telegraph Wire` (3 verified facts + market delta), `10-Min Executive Briefing` (thesis + key chart metric), and `Full Broadsheet Desk` (multi-column deck + generative SVG chart plates).

---

## 2. Color Palette & WCAG Contrast Audit

Defined in `src/styles/global.css` under Tailwind v4 `@theme`:

| Token | Hex | Role | Contrast Note |
| :--- | :--- | :--- | :--- |
| `--color-broadsheet` | `#F7F6F1` | Primary warm newsprint canvas | Base canvas |
| `--color-column` | `#ECEAE2` | Recessed ledger boxes, header/footer bands | Distinct tonal step |
| `--color-cell` | `#FFFFFF` | Dispatch cards, SVG chart plates, table cells | High-clarity data surface |
| `--color-press` | `#121315` | Primary ink, double rules, active button fills | `> 16.4:1` on `#F7F6F1` (AAA) |
| `--color-slate` | `#4D5158` | Standfirst decks, timestamps, secondary captions | `> 7.2:1` on `#F7F6F1` (AAA) |
| `--color-rule` | `#CFCBC0` | `1px` column hairlines & table row dividers | Crisp non-glare grid rule |
| `--color-wire` | `#A61E18` | Wire crimson stamps, primary CTAs, negative deltas | `7.35:1` with `#FFFFFF` text (AAA) |
| `--color-cobalt` | `#1B43A8` | Bureau links, moving-corridor lines, HVDC bars | `8.4:1` with `#FFFFFF` text (AAA) |
| `--color-up` | `#0E6B45` | Positive market delta readouts & verification checks | Paired with `▲` directional glyph |

*Accessibility Note:* Market deltas never rely on color alone (WCAG 1.4.1); every delta pairs its color token with explicit `▲` / `▼` directional symbols and signed percentages (`+4.8%`, `-2.1%`).

---

## 3. Typography & Optical Sizing

All fonts are self-hosted via local Fontsource variable packages (zero external CDN requests):

1. **Display & Broadsheet Headlines (`--font-display`):** `Newsreader Variable` (`opsz` + `opsz-italic`), leveraging `font-optical-sizing: auto` for razor-sharp headline contrast at `36px–54px` and warm italic standfirst decks at `18px–22px`.
2. **Editorial Body & UI (`--font-sans`):** `Schibsted Grotesk Variable` (`16px–16.6px`, `1.72` line-height) for dense technical legibility across shipping, power-grid, and customs prose.
3. **Market Tape, Timestamps & Chart Axes (`--font-mono`):** `JetBrains Mono Variable` with `font-variant-numeric: tabular-nums` so freight rates, megawatt ramps, and UTC timestamps align vertically across rows.

---

## 4. Generative SVG Data Plates (`WireChartSvg.astro`)

Instead of external bitmap screenshots, `src/components/WireChartSvg.astro` renders four responsive vector newspaper plates (`viewBox="0 0 640 300"`):

1. `freight-curve` — **90-Day Northsea Container Freight Rate Curve:** Spot `$/FEU` area curve against a 90-day cobalt moving corridor and `$3,200/FEU` crimson surcharge trigger line.
2. `wafer-ledger` — **300mm & Wide-Bandgap Foundry Capacity Ledger:** Horizontal stacked utilization bars comparing prepaid take-or-pay wafer starts against rationed `<6%` spot reserves (`kwspm`).
3. `hvdc-load` — **Baltic HVDC Interconnector Load & Clearing Chart:** 24-hour bidirectional megawatt transfer bars around a `0 MW` axis paired with day-ahead `€/MWh` clearing across a `04:30 UTC` polarity reversal.
4. `strait-density` — **Maritime Strait Transit Density & Anchorage Map:** Coastal headlands, `120m` dashed bathymetric contours, inbound/outbound Traffic Separation Scheme lanes, and rationed outer anchorage callouts.

---

## 5. Signature Playable Interaction (`EditionBudgetSwitch.astro`)

Mounted on `/` and `/desks/`:

- **Reading-Time Budget Switch:** Live morphs every dispatch card between `2-Min Telegraph Wire`, `10-Min Executive Briefing`, and `Full Broadsheet Desk`. Persisted in `localStorage` (`gazette:edition-budget`) and pre-synced in `<head>` to prevent layout flash.
- **Instant Sector Desk Filter:** Filters dispatches across `All Desks`, `Maritime & Freight`, `Grid & Energy`, `Silicon & Foundry`, and `Trade Policy`, updating an `aria-live="polite"` tally of both **Filed Dispatches** and **Estimated Reading Minutes**.

---

## 6. Component Block Registry (`@block`)

Every component in `src/components/` carries a standardized block header comment:

- `gazette/brand/Mark` — `src/components/Mark.astro`
- `gazette/chrome/IndexTape` — `src/components/IndexTape.astro`
- `gazette/chrome/BroadsheetHeader` — `src/components/BroadsheetHeader.astro`
- `gazette/chrome/BroadsheetFooter` — `src/components/BroadsheetFooter.astro`
- `gazette/data/WireChartSvg` — `src/components/WireChartSvg.astro`
- `gazette/interactive/EditionBudgetSwitch` — `src/components/EditionBudgetSwitch.astro`
- `gazette/editorial/FaqAccordion` — `src/components/FaqAccordion.astro`
- `gazette/editorial/ProseBody` — `src/components/ProseBody.astro`
- `gazette/editorial/LegalDocument` — `src/components/LegalDocument.astro`
- `gazette/conversion/WireSignupBand` — `src/components/WireSignupBand.astro`
- `gazette/monetization/BuyButton` — `src/components/BuyButton.astro`
- `gazette/monetization/AdSlot` — `src/components/AdSlot.astro`
