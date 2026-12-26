# airstrip: design direction

Demo brand: **Northwind Charter Air** (`Northwind Regional Aviation Inc.`), an Alaska and Pacific Northwest turboprop corridor operator, empty-leg seat exchange and bush cargo carrier in Anchorage, Alaska. *"Turboprop corridor charters, published empty-leg seats and cargo bush hops."*

## Motif: IFR aeronautical sectional chart, split-flap departure board & weight-and-balance envelope

Typical private-jet charter sites look like interchangeable luxury champagne brochures with zero real range, runway or payload transparency. **Airstrip** speaks the crisp language of regional bush and commuter aviation:

1. **Glacier-daylight chart vellum & cockpit slate.** Crisp aeronautical chart paper (`#F2F6FA`), instrument-slate departure panels (`#E3ECF5`), pure white flight-plan slips (`#FFFFFF`), deep midnight-airway blue (`#12386B`), and international rescue-orange beacon callouts (`#C2410C`) scored with sharp `1px` latitude/longitude ticks (`#BFD0E2`).
2. **Bespoke inline great-circle sectional chart & turboprop station diagram (`GreatCircleChartSvg.astro`).** Original vector navigation plate showing an Anchorage-to-Kodiak-to-Sitka great-circle airway arc across latitude parallels, a 360-degree magnetic compass rose with wind vector barb, and a high-wing utility turboprop fuselage station profile marking cabin CG envelope limits.
3. **Transparent empty-leg & MTOW math.** Every published corridor lists nautical miles (`NM`), true airspeed (`KTAS`), maximum cabin payload (`kg`), whole-cabin charter tariff, and 72-hour empty-leg per-seat fare.

## Page Architecture (`src/pages/index.astro`, 7 named sections in domain order)

1. **`FlightdeckHero`** (`airstrip/hero/FlightdeckHero` + `GreatCircleChartSvg`): Aeronautical dispatch opening pairing METAR airway status chip, Archivo condensed-grotesque headline, runway capability stats (`2,200 ft Gravel/Paved`, `940 kg Max Payload`, `55% Off Empty-Legs`), and the great-circle chart + fuselage SVG.
2. **`EmptyLegBoard`** (`airstrip/section/EmptyLegBoard`): Split-flap style **72-Hour Published Empty-Leg Seat Board** listing all 6 regional corridors with ICAO sector codes, nautical miles, cruise speed, and single-seat empty-leg fares.
3. **`FlightDispatcher`** (`airstrip/interactive/FlightDispatcher`): Integrated **Great-Circle Block-Time & MTOW Payload Envelope Desk** where travelers pick an air corridor, slide passenger count (`1` to `8 pax`) and cargo weight (`10` to `240 kg`), toggle `Empty-Leg Per-Seat` vs `Full Cabin Charter`, and watch a live payload utilization bar turn rescue-orange if load exceeds aircraft MTOW.
4. **`TurbopropFleetSpecs`** (`airstrip/section/TurbopropFleetSpecs`): Three-aircraft hangar specification cards (`Pilatus PC-12 NGX Pressurized`, `Cessna 208B Grand Caravan Amphibian`, `Beechcraft King Air 260 Medevac/Commuter`).
5. **`Part135SafetyLedger`** (`airstrip/section/Part135SafetyLedger`): FAA Part 135 operational custody grid (`Dual-Pilot IFR Crew`, `De-Ice FIKI Certified`, `Satellite ADS-B Flight Following`, `30-Minute Hangar Boarding`).
6. **`DispatchFaq`** (`airstrip/section/DispatchFaq`): Native `<details>` charter and empty-leg rules covering weather diversions, soft-sided duffle limits, and firearm/fishing-rod cargo declarations.
7. **`HangarCharterBand`** (`airstrip/section/HangarCharterBand`): Closing Hangar 4 dispatch desk and commuter flight-card banner linking to `/plans/` and `/contact/`.

*(Optional `AdSlot` sits cleanly above `HangarCharterBand` and collapses when empty.)*

## Typography (Self-Hosted via Fontsource, unique display face among the five)

- **Display & Sector Boards (`--font-head`)**: `@fontsource-variable/archivo` (`Archivo Variable`, `600` to `800`, industrial aviation grotesque).
- **Dispatch Prose & Controls (`--font-sans`)**: `@fontsource-variable/hanken-grotesk` (`Hanken Grotesk Variable`, `400` to `600`).
- **ICAO Codes, Knots, Nautical Miles & Payload (`--font-code`)**: `@fontsource-variable/martian-mono` (`Martian Mono Variable`, `tabular-nums`).

## Colour System (`@theme`)

| Token | Hex | Role | Contrast on `#F2F6FA` |
| --- | --- | --- | --- |
| `--color-air-bg` | `#F2F6FA` | Aeronautical daylight chart ground | base |
| `--color-air-card` | `#FFFFFF` | Flight-plan slip & hangar spec cards | card surface |
| `--color-air-panel` | `#E3ECF5` | Instrument-slate departure board & footer | panel surface |
| `--color-air-line` | `#BFD0E2` | `1px` airway meridian & table borders | decorative border |
| `--color-air-ink` | `#0F1A2A` | Midnight cockpit primary ink | `16.2 : 1` (AAA) |
| `--color-air-muted` | `#44566D` | Supporting flight-ops notes | `7.0 : 1` (AAA) |
| `--color-air-brand` | `#12386B` | Airway-navy primary actions & active toggles | `10.4 : 1` (AAA) |
| `--color-air-accent` | `#C2410C` | Rescue-orange empty-leg tags & MTOW warnings | `5.1 : 1` (AA) |
| `--color-air-on-brand` | `#F2F6FA` | Crisp glacier white ink on airway-navy buttons | `10.4 : 1` on brand |

## Motion, Micro-Interactions & Reduced-Motion Fallback

- Live MTOW payload envelope bar (`width` and color shift when `loadKg > maxKg`), hover row highlight on the Empty-Leg Departure Board, and `2px` airway-navy `:focus-visible` outlines.
- Under `@media (prefers-reduced-motion: reduce)`, all CSS motion durations drop immediately while payload math and route switching remain instant.

## Review Passes
- Pass 1 (1440x900 & 390x844 Chrome inspection): Verified Archivo industrial grotesque hierarchy, `GreatCircleChartSvg` PANC-PAHO-PADQ sectional route arc, and `EmptyLegBoard` column header reveal; spotted the compass-rose horizontal crosshair striking through `MAG 14E` inside `GreatCircleChartSvg` and generous hero bottom padding keeping the first live empty-leg fare row just below the `900px` desktop fold.
- Pass 2 (1440x900 & 390x844 Chrome inspection): Split the compass crosshair around a crisp centered `14°E` magnetic variation pill inside `GreatCircleChartSvg` and tightened hero/board vertical cadence so the first live empty-leg departure row (`$295 / seat` upwards) is immediately visible above the `1440x900` fold with zero remaining visual defects.
