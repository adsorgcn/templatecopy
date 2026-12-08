# Quill — design direction

Quill is a template for a reader-supported publication: essays, a weekly letter,
a podcast and a paid membership. The demo publication is a fictional Sunday
review called **Lampblack**.

## One sentence

A printed folio on screen: warm paper, blue-black ink, and an editor's
vermilion pencil working in the margins.

## Motif — ink and marginalia

Everything grows from what happens to a page when somebody really reads it.

- **The margin is a working space.** Pages are laid out as folios with a
  margin column. Section labels (`§ 01 — The lead`) live there on index pages;
  on articles the right margin carries the author's notes and the reader's own
  pencil marks, the left margin carries the contents ruler.
- **The editor's pencil.** Vermilion is used the way a proofreader uses it: to
  circle, underline, insert (‸), keep (stet) and point. Those marks are drawn as
  hand-ruled SVG strokes that ink themselves in when they enter the viewport.
- **Two-ink plates instead of photos.** Every essay gets a cover plate printed
  in two inks (ink + vermilion) on paper, generated from the essay's slug:
  `rings`, `hatch`, `tide`, `drops`, `leaves`, `glyph`. The vermilion layer is
  printed slightly out of register and slides further on hover, like a riso
  print that never quite lines up.
- **Bookplates instead of headshots.** Authors are shown as ex-libris plates:
  an oval frame, an engraved field and their initials.
- **Hairlines and folio numbers.** Thin rules, numbered sections, leader dots in
  the contents — the furniture of a printed magazine.

## Signature interaction — the reader's pencil

Select any passage in an essay and a small pencil toolbar appears:
**Underline** or **Underline + note**. The passage is underlined in vermilion,
the note is written into the right margin beside it, and both are kept in the
reader's browser (localStorage, nothing leaves the device). The margin ruler
counts your marks, and `/commonplace/` gathers every passage you have marked
across the site into a personal commonplace book you can copy out as Markdown.

It sits on top of the author's own margin notes: ordinary Markdown footnotes
(`[^1]`) are moved into the margin at build time, so writers get Tufte-style
sidenotes without learning any new syntax. On phones, both kinds of note fold
away behind their reference number and open in place.

## Colour (five values, one accent)

| Token | Value | Use |
| --- | --- | --- |
| `paper` | `#F5EFE4` | page background |
| `paper-deep` | `#EBE3D4` | plates, panels, inputs |
| `ink` | `#1C1B20` | text, dark panels (14.9 : 1 on paper) |
| `ink-soft` | `#5C564C` | secondary text (6.3 : 1 on paper) |
| `rule` | `#D9CFBE` | hairlines only, never text |
| `vermilion` | `#B8321A` | the pencil: links, marks, buttons (5.2 : 1 on paper) |
| `vermilion-bright` | `#D9442A` | large plate shapes only |
| `vermilion-night` | `#F0704E` | accent text on ink panels (5.8 : 1) |

## Type

- **Display and text — Newsreader** (variable: optical size 6–72, weight
  200–800). One newspaper family does both jobs. Headlines (`h1`, `.headline`),
  the nameplate and the footer wordmark are pinned to optical size 72
  (`--opsz-display` in `global.css`): sharp hairlines, tight fit, weight
  340–600, tight tracking. The nameplate is set at weight 560 and sized so
  "Lampblack." fills the frame; the p's descender prints through the double rule.
  Smaller headings and body follow font size (`font-optical-sizing: auto`).
  Body at 19–20 px, line-height 1.62, measure 64 ch. Its italic is the voice of
  marginalia and decks.
- **Furniture — Schibsted Grotesk** (variable, weight 400–900). Labels,
  navigation, metadata: 12–13 px, uppercase, +0.09 em tracking. Labels use
  proportional figures (Schibsted's tabular set also widens `. , :`); tabular
  figures are kept for pure number columns — row numbers, timestamps, counts.
- Both are self-hosted through Astro's font pipeline (local files from
  `@fontsource-variable/*`), `font-display: swap`, metric-matched fallbacks
  (Times New Roman / Arial) and a preload for both normal faces, so neither the
  nameplate nor the navigation jumps on first paint.
- The share image (`npm run og`) draws its text as outlines from the static
  `@fontsource/newsreader` and `@fontsource/schibsted-grotesk` files
  (dev dependencies, read with opentype.js 1.3.4), so it matches the site.

Fluid scale (ratio ≈ 1.25 on phones, ≈ 1.333 on desktop):
`xs 0.78rem · sm 0.9rem · base 1.06→1.25rem · md 1.25→1.6rem · lg 1.6→2.4rem ·
xl 2.1→3.8rem · 2xl 2.6→6rem · 3xl 3.2→11rem (podcast show title)`. The nameplate
sizes itself from the name's length: `min(18rem, 151vw / characters)`.

## Grid and space

- Page frame: max 1680 px, side padding `clamp(1.25rem, 4vw, 4rem)`.
- Index pages: 12 columns. A folio section is `3 / 9` — margin label + content.
- Article (≥ 1200 px): `[ruler 1fr ≤ 15rem] [text ≤ 40rem] [margin 1fr ≤ 17rem]`
  with 3 rem gutters. Below 1200 px the text runs full width, notes fold, the
  ruler becomes a progress hairline and a contents disclosure.
- Spacing scale on a 4 px base: 0.25 · 0.5 · 0.75 · 1 · 1.5 · 2 · 3 · 4 · 6 · 8 · 12 rem.
  Section rhythm `clamp(4rem, 10vw, 9rem)`.

## Motion

Quiet and printerly. Pencil strokes draw in once (700 ms, ease-out); sections
rise 12 px and fade in once; plates slip out of register on hover; reading
progress fills the ruler like ink running down a line; page-to-page navigation
cross-fades and the cover plate travels from the card into the article (native
view transitions, no router script). Everything is switched off under
`prefers-reduced-motion: reduce`.

## Micro-interactions

- Links: hairline underline that turns vermilion and thickens.
- Buttons: ink fill wipes in from the left.
- Contents rows: leader dots run out to the reading time; the row number
  turns vermilion.
- Topic tiles: the proofreader's mark draws itself on hover/focus.
- Margin notes: hovering a note number lights the note and its reference.
- Membership: monthly / yearly switch re-prices every plan in place.

## Accessibility

Skip link, one `h1` per page, landmarks, visible 2 px vermilion focus rings
with offset, keyboard-operable menu (Esc closes, focus returns), notes and
pencil toolbar are real buttons with labels, reduced-motion respected, body
contrast ≥ 4.5 : 1 everywhere.
