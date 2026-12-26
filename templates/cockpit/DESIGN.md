# cockpit: design direction

Original Astro 7 + Tailwind v4 static site template for **operations dashboard, public metrics portal and back-office admin console**. The sample brand is **Watchtower Ops** (Watchtower Telemetry Systems Inc.), using 100% fictional English content, self-hosted Fontsource variable fonts, and deterministic inline SVG schematics.

## Motif & Visual System

- **Color scheme**: `dark` surface architecture built around bespoke `--color-ckp-*` tokens in `src/styles/global.css`.
- **Concentric panel geometry**: Outer surfaces (`#151C28`) frame high-contrast reading cards (`#0C1017`) separated by 1px structural hairlines (`#283548`), keeping data tables and interactive controls scannable without drop-shadow clutter.
- **Zero external runtime assets**: Every typeface, SVG schematic, favicon and Open Graph card lives locally inside the project.

## Signature Interaction: `CommandMatrix`

Located in `src/components/CommandMatrix.astro` and mounted directly in the home flow:
Flip between 7D, 30D, QTD and YTD windows, slide expansion-vs-churn basis points to recompute NRR and ARR live, filter severity queues, and export a reconciled CSV.

All interactive outputs announce updates through an `aria-live="polite"` region and degrade gracefully when scripts are disabled.

## Colour Tokens (`@theme`)

| CSS Variable | Color Hex | Surface Role |
| --- | --- | --- |
| `--color-ckp-bg` | `#0C1017` | Primary page ground and inner reading surfaces |
| `--color-ckp-panel` | `#151C28` | Secondary cards, interactive workbench shell and footer band |
| `--color-ckp-line` | `#283548` | Hairline borders, table dividers and control outlines |
| `--color-ckp-ink` | `#ECF1F8` | Primary headings and body prose (WCAG AAA contrast) |
| `--color-ckp-muted` | `#95A4BA` | Supporting metadata, captions and secondary labels (WCAG AA) |
| `--color-ckp-brand` | `#38BDF8` | Primary interactive controls, focus rings and active states |
| `--color-ckp-accent` | `#34D399` | Section eyebrows, diagnostic callouts and secondary highlights |

## Typography (Self-Hosted via Fontsource)

- **Display (`--font-display`)**: `@fontsource-variable/space-grotesk`
- **Body & Controls (`--font-sans`)**: `@fontsource-variable/ibm-plex-sans`
- **Identifiers & Tabular Figures (`--font-mono`)**: `@fontsource-variable/jetbrains-mono` with `font-variant-numeric: tabular-nums`

## Responsiveness & Accessibility

- Fluid container max-width `72rem` (`max-w-6xl`), responsive single-column stacking down to `320px`, keyboard-accessible form controls, skip-to-content link, `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)` compliance.
