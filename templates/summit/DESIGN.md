# Summit — design direction

Summit is a static website template for conferences, design and engineering symposia, festivals,
exhibitions and ticketed multi-track events. The fictional demo brand is **Gridweek** (*"Three days
of systems, type and machines that last"*), an annual 640-person, three-stage engineering and
industrial design symposium at Messehalle Nord in Basel.

Every visual and structural decision comes from Swiss International Style exhibition posters
(Josef Müller-Brockmann, Max Bill, Basel typographic grids) crossed with punch-card railway
timetables.

## Motif: the Swiss punch-card grid

A symposium site is an instrument for making time-and-space decisions: *Which stage am I in at
11:00? Do my picks require a workshop bench? Which tram gets me to the door?* Instead of rounded
SaaS cards and decorative blurs, Summit treats the entire viewport as a calibrated poster matrix:

- **Visible 12-column dashed guideline overlay** (`src/components/GuidelinesGrid.astro`): a subtle,
  non-interactive (`pointer-events: none`) 12-column cobalt hairline grid (`rgba(22, 53, 200, 0.22)`)
  runs behind every page so headlines, timetable cells, speaker portraits and floorplans visibly
  lock to shared architectural coordinates.
- **Zero border-radius, zero drop-shadows**: `border-radius: 0` and `box-shadow: none` are enforced
  globally across buttons, cells, inputs, badges, tables and range sliders. Hierarchy comes strictly
  from 1px/2px solid borders, crisp typographic contrast and solid geometric colour blocks.
- **Crosshair corner ticks** (`src/components/CornerTicks.astro`): L-shaped cobalt or vermilion
  registration ticks lock onto the four corners of speaker, session, pass and sponsor cells on
  hover, keyboard focus or starred selection.
- **Cobalt duotone geometric portraits** (`src/components/SpeakerPortrait.astro`): eight original
  constructivist SVG portraits (`grid-arc`, `rotor`, `signal`, `matrix`, `crosshair`, `wave-step`,
  `prism`, `punch`) paired with monospaced serial stamps (`SPK-01`..`SPK-08`), avoiding stock
  headshots and third-party image requests.
- **Architectural hall floorplan** (`src/components/HallPlan.astro`): a 1:250 blueprint schematic
  mapping Stage A (Main Hall, 420 seats), the 14m acoustic bulkhead, the North Concourse teardown
  bays, Stage B (Foundry, 180 seats) and Room C (Mezzanine Drafting Bay, 40 ESD benches).

## The signature interaction: clash-free schedule builder, pass tally & `.ics` exporter

On both the home poster (`/#timetable`) and the full three-day schedule (`/schedule/`), visitors
star talks and hands-on workshops across `Stage A (Main Hall)`, `Stage B (Foundry)` and
`Room C (Workshops)`:

1. **Live Clash Detector**: whenever two starred sessions overlap in time on the same day across
   different stages (for example, `HALL A · 11:00` vs. `HALL B · 11:00`), both cards immediately
   lock a vermilion `TIME CLASH · PICK ONE IN THIS SLOT` stamp (`data-clash="true"`) and announce
   the overlap to assistive technologies via `aria-live="polite"`.
2. **Smart Pass Tally**: as talks and workshops are starred, the command bar computes which ticket
   tier covers the itinerary (e.g. *"3 talks + 1 workshop selected → Requires Full + Workshops Pass
   ($640)"*) and links straight to `/tickets/?pass=workshop`, where `/tickets/` highlights that
   exact pass card.
3. **Zero-server RFC 5545 `.ics` Calendar Exporter**: clicking `EXPORT MY .ICS CALENDAR` builds a
   standards-compliant `gridweek-schedule.ics` file (`VCALENDAR` / `VEVENT` with folded lines, UTC
   timestamps computed from `site.event.utcOffset`, hall coordinates, speaker credits and session
   URLs) strictly in browser memory via `Blob` and `URL.createObjectURL`.
4. **Cross-page persistence**: starred state is stored in `localStorage` (`gridweek:starred:v1`)
   and stays synchronized across `/`, `/schedule/`, `/sessions/[slug]/`, `/tickets/` and the live
   `MY SCHEDULE [N]` badge in the sticky header.

On `/tickets/#group-calculator`, a native accessible `<input type="range">` **Team Group Discount
Calculator** lets studios slide from `1` to `15` seats (with optional Room C workshop upgrades) to
compute automatic 10%, 15% and 20% volume tiers.

## Palette and measured WCAG contrast

| Token | Value | Contrast & role |
| --- | --- | --- |
| `--color-paper` | `#F4F4F0` | Primary poster ground (warm archival stock) |
| `--color-paper-tint` | `#E8E8E1` | Recessed punch-card panels, table group strips |
| `--color-night` | `#0E111B` | Primary ink, borders, colophon footer (**17.5:1** on `#F4F4F0`) |
| `--color-cobalt` | `#1635C8` | Structural Swiss blue panels, headings, active tabs (**8.6:1** on `#F4F4F0`, **10.1:1** with `#FFFFFF`) |
| `--color-slate` | `#4E5468` | Secondary prose and metadata (**7.1:1** on `#F4F4F0`) |
| `--color-punch` | `#D63616` | Vermilion ticket punch reserved strictly for clash alerts, active stamps and primary ticket CTAs (`#FFFFFF` bold uppercase labels) |
| `--color-grid` | `rgba(22, 53, 200, 0.22)` | 12-column dashed Swiss poster guidelines |

## Typography

All fonts are bundled locally via Fontsource with zero external requests and `<link rel="preload">`
for the primary `.woff2` files:

- **Oswald Variable** (`@fontsource-variable/oswald`) — condensed uppercase Swiss poster display
  headlines (`line-height: 0.92–0.98`, `letter-spacing: -0.015em`).
- **Inter Variable** (`@fontsource-variable/inter`) — clean, neutral reading face for abstracts,
  policies, bios and dispatch articles (`1rem`–`1.03125rem`, `line-height: 1.6–1.72`).
- **IBM Plex Mono** (`@fontsource/ibm-plex-mono`, weights 400/500/600) — tabular coordinates
  (`HALL A · 11:00–12:00`), pass codes (`PASS-01`), prices and `.ics` telemetry stamps.

Share card generation (`scripts/make-og.mjs`, invoked via `npm run og`) converts `site.name`,
`site.tagline` and event coordinates into pure SVG `<path>` vector outlines using `opentype.js`
against static `@fontsource/oswald` and `@fontsource/ibm-plex-mono` `.woff` files, then rasterizes
`public/og.png` (1200×630) via `sharp`.

## Accessibility, motion and responsive floor

- Single `<h1>` per page, semantic `<header>`, `<nav>`, `<main id="main">`, `<footer>`, skip link,
  and keyboard-operable day tabs (`ArrowLeft` / `ArrowRight` / `Home` / `End`), star toggles
  (`aria-pressed`) and range slider (`aria-valuetext`).
- Wide comparison and prospectus tables sit inside `<div tabindex="0" role="region" ...>` scroll
  containers so pages stay distortion-free down to `320px` viewports.
- `prefers-reduced-motion: reduce` collapses all transitions and smooth scrolling immediately.
