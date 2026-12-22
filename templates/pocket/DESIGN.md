# Pocket — Design Direction

Pocket is a showcase, download hub and license storefront for an independent handheld, tablet and desktop software product. The fictional demo application is **Sundial** (*"One quiet screen for the single task you owe today"*), a local-first daily anchor task queue, radial focus timer and plain-text Markdown log built by **Sundial Software Co.**

Every visual and structural decision comes from a single industrial-design premise: **calm software belongs in daylight, framed like a durable pocket instrument rather than a neon cockpit.**

---

## Motif: Tactile Anodized Bezel & Coded Live Screen

Instead of pasting static raster screenshots that turn soft on high-DPI displays and cannot be localized or edited in code, Pocket frames live HTML and SVG application views inside a physical anodized aluminum chassis sitting on warm daylight paper.

- **Daylight paper outside, focused OLED inside**: The page itself lives on crisp alabaster (`#F6F6F3`) and soft pebble trays (`#EAEAE4`), keeping documentation, SHA-256 build tables and license terms effortless to read. Deep obsidian (`#111317`) is reserved for the active device screen, the featured Lifetime Key card, and the closing download stage.
- **Concentric hardware geometry**: Outer trays use `1.5rem` (`rounded-3xl`) corners; the machined anodized bezel (`#24262B`) wraps an inner `1.125rem` OLED screen with subtle specular rim highlights (`inset 0 1px 0`) so nested radii stay concentric.
- **100% coded interfaces (`DeviceFrame.astro` & `ScreenSpecimen.astro`)**: Every product screen across the home deep-dives, the 404 vault lookup, and all six changelog releases is rendered from semantic HTML and crisp inline SVG — zero raster screenshots, zero layout shift, and zero external image requests.
- **Scannable vector QR badges (`src/lib/qr.ts` & `QrBadge.astro`)**: Mobile builds on `/download/` and the closing call to action generate real ISO/IEC 18004 Reed-Solomon QR matrices as crisp `<path>` subpaths at build time with zero third-party dependencies.

---

## Signature Interaction: Playable Pocket Device & Form-Factor Morph

Right inside the hero (`src/components/PlayableSundial.astro`), visitors operate a genuinely working miniature of the Sundial application driven directly from `src/content/screens.json` and `src/site.config.ts`:

1. **Four interactive coded screens**:
   - **Today**: Check off obligations, watch the remaining debt counter update in real time, and append new errands up to Sundial's intentional four-line daily cap.
   - **Focus Dial**: Drag or click anywhere around the 60-tick SVG bezel ring (or tap `15m` / `25m` / `45m`) and press **Start** to watch the luminous radial arc and tabular countdown tick smoothly.
   - **Streak Ledger**: Click any day cell in the dot matrix to inspect logged focus minutes or planned hollow rest rings.
   - **Plaintext**: Inspect the live `~/Sundial/2026-12-22.md` file — toggling checkboxes, adding errands, or changing the dial preset rewrites the YAML frontmatter and `- [x]` task lines immediately, complete with a one-click `Copy .md` button.
2. **Hardware Form-Factor Switch (`Handset · Touch` / `Slate · Split` / `Desktop · Window`)**:
   - Flipping the rocker switch above the bezel morphs the anodized chassis from a compact pocket handset (`23.5rem`) to a wide split-pane tablet (`38rem`) to a desktop workstation window (`43rem`) with neutral titlebar controls.
   - Container queries (`@container oled (min-width: 31rem)`) automatically dock a live side-by-side Markdown disk mirror inside the screen on Slate and Desktop sizes.
   - The active input/shortcut hint below the bezel and every primary `[data-platform-cta]` download button on the page retarget simultaneously to match the selected hardware platform.

---

## Palette & Measured WCAG 2.1 Contrast

Colors separate daylight editorial surfaces from luminous phosphor indicators inside the dark OLED screen.

