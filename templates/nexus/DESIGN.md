# nexus — design direction

An open-spec AI agent skills marketplace, local MCP protocol server registry, and deterministic workflow hub. The fictional demo registry is **Skillloom** (*"Verified skills and protocol servers for every coding agent"*). Everything below is structured so an owner's AI can rebrand the registry while preserving its visual and interactive coherence.

## Motif: Modular Patchbay Console & Zero-Trust Capability Matrix

Most skill directories look like generic purple-gradient app stores that hide what an installed tool server actually does on a developer's machine. **nexus** treats agent tooling like precision studio hardware: a brushed-graphite modular patchbay where every host socket, patch cable, context token budget, and capability gate is physically legible before a single command is copied.

1. **The rack & faceplate hierarchy.** Surfaces step cleanly from recessed patchbay ground (`rack: #0E1013`) to machined module faceplates (`module: #161A20`) and inset jack sockets (`socket: #1F252E`), framed by crisp 1px wire rules (`wire: #2B3340`) and subtle top-edge bevel highlights—never grid backgrounds, glowing neon borders, or purple tints.
2. **Signal-coded color semantics.** Patch-cable gold (`patch: #F2BE4B`) marks active signal routing, selected host formats, and primary actions. Sandbox-safe emerald (`safe: #3EE08F`) certifies air-gapped or zero-secret boundaries, while network-amber (`net: #F59E42`) flags pinned external egress allowlists or policy guardrails.
3. **Schematic vector hardware diagrams.** All artwork (`Mark.astro`, `PatchGraph.astro`, `PatchDiagram.astro`, the 404 unpatched jack, and `scripts/make-og.mjs`) is drawn from original inline SVG patch cables, jack rings, and capability diodes—zero stock photography.

## Signature interaction: 5-Host Config Morph & Live Dry-Run Trace

The home-page hero (`PatchbayConsole.astro`), the `/skills/` directory, and every `/skills/[slug]/` detail page share one unified, vendor-neutral interaction model driven directly from `src/content/skills/*.md`:

- **Site-Wide 5-Host Config Morph.** Flipping between `Terminal CLI`, `JSON MCP Host`, `TOML Harness`, `Skill Markdown`, and `cURL / HTTP` updates `<html data-host="...">` (persisted in `localStorage` and restored before first paint) and rewrites every installation command and configuration file block across the page instantaneously with zero layout shift.
- **Interactive Skill Dry-Run & Capability Audit.** Selecting any of the four featured hero modules (`schema-migrator`, `seo-link-surgeon`, `release-auditor`, `wcag-contrast-fixer`) re-routes the gold Bézier patch cable in `PatchGraph.astro` from the active host jack through that module into the four capability buses. Pressing **Run trace** steps through the deterministic 3-stage `trigger → tool_call → structured_verdict` JSON fixture while illuminating the **Zero-Trust Capability Matrix** (`Filesystem`, `Network Egress`, `Secrets Scope`, and `Context Footprint / 500 tokens`).
- **Keyboard & assistive-technology fidelity.** Host switchers implement roving `ArrowLeft` / `ArrowRight` / `Home` / `End` focus with non-color underline indicators (`aria-selected="true"`). Copy buttons keep `role="status"` live announcements outside `<button>` elements, and `/skills/` supports `/` instant search plus URL-synced filter state (`?q=&kind=&perm=&tier=&category=`).

## Colour

Warm graphite surfaces paired with bone ink, pewter readouts, and patch-cable gold. Contrast ratios are measured against `rack` (`#0E1013`).

| Token | Value | Role | Contrast on `rack` |
| --- | --- | --- | --- |
| `rack` | `#0E1013` | patchbay ground & recessed code bays | — |
| `module` | `#161A20` | raised module faceplates | — |
| `socket` | `#1F252E` | interactive sockets, badges & tabs | — |
| `wire` | `#2B3340` | 1px structural dividers & jack rims | decorative |
| `bone` | `#F2F3F5` | primary headlines & prose ink | 17.1 : 1 |
| `pewter` | `#9AA3B2` | secondary copy & metadata | 7.3 : 1 |
| `slate` | `#838D9E` | tertiary technical labels | 5.6 : 1 |
| `patch` | `#F2BE4B` | patch-cable gold primary accent & focus | 11.2 : 1 |
| `on-patch` | `#161105` | dark ink on gold buttons | 11.6 : 1 (on `patch`) |
| `safe` | `#3EE08F` | offline-safe & pass verdict badges | 11.5 : 1 |
| `net` | `#F59E42` | pinned network allowlist & guard warnings | 8.9 : 1 |

Zero purple or violet hues appear anywhere in the system.

## Typography

- **Display — Outfit Variable** (`@fontsource-variable/outfit`), geometric modular proportions suited to hardware faceplates and technical titles (`font-weight: 600–700`, `-0.022em` tracking).
- **UI & Documentation — Plus Jakarta Sans Variable** (`@fontsource-variable/plus-jakarta-sans`), clean high-x-height body copy for registry cards, audit tables, and long-form specifications.
- **Protocol & Schemas — Fira Code Variable** (`@fontsource-variable/fira-code`, ligatures disabled for unambiguous copy-paste), used for JSON/TOML host configs, Draft 2020-12 `inputSchema` blocks, token counts (`~380 tok`), and 64-character SHA-256 digests.

All fonts are self-hosted via local `@fontsource-variable` packages and preloaded in `Base.astro`. `scripts/make-og.mjs` converts `site.name` and `site.tagline` to crisp SVG vector paths using static `@fontsource/outfit` and `@fontsource/fira-code` `.woff` files via `opentype.js` and `sharp`.

## Grid, Responsiveness & Motion

- Max container width `82rem` (`1312px`) with fluid gutters `clamp(1rem, 3.5vw, 2.75rem)` and section rhythm `clamp(4.5rem, 8.5vw, 8rem)`.
- Strict 320px narrow-viewport discipline: `overflow-x: clip` on both `html` and `body`, `.grid > * { min-width: 0 }`, single-row horizontally scrollable host tablists, and scrollable `<pre>` / `<table>` containers guarantee `scrollWidth === 320` on 320px screens.
- Single easing curve (`cubic-bezier(0.2, 0.75, 0.15, 1)`). Under `prefers-reduced-motion: reduce`, dry-run traces resolve immediately without step timers.
