# Cohort — design direction

The demo brand is **Fernstep**, a school that runs small, live, four-to-six-week cohort courses in the practical skills behind a one-person business. Every name, number and date is invented and meant to be replaced.

## What the site has to do

A cohort school sells three things at once: a result, a schedule and company. A visitor needs to answer four questions quickly: *what will I be able to do*, *when does it start*, *how much of my week will it take*, and *who is walking with me*. The design is built around those questions, especially the third one, which most course sites skip.

## Motif: the trail map

Learning in a cohort is a walk with a group: there is a trailhead, a route, camps along the way and a summit on a known date. The whole visual language comes from printed walking maps.

- **Elevation profile.** Every course is drawn as an elevation profile generated from its own curriculum: each chapter is a leg whose length is its share of lesson time, waypoints mark chapter boundaries, a coral flag marks the finish. No two courses have the same line, and the line updates itself when someone edits the chapters.
- **Contour lines.** Teacher portraits, blog covers and the hero map are topographic contour fields generated from a seed (the slug), so new teachers and posts get their own "terrain" automatically.
- **Dashed route.** A dashed coral line is the footpath, the thing you follow. Solid forest lines are terrain and structure.
- **Blazes.** The small painted rectangles that mark trees on a footpath become the section markers, bullets and active-link indicators.
- **Map furniture.** Grid ticks, a legend, waypoint numbers (01, 02 …) and grade glyphs (one, two or three peaks for beginner, intermediate, advanced).

## Signature interaction: the pace planner

On every course page (and on the home page for the flagship course) a slider asks *how many hours a week do you actually have?* As you drag it:

- the course profile is re-segmented into weekly camps (tent markers placed along the line where each week's hours run out),
- the summary rewrites itself: whether you keep pace with the cohort, how much slack you have, or how many weeks after demo day you would finish,
- the finish date is calculated from the next cohort's start date,
- alternating bands behind the line mark each week, and a week-by-week list shows which chapters each week covers; when you fall behind, a dashed coral "Demo day" line shows where the cohort ends and later camps fade.

It is a native `<input type="range">` with a live `<output>`; without JavaScript the page shows the recommended pace, rendered at build time by the same function (`src/lib/pace.ts`).

A second, smaller coupling: on a course page, hovering or focusing a chapter in the curriculum lights up that leg of the route profile.

## Palette

Five colours, nothing else. Coral is never used as text on paper.

| Token | Value | Use |
| --- | --- | --- |
| `paper` | `#F2ECDF` | page ground (map paper) |
| `paper-deep` | `#E7DECB` | bands, hover states, cards |
| `forest` | `#1D3A2E` | ink, primary buttons, dark bands (10.5:1 on paper) |
| `moss` | `#4A5F52` | secondary text (5.85:1 on paper, 5.15:1 on paper-deep) |
| `coral` | `#F07F61` | route, blazes, markers; text on forest or forest text on coral (4.66:1) |
| `mist` | `#AFC0B0` | secondary text on forest (6.48:1) |

Hairlines are forest at 16 % opacity.

## Type

- **Young Serif** (display, one weight): a sturdy old-style serif with ball terminals, like routed lettering on a trail sign. Headlines, big numbers, quotes.
- **Hanken Grotesk Variable** (text and UI, 400–700): a clean grotesk for body, labels and tables. Labels are 12 px, 600, uppercase, 0.12 em tracking, tabular figures.

Scale (fluid, `clamp`): display 3.25 → 8.5 rem, h1 2.75 → 5.5 rem, h2 2 → 3.5 rem, h3 1.375 → 1.75 rem, lead 1.1875 → 1.375 rem, body 1.0625 rem / 1.6, small 0.9375 rem, label 0.75 rem.

Both fonts are local (`@fontsource`), `font-display: swap`, and the body font is preloaded.

## Grid and spacing

- 12 columns, gutter `clamp(1rem, 2vw, 2rem)`, content width max 86 rem, side padding `clamp(1.25rem, 5vw, 4rem)`.
- Spacing steps of 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- Section rhythm `clamp(4.5rem, 10vw, 10rem)`.
- From 1920 px wide the root size steps up so the layout keeps its proportions on large screens; from 320 px everything collapses to one column without horizontal scroll.

## Motion

- Route lines draw themselves once when they enter the viewport (stroke-dashoffset, 1.2 s, ease-out).
- Hover on a course card redraws its profile; buttons move their arrow along a short dashed track.
- The "you are here" marker pulses slowly.
- `prefers-reduced-motion: reduce` turns all of it off; nothing depends on motion to make sense.

## Accessibility

Skip link, visible focus ring (2 px forest outline with a coral halo), keyboard-operable menu (Escape closes, focus returns), native `<details>` for the curriculum and FAQ, `aria-current` on navigation, every SVG either decorative (`aria-hidden`) or labelled with `role="img"`.

## Responsive notes

- The home headline is sized with container query units so "Skills are climbed," always holds one line on desktop and wraps naturally on phones.
- Wide route profiles (course page, pace planner) keep a minimum width of 38 rem on phones and scroll sideways with a "Swipe along the route" hint, instead of shrinking into an unreadable sliver.
- Every generated drawing uses integer coordinates and compact relative path commands to keep the HTML light.
