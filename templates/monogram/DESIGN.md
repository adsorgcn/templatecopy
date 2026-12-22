# Monogram — Architectural & Visual Design Specification

## 1. Archetype & Editorial Thesis

**Monogram** is an Astro 7 personal index, living curriculum vitae, fractional advisory desk, and long-form essay notebook built for independent principal designers, staff engineers, and fractional product advisors.

- **Fictional Demo Practice**: **Henrik Lind** (`Henrik Lind Advisory AB`, Stockholm, `UTC+1`)
- **Tagline**: *"Principal systems designer and fractional product advisor"*
- **Structural Metaphor**: A Swiss 4-column personal index ledger combined with an archival monograph—every decision favors `1px` structural hairlines, tabular numerals (`font-variant-numeric: tabular-nums`), chromatic scarcity (a single vermilion status dot), and durable static HTML.

---

## 2. Tri-Mode Reading Paper System

Rather than treating dark mode as an afterthought inversion, **Monogram** implements a persistent **Tri-Mode Reading Paper System** controlled via `data-paper="light" | "warm" | "dark"` on `<html>`. A synchronous inline script in `<head>` restores the reader's saved `localStorage` surface and updates `<meta name="color-scheme">` prior to first paint (zero FOUC).

| Semantic Token | `light` (Daylight Stock) | `warm` (Archival Rag) | `dark` (Night Study) | Role |
| --- | --- | --- | --- | --- |
| `--paper-bg` | `#F7F7F5` | `#F2ECE0` | `#101113` | Primary page canvas |
| `--paper-surface` | `#ECECE8` | `#E6DECD` | `#181A1E` | Secondary headers, rails, table strips |
| `--paper-card` | `#FFFFFF` | `#F8F4EC` | `#1E2127` | Elevated dossier plates & interactive cards |
| `--paper-ink` | `#121315` | `#1A1714` | `#F2F2EE` | Primary typography & schematic strokes |
| `--paper-muted` | `#52555C` | `#5A534A` | `#9CA1AC` | Index codes, timestamps, captions |
| `--paper-rule` | `#D4D4CE` | `#CEC4B0` | `#2A2E36` | `1px` column & row hairlines |
| `--paper-accent` | `#C8321E` | `#B82E1B` | `#F0523A` | Single vermilion status dot & active overlap |

---

## 3. Typography & Swiss 4-Column Grid

- **Primary Sans (`--font-sans`)**: `Inter Variable` — crisp Neo-Grotesque hierarchy for headings, UI controls, and operational tables.
- **Editorial Serif (`--font-serif`)**: `Newsreader Variable` (Roman & Italic) — bookish counterpoints inside display headlines, essay subtitles, and pull-quotes.
- **Technical Monospace (`--font-mono`)**: `JetBrains Mono Variable` — `01 // DOSSIER` section markers, `2016–2026` year spans, UTC offsets, pricing figures, and SVG schematic labels.
- **4-Column Cadence**: Desktop sections align to a strict `lg:grid-cols-4` skeleton (`max-width: 82rem`), where Column 1 carries marginalia/metadata rails and Columns 2–4 carry primary prose, matrices, or architectural diagrams.
- **320px Viewport Integrity**: `overflow-x: clip` on both `html` and `body`, `.grid > * { min-width: 0 }`, scrollable `.table-scroll` regions, and a compact mobile masthead (`HL` mark + truncated brand + `L / W / D` paper pill + `Menu` button) prevent collision down to `320px`.

---

## 4. Signature Components & Generative Vector Plates

1. **`PaperModeSwitch.astro` (`monogram/interactive/PaperModeSwitch`)**: Persistent 3-segment masthead & marginalia control morphing all surfaces, hairlines, and inline SVGs live across tabs.
2. **`AdvisorySlotCalc.astro` (`monogram/interactive/AdvisorySlotCalc`)**: Interactive engagement configurator and `UTC-8` to `UTC+9` timezone scrubber rendering a live 24-hour synchronous overlap strip against `UTC+1`, next open quarter window, deliverables ledger, and dynamic booking CTA wired to `site.payments.links`.
3. **`SystemDiagramSvg.astro` (`monogram/media/SystemDiagramSvg`)**: Five pure-SVG architectural geometry plates (`token-cascade`, `state-machine`, `timetable-grid`, `camera-dial`, `edi-pipeline`) referencing CSS custom properties so diagrams re-ink automatically across all three reading papers.
4. **Print-First Career Dossier (`/cv/`)**: Dedicated `@media print` stylesheet strips navigation chrome, forces crisp `#000000` on `#FFFFFF` ISO A4 contrast, prevents page-break tears (`break-inside: avoid`), and pairs with a 1-click `Print / Save PDF` trigger (`window.print()`).
