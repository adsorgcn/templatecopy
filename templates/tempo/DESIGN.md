# tempo — design direction

Demo brand: **Iron & Cadence** (`Iron & Cadence Athletic Club Ltd.`), a four-bay barbell strength, eight-carriage reformer mobility and threshold conditioning training house in Portland, Oregon. *"Measured strength, reformer mobility and coached small groups."*

Everything below is written so an owner's AI can rename the club, replace the 7-day timetable and membership tiers, and preserve the architectural court system intact.

## Motif: Swiss gym floor chalk & terracotta velocity

Most gym, Pilates and fitness studio websites collapse into one of two tired clichés: aggressive pitch-black neon-green high-intensity bootcamp pages filled with sweaty stock photography, or washed-out beige wellness brochures that hide class schedules and pricing behind third-party iframe widgets.

Tempo argues the opposite. A serious strength and movement facility should read like a **painted Swiss athletic court and biomechanical apparatus specification sheet**:

1. **The chalked training floor.** Daylight chalk ground (`#F6F6F4`), poured-concrete panels (`#EAEAE4`), recessed rubber-mat wells (`#E0E0D8`), crisp 2px iron court lines (`#141514`), numbered apparatus bays (`BAY A`–`BAY D`), four-digit tempo prescriptions (`3-1-1-0`) and zero drop-shadows or rounded pill cards anywhere on the site.
2. **Burnt volt-terracotta & recovery moss.** Burnt volt-terracotta (`#C43D12`) marks active court callouts, primary trial CTAs, low-spot urgency (`1 / 8 spots left`) and optimal cost-per-class winners—always paired with `#FFFFFF` text on solid fills or `#141514` iron ink on light `#F9E6DF` washes. Deep recovery moss (`#1F5C3F` with `#FFFFFF` text) marks open roster capacity, Zone-2 aerobic corridors and thermal recovery blocks.
3. **Apparatus & court schematics (`StudioPlate.astro` & `CoachEmblem.astro`).** Every illustration across the homepage, program syllabi, facility overview, training journal and Open Graph share plate is an inline generative SVG schematic (`barbell-rack`, `reformer-carriage`, `hr-cadence`, `floor-bays`, `kettlebell-arc`, `contrast-breath`). Zero stock gym photos, zero external image requests.

## Signature playable interactions (`ScheduleAndPassCalc.astro`)

Tempo ships two connected, keyboard-accessible instruments driven directly by `src/content/sessions.json` and `src/content/tiers/*.json`:

1. **Interactive 7-Day Timetable Filter (`#timetable`).**
   - Placed directly below the homepage hero and at the top of `/schedule/`.
   - Filters 18 weekly coached sessions across **Modality** (`All`, `Barbell Strength`, `Reformer Mobility`, `Zone-2 Conditioning`, `Recovery Lab`), **Time Window** (`All Day`, `Early 06:00–09:00`, `Midday 11:30–14:00`, `Evening 17:00–20:30`) and **Day** (`All 7 Days`, `Mon`–`Sun`).
   - Displays live open spots (`3 / 10 spots left`) with a proportional capacity gauge, floor coach link, four-digit tempo/spring prescription, apparatus bay (`Bay A`–`Bay D`) and `"Reserve spot →"`, which passes `?session=<id>` straight into `/contact/` (or routes to `site.bookingUrl` when configured).
2. **Weekly Cadence Break-Even Calculator (`#calculator`).**
   - Placed on `/`, `/schedule/` and `/memberships/`.
   - Accessible native `<input type="range" min="1" max="5" step="1">` slider paired with `−`/`+` steppers and `1×`–`5×/wk` quick-select buttons.
   - Compares **Single Drop-In (`$34`)**, **10-Session Pack (`$280` — `$28/class`)**, **Cadence 8/mo (`$184/mo` + `$22` top-up)** and **Unlimited Club (`$248/mo`)** across a 4-week training cycle—highlighting the exact lowest cost-per-session tier (`10-Pack` at `1×/wk`, `Cadence 8` at `2×/wk`, `Unlimited Club` at `3×–5×/wk`), monthly/annual savings in `tabular-nums`, and pre-populating `/contact/?tier=<id>&sessionsPerWeek=<n>`.

## Colour

Contrast ratios verified mathematically against `chalk` (`#F6F6F4`).

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `chalk` | `#F6F6F4` | Primary daylight training-floor ground | — |
| `concrete` | `#EAEAE4` | Secondary court panels, table headers, sticky rails | — |
| `plate` | `#E0E0D8` | Recessed mat wells, unfilled range & capacity tracks | — |
| `rule` | `#CFCFC7` | 1px internal court & ledger dividers | decorative |
| `iron` | `#141514` | Primary ink, 2px court boundaries, primary dark buttons | 16.8 : 1 |
| `slate` | `#4F524E` | Secondary prose, timestamps, apparatus notes | 7.3 : 1 |
| `cadence` | `#C43D12` | Terracotta velocity fills (`#FFFFFF` text: `5.35 : 1`), active accents | 5.0 : 1 |
| `cadence-wash` | `#F9E6DF` | Highlight tint behind `#141514` iron ink (`14.2 : 1`) | — |
| `moss` | `#1F5C3F` | Open capacity & Zone-2 badge fill (`#FFFFFF` text: `7.8 : 1`) | 7.4 : 1 |

## Typography

All three families are self-hosted via local `@fontsource-variable` packages (`font-display: swap`, primary Latin WOFF2 files preloaded in `Base.astro`):

- **Display & Court Markings — Oswald Variable** (`500`–`700`), uppercase condensed athletic headlines (`letter-spacing: 0.01em`, tight `0.94`–`1.06` line-height) and large `tabular-nums` capacity/rate figures.
- **Body & Syllabi — Plus Jakarta Sans Variable** (`400`–`650`), `1rem`–`1.0625rem` at `1.62`–`1.76` line-height, capped at `68ch` across program methodologies, journal essays and waivers.
- **Tempo Codes & Telemetry — JetBrains Mono Variable** (`500`–`600`), uppercase bay identifiers (`BAY A`, `TRK-01`, `TEMPO 3-1-1-0`, `SPRINGS 2R+1B`) with `font-variant-numeric: tabular-nums`.

The Open Graph share plate (`scripts/make-og.mjs` → `public/og.png`) converts all text to SVG `<path>` outlines with `opentype.js` using static `@fontsource/oswald` and `@fontsource/jetbrains-mono` WOFF packages before rasterizing via `sharp`.

## Grid, geometry and 320px responsive discipline

- **12-column architectural court grid**, `max-width: 1440px` (`90rem`), fluid gutters `clamp(1rem, 3.5vw, 2.75rem)`, section rhythm `clamp(3.75rem, 7vw, 6.75rem)`.
- **Zero horizontal overflow at 320px width**: `overflow-x: clip` on both `html` and `body`, `.grid > * { min-width: 0 }`, progressive `<details>` mobile navigation, and a keyboard-scrollable `<div tabindex="0" role="region">` comparison matrix on `/memberships/`.
- **Motion & accessibility**: single mechanical easing curve (`cubic-bezier(0.22, 1, 0.36, 1)`), immediate transition collapse under `prefers-reduced-motion: reduce`, single `<h1>` per page, 2px terracotta `:focus-visible` outlines, and polite `aria-live` status readouts on both interactive instruments.
