# Foundry — Design Direction

Foundry is an independent digital goods storefront for typefaces, vector icon grids, Astro/UI kits,
presets and downloadable templates. The fictional demo foundry is **Kerncraft** (*Kerncraft Studio
Ltd.*), a two-principal studio releasing variable display typefaces, 24-pixel optical keyline icon
sets and static editorial UI kits under plain-English perpetual licenses.

## Motif: The Specimen Broadsheet, Metric Guidelines & Bezier Anchor Handles

Every visual decision comes directly from the craft of type and icon drawing:

- **Archival Specimen Broadsheet**: Surfaces evoke warm cotton newsprint (`#F6F2E9`) and thicker
  proof card stock (`#ECE5D7`) divided by hairline baseline rules (`#D4CBBA`) and press-registration
  corner ticks (`#1D4ED8`).
- **1000-UPM Metric Guidelines**: Specimen stages expose real typographic coordinates — `CAP 740`,
  `X-HT 520`, `BASE 0` and `DESC -220` — drawn as dashed cobalt and solid vermilion hairlines that
  visitors can toggle live on or off.
- **Cubic Bezier Anchor Geometry**: Generative plates (`src/components/SpecimenArt.astro`) construct
  every product illustration from mathematical SVG paths, off-curve circular tangent handles
  (`#B82E18`) and on-curve square anchor nodes (`#FAF7F0` stroked with `#1D4ED8`). Zero stock
  photos and zero external image requests are used anywhere on the site.
- **24×24px Optical Keylines**: Icon specimens plot `Ø20px` circular (`314 px²`) and `18×18px`
  square (`324 px²`) containers directly behind live-stroke `<path>` geometry so visitors can see
  how retinal surface parity works at `1×` and `6×` magnification.

## Signature Interaction: Live Specimen Playground & Seat-Multiplier License Desk

Located in the `/` broadsheet hero and tailored to every product on `/catalog/[slug]/`
(`src/components/SpecimenPlayground.astro`):

1. **Live Editable Type & Icon Stage**:
   - Visitors click directly onto the specimen canvas (`contenteditable` plain-text stage) to type
     any custom headline, brand wordmark or numeral string, or load one-click `Editorial`, `Pangram`
     and `Numerals` presets.
   - Switch instantaneously across **Variable Serif** (`Fraunces Variable`, dynamically coupling
     `opsz` to the size slider), **Geometric Sans** (`Space Grotesk Variable`), **Monospace**
     (`JetBrains Mono Variable`), and **24px Icon Grid** (where the size slider scales icon pixel
     boxes, the weight slider interpolates SVG `stroke-width` from `1.15px` to `2.50px`, and the
     tracking slider adjusts cell spacing).
   - Toggle **Guidelines** (`Cap / X-Height / Baseline / 24px Keylines`) and **Night Ink** (`#141413`
     reverse proof mode), while scrubbing native range sliders for **Size (`28px–104px`)**,
     **Weight (`300–800`)**, and **Tracking (`-0.05em` to `+0.12em`)**.
2. **Dynamic Seat-License Calculator**:
   - Scrub workstation count (`1 Solo`, `2–5 Studio`, `6–25 Company`, `Unlimited Org`) and license
     scope (`Web + Print`, `App Embed`, `All-Access Vault`).
   - Computes instant one-time perpetual fees, compares single-asset pricing against **All-Access
     Vault Pass** bundle savings in real time, and routes checkout directly to `site.payments.links`
     (hiding external checkout buttons automatically whenever a payment link is left empty).

## Color Palette & Contrast

| Token | Hex | Role & Contrast |
| --- | --- | --- |
| `--color-paper` | `#F6F2E9` | Primary archival newsprint ground |
| `--color-card` | `#ECE5D7` | Specimen cards, license desk & colophon footer |
| `--color-cream` | `#FAF7F0` | Elevated proof sheets, stage surface & button ink on vermilion |
| `--color-ink` | `#141413` | Primary press black ink (`> 16.5:1` on paper, `> 17.5:1` on cream) |
| `--color-proof` | `#57524A` | Secondary proof grey copy (`> 6.7:1` on paper, WCAG AA/AAA) |
| `--color-metric` | `#D4CBBA` | Baseline & column hairline dividers |
| `--color-punch` | `#B82E18` | Foundry vermilion accent & primary CTA fill (`> 5.8:1` on paper; `#FAF7F0` text `> 6.2:1`) |
| `--color-bezier` | `#1D4ED8` | Cobalt Bezier anchor handles, metric tags & EULA checkmarks |

## Typography

All fonts are self-hosted via local Fontsource variable `.woff2` packages with preloaded Latin
subsets and metric-matched local `@font-face` fallbacks (`size-adjust`, `ascent-override`,
`descent-override`) for zero layout shift:

- **Fraunces Variable** (`@fontsource-variable/fraunces`): Expressive optical-size display headlines,
  broadsheet titles, blockquotes and live serif specimen mode (`opsz 9–144`, `wght 300–800`,
  `SOFT 0–100`).
- **Space Grotesk Variable** (`@fontsource-variable/space-grotesk`): Body copy, UI controls, buttons
  and geometric sans specimen mode (`wght 300–700`).
- **JetBrains Mono Variable** (`@fontsource-variable/jetbrains-mono`): Unicode codepoints (`U+0041`),
  kB archive weights, tabular prices, axis readouts and technical monospace specimen mode.

## Layout, Responsiveness & Accessibility

- **Zero Horizontal Overflow Down to 320px**: Both `html` and `body` enforce `overflow-x: clip`,
  `.grid > * { min-width: 0; }` prevents grid track blowout, and the live editable specimen stage
  applies `overflow-wrap: anywhere` so even `104px` display letters wrap cleanly inside a `320px`
  viewport (`scrollWidth === 320`).
- **Modern Native Web Primitives**:
  - Range controls use native `<input type="range">` styled via separate WebKit and Firefox track/thumb
    pseudo-elements with live `--control-value` fill sync and `3:1+` track contrast.
  - EULA and Vault comparison matrices use `@container` queries (`container: eula / inline-size`) to
    transform multi-column sticky tables into labeled cards below `640px`.
  - Mobile navigation uses native `<dialog>` with built-in focus management, backdrop click and `Esc`
    dismissal.
  - Active filter and mode tabs always pair text color with a physical `2.5px` vermilion bottom bar
    so selected state never relies on color alone (WCAG 1.4.1 & forced-colors safe).

## Open Graph Pipeline

`scripts/make-og.mjs` (`npm run og`) reads `site.name`, `site.tagline` and `site.edition.issue` from
`src/site.config.ts`, converts all text and a 370pt specimen `A` into pure vector `<path>` outlines
using `opentype.js` + static `@fontsource/fraunces` and `@fontsource/jetbrains-mono` (dev
dependencies only), overlays cobalt/vermilion Bezier handles, and rasterizes `public/og.png`
(`1200×630`) via `sharp`.
