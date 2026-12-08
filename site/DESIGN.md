# Template Copy · developer copy — design direction

The GitHub Pages companion of templatecopy.com, at https://adsorgcn.github.io/templatecopy/.
templatecopy.com is where people choose a template; this site is where developers and their
agents set things up. So the pages read like a well-made reference: commands first, the
files behind them, and a clear way back to the originals on the main site.

## One sentence

The canary copy of a carbon form set: the agent's copy, torn off the top of the set, with
everything typed on the top sheet coming through on every command below.

## Motif: the canary copy

The library copies things, so the site is built from the way offices used to copy: a top
sheet, carbon paper and tinted duplicates. The main site is the white original; this site is
the canary duplicate that goes to the agent.

- **Canary strip.** Every page opens with a canary band that says *Developer copy* and sends
  readers to templatecopy.com. Its bottom edge is perforated (a row of carbon-coloured holes),
  the line where this copy tears from the set.
- **Carbon ground.** The page is a cool blue-black (`carbon`), the coated side of carbon
  paper. Four of the six templates live on cream, so nothing here is warm paper.
- **Used-carbon ghosts.** Behind the hero, faint mirrored lines of the real copy commands sit
  in the ground like impressions on a used carbon sheet. Decorative, `aria-hidden`, masked
  away from the text column on wide screens, 1.2 : 1 against the ground.
- **Impressions.** The headline, page titles, the closing band title and the footer wordmark
  each have an impression: the same words offset down-right in a dim blue-violet with a grain
  filter (`#carbon-grain`). On load the title lifts off its impression.
- **Form parts.** Section labels carry a small paper swatch: canary for what the agent does,
  pink for files and checks, white for the templates on file (the originals).
- **Form fields.** Small mono caps labels over hairline-ruled fields: the site-name box, the
  template picker, tables, the "On this page" index and the command lists.

## The interaction only this site has: the top sheet

A carbon set writes through: what you write on the top sheet appears on every copy under it.

1. The **Site name** field and the **Template** picker sit together on the top sheet (home
   hero, and the head of the CLI page). Type `pottery studio` once and every command on the
   page changes to `pottery-studio`, each with a short press (blur to sharp, 320 ms). Pick a
   template and the template name in every command follows.
2. Beside it in the hero is the **terminal transcript**: the exact lines the CLI prints after
   a copy. The template's title, kind, file count, folder and demo address follow the top
   sheet, and on each pick the lines re-type one after another (40 ms apart).
3. The choice is kept in session storage, so the CLI page and the other pages show the same
   commands until the tab is closed.
4. **Copy** buttons copy what is shown (prompts left out), turn into *Copied* for 1.8 s and
   announce it in a polite live region.
5. On reference pages, the **On this page** index marks the section being read.

Without JavaScript every command shows the defaults and stays selectable. With
`prefers-reduced-motion: reduce` nothing presses, lifts or re-types.

## Colour

| Token | Value | Use | Contrast on `carbon` |
| --- | --- | --- | --- |
| `carbon` | `#0F0F16` | page ground | — |
| `carbon-1` | `#16161F` | slips, bands, fields | — |
| `carbon-2` | `#1D1D28` | buttons, inline code, footer wordmark | — |
| `line` / `line-2` | `#2A2A37` / `#3B3B4B` | hairlines, perforations | decorative |
| `line-3` | `#6E6C83` | input and button borders | 3.8 : 1 |
| `sheen` | `#22223F` | used-carbon ghosts | 1.2 : 1, decorative |
| `sheet` | `#EFEDF4` | text | 16.4 : 1 |
| `dim` | `#ADAABD` | secondary text | 8.4 : 1 |
| `faint` | `#918EA3` | labels, meta | 6.0 : 1 |
| `canary` | `#F1E4A0` | the one accent: the strip, primary buttons, typed values, focus ring | 14.9 : 1 |
| `pink` | `#EFB9C4` | file-part swatch, check marks | 11.3 : 1 |

Text on the canary strip is `carbon` (14.9 : 1) and `#4A4636` for the secondary line.

## Type

- **Bricolage Grotesque Variable** for words: display sizes at width 84 %, weight 660–700,
  tight tracking; body at 400 with automatic optical sizing.
- **Sometype Mono Variable** for anything typed: commands, transcript, file names, labels.
- Neither face is used by any of the six templates. Both are local (`@fontsource`), the
  display file is preloaded. The share image uses the static cuts, outlined by opentype.js.

## Layout

- Content width max 100 rem, side margins `clamp(1.25rem, 4.2vw, 4.5rem)`.
- Home: headline across the width, then the top sheet beside the transcript (5 : 6, 5 : 7
  from 80 rem); agent slips in two columns, the install block and the terminal slip side by
  side (7 : 5) on wide screens; the run log as a four-column ledger; the library one line
  per template with one small screenshot; three reference cards.
- Reference pages: title block, then a sticky "On this page" index beside a 50 rem text
  column from 64 rem; on narrower screens the index sits above the text.
- Every page ends with the closing band back to templatecopy.com, then the footer.
- Checked in headless Chrome at 320, 390 and 1440 px: no horizontal scroll.

## Images

One small desktop screenshot per template (640 and 960 px, AVIF with WebP fallback), taken by
`npm run shots` from each template's built `dist`. The template's ground colour sits behind
it while it loads. Larger sizes left in `public/shots` are dropped from `dist` after the build.

## Motion

- Titles lift off their impressions once (0.9 s).
- Commands press in on change (0.32 s); the transcript re-types on a new template.
- Library rows, slips and reference cards rise into place as they scroll in (CSS
  scroll-driven animation; browsers without it show them still).
- Hover: thumbnails lift and tilt slightly, arrows nudge, reference cards lift.
- `prefers-reduced-motion: reduce` turns all of it off.

## Accessibility

Skip link, landmarks, one `h1` per page, 2 px canary focus ring, the template picker is a
radio group with roving tabindex and arrow, Home and End keys, copy results go to a polite
live region, scrollable code and tables are focusable regions, every external link opens in a
new window and says so to screen readers.
