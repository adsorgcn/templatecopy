# garage — design direction

Demo brand: **BaySeven** (`BaySeven Mechanical & High-Voltage Workshop Ltd.`), a seven-bay independent 400V/800V EV, 4-wheel laser alignment, ceramic cleanroom and mechanical service workshop. *"Independent EV and mechanical workshop. Every bolt and hour on the job card."*

Everything below is structured so a shop owner's AI can adapt the workshop into an independent EV/auto repair bay, precision tyre & alignment shop, detailing studio, bicycle workshop, commercial HVAC trade desk or appliance service centre without breaking the visual system.

## Motif: the clipped workshop job-card ledger

Local automotive and trade-repair websites almost universally fall into the same trap: harsh black-and-red aggressive motorsport clichés, stock photographs of anonymous wrenches, and a single "Call for a quote" telephone banner that hides hourly rates and shop-supply surcharges.

Garage takes the opposite stance. A trustworthy modern workshop should read like a **Dieter-Rams / Swiss factory service manual clipped onto a physical stamped job card**:

1. **The physical job card.** Crisp job-card paper ground (`#F7F7F4`), poured bay concrete secondary bands (`#EBEBE6`), oil-free white specification sheets (`#FFFFFF`), 2px graphite framing (`#16181B`), binder punch-holes (`.punch-hole`), dashed tear-off perforation dividers (`.perf-top` / `.perf-bottom`), stamped bay coordinates (`BAY 01–07`) and zero drop-shadows or rounded SaaS cards (`border-radius: 0`).
2. **Wrench cobalt & safety-yellow stamps.** Wrench cobalt (`#1D3B8B` with `#FFFFFF` text, `>10.4 : 1`) carries primary calls to action, torque/metrology datums and active selection states. Safety yellow (`#F5C518`) appears strictly as a high-visibility industrial stamp fill behind `#16181B` dark graphite ink (`11.8 : 1` ink-on-yellow contrast) — **never** as yellow text on a light surface.
3. **Generative service-manual schematics (`WorkshopSchematicSvg.astro`).** Every illustration across the homepage, six service bay manuals, four owner maintenance bulletins, `/fleet-care/`, `/about/` and `public/og.png` is a local inline technical SVG diagram (`camber-alignment`, `hv-coolant-loop`, `rotor-micrometer`, `bay-floor-plan`, `heatpump-manifold`, `ceramic-cross-section`). Zero stock photos, zero automaker logos, zero external image requests.

## Signature playable interaction

**Interactive Drivetrain & Itemized Job-Card Builder (`JobCardBuilder.astro`):**

- Featured on `/` (`#job-card-builder`) and `/job-card/` (`#builder`), reading directly from typed JSON ledgers in `src/content/drivetrains.json` and `src/content/operations.json`.
- **Step 01 — Drivetrain Profile:** Exposes four mutually exclusive visible radio cards (`Battery EV (400V/800V)`, `Dual-Motor Hybrid`, `Touring Petrol / Diesel`, `Commercial Cargo Van`). Switching drivetrain updates the certified bay hourly rate (`$115/hr – $135/hr`), assigned bay stamp (`BAY 01 // 1,000V HV ISOLATED` vs `BAY 05 // 5-TONNE HEAVY LIFT`), active fluid specification and calibrated torque datum.
- **Step 02 — Multi-Select Flat-Rate Operations:** Visitors toggle five transparent operations (`OP-01 Annual Inspection & OBD Telemetry`, `OP-02 Brake Fluid Boil-Point Flush`, `OP-03 4-Wheel Laser Alignment`, `OP-04 HV Battery Coolant & Isolation Test`, `OP-05 Ceramic Paint Decontamination`).
- **Live Stamped Workshop Job Card:** Immediately itemizes flat-rate labour hours (`e.g. 1.8 hrs × $115/hr`), OE-grade parts & sealed fluids, the flat `$8.00` environmental fluid-recycling levy (`$0 HIDDEN %` shop-supply markup badge), total drive-out price, estimated bay turnaround (`Same-Day 16:30 Pickup`), and the next open weekday `08:00` bay slot.
- On `/`, clicking `"Lock job card & book bay →"` passes `?drivetrain=...&ops=...#drop-off` to `/job-card/`, pre-selecting the calculator and live-syncing the structured **Bay Drop-Off & Authorisation Sheet** via the `garage:jobcard-change` custom DOM event.

