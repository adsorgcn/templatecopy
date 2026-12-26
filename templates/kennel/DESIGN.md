# kennel: design direction

Demo brand: **Briarhound Provisions** (`Briarhound Pet Provisions Inc.`), a small-kettle whole-prey dog and cat pantry, brass-riveted trail gear workshop and cedar grooming bathhouse in Burlington, Vermont. *"Gently cooked whole-prey pantry rations and brass-riveted trail gear."*

## Motif: Vermont field-outfitter pantry tags, stitched canvas rules & cedar bathhouse board

Mass-market pet stores drown shoppers in cartoon paw prints, spinning wheel discounts and unreadable kibble ingredient bags. **Kennel** frames companion nutrition and trail hardware like an honest New England field outfitter and butcher's pantry:

1. **Raw oat canvas & stitched saddle-tag framing.** Warm oat-parchment ground (`#FAF5EB`), toasted-barley butcher ticket panels (`#EFE6D5`), crisp milk-glass inset cards (`#FFFDF8`), deep lake-indigo canvas stitching (`#193A73`), and rust-terracotta brass rivet highlights (`#B5461F`) divided by solid and stitched `1px` rules (`#D4C8B2`).
2. **Bespoke inline hound, scoop bowl & brass harness drawing (`HoundRationPlateSvg.astro`).** Hand-coded inline SVG depicting a standing scent-hound profile silhouette in lake-indigo linework alongside a cross-sectioned stainless feeding bowl with morning/evening gram fill lines and a solid-brass D-ring trail collar buckle.
3. **Calorie-transparent butcher tickets.** Every ration or harness card prints its exact kilocalorie density (`kcal / 100g`), target species (`Canine`, `Feline`, `All Dogs`), batch code, and feeding or fitting note.

## Page Architecture (`src/pages/index.astro`, 7 named sections in domain order)

1. **`OutfitterHero`** (`kennel/hero/OutfitterHero` + `HoundRationPlateSvg`): Asymmetric field-outfitter opening pairing stitched kitchen badge, Fraunces display headline, pantry proof counters, and the hound + graduated bowl + brass D-ring vector plate.
2. **`BowlCalibrator`** (`kennel/interactive/BowlCalibrator`): Mounted immediately below the hero as the **Pantry Scoop & MER Calibration Scale**, featuring species/life-stage/trail-activity selectors, body-weight slider (`2` to `45 kg`), live visual bowl-fill bar, AM/PM gram scoop split, `10%` chew ceiling, and 28-day pouch count.
3. **`WholePreyRations`** (`kennel/section/WholePreyRations`): Six butcher-ticket cards spanning gently cooked pouches, single-protein chews, oatmeal-cedar wash, and solid-brass BioThane trail gear.
4. **`ButcherSourceMatrix`** (`kennel/section/ButcherSourceMatrix`): Regional farm, wild fishery and hardware mill provenance table with USDA/AAFCO batch transparency.
5. **`CedarBathhouseBays`** (`kennel/section/CedarBathhouseBays`): Three-bay Burlington grooming and self-wash bathhouse schedule (`Walk-In Cedar Tubs`, `Full Coat & Sanitary Trim`, `Trail Deshed & Paw Balm`).
6. **`BrassHardwareStrip`** (`kennel/section/BrassHardwareStrip`): Field guarantee bar plus native `<details>` answers covering picky-eater transitions, freezer-to-fridge shelf life, and lifetime brass rivet repairs.
7. **`TrialPouchBanner`** (`kennel/section/TrialPouchBanner`): Closing 14-day transition box and monthly bath-club membership banner linking to `/plans/` and `/contact/`.

*(Optional `AdSlot` sits cleanly above `TrialPouchBanner` and collapses when unconfigured.)*

## Typography (Self-Hosted via Fontsource, unique display face among the five)

- **Display & Butcher Headings (`--font-head`)**: `@fontsource-variable/fraunces` (`Fraunces Variable`, weights `600` to `750`, warm expressive serif suited to heritage field provisions).
- **Body & Controls (`--font-sans`)**: `@fontsource-variable/plus-jakarta-sans` (`Plus Jakarta Sans Variable`, `400` to `600`).
- **Gram Scoops, Kilocalories & Codes (`--font-code`)**: `@fontsource-variable/fira-code` (`Fira Code Variable`, `tabular-nums`).

## Colour System (`@theme`)

| Token | Hex | Role | Contrast on `#FAF5EB` |
| --- | --- | --- | --- |
| `--color-ken-bg` | `#FAF5EB` | Raw oat-canvas primary ground | base |
| `--color-ken-card` | `#FFFDF8` | Raised butcher ticket & scale readout paper | card surface |
| `--color-ken-panel` | `#EFE6D5` | Toasted-barley secondary bands & footer | panel surface |
| `--color-ken-line` | `#D4C8B2` | `1px` solid and dashed saddle-stitch borders | decorative border |
| `--color-ken-ink` | `#161E2C` | Deep slate-navy primary ink | `15.6 : 1` (AAA) |
| `--color-ken-muted` | `#4A5568` | Supporting feeding & fitting notes | `6.9 : 1` (AA) |
| `--color-ken-brand` | `#193A73` | Lake-indigo primary buttons, active tabs & focus rings | `10.1 : 1` (AAA) |
| `--color-ken-accent` | `#B5461F` | Rust-terracotta kilocalorie stamps & brass tags | `5.3 : 1` (AA) |
| `--color-ken-on-brand` | `#FAF5EB` | Warm oat label ink on lake-indigo buttons | `10.1 : 1` on brand |

## Motion, Micro-Interactions & Reduced-Motion Fallback

- Live bowl-fill percentage bar inside `BowlCalibrator` (`width` transition `180ms cubic-bezier(0.22, 0.68, 0.12, 1)`), subtle card border darkening on hover, and `2px` lake-indigo `:focus-visible` outlines.
- Under `@media (prefers-reduced-motion: reduce)`, all transitions and smooth scrolling disable immediately while portion math and disclosures remain instant.

## Review Passes
- Pass 1 (1440x900 & 390x844 Chrome inspection): Verified Fraunces Wonky display hierarchy and immediate `BowlCalibrator` fold reveal; identified an empty upper-left quadrant above the standing hound in `HoundRationPlateSvg` and a two-line text wrap inside the `390px` mobile `Pantry Menu` disclosure button.
- Pass 2 (1440x900 & 390x844 Chrome inspection): Added the `82C WHOLE-PREY RATIO (75% MUSCLE · 13% ORGAN · 12% GARDEN PUMPKIN)` specification medallion plus hound eye/nose detail to `HoundRationPlateSvg`, and locked `shrink-0 whitespace-nowrap` on the mobile `Pantry Menu` button; Pass 2 screenshots show balanced composition across both viewports with zero remaining visual gaps.
