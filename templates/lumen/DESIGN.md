# lumen — design direction

A dark marketing site for an AI SaaS product. The sample product is **Lampwright**, a (fictional) answer engine that reads a company's docs, tickets and threads and answers questions with every sentence traced to its source. Everything below is written so a member's AI can rename the product and keep the system intact.

## Motif: light that shows its source

AI answers are usually a black box. This site argues the opposite: *answers, with the lights on.* The motif grows straight out of that promise.

1. **The beam.** A single warm cone of light (a sodium-lamp amber, never purple or blue) is the only "special effect" on the site. It points at things: a cited passage, a step in the workflow, a call to action. Light always means "here is where this came from".
2. **The lux scale.** Each home-page section carries a small lux-meter label (`50 lx · Lamplight`, `400 lx · Office`, `100,000 lx · Direct sun`). The readings climb as you scroll, so the page is quietly read as a sunrise: it starts in the dark at the hero and ends in full sun at the final call to action, where the glow is strongest.
3. **Light studies.** All illustrations (blog covers, case-study art, the 404 room, the OG image) are generated SVG "light studies": apertures, slits, sweeps, horizons, lattices of lit windows and a lens gathering light into one point. No stock photos, no 3D blobs.

## Signature interaction: Trace beam

The hero is a working miniature of the product, not a screenshot.

- Type a question (or pick a suggestion). The answer streams in word by word.
- The moment a citation marker (`1`, `2`, `3`) is written, a beam swings across the console and lands on the exact passage in the source pane that backs that sentence. The passage warms from 30% to full brightness and keeps a low glow afterwards.
- When the answer is done, hovering or focusing any citation re-aims the beam; selecting a source card lights every sentence that used it.
- On first view it plays itself once (types the first sample question) so visitors see the idea before touching anything. With `prefers-reduced-motion` it renders instantly and only toggles highlights.
- Sample questions, answers and sources live in `src/content/demo/*.json`, so the demo can be rewritten for any product without touching code.

Supporting micro-interactions, all on the same theme: cards carry a pointer-following torch glow; the workflow rail is lit by a beam that travels with scroll (CSS scroll-driven animation, static fallback); buttons brighten like a lamp on hover; FAQ items open with a filament line; the pricing toggle rolls the numbers.

## Colour

Five working colours, warm throughout. Contrast ratios measured against `night`.

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `night` | `#0A0908` | page background | — |
| `soot` | `#12100E` | raised bands | — |
| `char` | `#1A1714` | cards, inputs | — |
| `line` | `#2B2621` | hairlines only | decorative |
| `paper` | `#F4EEE6` | primary text | 17.3 : 1 |
| `dim` | `#A69D92` | secondary text | 7.5 : 1 |
| `faint` | `#958B80` | meta, captions | 6.0 : 1 (≥ 4.9 on all surfaces) |
| `beam` | `#FFB55E` | the light: accent, links, focus | 11.4 : 1 |
| `filament` | `#FFE6C4` | hot core of glows, gradients only | — |

Button text on `beam` is `#1A1108` (10.7 : 1). No other hues are used.

## Type

- **Display — Bodoni Moda Variable** (optical-size axis, pinned at `--opsz-display: 22` in `global.css` rather than `auto`: from about 24 up, Firefox and WebKit drop the horizontal hairlines). Hairline contrast reads like lit filaments on a dark ground. Used only at 2rem and up, weight 400–500, slight negative tracking. Italic marks the "lit" words in headlines.
- **Text and UI — Instrument Sans Variable**, 400 / 500 / 600.
- **Readouts — JetBrains Mono Variable**, small caps-like labels: lux readings, versions, dates, citation numbers, code. Narrow, even-width figures keep readouts compact; its balanced vertical metrics centre digits in the citation badges (badges set `line-height: 1` so the glyph sits in the middle of the box).

All three are local `@fontsource-variable` packages, `font-display: swap`, display face preloaded.

The share image (`scripts/make-og.mjs` → `public/og.png`) uses the same faces, drawn as outlines with opentype.js from the static `@fontsource/bodoni-moda` and `@fontsource/jetbrains-mono` dev packages (opentype.js cannot read the variable woff2 files). Those static cuts sit at the default optical size, so the share-image headline has a little less hairline contrast than the hero on the page.

Fluid scale (rem): 0.8125 · 1 · 1.25 · 1.5625 · clamp(1.9→2.6) · clamp(2.4→3.9) · clamp(3→6.5) · hero clamp(3.2→9.5). Body line-height 1.6, display 0.95–1.05.

## Grid and space

- 12-column grid, content max width 1320px, gutters `clamp(1.25rem, 4vw, 3rem)`.
- Spacing steps from a 4px base: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 176. Section padding `clamp(5.5rem, 11vw, 11rem)`.
- Reading column for long text: 68ch.
- Checked from 320px to 2560px: the hero console stacks under 960px, the beam re-aims vertically on phones, and wide screens cap content while the light spreads to the edges.

## Motion rules

- One easing everywhere: `cubic-bezier(.2,.7,.1,1)`; durations 160ms (hover), 420ms (state), 900ms (beam travel).
- Reveal on scroll is an exposure change (dim to lit), never a fly-in.
- Everything respects `prefers-reduced-motion: reduce`: no auto-play, no beam travel, no scroll animation.
- Content never depends on JS to be visible; the reveal class is only applied once JS has run.

## Accessibility

Skip link, visible amber focus rings (2px + offset), semantic landmarks, native radios for the billing toggle, native `details` for FAQ, labelled inputs, the demo announces a summary to screen readers when an answer finishes instead of streaming every word.
