# atelier — design direction

Demo brand: **Plumbline**, a nine-person product engineering, brand systems and conversion consultancy in Zurich and Montreal. *"Work measured twice, shipped once."*

Everything below is written so an owner's AI can rename the practice, rewrite the case ledgers and keep the architectural system intact.

## Motif: the architect's redline sheet & scope caliper

Most agency and consultancy websites suffer from the same contradiction: they promise precision and commercial accountability while wrapping themselves in dark-mode gradients, stock office photography, floating badges and blank "Tell us about your project" contact forms.

Atelier argues the opposite. A serious design and engineering practice should read like a **calibrated Swiss architectural specification ledger**:

1. **The drafting sheet.** Warm vellum ground (`#F4F1EA`), secondary ledger panels (`#EAE5DA`), crisp 2px graphite section rules (`#151514`), corner registration crosshairs (`+`), drawing coordinates (`SHEET 01`, `DWG-KF-104`) and zero drop-shadows anywhere on the site.
2. **Vermilion redline vs shipped ink.** Vermilion (`#B83018`) marks diagnostic redlines, bottleneck callouts, dimension leader rules (`142.0 mm ±0.1`) and editorial emphasis. Acid caliper yellow (`#D8F537`) appears strictly as a non-text drafting highlighter fill behind `#151514` graphite ink (`>13 : 1` contrast) — never as raw text on vellum.
3. **Architectural schematics (`DraftPlate.astro`).** Every illustration across the homepage, case studies, service sheets, journal essays and Open Graph plate is an inline generative SVG schematic (`checkout-flow`, `token-grid`, `latency-pipe`, `funnel-arch`, `type-specimen`, `cad-elevation`). No stock photos, no raster screenshots, zero external image requests.

## Signature interactions

Atelier carries two playable, keyboard-complete instruments — both driven entirely by typed files in `src/content/`:

1. **Hero & Case-Study Redline Loupe (`RedlineLoupe.astro`).**
   - Placed in the homepage hero and at the top of every `/work/[slug]/` case study, reading directly from `src/content/work/*.md` frontmatter.
   - Stacks two registered `640×360` SVG schematics: `mode="before"` (the Week-1 redlined wireframe bottleneck) underneath and `mode="shipped"` (the engineered production system) clipped on top.
   - Dragging the accessible `<input type="range">` T-square bar (or clicking `Before: Wireframe & Bottleneck` / `50-50 Split` / `Shipped: Measured Outcome`, or dragging directly across the drawing) peels the shipped interface back to its original defects and dynamically updates three `tabular-nums` verified delta readouts plus screen-reader live summaries.
2. **Live Scope & Timeline Caliper (`ScopeCaliper.astro`).**
   - Placed on `/` (`#caliper`) and `/pricing/` (`#caliper`), reading deliverable modules from `src/content/scopes.json`.
   - Visitors check or uncheck deliverables (`Brand & Design System`, `Marketing Site`, `Product UI Sprint`, `Conversion & Analytics`) and switch cadence between `Standard 6–10 wks` and `Dedicated Retainer`.
   - Computes the upcoming Monday calendar date, draws a proportional week-by-week caliper bar, lists every weekly deliverable milestone, calculates the exact fee band, and updates `"Send this brief →"` (`/contact/?deliverables=...&cadence=...`). Landing on `/contact/` reads those URL parameters and pre-populates the checkboxes, engagement model and brief textarea automatically.

## Colour

Contrast ratios measured mathematically against `vellum` (`#F4F1EA`).

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `vellum` | `#F4F1EA` | Primary drafting page ground | — |
| `sheet` | `#EAE5DA` | Secondary panels, table headers, sticky rails | — |
| `plate` | `#EFEBE1` | Elevated specification cards | — |
| `rule` | `#D5CFC2` | 1px internal hairline dividers | decorative |
| `graphite` | `#151514` | Primary text, 2px structural borders, dark fills | 15.8 : 1 |
| `lead` | `#57544D` | Secondary prose, captions, dimension notes | 6.8 : 1 |
| `redline` | `#B83018` | Redline callouts, links, active states, focus rings | 5.7 : 1 |
| `redline-wash` | `#F2E1DC` | Subtle problem-state tint behind redline/graphite text | — |
| `caliper` | `#D8F537` | Marker fill behind `#151514` ink (`13.6 : 1` ink-on-caliper) | fill only |

## Typography

All three families are self-hosted via local `@fontsource-variable` packages (`font-display: swap`, primary Latin WOFF2 files preloaded in `Base.astro`):

- **Display & Headings — Space Grotesk Variable** (`500`–`600`), tight tracking (`-0.025em` to `-0.035em`), crisp geometric terminals suited to architectural title blocks and large `tabular-nums` outcome figures.
- **Body & Interface — Plus Jakarta Sans Variable** (`400`–`650`), `1rem`–`1.0625rem` at `1.62`–`1.76` line-height, capped at `68ch` in long-form essays and specifications.
- **Readouts & Coordinates — JetBrains Mono Variable** (`500`–`600`), uppercase specification codes (`DWG-KF-104`, `SVC-01`, `W01`), fee ranges, week counters and latency deltas with `font-variant-numeric: tabular-nums`.

The Open Graph share plate (`scripts/make-og.mjs` → `public/og.png`) converts all text to SVG `<path>` outlines with `opentype.js` using the static `@fontsource/space-grotesk` and `@fontsource/jetbrains-mono` WOFF packages before rasterizing via `sharp`, so builds render identically on headless servers without system fonts.

## Grid, geometry and responsive discipline

- **12-column grid**, `max-width: 1440px` (`90rem`), fluid gutters `clamp(1rem, 3.5vw, 2.75rem)`, section rhythm `clamp(3.75rem, 7vw, 7rem)`.
- **Sticky 4 + 8 split** on desktop (`lg:col-span-4` sticky specification rail paired with `lg:col-span-8` content column) for capabilities, case studies, essays, policies and studio principles.
- **Zero drop-shadows, square corners (`border-radius: 0`)**: hierarchy comes entirely from 2px graphite borders, 1px hairline rules, vellum/sheet tonal shifts and typographic scale.
- **Verified down to 320px width**: mobile navigation uses a zero-overflow `<details>` sheet; the `/pricing/` comparison matrix sits inside a keyboard-scrollable `<div tabindex="0" role="region">` container; flex and grid children set `min-w-0`.

## Motion & accessibility

- Single mechanical easing curve (`cubic-bezier(0.22, 1, 0.36, 1)`), crisp `140ms`–`220ms` state transitions, zero scroll-jacking and zero auto-playing carousels.
- Under `prefers-reduced-motion: reduce`, all transitions and smooth scrolling collapse immediately while both the Redline Loupe and Scope Caliper remain 100% interactive.
- Skip link, 2px vermilion `:focus-visible` outlines, single `<h1>` per page, native `<details>` disclosures without nested headings inside `<summary>`, post-interaction `:user-invalid` form styling and polite `aria-live` status readouts on interactive instruments.
