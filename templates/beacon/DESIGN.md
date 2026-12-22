# beacon — design direction

A light engineering marketing site, live-style public status page and continuous security compliance Trust Center for infrastructure and B2B SaaS products. The sample brand is **Watchpost** (`Watchpost Telemetry Inc.`), a fictional multi-ASN synthetic uptime monitoring, out-of-band status page and security Trust Center platform. Every token, collection and block is documented below so a member's AI can rebrand the template cleanly without breaking its typographic or responsive discipline.

## Motif: 90-Day Telemetry Heartbeat Strip & Calm Security Dossier

Most monitoring and security vendors default to alarming dark-mode threat maps or generic purple SaaS gradients. `beacon` draws instead from two editorial disciplines: *a cool lavender-white engineering specification brochure with 12-column side label rails, paired with the calm authority of a well-edited cryptographic audit report.*

1. **Concentric security dossiers.** Cards and telemetry consoles sit inside a borderless cool-slate dossier frame (`--color-panel: #EAECEF`, `rounded-2xl` = `20px`, `padding: 8px`) holding an inner archival paper sheet (`--color-paper: #F5F6FA`, `rounded-xl` = `12px`, `20 − 8 = 12px` concentric radius) hairline-stroked in `#D4D9E4`.
2. **12-column side label rails & two-tone serif headings.** Major sections pair a sticky 3-column left rail (`DOSSIER 01` through `DOSSIER 07`, `TRUST 01` through `TRUST 05`, `TELEMETRY 01` through `TELEMETRY 04`) with a 9-column content canvas. Display headings use **Crimson Pro** in deep indigo-navy (`#10182C`) balanced by italic ultramarine (`.ultra-em`) or quiet cool-slate secondary clauses (`.slate-tone`).
3. **Deterministic telemetry & encryption plates.** All technical diagrams (`src/components/TelemetrySvg.astro` and `scripts/make-og.mjs`) are crisp, zero-dependency inline SVGs—`quorum-mesh`, `tls-chain`, `escalation-tree`, `envelope-kms`, `evidence-ledger`, and `bgp-anycast`—rendered over subtle `28px` blueprint hairlines.

## Signature interaction: 90-Day Multi-Region Heartbeat Scrubber & Escalation Simulator

Featured in the `/` hero and on `/status/`, `src/components/HeartbeatScrubber.astro` is driven entirely by `src/content/probes.json`:

- **Multi-region switching**: Visitors toggle between `Global Quorum` (`99.984%`), `North America` (`99.989%`), `Europe` (`99.981%`), and `Asia-Pacific` (`99.978%`), updating active POPs, daily latency profiles and regional incident notes.
- **90-Bar SVG Daily Uptime & p95 Handshake Strip**: Visitors hover or click directly across 90 daily SVG bars—or use the synchronized keyboard-accessible `<input type="range" min="1" max="90">` scrubber and quick-jump chips (`Day 31 · INC-204`, `Day 68 · INC-219`, `Day 90 · Today`). Every bar reveals exact daily check count (`2,880 synthetic checks`), `p95` TLS + HTTP handshake latency, and on the two historical degraded days (`Day 31` & `Day 68`), expands the timestamped **Incident & Root-Cause Timeline** (`14:02:11 UTC Quorum 3/5 alert → 14:04:05 UTC BGP reroute → 14:09:18 UTC Resolved`).
- **Simulate Incident Drill**: Visitors trigger `TLS Expiry < 7d`, `p95 Spike > 800ms`, or `2-Region Quorum Loss` to watch five ASN-diverse probe nodes (`SEA-01`, `IAD-01`, `FRA-02`, `DUB-01`, `TYO-01`) filter out single-node carrier false positives (`0 false pages`) before firing the deterministic escalation policy timeline.

Supporting interactive primitives:
- **Probe Check Interval & SLA Error-Budget Calculator** (`src/components/CheckCalculator.astro`) on `/` and `/pricing/`.
- **Live Controls Domain Filter** (`src/pages/trust.astro`) across Cryptography, Access & Identity, Probe Isolation, and Incident & Continuity controls.
- **Monthly / Annual Radio Billing Toggle** (`src/components/PlanCards.astro`).

## Colour & WCAG Contrast

All contrast ratios are measured against `--color-paper` (`#F5F6FA`, relative luminance `0.923`) and `--color-panel` (`#EAECEF`, relative luminance `0.840`).

