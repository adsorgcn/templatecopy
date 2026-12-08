# Manual — design direction

A documentation and knowledge-base template. The demo product is **Halftick**, a fictional
API that runs scheduled HTTP jobs; every page, endpoint and incident is invented and meant
to be replaced.

## One sentence

An engineering standard you can click: graphite neutrals, one cobalt line, and an exact
address on every section, paragraph and endpoint.

## Motif — "every line has an address"

Printed manuals and technical standards are navigated by numbers, not by scrolling:
§2.3, ¶4, Appendix A. The template takes that literally.

- **Addresses.** Doc groups are chapters (1–4), docs are sections (2.3), headings are
  numbered (2.3.1) in a hanging gutter, paragraphs carry a mark (2.3.1¶2). API endpoints
  form Appendix A (A.1–A.9). The home page is chapter 0, the front matter.
  Addresses are computed from collection order, never typed by hand, so they stay correct
  when content moves.
- **The scale.** Thin graduated rules (minor tick every 8 px, major every 64 px) sit under
  the header and between major blocks. On doc pages the header scale fills with cobalt as
  you read (CSS scroll-driven animation, no JS; browsers without support just show the
  scale).
- **Registration marks.** Selected or cited things get four small corner brackets instead
  of a coloured box, the way a print shop marks a crop.
- **Cobalt means "position".** The accent is used only for where you are: the current
  page, the current heading, the cited paragraph, links, focus. Everything else is
  graphite.

## Signature interaction — "cite any line"

On doc pages, pointing at any paragraph, list, table, callout or code block slides a small
address tab along the left gutter, like the slider on a caliper, reading for example
`2.3.1¶2`. Clicking the tab copies a link to exactly that block and puts the address in the
URL. Opening such a link marks the block with cobalt registration brackets. Headings carry
the same addresses as real links, so keyboard and touch users can cite sections too.

Supporting pieces that grow from the same idea:

- **Home scale.** The hero is the whole manual drawn as one ruler: every doc and endpoint
  is a graduation, chapters are labelled spans, hovering or focusing a tick shows its
  title in an instrument-style readout. It is generated from the collections.
- **Jump by address.** In the Ctrl+K / Cmd+K search, typing `2.3`, `2.3.4`, `2.3.1¶2`
  (or `2.3.1p2`) or `A.4` jumps straight to that section, heading or paragraph.
- **Status as a scale.** The status page draws 90 days per system as graduations:
  graphite for quiet days, signal for incidents, hatched for maintenance.
- **Index A–Z.** A back-of-book index built from each page's `keywords`, with dot leaders
  to addresses.

## Colour

Two neutrals families, one accent, one signal. Contrast checked against the surface each
token sits on (WCAG 2.2, normal text needs 4.5:1).

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| paper | `#F3F3F1` | `#0D0E10` | page ground |
| sheet | `#FFFFFF` | `#15171A` | raised surfaces, code |
| ink | `#121316` | `#ECEDEF` | text, primary marks |
| ink-2 | `#474A52` | `#AEB2BA` | secondary text |
| ink-3 | `#62666F` | `#8E929B` | meta, labels (≥ 4.5:1 on paper and sheet) |
| rule | `#DADBDE` | `#25272C` | hairlines |
| rule-2 | `#B9BCC2` | `#3A3D44` | graduations, input borders |
| cobalt | `#1B45CF` | `#86A2FF` | position, links, focus |
| cobalt-wash | `#E6ECFD` | `#18203D` | cited block, selection |
| signal | `#B23F0B` | `#FF9159` | warnings, DELETE, incidents |

No gradients, no shadows beyond a 1 px hairline and one soft elevation on the search
dialog.

## Type

- **IBM Plex Sans Variable** (weight 100–700, width 75–100) for text and headings. Display
  lines run condensed: the hero and closing call use width 80 at weight 620 with -0.034em
  tracking and 0.98 line height (Plex has tall ascenders, so tighter than that makes lines
  touch); page titles use width 88, doc and endpoint titles width 92. Body uses width 100.
- **IBM Plex Mono** (static 400 · 500 · 600, latin subset) for every address, label, method
  badge and code. Labels are 500 weight, uppercase, 0.06em tracking. Code blocks are 13 px
  on a 1.75 line height; inline code is 0.875em of the text around it, which matches the
  x-height of Plex Sans. Plex Mono has one width, so nothing on the mono side uses
  `font-stretch`.
- Method badges in the sidebar have a fixed width (4.5em, wide enough for PATCH) so the
  endpoint titles after them line up in one column. Addresses sit in fixed-width columns
  with tabular numbers.
- The sans comes from `@fontsource-variable/ibm-plex-sans`, the mono from
  `@fontsource/ibm-plex-mono`, bundled through Astro's font API with metric-matched
  fallbacks and a preload for the text face. Nothing loads from a third party.
- The share image (`npm run og`) uses the same faces: `scripts/make-og.mjs` reads the
  static `.woff` files of `@fontsource/ibm-plex-sans` (dev dependency) and
  `@fontsource/ibm-plex-mono` with opentype.js 1.3.4 and turns every word in
  `scripts/og.svg` into outlines before sharp renders it.

Scale (px): 11 · 13 · 14 · 16 · 19 · 24 · 32 · 44 · clamp(56–112). Body 16/1.7, measure
about 68 characters.

## Grid and spacing

- 4 px base unit; spacing steps 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128.
- Shell max width 1520 px. Docs: 272 px contents · fluid article (max 46 rem plus a 72 px
  address gutter) · 232 px rail. API pages swap the rail for a 460 px sticky code column.
- Breakpoints: below 768 px the gutter folds away and addresses sit inline; below 1024 px
  the contents become a drawer; below 1280 px the rail folds into a disclosure at the top
  of the article. Checked in headless Chrome at 375, 1024, 1440 and 2560 px in both
  themes; above 1520 px the shell centres while the header scale runs full bleed.

## Motion

- Hero graduations rise once on load (staggered, 520 ms total).
- The citation tab glides between blocks (160 ms, ease-out).
- Search dialog fades and lifts 6 px (140 ms).
- Cards draw their registration corners outward on hover (120 ms).
- `prefers-reduced-motion: reduce` removes every transition and the scroll-driven fill.

## Accessibility notes

Skip link, landmark elements, one `h1` per page, visible 2 px cobalt focus ring with
offset, `aria-current` on navigation, keyboard-operable drawer and dialog (Esc closes,
focus returns), live region for "copied" messages, theme set before first paint so the
page never flashes.
