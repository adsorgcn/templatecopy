# airstrip: design direction

Original Astro 7 + Tailwind v4 static site template for **regional air charter, empty-leg flight booking and aviation route portal**. The sample brand is **Northwind Charter Air** (Northwind Regional Aviation Inc.), using 100% fictional English content, self-hosted Fontsource variable fonts, and deterministic inline SVG schematics.

## Motif & Visual System

- **Color scheme**: `light` surface architecture built around bespoke `--color-air-*` tokens in `src/styles/global.css`.
- **Concentric panel geometry**: Outer surfaces (`#E4ECF5`) frame high-contrast reading cards (`#F3F6FA`) separated by 1px structural hairlines (`#C5D3E3`), keeping data tables and interactive controls scannable without drop-shadow clutter.
- **Zero external runtime assets**: Every typeface, SVG schematic, favicon and Open Graph card lives locally inside the project.

## Signature Interaction: `FlightDispatcher`

Located in `src/components/FlightDispatcher.astro` and mounted directly in the home flow:
Pick an air corridor on the range map, dial passengers and baggage kg, and flip between Full Cabin Charter and Empty-Leg Per-Seat fares to check block time and payload margin.

All interactive outputs announce updates through an `aria-live="polite"` region and degrade gracefully when scripts are disabled.

## Colour Tokens (`@theme`)

| CSS Variable | Color Hex | Surface Role |
| --- | --- | --- |
| `--color-air-bg` | `#F3F6FA` | Primary page ground and inner reading surfaces |
| `--color-air-panel` | `#E4ECF5` | Secondary cards, interactive workbench shell and footer band |
| `--color-air-line` | `#C5D3E3` | Hairline borders, table dividers and control outlines |
| `--color-air-ink` | `#101A29` | Primary headings and body prose (WCAG AAA contrast) |
| `--color-air-muted` | `#47586F` | Supporting metadata, captions and secondary labels (WCAG AA) |
| `--color-air-brand` | `#153E75` | Primary interactive controls, focus rings and active states |
| `--color-air-accent` | `#C2410C` | Section eyebrows, diagnostic callouts and secondary highlights |

## Typography (Self-Hosted via Fontsource)

- **Display (`--font-display`)**: `@fontsource-variable/archivo`
- **Body & Controls (`--font-sans`)**: `@fontsource-variable/hanken-grotesk`
- **Identifiers & Tabular Figures (`--font-mono`)**: `@fontsource-variable/martian-mono` with `font-variant-numeric: tabular-nums`

## Responsiveness & Accessibility

- Fluid container max-width `72rem` (`max-w-6xl`), responsive single-column stacking down to `320px`, keyboard-accessible form controls, skip-to-content link, `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)` compliance.