| Token | Hex | Role & Measured WCAG 2.1 Contrast |
| --- | --- | --- |
| `--color-alabaster` | `#F6F6F3` | Primary daylight page ground |
| `--color-pebble` | `#EAEAE4` | Raised hardware trays, build cards and table headers |
| `--color-stone` | `#D8D8CF` | 1 px keylines, keycap borders and table rules |
| `--color-bezel` | `#24262B` | Bead-blasted anodized aluminum hardware rim |
| `--color-obsidian` | `#111317` | Primary daylight ink (**17.17:1** on alabaster, **15.40:1** on pebble) & OLED screen ground |
| `--color-graphite` | `#525660` | Secondary daylight prose & metadata (**6.78:1** on alabaster, **6.08:1** on pebble — AA+) |
| `--color-signal` | `#C44914` | Burnt-tangerine hardware switch CTA & focus rings (**4.50:1** on alabaster; `#FFFFFF` ink on `#C44914` is **4.87:1**) |
| `--color-signal-ink` | `#A83A0C` | Small uppercase burnt-tangerine stamps on daylight & pebble (**6.33:1** on alabaster, **5.68:1** on pebble) |
| `--color-signal-deep` | `#A33A0D` | Hover/pressed primary CTA surface (**6.63:1** with `#FFFFFF` ink) |
| `--color-oled-text` | `#F3F4F6` | Primary text inside dark `#111317` OLED display (**16.90:1**) |
| `--color-oled-muted` | `#9BA1AE` | Secondary telemetry inside OLED display (**7.17:1** on `#111317`, **6.51:1** on `#1A1D24`) |
| `--color-led` | `#FF8748` | Luminous radial arc & active tab phosphor inside dark OLED only (**7.80:1** on `#111317`, **6.35:1** on `#24262B`) |
| `--color-phosphor` | `#5CE0A0` | Verified status & completion LED inside dark OLED (**11.18:1** on `#111317`) |
| `--color-moss` | `#1E6B47` | Verified SHA-256 & included checkmarks on daylight surfaces (**5.97:1** on `#F6F6F3`) |

---

## Typography

All typefaces are self-hosted from local Fontsource packages with preloaded `.woff2` files and zero third-party network requests:

- **Bricolage Grotesque Variable** (`@fontsource-variable/bricolage-grotesque`, optical-size axis pinned at `opsz 36`, weight `660`, tracking `-0.03em`) gives headlines tactile, contemporary geometric crispness.
- **Plus Jakarta Sans Variable** (`@fontsource-variable/plus-jakarta-sans`) handles UI labels, feature paragraphs, manual chapters and policy prose at `1rem–1.04rem` with `1.62–1.74` line height.
- **JetBrains Mono Variable** (`@fontsource-variable/jetbrains-mono`, `tabular-nums`) renders countdown digits, 64-character SHA-256 digests, keyboard chords (`⌘K`, `⌘M`), version stamps and raw Markdown previews without horizontal jitter.
- **Outline-only Open Graph card (`scripts/make-og.mjs`)**: Converts headline and telemetry strings into pure SVG `<path>` outlines using `opentype.js` against static `@fontsource/bricolage-grotesque` and `@fontsource/jetbrains-mono` `.woff` files, then rasterizes `public/og.png` (`1200×630`) via `sharp` so social cards render identically on every build host.

---

## Motion, Responsiveness & Accessibility

- **320 px container safety**: No `overflow-x: hidden` hacks masking clipped controls. Checksums wrap cleanly (`break-all`), the pricing comparison matrix sits inside `<div tabindex="0" role="region" aria-label="Plan comparison">` and transforms via `@container matrix (max-width: 560px)` into labeled cards on narrow viewports.
- **Keyboard & assistive technology**:
  - Roving-tabindex `role="tablist"` inside the hero OLED screen supports `ArrowLeft`, `ArrowRight`, `Home` and `End`, and marks active tabs with a physical `border-block-end` bar so system high-contrast / forced-colors mode preserves selection.
  - The SVG Focus Dial exposes `role="slider"` with `ArrowUp`/`ArrowDown` 5-minute detents and `Space` start/pause.
  - One-click SHA-256 and `.md` copy buttons use declarative Invoker Commands (`command="--copy"`) with a click fallback, swap copy/check icons (never color alone), and announce confirmation through an opacity-toggled `role="status"` live region.
- **Reduced motion**: Under `prefers-reduced-motion: reduce`, form-factor chassis morphing, scroll reveals and button transitions snap instantaneously.
