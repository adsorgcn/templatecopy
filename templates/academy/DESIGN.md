# DESIGN.md — Academy (`Helvetia Institute`)

## 1. Visual Direction: European Polytechnic Monograph

`academy` rejects generic EdTech SaaS tropes (floating rounded gradient cards, stock campus photography, playful pills, and purple dark modes) in favor of an **Archival European Polytechnic Monograph** aesthetic inspired by independent Swiss/Alpine technical institutes, architectural atelier folios, and sewn scientific press editions.

Every page reads like a structured academic folio:

- **Sharp Architectural Rules**: `1px` hairline rules (`--color-rule`) frame tabular specifications, while `1.5px`–`2px` solid ink rules (`--color-ink`) anchor mastheads, registrar audit ledgers, and colophons.
- **Numbered Folios & Shelfmarks**: Sections and technical figures carry explicit monograph shelfmarks (`FOLIO I`, `SECTION II`, `HI-MONO-2026-04`, `DOI: 10.5555/hi.2026.04`) set in tracked monospace small-caps.
- **Asymmetric 12-Column Editorial Spreads**: Wide `7:5` and `8:4` grids pair long-form scholarly prose (`68ch` measure) with sticky specification marginalia and generative vector plates.

## 2. Color System & Contrast Audit

| Token | Hex | Role | Contrast Note |
| :--- | :--- | :--- | :--- |
| `--color-ivory` | `#F7F6F2` | Primary archival paper canvas | Base background |
| `--color-stone` | `#EAE8DF` | Secondary architectural marginalia & table headers | Subtle warm separation |
| `--color-folio` | `#FCFBF8` | Elevated monograph sheet & card surface | Crisp reading contrast |
| `--color-ink` | `#14171A` | Primary editorial & structural ink | `> 16.4:1` on `#F7F6F2` (WCAG AAA) |
| `--color-slate` | `#4B525A` | Secondary metadata, abstracts & captions | `> 7.2:1` on `#F7F6F2` (WCAG AAA) |
| `--color-rule` | `#D2CFC4` | Hairline interior table & grid dividers | Structural rule |
| `--color-burgundy` | `#8B1E2D` | Crest Burgundy primary accent (`#FFFFFF` text) | `8.3:1` with `#FFFFFF` (WCAG AAA) |
| `--color-lab` | `#1E3F66` | Polytechnic Prussian Lab secondary accent (`#FFFFFF` text) | `10.6:1` with `#FFFFFF` (WCAG AAA) |

## 3. Self-Hosted Typography (Zero External Font CDNs)

All fonts are bundled locally via Fontsource packages:

1. **Display & Scholarly Headings (`--font-serif`)**: `Crimson Pro Variable` — brings classical book-press authority to `<h1>`–`<h3>` titles, monograph abstracts, and key numerical figures.
2. **UI & Syllabus Body (`--font-sans`)**: `Inter Variable` — ensures crisp legibility across module descriptions, admissions policies, and dense studio notes.
3. **Tabular Metadata, ECTS & Citations (`--font-mono`)**: `IBM Plex Mono` (`400`, `500`, `600`) — powers ECTS credit columns, BibTeX code blocks, DOI badges, and financial tuition calculations with `tabular-nums`.

## 4. Generative Technical Illustrations (`AcademicPlateSvg.astro`)

Zero stock images or external assets are used. `src/components/AcademicPlateSvg.astro` renders four domain-authentic technical plates inline:

- `quadrangle`: Scaled site plan of Quadrangle A (64-node verification cluster), Central Courtyard (28-borehole geothermal array), Folio Press Wing, and Quadrangle B (750 m² dual-gantry timber hall & 250 kN test frame).
- `mesh`: Isogeometric larch gridshell finite-element triangulation with Crest Burgundy asymmetric drift load vectors and pinned supports.
- `dag`: Six-semester directed acyclic prerequisite lattice connecting mathematical cores to specialization labs and the defended open monograph.
- `seal`: Geometric Polytechnic Charter Seal (`EST. MCMLXXIV`) with orthogonal structural columns.

`scripts/make-og.mjs` converts static WOFF glyphs directly to SVG `<path>` outlines via `opentype.js` and rasterizes `public/og.png` (`1200×630`) via `sharp` for deterministic cross-platform builds.

## 5. Signature Playable Interactions

1. **Interactive Degree Credit Planner & Net-Tuition Calculator (`CurriculumAndAidPlanner.astro`)**:
   - Available on `/` and `/admissions/`.
   - Switches live between `B.Sc. Computational Systems · 180 ECTS`, `M.Sc. Spatial Robotics · 120 ECTS`, and `Summer Executive Studio · 15 ECTS`.
   - Toggling elective specialization labs (`Formal Verification Lab`, `Timber Robotics Fabrication`, `Climate Grid Modeling`) recalculates allocated ECTS credits, updates the progress bar, and audits Capstone / Honours graduation readiness.
   - Selecting Residency (`European / Concordat` vs `International`) and Fellowship Grant Bracket (`0%`–`75%`) computes exact gross tuition, scholarship deduction, bench fee, net out-of-pocket cost, and semester installments, wiring all parameters directly into `/contact/?track=...` for 1-click dossier prefill.
2. **1-Click `BibTeX` / `APA` Academic Citation Switcher (`CitationBox.astro`)**:
   - Available on every monograph in `/research/[slug]/`.
   - Accessible single-row `role="tablist"` with keyboard Left/Right arrow navigation, solid `3px` active underline indicator (WCAG 1.4.1), 1-click clipboard copy, and instant client-side `.bib` file download.

## 6. Responsive Integrity (320px–2560px)

- `overflow-x: clip` is enforced on both `html` and `body` in `src/styles/global.css`.
- `.grid > * { min-width: 0; }` prevents grid track blowout from long DOIs or BibTeX lines.
- All wide academic tables use `.table-scroll` (`tabindex="0" role="region"`) so 320px mobile viewports remain completely free of page-level horizontal scrollbars while preserving full keyboard scrollability.
