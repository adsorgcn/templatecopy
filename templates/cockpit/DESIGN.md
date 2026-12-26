# cockpit: design direction

Demo brand: **Watchtower Ops** (`Watchtower Telemetry Systems Inc.`), a dark operations control plane, public revenue metrics portal and SLA incident queue console in Seattle, Washington. *"Live revenue cohorts, incident queues and client-ready back-office portals."*

## Motif: Dark NOC telemetry rack, p95 oscilloscope traces & monospace settlement ledgers

Generic dark SaaS templates rely on purple neon blurs, decorative fake charts and unreadable low-contrast gray text. **Cockpit** treats an operations and public-metrics site like an air-traffic and financial clearinghouse rack:

1. **Obsidian chassis & crisp 1px instrument bezels.** Deep obsidian ground (`#0A0E15`), gunmetal rack bays (`#121924`), raised instrument modules (`#172130`), phosphor sky-cyan actions (`#38BDF8`), emerald SLO beacons (`#34D399`), and amber P1 severity flags (`#FBBF24`) framed by sharp `1px` steel-slate rules (`#263346`). Zero blur blobs.
2. **Bespoke inline multi-rail oscilloscope & cohort rack SVG (`WaveformRackSvg.astro`).** Hand-authored vector telemetry screen depicting a dual-trace p95/p50 webhook latency waveform, a 4-quarter cohort expansion step chart, and a 6-slot quorum rack status bar with zero shared `<path>` geometry.
3. **Tabular-numeral discipline everywhere.** Every SLA minute countdown, basis-point delta, open queue badge and dollar figure renders in `JetBrains Mono Variable` with `font-variant-numeric: tabular-nums` so columns never jitter during live simulation.

## Page Architecture (`src/pages/index.astro`, 7 named sections in domain order)

1. **`WatchtowerHero`** (`cockpit/hero/WatchtowerHero` + `WaveformRackSvg`): Split NOC console header pairing live system status beacon, Space Grotesk display thesis, metric summary cells, and the multi-rail waveform + cohort rack SVG.
2. **`SloHeartbeatStrip`** (`cockpit/section/SloHeartbeatStrip`): Four-column 90-day uptime and ledger reconciliation strip (`99.984% Ingest Quorum`, `380 ms p95 Reconcile`, `0 Silent Drops`, `SHA-256 Ledger Snapshots`).
3. **`CommandMatrix`** (`cockpit/interactive/CommandMatrix`): Integrated upper-deck **Cohort NRR Simulator & Triage Console** combining horizon tabs (`7-Day`, `30-Day`, `Quarter`, `Annual`), expansion-vs-churn basis-point slider (`-150` to `+300 bps`), 4-bar live cohort projection gauge, severity queue filter, and instant reconciled CSV export.
4. **`RunbookStreamGrid`** (`cockpit/section/RunbookStreamGrid`): Six operational queue modules displaying runbook code, SLA response target in minutes, severity badge, open item count, and direct inspection route (`/queues/[id]/`).
5. **`WebhookAuditTable`** (`cockpit/section/WebhookAuditTable`): Deterministic event-stream reconciliation matrix detailing idempotency keys, retry backoff windows, and dead-letter quarantine gates.
6. **`OnCallFaq`** (`cockpit/section/OnCallFaq`): Technical `<details>` runbook Q&A covering public metrics embedding, role-scoped client views, and CSV audit trails.
7. **`IncidentDrillBand`** (`cockpit/section/IncidentDrillBand`): Closing control-plane deployment banner routing to `/plans/` and `/contact/`.

*(Optional `AdSlot` sits cleanly above `IncidentDrillBand` and renders nothing when unconfigured.)*

## Typography (Self-Hosted via Fontsource, unique display face among the five)

- **Display & Instrument Headers (`--font-head`)**: `@fontsource-variable/space-grotesk` (`Space Grotesk Variable`, `500` to `700`, `-0.03em` tracking).
- **Operational Prose (`--font-sans`)**: `@fontsource-variable/ibm-plex-sans` (`IBM Plex Sans Variable`, `400` to `600`).
- **Telemetry, Basis Points & Queue Codes (`--font-code`)**: `@fontsource-variable/jetbrains-mono` (`JetBrains Mono Variable`, `tabular-nums`).

## Colour System (`@theme`, Dark Scheme)

| Token | Hex | Role | Contrast on `#0A0E15` |
| --- | --- | --- | --- |
| `--color-ckp-bg` | `#0A0E15` | Primary obsidian rack chassis | base |
| `--color-ckp-panel` | `#121924` | Gunmetal instrument bays & footer | bay surface |
| `--color-ckp-card` | `#172130` | Raised module & queue row cards | card surface |
| `--color-ckp-line` | `#263346` | `1px` instrument bezel dividers | decorative border |
| `--color-ckp-ink` | `#EDF2F9` | Primary crisp telemetry white | `16.4 : 1` (AAA) |
| `--color-ckp-muted` | `#97A6BC` | Secondary operational labels | `7.5 : 1` (AAA) |
| `--color-ckp-brand` | `#38BDF8` | Sky-cyan primary buttons, active tabs & focus rings | `9.6 : 1` (AAA) |
| `--color-ckp-accent` | `#34D399` | Emerald healthy SLO & positive NRR readouts | `10.3 : 1` (AAA) |
| `--color-ckp-warn` | `#FBBF24` | Amber P1 critical severity alert chips | `11.8 : 1` (AAA) |
| `--color-ckp-on-brand` | `#081018` | Deep ink on sky-cyan primary buttons | `10.1 : 1` on brand |

## Motion, Micro-Interactions & Reduced-Motion Fallback

- Crisp `140ms` state transitions on horizon buttons, live cohort bar height scaling inside `CommandMatrix`, subtle border brightening on queue cards, and `2px` sky-cyan `:focus-visible` rings.
- Under `@media (prefers-reduced-motion: reduce)`, all CSS motion durations drop to `0.01ms` while interactive NRR math, queue filtering, and CSV export operate instantaneously.

## Review Passes
- Pass 1 (1440x900 & 390x844 Chrome inspection): Confirmed high-contrast obsidian telemetry hierarchy, `SloHeartbeatStrip` 4-metric alignment and `CommandMatrix` fold reveal; spotted meta-wording (`admin template`) in `site.config.ts` hero copy, unlabeled quarter step bars in `WaveformRackSvg`, and tight single-line caption spacing on the `390px` mobile oscilloscope bezel.
- Pass 2 (1440x900 & 390x844 Chrome inspection): Replaced meta-wording with domain-authentic `incident command console` copy, added `Q1`..`Q4` axis labels and a `100%` baseline reference line to `WaveformRackSvg`, and tightened `390px` mobile hero top padding + bezel header wrapping so the live p95 waveform and `BURST 412ms` callout sit cleanly above the `844px` fold.
