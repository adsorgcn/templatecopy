# benchmark — design direction

A light-mode comparison leaderboard, product review matrix, and programmatic SEO data hub. The sample publication is **Scalebench**, a fictional independent systems metrology laboratory benchmarking ten cloud data stores and inference engines weekly on identical bare-metal hardware. Everything below is documented so a site owner's AI can adapt the template to any comparison vertical (AI tools, hosting providers, hardware, developer APIs, financial accounts, or B2B software) while keeping the visual instrument intact.

## Motif: metrology calibration sheet, confidence intervals & Pareto frontier

Most comparison and affiliate review websites suffer from commercial noise: fake 5-star badges, stock office photography, and opaque "Editor's Choice" ribbons. **benchmark** takes the opposite stance — *an engineering calibration certificate where every claim carries an error bar and rankings recompute transparently under the reader's own priorities.*

1. **The calibration sheet.** A cool mineral paper ground (`#F4F5F7`) scored by a faint 48px coordinate grid (`#CBD2DC`), elevated white specimen cards (`#FFFFFF`), and recessed instrument trays (`#E7EBF0` and `#DCE1E9`) with crisp 1px rulings.
2. **Confidence intervals everywhere.** Latency readings never stand alone as magic point numbers; inline SVG range bars plot `p50 → p99` spans alongside `±95%` bootstrap confidence whiskers so readers immediately distinguish true architectural speedups from jitter.
3. **The Pareto Frontier.** Because no single tool wins on both lowest cost and lowest tail latency simultaneously, the primary chart plots normalized cost (`$/1M ops`) against tail latency (`p99 ms`) and draws the non-dominated **Pareto Frontier Curve** in verified emerald (`#06684A`).
4. **Zero stock photos.** Every visual on the site — the interactive scatter chart, 4-axis radar polygons, 16-to-1,024 thread concurrency stress curves, report telemetry figures, and the `1200×630` Open Graph card — is pure deterministic vector SVG.

## Signature interaction: Live 4-Weight Re-Ranker, Pareto Frontier & Head-to-Head Diff

Both the home page hero (`/`) and the dedicated matrix (`/leaderboard/`) embed a live, data-driven calibration workbench hydrated directly from `src/content/contenders/*.md`:

- **4 Priority Weight Sliders & 5 Workload Presets:** Visitors drag native `<input type="range">` controls (`Speed & p99 Latency`, `Cost Efficiency`, `Reliability & Uptime`, `Portability & Openness`, `0–100` each) or click workload presets (`Balanced Harness`, `Low-Latency Realtime`, `Bootstrapped Budget`, `Strict Enterprise`, `Self-Hosted Open`). Each preset crowns a mathematically distinct #1 platform from the real sub-scores.
- **Live DOM Row Reordering:** Every contender's weighted composite score (`0.0–100.0`) updates in place and reorders existing `<tr>` nodes via `Element.prototype.moveBefore()` (with `append()` fallback) wrapped in a `prefers-reduced-motion`-safe View Transition — preserving keyboard focus and checkbox state without `innerHTML` trashing.
- **Dynamic SVG Pareto Frontier:** Filtering by category or license on `/leaderboard/` dynamically recomputes the non-dominated Cost-vs-Latency Pareto polyline and shaded optimal region, while highlighting the active #1 weighted leader with an emerald reticle.
- **2–3 Contender Head-to-Head Diff Tray:** Checking `Diff` on any 2 or 3 rows (or clicking points on the SVG chart) computes cell-by-cell category winners (`1.50× faster p99`, `38% lower $/1M`, `MIT vs Source-Available`) and links directly to `/compare/?c=...` for a full 14-dimension breakdown.
- **URL State & Browser CSV/JSON Export:** `/leaderboard/` synchronizes weights, filters, and diff selections to `?w=...&cat=...&license=...&cmp=...` and exports the active table directly to `.csv` or JSON in the browser.

## Color & measured WCAG contrast

Light-mode laboratory telemetry palette. All contrast ratios are measured against calibration paper (`#F4F5F7`) and white card surfaces (`#FFFFFF`).

