# cipher — design direction

A stark white-on-obsidian website and technical specification template for a zero-knowledge cryptography protocol, verifiable compute SDK, Decentralized / L2 rollup prover cluster and audit-backed infrastructure network. The sample project is **Nullproof**, a fictional zero-knowledge state-proof protocol settling `11.8 kB` constant-size receipts. Every component is structured so a user's AI can rebrand the protocol by editing `src/site.config.ts` and replacing structured entries under `src/content/`.

## Motif: 1-bit Bayer dither plates & stark white-on-obsidian proof geometry

Cryptographic infrastructure earns authority through mathematical clarity and austere restraint rather than neon rainbow gradients or glowing sci-fi tropes. Inspired by Lexington's *Buio* aesthetic (*"a near-black ground, white ink, a grey second line on every heading, hairline rules and plain numbers; the one loud thing is 1-bit Bayer pixels"*), `cipher` enforces four visual laws:

1. **Matte obsidian ground & `1px` structural hairlines.** Surfaces sit on `#08090B` (`--color-void`) and `#111418` (`--color-cell`), separated exclusively by `1px` `#272D37` (`--color-rule`) hairlines and `2px` micro-chamfered corners. Zero purple gradients, zero blurred background orbs, zero background grid overlays, zero stock photography.
2. **Two-tone display headings & plain numeric indices.** Every primary and section heading splits cleanly into a stark white (`#F5F7FA`) opening line and a cool ash (`#939CA9`) second line, anchored by plain tabular monospace indices (`01 //`, `02 //`, `03 //`).
3. **Glacial cyan-ice & fault rose.** Only two high-contrast signal hues appear across the site: glacial cyan-ice (`#5EEAD4`) denotes verified commitments, active tabs and primary actions; fault rose (`#FB7185`) surfaces exclusively when the browser SHA-256 tamper detector catches a diverged state root (`PROOF MISMATCH · ROOT DIVERGED`).
4. **Deterministic 1-Bit Bayer Matrix Dither SVG Plates (`BayerDither.astro`).** All artwork (`sphere`, `merkle`, `hypercube`, `horizon`) is generated deterministically at Astro build time by sampling continuous 3D/4D signed distance & lighting fields against an ordered `4×4` Bayer threshold matrix and run-length encoding horizontal scanlines into two crisp `<path>` elements (`shape-rendering="crispEdges"`). Zero external image requests.

## Signature interaction: browser WebCrypto SHA-256 commitment prover, tamper detector & batch cost simulator

Rendered directly in the `/` hero and expanded on `/verifier/` with a 4-leaf Merkle inclusion visualizer (`ProofVerifier.astro`), driven by `src/content/workloads.json`:

- **Real Browser Cryptography (`crypto.subtle.digest('SHA-256')`).** Switching workloads (`State Rollup Batch`, `Private Balance Attestation`, `Cross-Chain Header Proof`, `ML Inference Receipt`) or editing the canonical state payload invokes the browser's native Web Crypto API (`window.crypto.subtle.digest('SHA-256')`, with a FIPS 180-4 pure-TypeScript fallback for unencrypted origins) to compute domain-separated leaf digests, intermediate Merkle branches (`H01`, `H23`), the 64-hex state root (`0x...`), and the witness commitment seal.
- **Seal Proof & Single-Byte Tamper Detector.** Clicking **Seal Proof** locks the active `11.8 kB` receipt root. Mutating even a single character in the payload (or clicking **Mutate 1 byte**) immediately recomputes the Merkle branch, flags `PROOF MISMATCH · ROOT DIVERGED`, highlights the invalidated `L0 → H01 → ROOT` path on `/verifier/`, and measures the exact **256-bit Hamming avalanche distance** (`~128 / 256 bits flipped`) until re-sealed or reverted.
- **Amortized Batch Cost Simulator (`64` to `4,096` ops).** Dragging the native `<input type="range">` batch slider updates amortized settlement + proving cost per operation in real time (e.g., `$0.0420 → $0.0007 / op · 98.3% L1 settlement reduction` at `1,024` rollup ops), demonstrating why constant-size `O(1)` receipts compress base-layer fees.

