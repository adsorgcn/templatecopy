# Linen — design direction

Linen is a static website template for clinics, physiotherapy and wellness practices, dental studios,
counselling or legal/advisory offices, and local appointment-led businesses. The fictional demo
practice is **Birchroom** (`Birchroom Practice Ltd.`), a four-room daylight physiotherapy and
movement studio on Linden Mews.

Every visual and structural decision comes from a single room feeling: **stepping out of a noisy
street into a calm, sunlit ground-floor room dressed in washed linen, pale birch timber and plain
human conversation — never cold hospital white or buzzing fluorescent clinical blue.**

## Motif: Nordic daylight linen tiles & fine-line movement plates

- **Interlocking flat linen tiles (`gap-2`)**: Sections and cards sit on `#F8F4EC` (`linen`) as flat
  interlocking mosaics with rotating warm grounds (`oatmeal`, `birch`, `plum`). On multi-column
  grids, a Latin-square / checkerboard ground sequence ensures adjacent horizontal and vertical
  tiles never share the same background colour.
- **Zero borders, zero shadows, zero gradients**: Surface hierarchy is achieved exclusively through
  warm tonal plane shifts (`#F8F4EC` → `#EFE8DC` → `#E2D5C1` → `#2A1C26`) and `0.5rem` (`gap-2`)
  daylight seams. No decorative hairline borders, no `box-shadow` / `drop-shadow`, and no linear or
  radial gradients appear anywhere in CSS or SVG.
- **Concentric soft corners**: Outer tiles use `rounded-xl` (`1.25rem` / `20px`) while nested inner
  wells, figures and inputs use `rounded-lg` (`0.75rem` / `12px`), maintaining true geometric
  concentricity across `0.5rem`–`1rem` padding.
- **Fine-line botanical & anatomical vector plates**: Instead of generic clinic stock photography,
  `src/components/MovementStudy.astro` draws six `stroke-width="1.2"` calibration plates
  (`cervical-arc`, `scapula-glide`, `lumbar-hinge`, `stride-cadence`, `breath-rib`, `wrist-tendon`),
  `PractitionerPlate.astro` draws four arched window botanical monograms, `about.astro` draws four
  architectural room tours, and `contact.astro` draws a custom neighbourhood wayfinding map.

## Signature interaction: body-and-goal triage & out-of-pocket fee estimator

People visiting a clinic or advisory website almost always arrive carrying three immediate questions:
*“Do they treat my exact problem, who would I see, and what will it actually cost me after my plan?”*

`src/components/TriageEstimator.astro` (rendered directly in the `/` hero sequence and on `/book/`,
driven by `src/content/triage.json`, `src/content/treatments/*.md` and `src/content/team/*.md`)
answers all three live:

1. **Interactive SVG Body & Movement Map + Synchronized Radio Controls**: Visitors click or press
   `Enter` / `Space` on any of six anatomical regions on the fine-line vector body map — or use the
   paired native `<input type="radio">` group (`Neck & Desk Posture`, `Shoulder & Overhead`,
   `Lower Back & Spine`, `Knee & Running`, `Post-Surgery Rehab`, `Preventive Mobility Check`).
2. **Benefit Coverage Tier Picker**: Visitors select `Self-Pay`, `Standard 70% Plan`, or
   `Extended 85% Plan`.
3. **Live First-Visit Prescription Tile**: Immediately updates the recommended 60-minute or
   45-minute initial treatment, names and links the specialist clinician who leads that room, lists
   a 3-step *“What we do in your first hour”* plan, computes the exact dollar breakdown (for example,
   `$140 session − $98 plan reimbursement = $42 out of pocket`), announces the result politely via
   `aria-live="polite"`, and updates the *“Book this session →”* URL (`?treatment=<slug>&tier=<id>`)
   which pre-fills the booking form on `/book/`.

## Palette & measured WCAG 2.1 contrast ratios

| Token | Hex | Role | Measured Contrast Ratios |
| --- | --- | --- | --- |
| `--color-linen` | `#F8F4EC` | Page ground & inner wells inside tiles | Base daylight canvas |
| `--color-oatmeal` | `#EFE8DC` | Primary editorial & content tiles | Soft elevated tile plane |
| `--color-birch` | `#E2D5C1` | Secondary tiles, interactive hover & filter bars | Warm birch timber plane |
| `--color-plum` | `#2A1C26` | Primary ink & dark prescription/study tiles | **14.81:1** on linen · **13.34:1** on oatmeal · **11.23:1** on birch |
| `--color-mulberry` | `#614E59` | Secondary ink, captions & metadata | **6.98:1** on linen · **6.29:1** on oatmeal · **5.30:1** on birch |
| `--color-rose` | `#8E3646` | Primary booking accent & inline links | **6.92:1** on linen · **6.23:1** on oatmeal · **5.25:1** on birch (`#F8F4EC` button text = **6.92:1**) |
| `--color-flax` | `#D8CCC0` | Secondary ink on dark `plum` tiles | **10.30:1** on plum |
| `--color-blush` | `#E8A4B0` | Accent labels, links & focus ring on `plum` tiles | **8.02:1** on plum |

Every foreground/background pair across all four surfaces (`linen`, `oatmeal`, `birch`, `plum`)
exceeds WCAG 2.1 AA (4.5:1 for normal copy) without exception, and primary body copy exceeds WCAG AAA.

## Typography

- **Lora Variable** (`@fontsource-variable/lora`, normal + italic WOFF2, preloaded) for `h1`–`h4`,
  fee numerals and editorial pull-quotes. Balanced humanist serifs and a warm true italic give medical
  and advisory topics calm authority rather than corporate coldness.
- **Figtree Variable** (`@fontsource-variable/figtree`, normal + italic WOFF2, preloaded) for
  navigation, body prose, triage controls, schedules, fee tables (`tabular-nums`) and forms.
- Metric-matched local `@font-face` fallbacks (`Lora Fallback` over Georgia, `Figtree Fallback` over
  Arial) eliminate layout shift prior to font swap.
- Share card generation (`scripts/make-og.mjs` + `src/lib/outline.ts`) converts text directly into
  SVG `<path>` outlines using `opentype.js` and static `@fontsource/lora` + `@fontsource/figtree`
  files so `public/og.png` renders identically on headless CI and developer laptops alike.

## Accessibility, responsive tables & zero third-party requests

- Landmark discipline: single `<main id="main-content">` with focusable skip link, labelled `<nav>`
  regions (`Primary`, `Mobile`, `Breadcrumb`, `Footer`), `<search>` landmark around guide filters,
  and strictly one `<h1>` per page.
- Keyboard & assistive tech: native `<fieldset>` + `<legend>` radio/checkbox groups with
  `accent-color: var(--color-rose)` and `@supports not` fallback, keyboard-operable SVG body-map
  hotspots (`Enter` on `keydown`, `Space` on `keyup`), high-contrast `:focus-visible` outlines
  (`#8E3646` on light tiles, `#E8A4B0` on plum tiles), and centralized `role="status"` /
  `aria-live="polite"` announcements.
- Container-query tables (`.table-region` + `@container (width < 540px)`): fee schedules and opening
  hours remain semantic `<table>` elements with `<caption>`, `<th scope="col">` and `<th scope="row">`,
  stacking cleanly into labelled cards down to `320px` viewports without horizontal page overflow.
- Zero external runtime requests by default: fonts, icons and illustrations are 100% local. Google
  AdSense loads only when `site.ads.adsenseClient` is explicitly populated in `src/site.config.ts`.
