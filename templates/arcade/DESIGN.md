# DESIGN.md — `arcade` ("Clockwork Harbor")

## 1. Aesthetic Thesis & Archetype

`arcade` is an Awwwards-caliber static website template built for **independent video games, interactive fiction / tabletop world showcases, physical collector-edition storefronts, and journalist Press Kits**.

The fictional showcase brand — **Clockwork Harbor** by **Saltglass Interactive Ltd.** — rejects neon cyberpunk clichés and purple gaming gradients in favor of a **Maritime Dusk Brass Instrument Panel**: dressed basalt lock chambers, phosphor-bronze escapement verniers, warm oil-lantern windows, and crisp cream hydrographic marigrams.

## 2. Color Palette & Contrast Architecture (Zero Purple)

| Token | Hex | Role | Contrast Verification |
| :--- | :--- | :--- | :--- |
| `--color-dusk` | `#0C141B` | Primary harbor sky & page ground | Base canvas |
| `--color-hull` | `#13202B` | Elevated brass-framed instrument panels | Panel surface |
| `--color-deck` | `#1B2C3B` | Interactive controls, table headers & active cards | Elevated deck |
| `--color-rule` | `#2B4257` | Hairline vernier & masonry rules | 1px technical framing |
| `--color-parchment` | `#F4EDD9` | Primary display & reading ink | **> 14.8 : 1** on `#0C141B` (AAA) |
| `--color-fog` | `#9DB2C4` | Secondary body & caption ink | **> 6.6 : 1** on `#0C141B` (AA+) |
| `--color-lantern` | `#F2B84B` | Brass lantern gold accent & primary CTA fill | **> 10.4 : 1** on `#0C141B`; **strictly `#0C141B` dark ink** on `#F2B84B` fills |
| `--color-tide` | `#38BDF8` | Spring-tide gauge telemetry & water level stroke | **> 9.2 : 1** on `#0C141B` |

**Non-negotiable button contrast rule**: Any badge or CTA button using `--color-lantern` (`#F2B84B`) background MUST pair with `--color-dusk` (`#0C141B`) dark ink—never white or parchment ink.

## 3. Typography System (100% Local Self-Hosted Fontsource)

- **Display (`--font-display`)**: `Bricolage Grotesque Variable` — expressive architectural grotesque with crisp mechanical terminals for headings, edition titles, and numerical callouts.
- **Body (`--font-sans`)**: `Plus Jakarta Sans Variable` — calm, high-legibility geometric humanist sans for investigative dossiers, devlogs, and legal policies.
- **Telemetry (`--font-mono`)**: `Fira Code Variable` — tabular numerals (`tabular-nums`) for `1.1m` vs `5.8m` tide gauges, dispatch codes, system specs, and press copy blocks.

## 4. Generative Architectural SVG System (`DioramaSvg.astro`)

Zero raster stock photos or external CDNs are used. Six multi-layer vector dioramas react live to `[data-tide-stage="low" | "high"]`:

1. `lock-station`: **Lock Gate No. 4** cross-section with sliding water mass (`1.1m` drydock catwalk & sluice grate exposed vs `5.8m` submerged basin, floating timber pontoon lifted to upper sill, and warm illuminated wheelhouse windows).
2. `bell-tower`: **Chronograph Bell-Tower** cutaway with float counterweight well, wax-pencil cipher drum, pendulum gallery, and amber night belfry beams.
3. `cast-ivo`: **Harbormaster Ivo** silhouette portrait beside brass capstan wheel, storm lantern, and sight-glass tide column.
4. `cast-senna`: **Archivist Senna** silhouette portrait with paper marigram pressure-spike trace, perforated brass stencil, and glowing darkroom glass plates.
5. `escapement`: **Tidal Escapement** phosphor-bronze differential gearset, Tooth 04 ebb cam, and centrifugal flyball governor.
6. `hydrophone`: **Brass Hydrophone** submerged tri-horn speaking-tube array, vernier azimuth dial, and visual ink waveform oscilloscope.

## 5. Signature Playable Interactions & Responsive Craft

- **World Field-Guide & Live Tide Switcher (`WorldFieldGuide.astro`)**: Combines a `Low-Tide Day Shift (1.1m)` / `Spring-Tide Lantern Night (5.8m)` state toggle with category filtering (`Locations`, `Cast`, `Contraptions`) and an accessible single-row `role="tablist"` using `hidden="until-found"` panels (`beforematch` synced) and a forced-colors-safe `3px` bottom border indicator.
- **1-Click Journalist Press Kit Console (`PressCopyKit.astro`)**: Uses declarative Invoker Commands (`command="--copy"` + `commandfor`) with click and clipboard fallbacks plus an adjacent `role="status"` live announcement badge.
- **320px Zero-Overflow Engineering**: `overflow-x: clip` on both `html` and `body`, `.grid > * { min-width: 0 }`, compact `<640px` wordmark (`text-base sm:text-lg`), and keyboard-focusable `.table-wrapper` (`role="region"`, `tabindex="0"`) around comparison and system requirement matrices.
