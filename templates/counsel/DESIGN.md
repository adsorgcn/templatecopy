# counsel — design direction

Demo brand: **Alder & Vance** (`Alder & Vance LLP`), a fictional 14-partner commercial law, international tax and executive dispute chambers in London and Toronto. *"Cross-border corporate, tax and dispute counsel without theatre."*

Everything below is written so a site owner's AI assistant can rename the practice, replace the partner credentials and fee schedules, and preserve the chambers folio system intact.

## Motif: bound legal brief folio, deep chambers teal & section citations (`§`)

Most law firm, accounting and management advisory websites rely on interchangeable tropes: glass-skyscraper stock photography, vague promises of "trusted excellence," hidden hourly rates, and a dead-end "Contact Us" box that gives prospective clients zero clarity on partner staffing, conflict-check requirements or fee ceilings.

Counsel takes the opposite editorial position. Inspired by classic appellate brief printing and chambers folios (in the spirit of Lexington's *Carrington* and *Mulberry*), every page reads like an **archival bound legal & tax memorandum**:

1. **The bound rag folio.** Crisp archival rag paper ground (`#FAF8F3`), warm docket margin sheets (`#EFECE2`), elevated memorandum leaves (`#F5F2EA`), double-ruled horizontal dividers (`border-top: 3px double #10282C`), double-ruled left brief spines (`border-left: 4px double #10282C`), square corners (`border-radius: 0`) and zero drop-shadows anywhere on the site.
2. **Section citations (`§`) & docket coordinates.** Italic `EB Garamond` section citations (`§ 01`, `§ P-02`) pair with monospace docket identifiers (`MATTER § AV-2026-08`, `BRIEFING § 2026-14`, `JUR-02`). Burnished brass (`#875616`) marks citations, treaty conduits and active stage ceilings; vermilion wax seal (`#9E2B1E`) marks conflict-check notices, non-engagement disclaimers and expedited board deadlines.
3. **Engraved inline schematics (`BriefDiagram.astro` & `PartnerSeal.astro`).** Every visual across practice folios, partner profiles, client briefings and the Open Graph share plate is a self-contained generative SVG (`holding-tree`, `treaty-conduit`, `ip-ring`, `dispute-timeline`, `governance-matrix`, `compliance-ledger`, plus six geometric partner seals: `octagram`, `astrolabe`, `lattice`, `scales`, `chevron`, `ledger`). Zero stock photography, zero raster headshots required to launch, zero external image requests.

## Signature interaction: interactive matter triage & fixed-fee scope dossier

Placed directly inside the homepage Hero (`/`) and at the top of the Conflict-Check & Consultation Desk (`/consult/`), `src/components/MatterTriage.astro` turns intake into a transparent, playable scoping instrument driven entirely by `src/content/triage.json` and `src/content/partners/*.md`:

- **Three native keyboard-accessible radio groups (`<fieldset>` + `<legend>` + `<input type="radio">`)**:
  1. **Practice Area**: `Corporate & M&A`, `Cross-Border Tax & Structuring`, `Technology & IP Licensing`, `Commercial Disputes`
  2. **Jurisdiction Scope**: `Single Domestic` (`1.0×`), `Dual Jurisdiction` (`1.35×`), `Multi-Entity Group` (`1.75×`)
  3. **Filing & Board Urgency**: `Standard Filing` (`1.0×`), `Board Deadline < 14 Days` (`1.2×` two-partner priority desk)
- **Live Preliminary Engagement Memorandum**:
  1. Cites the exact Practice Group (`§ P-01`–`§ P-04`) and names the reviewing Lead Partner, chambers city and primary admission from `src/content/partners/`.
  2. Computes and displays the transparent **Fixed-Fee Stage Schedule & Monthly Retainer Cap** rounded cleanly to `$100` increments (e.g., `Phase I Memorandum: $3,200 fixed · Phase II Execution: $6,800–$9,500 capped`), turnaround window and polite `aria-live` readout.
  3. Lists the **4 Documents Required for Conflict & Intake Review** tailored to that practice group plus the jurisdiction-specific annex.
  4. Displays an explicit **Non-Engagement Notice** confirming that preliminary scoping or conflict submission creates no solicitor-client or CPA-client relationship prior to written conflict clearance and a countersigned engagement letter.
  5. Pre-populates `/consult/?area=...&scope=...&urgency=...` from `/`—and on `/consult/` synchronizes live with the ruled Conflict-Check & Consultation Form below via a `counsel:triage-change` custom event.

## Colour

Contrast ratios verified against primary archival `rag` (`#FAF8F3`).

| Token | Value | Use | Contrast on `#FAF8F3` |
| --- | --- | --- | --- |
| `rag` | `#FAF8F3` | Primary archival rag paper ground | — |
| `docket` | `#EFECE2` | Secondary folio rails, masthead disclosures, table headers | — |
| `folio` | `#F5F2EA` | Elevated memorandum leaves & diagram grounds | — |
| `rule` | `#D6D0C2` | 1px internal hairline brief dividers | decorative |
| `chambers` | `#10282C` | Primary ink, double folio rules, primary buttons | 15.1 : 1 |
| `chambers-deep` | `#0B1D20` | Top docket strip & closing consultation band | 16.9 : 1 |
| `slate` | `#4B5759` | Secondary prose, captions, credentials & form labels | 7.1 : 1 |
| `brass` | `#875616` | Italic `§` citations, links, treaty highlights & stage badges | 5.8 : 1 |
| `brass-wash` | `#F2EAD9` | Warm wash behind `#875616` or `#10282C` ink | fill only |
| `seal` | `#9E2B1E` | Vermilion seal notices, urgent deadlines & `:focus-visible` rings | 6.9 : 1 |
| `seal-wash` | `#F5E5E2` | Subtle wash behind ethical & past-results disclaimers | fill only |

## Typography

All three typefaces are self-hosted via local `@fontsource-variable` packages (`font-display: swap`, primary Latin WOFF2 files preloaded in `src/layouts/Base.astro`):

- **Display, Memoranda & Citations — EB Garamond Variable** (`400`–`600` normal & italic), refined tracking (`-0.015em` to `-0.02em`), editorial print proportion for headlines, `§` section numbers, pull-quotes and tabular fee figures.
- **Body, Schedules & Intake Forms — Inter Variable** (`400`–`600`), `1rem`–`1.03125rem` at `1.64`–`1.78` line-height, capped at `68ch` in long-form memoranda and legal policies.
- **Docket Numbers & Stage Codes — JetBrains Mono Variable** (`500`–`600`), uppercase docket citations (`MATTER § AV-2026-08`, `SCHEDULE § F-01`, `JUR-02`), turnaround SLAs and `tabular-nums` fee summaries.

`scripts/make-og.mjs` converts all text on the `1200×630` Open Graph folio (`public/og.png`) into vector `<path>` outlines using `opentype.js` and the static `@fontsource/eb-garamond` and `@fontsource/jetbrains-mono` WOFF files before rasterizing with `sharp`, ensuring deterministic rendering on any CI or container host.

## Grid, geometry & 320px zero-overflow discipline

- **12-column chambers grid**, `max-width: 1408px` (`88rem`), fluid gutters `clamp(1rem, 3.5vw, 2.75rem)`, vertical rhythm `clamp(3.75rem, 6.8vw, 6.75rem)`.
- **Sticky 4 + 8 folio split** on desktop (`lg:col-span-4` sticky specification/author dossier paired with `lg:col-span-8` memorandum body) across `/practices/[slug]/`, `/partners/[slug]/`, `/briefings/[slug]/`, `/consult/` and governance folios.
- **Strict 320px viewport integrity**: `overflow-x: clip` on both `html` and `body`, `.grid > * { min-width: 0; }` in `@layer base`, `break-all` on long email strings, zero-overflow `<details>` mobile navigation, and keyboard-focusable `<div tabindex="0" role="region">` horizontal scroll wrapper around `/fees/` comparison tables.

## Motion & accessibility

- Single restrained easing curve (`cubic-bezier(0.22, 1, 0.36, 1)`), `140ms`–`220ms` state transitions, zero scroll-jacking and zero auto-advancing carousels.
- Full `prefers-reduced-motion: reduce` support collapsing transitions and smooth scroll immediately while keeping all interactive triage and filtering tools functional.
- Skip link (`Skip to main folio`), 2px vermilion `:focus-visible` outlines, single `<h1>` per page with sequential headings, native `<fieldset>`/`<legend>` radio groups, post-interaction `:user-invalid` validation styling, and non-heading `<summary>` triggers inside `<details>` accordions.
