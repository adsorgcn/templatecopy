# cartograph: design direction

Original Astro 7 + Tailwind v4 static site template for **interactive knowledge graph, adr atlas and system architecture portal**. The sample brand is **VeldMap Atlas** (VeldMap Architecture Systems Corp.), using 100% fictional English content, self-hosted Fontsource variable fonts, and deterministic inline SVG schematics.

## Motif & Visual System

- **Color scheme**: `light` surface architecture built around bespoke `--color-crt-*` tokens in `src/styles/global.css`.
- **Concentric panel geometry**: Outer surfaces (`#ECE8DC`) frame high-contrast reading cards (`#F7F5EF`) separated by 1px structural hairlines (`#D3CCBC`), keeping data tables and interactive controls scannable without drop-shadow clutter.
- **Zero external runtime assets**: Every typeface, SVG schematic, favicon and Open Graph card lives locally inside the project.

## Signature Interaction: `BlastRadiusMap`

Located in `src/components/BlastRadiusMap.astro` and mounted directly in the home flow:
Click any node on the four-zone SVG architecture map or toggle Simulate Outage to light upstream callers, vermilion failure blast radius, failover routes and the governing ADR.

All interactive outputs announce updates through an `aria-live="polite"` region and degrade gracefully when scripts are disabled.

## Colour Tokens (`@theme`)

| CSS Variable | Color Hex | Surface Role |
| --- | --- | --- |
| `--color-crt-bg` | `#F7F5EF` | Primary page ground and inner reading surfaces |
| `--color-crt-panel` | `#ECE8DC` | Secondary cards, interactive workbench shell and footer band |
| `--color-crt-line` | `#D3CCBC` | Hairline borders, table dividers and control outlines |
| `--color-crt-ink` | `#171B22` | Primary headings and body prose (WCAG AAA contrast) |
| `--color-crt-muted` | `#505866` | Supporting metadata, captions and secondary labels (WCAG AA) |
| `--color-crt-brand` | `#29388A` | Primary interactive controls, focus rings and active states |
| `--color-crt-accent` | `#B8332A` | Section eyebrows, diagnostic callouts and secondary highlights |

## Typography (Self-Hosted via Fontsource)

- **Display (`--font-display`)**: `@fontsource-variable/bricolage-grotesque`
- **Body & Controls (`--font-sans`)**: `@fontsource-variable/dm-sans`
- **Identifiers & Tabular Figures (`--font-mono`)**: `@fontsource-variable/jetbrains-mono` with `font-variant-numeric: tabular-nums`

## Responsiveness & Accessibility

- Fluid container max-width `72rem` (`max-w-6xl`), responsive single-column stacking down to `320px`, keyboard-accessible form controls, skip-to-content link, `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)` compliance.
