# roster — design direction

A nocturnal editorial job board and remote hiring marketplace. The sample publication is **Dayshift** (*"Roles with a real salary and four hours of overlap"*), a fictional curated board for remote and hybrid engineering, design, product, and data teams where every role discloses a narrow, verified base salary range and daily synchronous UTC working hours. Everything below is documented so a site owner's AI can rebrand the board for any vertical while preserving the visual and interactive grammar.

## Motif: calm nocturnal departure board & pay-band horizon

Most job boards drown candidates in bordered white boxes, eight rounded pill badges per card, and vague "competitive pay" promises. **roster** borrows from two quieter traditions: calm editorial dark directories and precision rail/aviation timetable telemetry.

1. **Hairline departure rows, never pill clutter.** Listings sit in clean 12-column rows separated by 1px `#28303B` hairlines. Metadata reads like a timetable line (`Engineering · Staff · Northbeam Rail · Remote UTC-8 to UTC+1`), paired with a single `8×8px` geometric square indicating discipline.
2. **Every row carries two live instruments.** Instead of decorative tags, the middle column plots a 24-hour synchronous overlap strip (`00:00–24:00` in the visitor's local time) and the right column plots the role's verified base pay band along a unified `$90k–$240k` horizon gauge.
3. **Transparent commercial signals.** Paid top berths carry a subtle diagonal amber hatch beside a plain monospace `Pinned` label rather than loud glowing borders. Optional sponsor banners and AdSense slots emit zero markup until configured.

## Signature interaction: Salary Floor & UTC Timezone Overlap Horizon

Both the home page hero (`/`) and the full board (`/jobs/`) feature a playable **Horizon Instrument** built on native `<input type="range">` controls:

- **Control 1 — Your minimum salary ask (`$90k` to `$240k`, `$5k` steps):** Moves a crisp white cursor tick across every job row's pay-band gauge simultaneously and recalculates exact headroom (`Clears ask · +$45k floor`, `In band · +$15k headroom`, or `Above band · -$10k`).
- **Control 2 — Your UTC timezone (`UTC-8` to `UTC+10`, plus regional presets):** Converts every hiring team's core UTC window into the visitor's local `09:00–17:00` workday, illuminating exact shared synchronous hours in warm amber (`6h overlap · 09:00–15:00 your time`) and dimming roles where the visitor falls outside accepted UTC bounds or below the role's minimum overlap floor.
- **URL-synced & shareable:** On `/jobs/`, search queries (`/` shortcut), discipline tabs, work arrangement, salary ask, UTC offset, and strict hiding sync cleanly to `?q=&field=&mode=&min=&tz=&strict=1` via `history.replaceState`.
- **Two bonus instruments:** Individual role pages (`/jobs/[slug]/`) include a dedicated 24-hour workday alignment clock, `/salaries/` includes an interactive P25–P90 percentile standing calibrator, and `/post-a-job/` includes a live departure-row previewer that checks the employer's pay-band spread (`≤ 25%`) as they type.

## Colour & measured WCAG contrast

Cool nocturnal tarmac surfaces paired with high-contrast chalk type and a single warm sodium-amber signal. Contrast ratios are measured against `tarmac` (`#0D1014`) and `berth` (`#1E242C`).

| Token | Hex | Role | Contrast vs `tarmac` | Contrast vs `berth` |
| --- | --- | --- | --- | --- |
| `tarmac` | `#0D1014` | Page ground | — | — |
| `bay` | `#161A20` | Raised instrument bays & row hover | — | — |
| `berth` | `#1E242C` | Inputs, company mark tiles, active tabs | — | — |
| `line` | `#28303B` | Structural 1px hairlines | decorative | decorative |
| `track` | `#5C6B82` | Range slider track & active borders | 3.65 : 1 | 3.04 : 1 |
| `chalk` | `#F1F3F6` | Primary text & headings | 17.15 : 1 | 14.06 : 1 |
| `mist` | `#99A2B0` | Secondary body & metadata | 7.40 : 1 | 6.06 : 1 |
| `slate` | `#8A95A5` | Telemetry labels & timestamps | 6.29 : 1 | 5.15 : 1 |
| `amber` | `#F0B44C` | Primary signal, active overlap, links, focus | 10.29 : 1 | 8.44 : 1 |
| `on-amber` | `#141008` | Button ink on `#F0B44C` amber | 10.24 : 1 (on `amber`) | — |

Four discipline hues (`eng: #5EB8FF`, `des: #F08C6C`, `prd: #7CE0A3`, `dat: #D99BFF`) are restricted strictly to `8×8px` geometric square markers beside plain text labels—never used as pill backgrounds, coloured card borders, or body text.

## Typography

- **Headings & Editorial UI — Manrope Variable** (`@fontsource-variable/manrope`), weights 400 / 500 / 600, tight negative tracking (`-0.024em`) on headings for calm authority.
- **Telemetry & Figures — JetBrains Mono Variable** (`@fontsource-variable/jetbrains-mono`), `font-variant-numeric: tabular-nums`, used for salary bands, UTC spans, role codes (`DS-101`), posting dates, and percentile tables so figures align vertically down the board.

Both variable faces are bundled locally and preloaded in `src/layouts/Base.astro` (` zero` third-party font requests). `scripts/make-og.mjs` converts text directly into SVG `<path>` outlines using `opentype.js` and static `@fontsource/manrope` + `@fontsource/jetbrains-mono` `.woff` files, rendering `public/og.png` identically on any build host.

## Grid, responsive behaviour & motion

- **12-column grid**, max container `82rem` (`1312px`), fluid gutters `clamp(1rem, 3.6vw, 2.75rem)`.
- **4 + 8 editorial splits** anchor content sections on `/`, `/about/`, `/blog/[slug]/`, and `/[legal]/`; departure rows use a `5 + 4 + 3` desktop column rhythm that stacks cleanly into a single scannable column below `1024px` down to `320px` viewports without horizontal page overflow.
- **Restrained motion:** `160ms cubic-bezier(0.2, 0.75, 0.15, 1)` on hover and slider states. `prefers-reduced-motion: reduce` collapses all transitions and smooth scrolling immediately.

## Accessibility

- Semantic landmarks (`<header>`, `<nav>`, `<main id="main" tabindex="-1">`, `<search>`, `<aside>`, `<footer>`) and a visible amber skip link.
- Every page renders exactly one `<h1>` with sequential `<h2>` / `<h3>` hierarchy.
- Native `<input type="range">` controls preserve full keyboard arrow/page-key scrubbing, paired with explicit `<label for>`, `<output>`, updated `aria-valuetext`, separate WebKit/Firefox track pseudo-elements, and a debounced `aria-live="polite"` match-count announcer.
- `/salaries/` uses a keyboard-scrollable `role="region"` table wrapper with `<caption>`, `<th scope="col">`, and `<th scope="row">`.
