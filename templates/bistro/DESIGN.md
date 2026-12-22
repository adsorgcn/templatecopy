# Bistro — design direction

Bistro is a website for a small culinary venue where food, drink and bread are made in front of the
room: a neighborhood restaurant, wood-oven kitchen, wine bar, café or artisan bakery. The demo brand
is **Ember & Salt**, a fictional 36-seat wood-fired dining room, morning sourdough window and
low-intervention wine & ferment bar. Every visual and interactive decision comes from the objects a
guest actually holds at a good table: a cotton-paper evening menu sheet and a perforated guest check.

## Motif: the letterpress evening menu sheet & cellar pairing ticket

Great dining rooms do not look like software landing pages. Their authority lives on a single sheet
of warm, heavy cotton stock pulled off a platen press at four-thirty in the afternoon.

- **Double hairline borders & registration marks**: `.menu-sheet` sets crisp claret outer hairlines
  with an inset cast-iron rule and four platen registration dots at the corners.
- **Typographic menu furniture**: Courses are numbered with Roman numerals (`I · Small Plates`,
  `II · From the Wood Oven`, `III · Sweet & Farmhouse Cheese`), dish lines bridge to tabular
  monospace prices across dotted leaders (`Charred leek, hazelnut & brown butter ........ 18`), and
  sommelier notes pair every plate in `125ml` measures.
- **The perforated guest check**: Beside the menu sheet sits a toasted-crumb table slip
  (`.guest-check`) with a punched perforation strip along the top edge, serial number, pacing advice
  and per-person total.
- **Engraved culinary woodcuts**: `src/components/Woodcut.astro` draws six fine-line copperplate and
  woodcut medallions (`hearth-fire`, `wine-carafe`, `country-loaf`, `artichoke`, `fig-branch`,
  `cheese-wheel`) plus architectural floor plans (`TablePlan.astro`) and a neighborhood street map
  (`StreetMap.astro`) in pure inline SVG—zero stock photographs, zero external requests.

## Signature interaction: live kitchen dietary stamps, chef's adaptation notes & shared table check

Most restaurant websites force diners with allergies or dietary preferences to squint at cryptic
footnotes and guess what the kitchen can actually change. On the home hero (`/#evening-sheet`) and
full `/menu/`, `src/components/MenuSheet.astro` turns the printed sheet into a playable service tool
driven directly from `src/content/dishes.json` and `src/content/pours.json`:

1. **Kitchen Dietary Stamps** (`Vegetarian`, `Vegan-Adaptable`, `Gluten-Free`, `Dairy-Free`,
   `Zero-Proof Pairings`) and **Table Party Size** (`2`, `4`, `6`, `8` guests):
   - Dishes that satisfy every stamped need as plated remain crisp and confirm native fit.
   - Dishes the cooks can modify reveal an inline herb-green **Chef’s Adaptation Stamp** (for
     example, *"GF kitchen note: served on grilled flint-corn polenta cake instead of sourdough
     toast"*).
   - Incompatible dishes softly strike and dim with an honest kitchen note so nobody has to guess.
   - Toggling **Zero-Proof Pairings** switches every course’s suggested glass from cellar wine to
     its house-fermented zero-proof verjus shrub, kvass or roasted-barley cordial.
2. **Shared Table Check Builder**:
   - Clicking `+ Add to table` on any dish or glass adds it to the perforated **Printed Guest
     Check**, checks plate counts against your party size (*"For 4 guests we suggest 3 small plates
     + 2 hearth mains · 1 more main recommended"*), suggests an unpaired cellar or zero-proof glass,
     calculates the **estimated per-guest split**, persists across pages in `sessionStorage`, and
     carries `?party=4&picks=...&diet=...` straight into `/reserve/` to pre-fill the booking ticket.

## Palette & measured WCAG contrast

Warm cotton stocks paired with deep cast-iron, cellar claret and wild-herb stamp inks. Every text
pair exceeds WCAG AA—and primary reading pairs exceed WCAG AAA (7:1):

| Token | Hex | Contrast & Use |
| --- | --- | --- |
| `--color-cream` | `#FAF5EB` | Page ground (letterpress cotton menu paper) |
| `--color-paper` | `#FCF9F2` | Raised menu sheet stock |
| `--color-crumb` | `#EFE6D5` | Toasted crumb cards, perforated guest check, sidebars |
| `--color-crust` | `#E3D6BF` | Deeper press stock, woodcut fills, dark-band secondary text |
| `--color-border-strong` | `#7A6B60` | Interactive stamp & input borders (**4.71:1** on cream, passes WCAG 1.4.11) |
| `--color-iron` | `#1B1614` | Primary ink (**16.50:1** on cream, **14.47:1** on crumb, **12.49:1** on crust) |
| `--color-umber` | `#5B4E46` | Secondary dish notes (**7.37:1** on cream, **6.46:1** on crumb, **5.58:1** on crust) |
| `--color-claret` | `#7D1C2A` | Cellar wine accent (**9.33:1** on cream, **8.18:1** on crumb; `#FAF5EB` on claret buttons **9.33:1**) |
| `--color-herb` | `#35542E` | Wild-herb dietary & adaptation stamp (**7.86:1** on cream, **6.89:1** on crumb) |
| `--color-ember` | `#E59E5E` | Candlelit hearth accent on `#1B1614` dark room band (**8.01:1** on iron) |

## Typography

All typefaces are bundled locally via Fontsource with zero external font CDNs:

- **Playfair Display Variable** (`@fontsource-variable/playfair-display`, normal + italic) for the
  venue nameplate, editorial headlines and italic Roman-numeral course titles.
- **DM Sans Variable** (`@fontsource-variable/dm-sans`, optical size + weight) for dish notes,
  allergen lines, dietary stamps, hours ledgers and reservation forms.
- **JetBrains Mono Variable** (`@fontsource-variable/jetbrains-mono`, `tabular-nums`) for menu
  prices, vintage years, `125ml` pour volumes, check subtotals and per-guest splits.
- Fluid scale: micro `0.75rem` uppercase tracking `0.08em` · body `1rem` (`1.0625rem` in journal
  prose, line-height `1.78`) · display S `1.75→2.45rem` · display M `2.15→3.5rem` · display L
  `2.55→4.85rem`.

## Accessibility, responsive craft & performance

- **Keyboard & screen-reader parity**: Skip link to `<main id="main">`, single `<h1>` per route,
  sequential heading hierarchy, `aria-pressed` + visible `✓` glyphs on dietary stamps (never color
  alone), WAI-ARIA `tablist` on `/menu/` with `ArrowLeft`/`ArrowRight`/`Home`/`End` and
  `hidden="until-found"` + `beforematch` find-in-page sync, and a polite `aria-live="polite"` status
  region announcing filter counts and guest-check updates.
- **Touch & 320px safety**: Interactive controls enforce `24×24px+` desktop and `44×44px` coarse
  pointer targets; form inputs enforce `16px+` font size and `:user-invalid` validation; dotted
  price leaders collapse cleanly down to `320px` viewports with zero horizontal page scroll.
- **Motion preference**: `@media (prefers-reduced-motion: reduce)` turns off scroll reveals and
  transitions immediately.
- **Deterministic share card**: `scripts/make-og.mjs` (`npm run og`) converts `site.name` and
  `site.tagline` into SVG vector `<path>` outlines with `opentype.js` using static
  `@fontsource/playfair-display` and `@fontsource/jetbrains-mono`, rasterized to `public/og.png`
  (`1200×630`) via `sharp`.