## Colour

Contrast ratios verified mathematically against job-card paper (`#F7F7F4`) and white panels (`#FFFFFF`).

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `card` | `#F7F7F4` | Primary job-card paper page ground | — |
| `bay` | `#EBEBE6` | Bay concrete secondary sections, table headers, footer | — |
| `panel` | `#FFFFFF` | Oil-free stamped job cards, schematic frames, form inputs | — |
| `rule` | `#CFCFD4` | 1px internal ledger hairlines | decorative |
| `graphite` | `#16181B` | Primary text, 2px structural frames, ink on safety yellow | 16.4 : 1 (on panel) / 15.3 : 1 (on card) |
| `steel` | `#4C525C` | Mechanic slate secondary copy, captions, dimension leaders | 7.8 : 1 (on panel) / 7.3 : 1 (on card) |
| `cobalt` | `#1D3B8B` | Wrench cobalt primary buttons (with `#FFFFFF`), active borders, specs | 10.4 : 1 (with `#FFFFFF`) |
| `cobalt-wash` | `#E7ECF7` | Subtle active selection wash behind `#16181B` / `#1D3B8B` ink | — |
| `safety` | `#F5C518` | Safety-yellow stamp fill **only** behind `#16181B` graphite text | 11.8 : 1 (`#16181B` on `#F5C518`) |

## Typography

Self-hosted via local `@fontsource-variable` packages (`font-display: swap`, primary Latin WOFF2 subsets preloaded in `Base.astro`):

- **Display, Headings & Prose — Archivo Variable** (`400`–`700`), grotesque industrial engineering proportions with tight display tracking (`-0.025em` to `-0.035em`), high x-height legibility at `1rem`–`1.0625rem` body sizes (`68ch` measure) and bold `tabular-nums` pricing readouts.
- **Job-Card Codes, Torque Specs & Metrology — JetBrains Mono Variable** (`500`–`700`), uppercase specification stamps (`BAY 01–07`, `OP-01`, `140 Nm ±1%`, `TSB-27-01`) with `font-variant-numeric: tabular-nums`.

The Open Graph share plate (`scripts/make-og.mjs` → `public/og.png`) converts all text to SVG `<path>` outlines via `opentype.js` using static `@fontsource/archivo` and `@fontsource/jetbrains-mono` WOFF files before rasterizing through `sharp`.

## Grid, geometry & 320px responsive discipline

- **12-column grid**, `max-width: 1440px` (`90rem`), fluid gutters `clamp(1rem, 3.5vw, 2.75rem)`, section padding `clamp(3.5rem, 6.5vw, 6.5rem)`.
- **Zero horizontal overflow at 320px**: `overflow-x: clip;` on both `html` and `body`, `.grid > * { min-width: 0; }` in `@layer base`, zero-overflow `<details>` mobile bay menu, and keyboard-scrollable `<div tabindex="0" role="region" class="ledger-table-wrap">` wrappers around the `/fleet-care/` SLA comparison matrix and `/about/` metrology calibration register.

## Motion & accessibility

- Single mechanical easing curve (`cubic-bezier(0.22, 1, 0.36, 1)`), `140ms`–`220ms` crisp transitions, collapsed under `prefers-reduced-motion: reduce`.
- Skip link, 2px cobalt `:focus-visible` outlines, exact single `<h1>` per route with explicit spaces around inline `<span>` accents, visible radio/checkbox selection groups with `<fieldset>`/`<legend>`, post-interaction `:user-invalid` field styling, native `<details>` accordions without nested headings inside `<summary>`, and polite `aria-live` status updates on the Job-Card Builder.
