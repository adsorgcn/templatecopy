# fleet — design direction

Demo brand: **Grandtour** (`Grandtour Charter & Coachworks Ltd.`), an independent European touring garage and coastal charter house operating hangars and slipways in Zurich, Geneva, Antibes and Bergen. *"Touring coupes, electric wagons and coastal cruisers, handed over full."*

Everything below is written so an owner's AI can rename the charter house, replace the vehicle and vessel manifests, update tariffs and keep the coachbuilder specification system intact.

## Motif: the coachbuilder specification plinth & British racing green

Exotic car rental, yacht charter and campervan hire sites routinely drown visitors in dark-mode supercar stock photos, vague "or similar" category disclaimers and hidden airport-counter surcharges.

Fleet takes the opposite position. A serious touring garage and maritime charter house should read like an **anodized coachbuilder specification plinth and naval architecture folio**:

1. **The specification plinth.** Cool anodized silver-stone ground (`#F2F3F5`), brushed showroom plinth surfaces (`#E6E8ED`), porcelain-bright telemetry cells (`#FBFCFD`), crisp `1.5px` obsidian chassis frames (`#111417`) and `1px` machined hairlines (`#CDD2DC`). Zero rounded SaaS cards, zero drop-shadows, zero stock photography.
2. **Coachwork British Racing Green & amber inspection indicators.** Deep British Racing Green (`#124E37`) paired with pure `#FFFFFF` stencil typography (`9.5 : 1` AAA contrast) marks primary tariff actions, active fleet-class selectors, `-12%` / `-22%` touring discount plates and blueprint caliper leaders. Warm amber (`#B45309`) acts strictly as an operational dispatch LED and brake/beacon indicator.
3. **Orthographic side-elevation blueprints (`VehicleProfileSvg.astro`).** Every vehicle and coastal cruiser across the homepage, fleet ledger, route dossiers, dispatch essays and Open Graph plate is rendered as an inline `1:20` orthographic side-profile schematic (`coupe`, `roadster`, `ewagon`, `suv`, `camper`, `daycruiser`) complete with ground or waterline (`DWL`) datums, wheelbase/beam caliper ticks and live capacity callouts.

## Signature playable interaction

Fleet centers commercial conversion around a live, zero-dependency engineering instrument driven directly by `src/content/vehicles/*.md`:

- **Charter & Touring Tariff Calculator (`CharterTariffCalc.astro`)**, placed on `/` (`#calculator`) and `/reserve/` (`#calculator`):
  1. **Fleet Class & Model Selector** switches instantaneously across `Grand Tourer Coupe`, `Electric Alpine Wagon`, `Overland Camper` and `42ft Coastal Cruiser` (plus all six individual chassis/hull designations), swapping the orthographic SVG blueprint and live cabin/berth, luggage-litre and range/knot telemetry strip.
  2. **Multi-Day Duration (`1–21 days`), Distance/Nautical Allowance & Concierge Add-On Calculator** lets visitors scrub duration from 1 to 21 days (or tap `3d Weekend`, `7d Tour (-12%)`, `14d Continent (-22%)`), select `250 km/day`, `450 km/day` or `Unlimited Touring`, and toggle `Airport / Marina Handover`, `Zero-Deductible Glass & Tyre Waiver` (which dynamically halves the refundable security pre-authorization hold) and `Roof Ski / Deck Tender Box`.
  3. **Live Manifest Sync** calculates the exact effective daily tariff, refundable security hold and **Drive-Away Charter Total** (or **Cast-Off Charter Total** for marine vessels). On `/`, the CTA deep-links the exact configuration to `/reserve/?vehicle=...&days=...&allowance=...&addons=...#inquiry`; on `/reserve/`, changing any control live-updates the Reservation Manifest form and snapshot rail below.

## Colour

Contrast ratios measured mathematically against `stone` (`#F2F3F5`) and `panel` (`#FBFCFD`).

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `stone` | `#F2F3F5` | Primary anodized silver-stone page ground | — |
| `plinth` | `#E6E8ED` | Showroom plinth sections, table headers, footer | — |
| `panel` | `#FBFCFD` | Elevated specification cells, blueprint sheets, forms | — |
| `rule` | `#CDD2DC` | `1px` internal technical hairlines | decorative |
| `obsidian` | `#111417` | Primary ink, `1.5px` structural chassis frames, dark bands | 16.4 : 1 |
| `pewter` | `#4A515C` | Secondary prose, dimension labels, timestamps | 7.3 : 1 |
| `racing` | `#124E37` | British Racing Green fills (`#FFFFFF` text at `9.5 : 1`) & callout ink (`8.6 : 1` on panel) | AAA |
| `signal` | `#B45309` | Amber dispatch status indicators & blueprint callout accents | indicator |

## Typography

Both variable families are self-hosted via local `@fontsource-variable` packages (`font-display: swap`, primary Latin WOFF2 files preloaded in `Base.astro`):

- **Display, Headings & Body — Manrope Variable** (`400`–`800`), crisp geometric-humanist proportions with tight display tracking (`-0.028em` to `-0.035em`) and clean `68ch` measure in vehicle dossiers and route dispatches.
- **Telemetry, Dimensions & Tariffs — JetBrains Mono Variable** (`500`–`600`), uppercase chassis codes (`GT-01`, `MC-01`, `RT-04`), wheelbase/LOA callouts (`WB 2,720 MM`, `LOA 12.80 M`) and tariff readouts with `font-variant-numeric: tabular-nums`.

The Open Graph share plate (`scripts/make-og.mjs` → `public/og.png`) converts all text to SVG `<path>` outlines with `opentype.js` using the static `@fontsource/manrope` and `@fontsource/jetbrains-mono` WOFF packages before rasterizing via `sharp`.

## Grid, geometry and 320px discipline

- **12-column technical grid**, `max-width: 1440px` (`90rem`), fluid gutters `clamp(1rem, 3.5vw, 2.75rem)`, section rhythm `clamp(3.5rem, 6.5vw, 6.5rem)`.
- **Square machined corners (`border-radius: 0`), zero drop-shadows**: structure comes strictly from `1.5px` obsidian frames, `1px` rule hairlines and stone/plinth/panel surface contrast.
- **Zero horizontal overflow down to 320px**: `overflow-x: clip` on both `html` and `body`, `.grid > * { min-width: 0 }`, mobile `<details>` navigation drawer, and keyboard-scrollable `<div tabindex="0" role="region" class="spec-table-wrap">` containers on all specification, waypoint and club pass tables.

## Motion & accessibility

- Single mechanical easing curve (`cubic-bezier(0.22, 1, 0.36, 1)`), `140ms`–`220ms` state transitions, zero scroll-jacking and zero auto-advancing carousels.
- Full `prefers-reduced-motion: reduce` support collapses transitions while keeping the tariff calculator, fleet filter and disclosure FAQs 100% functional.
- Skip link, `2px` British Racing Green `:focus-visible` outlines, exact single `<h1>` per page with explicit whitespace around inline `<span>` accents, native `<details>` accordions without nested headings inside `<summary>`, post-interaction `:user-invalid` + `aria-invalid` form validation and polite `aria-live` tariff summaries.
