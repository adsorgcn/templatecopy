# cartograph: design direction

Demo brand: **VeldMap Atlas** (`VeldMap Architecture Systems Corp.`), an interactive system topology atlas, Architecture Decision Record (ADR) graph and failure-domain due-diligence portal in Austin, Texas. *"Living system topology maps, ADR decision graphs and outage blast-radius audits."*

## Motif: Archival cartographic vellum, Prussian-blue meridian projections & vermilion fault contours

Most engineering documentation and knowledge-graph tools look like generic three-column markdown wikis or tangled force-directed hairballs. **Cartograph** composes distributed systems architecture like a folio cartographic atlas and technical due-diligence dossier:

1. **Archival map-drawer vellum & coordinate registration.** Warm surveying vellum (`#F7F4EC`), folio index board (`#ECE7DA`), bright drafting-sheet insets (`#FDFBF7`), Prussian blueprint indigo (`#253585`), and cartographic vermilion fault ink (`#B83228`) ruled with corner coordinate crosshairs and `1px` graticule lines (`#CFC8B6`).
2. **Bespoke inline topographic contour & 4-zone meridian projection (`MeridianAtlasSvg.astro`).** Original inline SVG atlas plate combining concentric elevation isolines, four labeled trust-zone meridians (`EDGE`, `CONTROL`, `STATE`, `VAULT`), directed capability edges, and a vermilion fault-isolation ring around the token broker node.
3. **Blast-radius first architecture.** Rather than burying the dependency simulator below marketing cards, **Cartograph** opens directly from the folio title block into the full-width interactive **Swimlane Fault & Blast-Radius Stage**, followed by the chronological ADR decision register and zone boundary matrix.

## Page Architecture (`src/pages/index.astro`, 7 named sections in domain order)

1. **`AtlasFolioHero`** (`cartograph/hero/AtlasFolioHero` + `MeridianAtlasSvg`): Cartographic title plate pairing coordinate graticule stamp, Bricolage Grotesque architectural display thesis, Git-diff build guarantees, and the concentric isoline + 4-zone meridian vector map.
2. **`BlastRadiusMap`** (`cartograph/interactive/BlastRadiusMap`): Promoted immediately beneath the hero as the **Four-Swimlane Topology & Vermilion Outage Simulator**, grouping nodes by trust zone with live SVG dependency connectors, `Simulate Node Outage` fault toggle, RTO second counter, downstream blast count, and Ed25519/WAL failover contract readout.
3. **`DecisionChronicle`** (`cartograph/section/DecisionChronicle`): Chronological Architecture Decision Record (`ADR-008` to `ADR-021`) dossier cards linking every production node to its ratified trade-off and `/nodes/[id]/` specification.
4. **`TrustZoneMatrix`** (`cartograph/section/TrustZoneMatrix`): Four-zone security and failure-isolation boundary table (`Edge Ingress`, `Control Plane`, `Deterministic Compute`, `Immutable State & Audit`).
5. **`DueDiligenceDeliverables`** (`cartograph/section/DueDiligenceDeliverables`): Three-column M&A and SOC 2 architecture review package breakdown (`Offline HTML Single-Folder Bundle`, `Git-Diffable JSON Graph Schema`, `RTO Blast-Radius Evidence Pack`).
6. **`CartographerFaq`** (`cartograph/section/CartographerFaq`): Native `<details>` answers covering air-gapped CI generation, ADR markdown frontmatter syncing, and zero-cloud rendering.
7. **`AtlasEditionBand`** (`cartograph/section/AtlasEditionBand`): Closing open-source CLI and enterprise architecture audit retainer invitation routing to `/plans/` and `/contact/`.

*(Optional `AdSlot` sits cleanly above `AtlasEditionBand` and renders nothing when unconfigured.)*

## Typography (Self-Hosted via Fontsource, unique display face among the five)

- **Display & Folio Plates (`--font-head`)**: `@fontsource-variable/bricolage-grotesque` (`Bricolage Grotesque Variable`, `600` to `800`, expressive architectural grotesque with crisp ink traps).
- **ADR Prose & Matrix Copy (`--font-sans`)**: `@fontsource-variable/dm-sans` (`DM Sans Variable`, `400` to `600`).
- **ADR IDs, Coordinates & RTO Seconds (`--font-code`)**: `@fontsource-variable/jetbrains-mono` (`JetBrains Mono Variable`, `tabular-nums`).

## Colour System (`@theme`)

| Token | Hex | Role | Contrast on `#F7F4EC` |
| --- | --- | --- | --- |
| `--color-crt-bg` | `#F7F4EC` | Archival surveying vellum ground | base |
| `--color-crt-card` | `#FDFBF7` | Raised drafting sheet & ADR cards | card surface |
| `--color-crt-panel` | `#ECE7DA` | Folio drawer panels & colophon band | panel surface |
| `--color-crt-line` | `#CFC8B6` | `1px` graticule rules & swimlane dividers | decorative border |
| `--color-crt-ink` | `#161A22` | India-ink primary typography | `15.8 : 1` (AAA) |
| `--color-crt-muted` | `#4E5665` | Secondary surveying notes & captions | `6.8 : 1` (AA) |
| `--color-crt-brand` | `#253585` | Prussian-indigo primary actions & upstream links | `9.9 : 1` (AAA) |
| `--color-crt-accent` | `#B83228` | Cartographic vermilion blast-radius rings & alerts | `5.6 : 1` (AA) |
| `--color-crt-on-brand` | `#FDFBF7` | Crisp drafting-paper ink on Prussian-indigo buttons | `10.3 : 1` on brand |

## Motion, Micro-Interactions & Reduced-Motion Fallback

- Interactive node selection highlights upstream callers in Prussian indigo and downstream blast-radius dependents in dashed vermilion, accompanied by `160ms` card elevation and `2px` Prussian-indigo `:focus-visible` outlines.
- Under `@media (prefers-reduced-motion: reduce)`, all CSS motion durations drop to `0.01ms` while fault simulation and node traversal remain instant.

## Review Passes
- Pass 1 (1440x900 & 390x844 Chrome inspection): Verified Bricolage Grotesque editorial ink-trap display hierarchy, `MeridianAtlasSvg` 4-zone isoline graph, and immediate `BlastRadiusMap` stage reveal; caught a duplicate zone string (`ADR-011 · ZONE: CONTROL · ZONE: CONTROL`) in the `BlastRadiusMap` inspector header because `n.code` already carries `Zone: ...`, plus an unanchored bottom space beneath the left hero CTA buttons relative to `MeridianAtlasSvg`.
- Pass 2 (1440x900 & 390x844 Chrome inspection): Deduplicated `data-code` and node card eyebrow strings in `BlastRadiusMap` (`ADR-011` + `Control`), added a 3-column architectural guarantee bar (`4 Swimlanes`, `15 Seconds`, `0 Cloud Deps`) to balance `AtlasFolioHero`, and tightened vertical spacing so interactive node cards sit cleanly visible at the bottom of the `1440x900` fold.