## Color tokens & measured WCAG contrast

Contrast ratios are measured directly against `void` (`#08090B`), `cell` (`#111418`) and `slab` (`#191D24`). Every text token passes WCAG AA (`>= 4.5 : 1`) across all three surfaces, and interactive slider tracks exceed WCAG 1.4.11 (`>= 3.0 : 1`).

| Token | Hex | Role | Contrast vs `void` | Contrast vs `cell` / `slab` |
| --- | --- | --- | --- | --- |
| `--color-void` | `#08090B` | Obsidian ground & code wells | — | — |
| `--color-cell` | `#111418` | Raised proof cells & dossiers | — | — |
| `--color-slab` | `#191D24` | Elevated controls & table headers | — | — |
| `--color-rule` | `#272D37` | `1px` structural hairlines | decorative | decorative |
| `--color-white` | `#F5F7FA` | Primary ink & heading line 1 | **18.56 : 1** (AAA) | **17.21 : 1** / **15.75 : 1** |
| `--color-ash` | `#939CA9` | Secondary prose & heading line 2 | **7.18 : 1** (AAA) | **6.66 : 1** / **6.09 : 1** |
| `--color-steel` | `#848E9C` | Monospace indices, dates & captions | **6.00 : 1** (AA) | **5.57 : 1** / **5.09 : 1** |
| `--color-ice` | `#5EEAD4` | Verified proof signal & primary CTAs | **13.47 : 1** (AAA) | **12.48 : 1** / **11.42 : 1** |
| `--color-on-ice` | `#061815` | Dark ink on `--color-ice` buttons | **12.35 : 1** on ice | — |
| `--color-amber` | `#FBBF24` | Audit scope cautions & medium tags | **11.93 : 1** (AAA) | **11.06 : 1** / **10.12 : 1** |
| `--color-fault` | `#FB7185` | Tamper detector `PROOF MISMATCH` | **7.40 : 1** (AAA) | **6.86 : 1** / **6.28 : 1** |

## Typography

All typefaces load locally from `@fontsource-variable/*` packages (`font-display: swap`, preloaded in `Base.astro`) with zero third-party network requests:

- **Display — Sora Variable (`--font-display`)**, weights 500–600, `-0.034em` tracking. Crisp geometric construction suited for two-tone white/ash headings and succinct numeric readouts.
- **Prose & UI — Inter Variable (`--font-sans`)**, weights 400–600, `1.62–1.75` line height for circuit specifications, audit summaries and non-financial legal notices.
- **Commitments & Telemetry — Fira Code Variable (`--font-mono`)**, `font-variant-numeric: tabular-nums` on every 64-hex SHA-256 root, constraint count, millisecond latency and SDK snippet.

The social card (`scripts/make-og.mjs` → `public/og.png`) converts `site.name`, the two-tone `site.tagline` and a `64×64` 1-bit Bayer dither witness sphere into pure `<path>` outlines using `opentype.js` and static `@fontsource/sora` + `@fontsource/fira-code` `.woff` files before rasterizing with `sharp`.

## Grid, 320px responsive discipline & accessibility

- 12-column shell capped at `82rem` (`1312px`) with fluid gutters `clamp(1rem, 3.8vw, 2.75rem)`, `overflow-x: clip` on both `html` and `body`, and `.grid > * { min-width: 0; }`.
- Verified down to **320px** viewport width (`scrollWidth === 320`): 64-hex SHA-256 digests wrap cleanly (`break-all`), workload and circuit filter tabs scroll horizontally within their row, and data tables (`/circuits/`, `/audits/`, `/pricing/#compare` and Markdown tables) sit inside keyboard-focusable `<div tabindex="0" role="region">` containers.
- Native `<input type="range">` slider preserves keyboard arrow/page steps with synced `aria-valuetext`; native `<details>` accordions avoid headings inside `<summary>` and keep markers adjacent to labels; active states pair color with a `2px` bottom bar (`WCAG 1.4.1`).
