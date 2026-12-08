# Radar — design direction

Demo brand: **Sweepline**, an independent AI tools directory. "AI tools, tested and plotted."

## The motif: the scope

A directory is a map of a crowded field. Sweepline draws that map literally, as a radar scope.

- **Bearing = category.** The eight categories are eight 45° sectors, numbered clockwise from north
  (000°, 045°, 090° …). A category's `order` field decides its sector.
- **Range = pricing.** Four rings from the centre outwards: Free, Freemium, Trial, Paid.
- **Blip = tool.** Its size follows the signal score. Its exact bearing inside the sector comes from
  a hash of the slug, so it never moves between builds. Sponsored tools are drawn as hollow squares,
  so the disclosure is visible on the scope itself, not only in small print.
- **Signal = score.** The editors' rating (0–100) is shown as five reception bars, never as stars.

The same geometry repeats everywhere at small sizes:

- Category chips carry a wedge glyph pointing at the sector's bearing.
- Pricing chips carry a ring glyph: the scope's rim drawn thin, the tool's own ring drawn heavy (small ring = free, full ring = paid).
- Section headers on the home page are numbered as bearings (000° → 315°). A small dial next to each
  label turns to its bearing as the section scrolls into view (CSS scroll-driven animation, no JS).
- Cards "lock on" when hovered: four corner brackets close in around them like a target box.
- Every tool page has a coordinate readout: `BRG 103° · RNG 3 PAID`.

## The interaction only this template has

**The scope is a live instrument and a filter control.**

1. Home page: a sweep line turns once every 9 seconds. As it passes a blip, that blip flares and
   then fades like phosphor. Hover, tap or tab onto a blip and the readout in the corner shows the
   tool's name, bearing, range, signal and one line about it. The scope is a single tab stop; arrow
   keys move between blips in bearing order, Enter opens the tool.
2. Directory page (`/tools/`): the same scope sits beside the results and *is* the filter. Click a
   sector to toggle that category, click a ring label to toggle that price band. Every search
   keystroke and filter change dims the blips that dropped out and makes the survivors ping once.
   The checkbox filters and the scope stay in sync, and the state is written to the URL so a
   filtered view can be shared.
3. With `prefers-reduced-motion: reduce` the sweep stands still, nothing flares, and all blips are
   shown at full strength. Everything still works.

## Colour

Three colours. Nothing else is introduced except transparency of these three.

| Token | Value | Use |
| --- | --- | --- |
| `paper` | `#F1EFE8` | Page ground (with a faint grain) |
| `paper-deep` | `#E6E3D8` | Hover and panel fills |
| `ink` | `#11130F` | Text, rules, the scope disc |
| `ink-soft` | `#4B4D46` | Secondary text (7.45:1 on paper) |
| `signal` | `#D0FF2E` | Phosphor: blips, the sweep, highlighter marks, primary buttons (with ink text, 16:1) |

Rules: signal is never used as text on paper (1:1). It appears as a fill behind ink text, or as
light on the ink scope. Sponsored items are marked with a 45° ink hatch, not with another colour.

## Type

- **Archivo Variable** (wdth 62–125, wght 100–900), loaded locally with the width axis.
  Display set at `font-stretch: 125%`, weight 800, tight leading (0.92) and slight negative tracking:
  wide, heavy, instrument-panel letterforms. Body at normal width, weight 400, 1.0625rem / 1.6.
- **Martian Mono Variable** for every readout: bearings, prices, dates, counts, labels. Uppercase,
  +0.04em tracking, 0.72–0.82rem.

Scale (fluid, `clamp()`): 0.75 · 0.875 · 1.0625 · 1.25 · 1.6 · 2–3 · 2.6–5.2 · 3.2–8.5 rem.

## Grid and space

- 12-column grid, gutter `clamp(1rem, 2vw, 2rem)`, side margin `clamp(1.25rem, 4vw, 4rem)`,
  max width 1440px (1600px from 1920px wide screens up).
- Spacing follows a 4px base. Section rhythm: `clamp(3.75rem, 7vw, 7.5rem)` above every section. Rules inside a `.wrap` stop at the content edge (`.ruled`), never at the window edge.
- Rows (tools, lists) size themselves with container queries: one line when the list is wide, two or three lines when it is narrow.
- Hairline rules (ink at 14%) separate rows; a 2px ink rule opens each major section.

## Motion

- The sweep (9s per turn) and blip afterglow (2.4s decay) only run while the scope is on screen and
  the tab is visible.
- Hover: blip pings (420ms), corner brackets lock on (220ms, ease-out), buttons nudge their arrow 3px.
- Page-to-page: cross-document view transitions (a 180ms fade) where the browser supports them.
- Everything above is disabled under `prefers-reduced-motion`.

## Accessibility notes

- Skip link, visible 2px focus ring (ink outline + signal halo), semantic landmarks.
- `/` focuses search from anywhere (unless you are typing in a field).
- The scope has a text equivalent: every blip is a real link with a full label, and the directory
  list below holds the same information.
