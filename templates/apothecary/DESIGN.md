# apothecary: design direction

Original Astro 7 + Tailwind v4 static site template for **online pharmacy, compounding dispensary and otc health storefront**. The sample brand is **Linden & Mortar** (Linden & Mortar Dispensary LLC), using 100% fictional English content, self-hosted Fontsource variable fonts, and deterministic inline SVG schematics.

## Motif & Visual System

- **Color scheme**: `light` surface architecture built around bespoke `--color-apoth-*` tokens in `src/styles/global.css`.
- **Concentric panel geometry**: Outer surfaces (`#EAE7DD`) frame high-contrast reading cards (`#F6F5F0`) separated by 1px structural hairlines (`#CFCBBE`), keeping data tables and interactive controls scannable without drop-shadow clutter.
- **Zero external runtime assets**: Every typeface, SVG schematic, favicon and Open Graph card lives locally inside the project.

## Signature Interaction: `RegimenChecker`

Located in `src/components/RegimenChecker.astro` and mounted directly in the home flow:
Pick up to three remedies on the dispensary counter and dial your refill interval: it flags morning-vs-evening spacing, cold-pack dispatch rules and daily cost to the cent.

All interactive outputs announce updates through an `aria-live="polite"` region and degrade gracefully when scripts are disabled.

## Colour Tokens (`@theme`)

| CSS Variable | Color Hex | Surface Role |
| --- | --- | --- |
| `--color-apoth-bg` | `#F6F5F0` | Primary page ground and inner reading surfaces |
| `--color-apoth-panel` | `#EAE7DD` | Secondary cards, interactive workbench shell and footer band |
| `--color-apoth-line` | `#CFCBBE` | Hairline borders, table dividers and control outlines |
| `--color-apoth-ink` | `#132019` | Primary headings and body prose (WCAG AAA contrast) |
| `--color-apoth-muted` | `#485950` | Supporting metadata, captions and secondary labels (WCAG AA) |
| `--color-apoth-brand` | `#145A3A` | Primary interactive controls, focus rings and active states |
| `--color-apoth-accent` | `#9E4B14` | Section eyebrows, diagnostic callouts and secondary highlights |

## Typography (Self-Hosted via Fontsource)

- **Display (`--font-display`)**: `@fontsource-variable/newsreader`
- **Body & Controls (`--font-sans`)**: `@fontsource-variable/instrument-sans`
- **Identifiers & Tabular Figures (`--font-mono`)**: `@fontsource-variable/jetbrains-mono` with `font-variant-numeric: tabular-nums`

## Responsiveness & Accessibility

- Fluid container max-width `72rem` (`max-w-6xl`), responsive single-column stacking down to `320px`, keyboard-accessible form controls, skip-to-content link, `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)` compliance.
