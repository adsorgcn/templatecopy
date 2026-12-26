# kennel: design direction

Original Astro 7 + Tailwind v4 static site template for **specialty pet nutrition, gear storefront and grooming shop**. The sample brand is **Briarhound Provisions** (Briarhound Pet Provisions Inc.), using 100% fictional English content, self-hosted Fontsource variable fonts, and deterministic inline SVG schematics.

## Motif & Visual System

- **Color scheme**: `light` surface architecture built around bespoke `--color-ken-*` tokens in `src/styles/global.css`.
- **Concentric panel geometry**: Outer surfaces (`#EFE8DA`) frame high-contrast reading cards (`#FAF6EE`) separated by 1px structural hairlines (`#D8CEBC`), keeping data tables and interactive controls scannable without drop-shadow clutter.
- **Zero external runtime assets**: Every typeface, SVG schematic, favicon and Open Graph card lives locally inside the project.

## Signature Interaction: `BowlCalibrator`

Located in `src/components/BowlCalibrator.astro` and mounted directly in the home flow:
Pick dog or cat, life stage, trail activity and weight in kilograms: the bowl calibrator computes exact daily kcal, morning and evening gram scoops, and monthly pouch boxes.

All interactive outputs announce updates through an `aria-live="polite"` region and degrade gracefully when scripts are disabled.

## Colour Tokens (`@theme`)

| CSS Variable | Color Hex | Surface Role |
| --- | --- | --- |
| `--color-ken-bg` | `#FAF6EE` | Primary page ground and inner reading surfaces |
| `--color-ken-panel` | `#EFE8DA` | Secondary cards, interactive workbench shell and footer band |
| `--color-ken-line` | `#D8CEBC` | Hairline borders, table dividers and control outlines |
| `--color-ken-ink` | `#161D2B` | Primary headings and body prose (WCAG AAA contrast) |
| `--color-ken-muted` | `#4B5567` | Supporting metadata, captions and secondary labels (WCAG AA) |
| `--color-ken-brand` | `#1D438A` | Primary interactive controls, focus rings and active states |
| `--color-ken-accent` | `#B34722` | Section eyebrows, diagnostic callouts and secondary highlights |

## Typography (Self-Hosted via Fontsource)

- **Display (`--font-display`)**: `@fontsource-variable/fraunces`
- **Body & Controls (`--font-sans`)**: `@fontsource-variable/plus-jakarta-sans`
- **Identifiers & Tabular Figures (`--font-mono`)**: `@fontsource-variable/fira-code` with `font-variant-numeric: tabular-nums`

## Responsiveness & Accessibility

- Fluid container max-width `72rem` (`max-w-6xl`), responsive single-column stacking down to `320px`, keyboard-accessible form controls, skip-to-content link, `:focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)` compliance.