| Token | Hex | Role | Contrast on Paper | Contrast on Panel |
| --- | --- | --- | --- | --- |
| `--color-paper` | `#F5F6FA` | Primary archival paper ground & inner dossier sheets | — | — |
| `--color-panel` | `#EAECEF` | Outer concentric dossier frames & recessed section bands | — | — |
| `--color-well` | `#DFE3EC` | Deep structural surface | — | — |
| `--color-line` | `#D4D9E4` | Technical hairlines, table borders & blueprint grid | decorative | decorative |
| `--color-navy` | `#10182C` | Primary indigo-navy headings & body ink | **16.9 : 1** (AAA) | **15.4 : 1** (AAA) |
| `--color-slate` | `#4D566A` | Secondary copy, side-rail notes & mono captions | **6.9 : 1** (AA+) | **6.3 : 1** (AA) |
| `--color-ultramarine` | `#1B46C2` | Primary CTA fill, active scrubber cursor & italic accents | **7.6 : 1** (AAA) | **6.9 : 1** (AA+) |
| `--color-ultramarine-deep` | `#133496` | Primary button hover state | **10.1 : 1** (AAA) | **9.2 : 1** (AAA) |
| `--color-ok` | `#067652` | Operational emerald bars, verified control pills & pass marks | **5.7 : 1** (AA) | **5.2 : 1** (AA) |
| `--color-degraded` | `#A15207` | Degraded amber bars, incident alerts & escalation flags | **5.2 : 1** (AA) | **4.8 : 1** (AA) |

Primary CTA text on `--color-ultramarine` uses `--color-on-ultramarine` (`#FFFFFF`) at **7.9 : 1** contrast. Slider unfilled tracks (`#7C8599`) and form borders (`#7F889C`) maintain `≥ 3.1 : 1` non-text contrast across both surfaces.

## Typography

All typefaces are self-hosted via local `@fontsource-variable` packages with zero external requests:

- **Editorial Headings — Crimson Pro Variable** (`@fontsource-variable/crimson-pro`, normal & italic). Calm, authoritative report headings (`letter-spacing: -0.022em`) with two-tone contrast.
- **Engineering UI & Prose — Plus Jakarta Sans Variable** (`@fontsource-variable/plus-jakarta-sans`). Crisp geometric proportions for dense operational specifications, tables and postmortems.
- **Telemetry & Cryptographic Figures — JetBrains Mono Variable** (`@fontsource-variable/jetbrains-mono`). `99.984%` SLA readouts, `p95: 34 ms` latencies, UTC timestamps, x509 TTLs, control codes (`CTL-ENC-01`) and SHA-256 digests (`tabular-nums`).

`scripts/make-og.mjs` converts brand and headline glyphs to exact SVG `<path>` outlines using `opentype.js` with static `@fontsource/plus-jakarta-sans`, `@fontsource/crimson-pro`, and `@fontsource/jetbrains-mono` `.woff` files in `devDependencies`, rasterizing `public/og.png` (`1200×630`) via `sharp`.

## Grid, Spacing & 320px Responsiveness

- Max shell width `82.5rem` (`1320px`), fluid gutters `clamp(1rem, 3.8vw, 3rem)`, section padding `clamp(4.5rem, 9vw, 8.75rem)`, prose width `68ch`.
- Both `html` and `body` enforce `overflow-x: clip;` and `.grid > * { min-width: 0; }` in `@layer base`, guaranteeing zero horizontal overflow (`scrollWidth === 320`) on `320px` viewports.
- All three data tables—the Regional Probe POP table (`/status/`), the Sub-Processor Register (`/trust/`), and the Plan Capability Matrix (`/pricing/`)—use `@container` queries inside keyboard-scrollable `tabindex="0" role="region"` wrappers to stack rows cleanly with injected column labels on narrow screens.

## Motion & Accessibility

- Unified curve `--ease-beacon: cubic-bezier(0.2, 0.75, 0.15, 1)`. `@media (prefers-reduced-motion: reduce)` collapses all transitions, smooth scrolling and multi-step drill delays immediately.
- Skip link, `2px` ultramarine `:focus-visible` outlines, native `<input type="range">` sliders with separate WebKit/Firefox pseudo-element rules and dynamic `aria-valuetext`, native `<details>` FAQ accordions without nested headings inside `<summary>`, `aria-pressed` filter/region buttons, and polite `aria-live` regions for telemetry scrubbing and quorum drills.
