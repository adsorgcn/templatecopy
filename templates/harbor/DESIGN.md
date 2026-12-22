# Harbor — Design Direction

Harbor is an Astro static website template for an independent boutique hotel, coastal guesthouse,
modular cabin retreat and commission-free direct stay desk. The fictional demo house is
**Tidehouse** (*"Seven rooms on the headland, open all four seasons"*), a restored 1894 stone
harbour watch house, wood-fired cedar jetty sauna and sixteen-seat evening supper table set at
`57°28′14″N · 02°11′08″W`.

Every visual decision comes from quiet northern coastal architecture: lime-washed chalk walls,
seasoned larch, dark Atlantic slate, measured CAD floorplans and a continuous vertical survey datum.

---

## Visual Motif: The Vertical Rail Hairline & Hollow Copper Ring

Inspired by Nordic hospitality monographs and architectural journals:

1. **Continuous 4-Column Architectural Rail (`4 + 8` Grid):** Every major section, along with the
   sticky header and colophon footer, divides a 12-column shell into a 4-column left datum rail
   (`lg:col-span-4`) and an 8-column right editorial stage (`lg:col-span-8`), separated by an
   unbroken `1px` vertical hairline (`--color-rail`).
2. **Hollow Copper Lantern Ring (`.rail-ring`):** At every section title, an `11px` hollow copper
   ring (`2px solid #984420` on `--color-chalk`, or `#E09166` on the dark evening slate band) hangs
   directly on that vertical rail hairline—like a brass survey ring or mooring eye along a pier.
3. **Architectural SVG Line Drawings (`HeadlandPlan.astro`, `RoomPlan.astro`, `JournalIllustration.astro`):**
   Zero stock photography and zero external image requests. All six rooms are drawn as dimensioned
   architectural floorplans showing masonry/timber walls, door swings, directional bay windows,
   beds, cast-iron stoves, soaking tubs, compass North roses and metric dimensions (`m` and `m²`).

---

## Signature Interaction: Four-Season Daylight Dial & Headland Floorplan Picker

Present in both the home hero (`/`) and the rooms directory (`/rooms/`), driven directly from
`src/content/rooms/*.md` and `site.seasons` in `src/site.config.ts`:

- **Four-Season Daylight Dial:** Visitors switch between `Spring Mist · Apr–May` (`15h 10m` light),
  `High Summer · Jun–Aug` (`18h 40m` light), `Autumn Gale · Sep–Nov` (`11h 55m` light) and
  `Winter Sauna · Dec–Mar` (`07h 20m` light), and step stay length from `1` to `7` nights.
- **Responsive Coastal Atmosphere & Sun Azimuth Arc:** The SVG headland chart shifts its seasonal
  sky wash, Skerry Sound water tone, dashed solar azimuth trajectory and winter cedar-sauna stove
  glow.
- **Interactive Architectural Footprints & Commission-Free Rate Ledger:** Clicking or tabbing onto
  any of the six room/cabin footprints on the headland map (or using the synchronized quick-room
  strip) highlights its directional bay windows in copper, swaps in that room's dimensioned SVG
  floorplan snippet, updates its seasonal nightly rate, computes **Direct Stay Total vs 18%
  Third-Party Portal Price** (including the private wood-fired sauna hour and morning larder
  breakfast), and updates `"Reserve direct →"` to `/book/?room=<slug>&season=<season>&nights=<n>`.

---

## Palette & Measured WCAG 2.1 Contrast Ratios

Colors stay quiet and mineral so architectural drawings and seasonal light shifts carry the page.

| Token | Value | Role & Measured Contrast |
| --- | --- | --- |
| `--color-chalk` | `#FAF9F5` | Primary page ground (sea-salt limewash chalk) |
| `--color-sand` | `#EFECE3` | Driftwood panels, drafting mat, form summaries |
| `--color-shell` | `#E3DECF` | Weathered shell accents, slipway fills, active hovers |
| `--color-slate` | `#162026` | Primary Atlantic slate ink & evening band (**15.71:1** on chalk, **14.01:1** on sand, **12.31:1** on shell — WCAG AAA) |
| `--color-pebble` | `#505C64` | Secondary prose & metadata (**6.52:1** on chalk, **5.82:1** on sand, **5.11:1** on shell — WCAG AA) |
| `--color-beacon` | `#984420` | Copper-lantern accent, buttons, rail rings & links (**6.26:1** on chalk, **5.59:1** on sand; `#FAF9F5` button text is **6.26:1** — WCAG AA) |
| `--color-lantern` | `#E09166` | Warm copper glow on dark `#162026` slate bands (**6.63:1** — WCAG AA) |
| `--color-mist` | `#C5CDD1` | Secondary prose on dark `#162026` slate bands (**10.27:1** — WCAG AAA) |
| `--color-rail` | `rgba(22, 32, 38, 0.14)` | Continuous vertical & horizontal architectural hairlines |

---

## Typography

All typefaces load locally from `@fontsource-variable/*` with metric-adjusted `@font-face`
fallbacks to prevent layout shift (`CLS = 0`):

- **Cormorant Garamond Variable** (`--font-serif`, `@fontsource-variable/cormorant-garamond`):
  Airy literary serif (`weight 450–520`) for `H1`–`H3`, room names and logbook quotes, paired with
  copper-lantern italic phrases (`em`, `weight 420`).
- **Plus Jakarta Sans Variable** (`--font-sans`, `@fontsource-variable/plus-jakarta-sans`):
  Calm, legible sentence-case prose for room descriptions, navigation, amenities, policies and
  reservation forms.
- **JetBrains Mono Variable** (`--font-mono`, `@fontsource-variable/jetbrains-mono`):
  Tabular technical readouts (`0.75rem`, `letter-spacing: 0.08em`, `tabular-nums`) for latitude
  `57°28′14″N`, tide times, `m²` dimensions, seasonal date windows and nightly tariffs.
- **Open Graph Card (`public/og.png`):** Generated offline via `npm run og` (`scripts/make-og.mjs`)
  using `opentype.js` + static `@fontsource/cormorant-garamond` and `@fontsource/jetbrains-mono`
  outline `<path>` data rasterized by `sharp`.

---

## Motion, Accessibility & Responsive Rules

- **Keyboard & Screen-Reader Parity:** Every SVG room footprint on the headland plan carries
  `role="button"`, `tabindex="0"`, `aria-pressed`, `Enter`/`Space` activation and arrow-key
  traversal, mirrored by native `<button>` room pills and an `aria-live="polite"` tariff announcer.
- **Non-Color State Indicators (WCAG 1.4.1):** Active navigation links use a `2px` copper bottom
  border (`[aria-current="page"]::after`); selected season tabs combine border weight and inset bar
  shadow; active SVG rooms add a dashed outer perimeter frame alongside stroke thickness.
- **Accessible Form Feedback:** Form controls initialize `aria-invalid="false"` and synchronize
  `aria-invalid` and `aria-describedby` dynamically with native `:user-invalid` interaction state so
  screen readers never announce premature errors before user input.
- **Reduced Motion & 320px Safety:** `@media (prefers-reduced-motion: reduce)` collapses all
  transitions to instant state updates. Below `1024px`, the `4 + 8` rail stacks cleanly without
  horizontal overflow down to `320px`, and multi-column tariff matrices sit inside keyboard-focusable
  (`tabindex="0"`, `role="region"`) scroll containers with sticky room-name headers.
