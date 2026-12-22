# DESIGN.md — Canon (`Northstar Manual`)

## 1. Archetype & Exhibition Thesis

**Canon** is a living brand guidelines manual, corporate design-system governance portal, W3C token explorer, and press asset hub. Its fictional reference demonstration—**Northstar Manual** for **Meridian Transit** (an integrated regional rail and harbor catamaran network)—treats brand governance with the tactile permanence of baked vitreous station enamel and Swiss architectural wayfinding plates.

Rather than presenting static wall-of-text rules, Canon lets engineers, signage fabricators, and journalists **stress-test the system directly in the browser**: verifying pairwise WCAG 2.1 luminance ratios across all eight tokens, toggling `1.5×` safe-zone calipers over the logomark, and copying live Tailwind v4 `@theme` CSS, W3C Design Tokens JSON, or optical SVG marks in one click.

## 2. Dark Exhibition Palette & The Saffron Dark-Ink Law

Subsurface rail mezzanines and covered marine piers operate under dramatic ambient light swings. Canon uses a low-glare architectural basalt baseline punctuated by high-chroma wayfinding signals:

| Token | CSS Variable | Hex | Material Finish (`MT-Coat`) | Contrast / Governance Note |
| :--- | :--- | :--- | :--- | :--- |
| **Night Canvas** | `--color-canvas` | `#101215` | `MT-Coat 01` · Anodized Basalt | Primary ground & dark ink on Saffron |
| **Concourse Panel** | `--color-panel` | `#181B20` | `MT-Coat 02` · Satin Steel | Elevated specimen plates & housings |
| **Platform Tile** | `--color-tile` | `#21252C` | `MT-Coat 03` · Honed Slate | Interactive control wells & headers |
| **Structural Rule** | `--color-rule` | `#2E343E` | `MT-Coat 00` · Extruded Mullion | `1px` blueprint hairlines & dividers |
| **Signal Chalk** | `--color-chalk` | `#F3F4F6` | `MT-Coat 04` · Vitreous White | `17.21 : 1` WCAG AAA on Night Canvas |
| **Ballast Ash** | `--color-ash` | `#9DA4B0` | `MT-Coat 05` · Brushed Aluminum | `7.49 : 1` WCAG AAA secondary legends |
| **Transit Saffron** | `--color-saffron` | `#F4B942` | `MT-Coat 06` · Retroreflective | **MANDATORY `#101215` dark ink (`10.68 : 1`)** |
| **Interchange Vermilion** | `--color-vermilion` | `#E04F33` | `MT-Coat 07` · Signal Oxide Red | Express corridors & prohibited callouts |
| **Harbor Cobalt** | `--color-cobalt` | `#3B82F6` | `MT-Coat 08` · Marine PU Blue | Ferry crossings & schematic dimensions |
| **Signal Pass** | `--color-pass` | `#34D399` | `MT-Coat 09` · LED Emissive | Verified WCAG pass & active boarding |

### Invariant Rule: Dark Ink on Saffron
Placing white or Signal Chalk (`#F3F4F6`) over Transit Saffron (`#F4B942`) yields `1.61 : 1` and is flagged as a `PROHIBITED PAIR`. Every Saffron badge, button, announcement pill, and route marker uses `#101215` dark ink (`10.68 : 1` AAA).

## 3. Self-Hosted Typographic Triad

Zero third-party font CDNs are contacted. All three variable font families ship locally via Fontsource:

1. **Display Serif — `Fraunces Variable`** (`"SOFT" 20, "WONK" 0`): Chiseled civic lintel serifs for chapter headings and institutional statements.
2. **Wayfinding Sans — `Inter Variable`** (`cv02, cv03, cv04, cv11`): Disambiguated letterforms (`I`, `l`, `1`, `0`, `O`) for station blades, body documentation, and UI controls.
3. **Telemetry Mono — `JetBrains Mono Variable`** (`tabular-nums`): Zero-jitter 24-hour schedules (`18:05`), `MT-Coat` designations, SHA256 checksums, and WCAG contrast readouts.

## 4. Generative Vector Plates & Playable Governance Lab

- **`IdentitySpecimenSvg.astro`**: Four zero-dependency inline SVG plates (`construction` calipers, `wayfinding` Pier 14 departure monolith, `livery` ISO contactless pass with tactile notch + railcar beltline, and `misuse` 4-up prohibited defects).
- **`BrandGovernanceLab.astro`**:
  - **Lab 01 (Pairwise WCAG 2.1 Contrast Matrix)**: Computes live sRGB relative luminance across all `8 × 8` token combinations, distinguishes status via both iconography and text (`✓ AAA PASS`, `✓ AA PASS`, `△ LARGE ONLY`, `✕ PROHIBITED PAIR`), and renders a live departure signage preview.
  - **Lab 02 (`1.5×` Safe-Zone Caliper & Token Exporter)**: Toggles `1.5×` exclusion calipers, compares the `≥24px` Master Compass-Arrow against the `16px` simplified Micro-Beacon across six substrates, and copies live Tailwind v4 `@theme` CSS, W3C Design Tokens JSON, or Inline SVG via progressive Invoker Commands (`command="--copy"`).

## 5. Responsive & Accessibility Discipline

- `overflow-x: clip` on both `html` and `body`, `.grid > * { min-width: 0; }`, and keyboard-scrollable `.table-wrapper` regions (`tabindex="0" role="region"`) guarantee zero horizontal overflow down to `320px`.
- Forced Colors Mode (`@media (forced-colors: active)`) preserves structural card borders while restricting `forced-color-adjust: none` strictly to essential chromatic swatch specimens.