| Token | Hex | Role | Measured Contrast |
| --- | --- | --- | --- |
| `--color-paper` | `#F4F5F7` | Calibration sheet page ground | — |
| `--color-surface` | `#FFFFFF` | Elevated specimen cards & table cells | — |
| `--color-tray` | `#E7EBF0` | Recessed instrument trays & table headers | — |
| `--color-well` | `#DCE1E9` | Deep meter wells & active pill grounds | — |
| `--color-grid` | `#CBD2DC` | Hairline structural rulings & coordinate grid | decorative |
| `--color-rule-strong` | `#6D7788` | Slider tracks, form borders & interactive outlines | **3.9 : 1** on `#F4F5F7` (≥ 3.4 : 1 on `#E7EBF0`, passes WCAG 1.4.11) |
| `--color-carbon` | `#10151D` | Primary ink, headings, axes & dark buttons | **17.2 : 1** on `#F4F5F7` (18.8 : 1 on `#FFFFFF`) |
| `--color-slate` | `#4A5464` | Secondary prose, metadata & table captions | **7.1 : 1** on `#F4F5F7` (6.3 : 1 on `#E7EBF0`) |
| `--color-frontier` | `#06684A` | Pareto frontier curve, #1 badges & primary CTAs | **6.6 : 1** on `#F4F5F7` (`#FFFFFF` button ink is **6.9 : 1**) |
| `--color-warn` | `#984B07` | Trade-off callouts, RPO warnings & 404 stamp | **5.6 : 1** on `#F4F5F7` (`#FFFFFF` ink is **5.9 : 1**) |
| `--color-probe` | `#1C3FAA` | Focus rings, prose links & secondary series | **8.7 : 1** on `#F4F5F7` (`#FFFFFF` ink is **9.5 : 1**) |

## Typography

All typefaces are self-hosted via local `@fontsource-variable` packages (`font-display: swap`, zero external font requests):

- **Display & Section Headings — Outfit Variable** (`@fontsource-variable/outfit`, preloaded `.woff2`), weight `650–800`, tight `-0.025em` tracking for crisp technical authority.
- **Methodology & Editorial Prose — Inter Variable** (`@fontsource-variable/inter`), weight `400–600`, comfortable `1.6–1.74` line height capped at `70ch`.
- **Telemetry, Scores & Hashes — Fira Code Variable** (`@fontsource-variable/fira-code`, preloaded `.woff2`), enforced `font-variant-numeric: tabular-nums` (`tnum`, `zero`) so every millisecond column, `$0.42` unit rate, and `90.7` composite score aligns to the pixel during live re-ranking.
- **Deterministic Share Card (`scripts/make-og.mjs` → `public/og.png`):** Uses `opentype.js` + `sharp` against static `@fontsource/outfit` and `@fontsource/fira-code` `.woff` files in `devDependencies` to render outline `<path>` elements with zero system-font dependency.

## Responsive table & layout rules (320px → 2560px)

- Content shell caps at `84rem` (`1344px`) with fluid gutters `clamp(1rem, 3.5vw, 2.5rem)`.
- Every data table (`LeaderboardWorkbench`, `compare.astro`, `reviews/[slug].astro`, `methodology.astro`) is wrapped in `<div tabindex="0" role="region" aria-label="..." class="table-region">` with `overflow-x: auto`, `max-inline-size: 100%`, and `position: sticky` column headers so 320px mobile screens scroll tables cleanly inside their container without ever causing horizontal page overflow.
- Header navigation collapses cleanly into a zero-JS native `<details>` menu below `1024px`.

## Accessibility & motion

- Skip link (`Skip to main benchmark content`), high-contrast `2px solid #1C3FAA` focus rings with `3px–4px` offset, native `<input type="range">`, native `<select>`, native radio billing toggles, and native `<details>` accordions.
- Single visually hidden `role="status"` (`aria-live="polite"`) region announces the updated #1 leader and active contender count once per slider commit or preset click rather than spamming screen readers on every moved DOM row.
- Full `prefers-reduced-motion: reduce` compliance disables View Transition animations and smooth-scroll motion automatically.
