# launchpad — design direction

A machined dark-alloy storefront and documentation site for an open-source CLI, developer SDK, plugin ecosystem and commercial software license keys. The sample project is **Anvil**, a fictional zero-dependency single-binary static site bundler, link verifier and capability-scoped WASI plugin runtime. Every component is structured so a user's AI can rebrand the tool by editing `src/site.config.ts` and replacing files under `src/content/`.

## Motif: machined anodized chassis, box-drawing schematics & millisecond flamegraph

Developer tools earn trust by showing exact measurements rather than decorative gradients. Everything visual on `launchpad` behaves like an anodized hardware test bench:

1. **The anodized chassis.** Panels sit on `#0A0D0C` ground over a faint 64px schematic rule grid, framed by crisp `1px` `#26322D` machined borders and subtle phosphor-mint corner registration ticks (`chassis-rivets`). No purple gradients, no blurred 3D spheres, no stock photography.
2. **Phosphor mint & copper flame.** Only two functional signal hues appear across the entire site: phosphor mint (`#3CE08D`) marks verified builds, MIT open-source freedom and primary actions; warm copper-amber (`#F5A345`) marks heavy CPU phases in the flamegraph, commercial Pro modules and Foundry patronage.
3. **Box-drawing schematics (`PipelineSvg.astro`).** Architecture diagrams and essay covers are pure inline vector schematics combining Unicode box-drawing leaders (`┌─`, `├─`, `└─`) with crisp `1px` geometry—zero external image dependencies.

## Signature interaction: playable CLI playground, install-channel morph & live SVG flamegraph

The hero is an interactive benchmark harness driven entirely from `src/site.config.ts` and `src/content/commands.json`:

- **Site-wide Install Channel Switcher (`InstallSwitcher.astro`).** Visitors choose between `sh script`, `npx runner`, `pkg manager`, `container` and `tarball`. Selecting any channel persists in `sessionStorage`, copies cleanly in one click via Invoker Commands (`command="--copy"`) with an accessible `role="status"` confirmation, and updates every `[data-install-sync]` and `[data-run-sync]` snippet across `/` and `/quickstart/`.
- **Playable CLI Terminal + Synchronized SVG Flamegraph (`HeroPlayground.astro`).** Visitors either click preset command chips (`anvil build --minify`, `anvil check --links`, `anvil plugin list`, `anvil sign --release`, `anvil bench --cold`) or type commands (`help`, `build`, `check`, `plugins`, `sign`, `bench`, `version`, `clear`) straight into the `$` prompt.
- On the left, color-coded terminal output updates immediately. On the right, a proportional **SVG Thread & Phase Flamegraph** redraws its millisecond timeline ticks and phase spans (`parse AST 5.8ms` → `resolve graph 8.2ms` → `minify CSS/JS 12.1ms` → `seal digest 14.7ms`).
- Hovering or tabbing onto any flamegraph span or phase trigger highlights that phase and updates the **Phase Telemetry Inspector** with resident memory (`11.4 MB RSS`), active worker threads (`8 threads`), percentage of wall time and exact systems work performed.

## Color tokens & measured WCAG contrast

Contrast ratios are measured directly against `chassis` (`#0A0D0C`), `pane` (`#111715`) and `cap` (`#19211E`). Every text token passes WCAG AA (`>= 4.5 : 1`) across all three surfaces.

| Token | Hex | Role | Contrast vs `chassis` | Contrast vs `pane` / `cap` |
| --- | --- | --- | --- | --- |
| `--color-chassis` | `#0A0D0C` | Anodized ground & terminal wells | — | — |
| `--color-pane` | `#111715` | Raised bays & cards | — | — |
| `--color-cap` | `#19211E` | Tactile keycaps & badges | — | — |
| `--color-wire` | `#26322D` | `1px` machined borders | decorative | decorative |
| `--color-bone` | `#ECF2EE` | Primary ink & headlines | **17.20 : 1** (AAA) | **15.99 : 1** / **14.48 : 1** |
| `--color-alloy` | `#92A39A` | Secondary engineering prose | **7.37 : 1** (AAA) | **6.85 : 1** / **6.21 : 1** |
| `--color-slate` | `#7F9288` | Telemetry labels, hashes & timestamps | **5.92 : 1** (AA) | **5.50 : 1** / **4.99 : 1** |
| `--color-mint` | `#3CE08D` | Primary signal, active indicators & links | **11.38 : 1** (AAA) | **10.58 : 1** |
| `--color-on-mint` | `#06190F` | Dark ink on `--color-mint` buttons | **10.61 : 1** on mint | — |
| `--color-flame` | `#F5A345` | Heavy flamegraph span & Pro accents | **9.49 : 1** (AAA) | **8.82 : 1** |
| `--color-crimson` | `#F47676` | Breaking ABI badges & error states | **7.16 : 1** (AAA) | — |

## Typography

All typefaces load locally from `@fontsource-variable/*` packages (`font-display: swap`, preloaded in `Base.astro`) with zero third-party network requests:

- **Display — Space Grotesk Variable (`--font-display`)**, weights 500–700, `-0.03em` tracking. Machined geometric proportions keep numeric benchmarks (`40.8 ms`, `45×`) crisp.
- **Prose & UI — Inter Variable (`--font-sans`)**, weights 400–600, `1.6`–`1.74` line height for long-form technical notes, plugin documentation and EULA terms.
- **Terminal & Telemetry — Fira Code Variable (`--font-mono`)**, `font-variant-numeric: tabular-nums` on every command prompt, CLI flag, SHA-256 digest and flamegraph readout.

The social card (`scripts/make-og.mjs` → `public/og.png`) converts `site.name`, `site.tagline` and a four-phase flamegraph strip into cubic Bézier `<path>` outlines using `opentype.js` and the static `@fontsource/space-grotesk` and `@fontsource/fira-code` dev packages before rasterizing with `sharp`, ensuring deterministic rendering on any build server without system fonts.

## Grid, responsive discipline & motion

- 12-column grid capped at `82rem` (`1312px`) with fluid inline gutters `clamp(1rem, 3.8vw, 2.75rem)` and vertical rhythm `clamp(4.25rem, 8.5vw, 7.75rem)`.
- Verified down to **320px** viewport width: install channel pills and preset CLI chips scroll horizontally in single rows without wrapping; the terminal and flamegraph stack cleanly (`min-w-0` on all grid tracks); wide data tables (`/pricing/#compare`, `/releases/`, `/quickstart/#flags` and Markdown tables) sit inside keyboard-scrollable `<div tabindex="0" role="region">` containers.
- One snap easing (`cubic-bezier(0.16, 1, 0.3, 1)`), `140ms–180ms` tactile transitions, and full `@media (prefers-reduced-motion: reduce)` support disabling all non-essential transitions and scroll reveal offsets.

## Accessibility

- Skip-to-content link, `2px` phosphor-mint `:focus-visible` outlines, semantic landmarks and single `<h1>` discipline across all 30 generated HTML pages.
- Active tabs, install channels, CLI command chips and navigation items combine color with a `2px` bottom bar (`WCAG 1.4.1` Use of Color).
- Copy buttons follow Invoker Commands (`command="--copy"`) with click fallback, never disable on activation, keep `role="status"` bubbles in the accessibility tree via `opacity`, and alternate trailing non-breaking spaces so screen readers announce repeated copies reliably.
