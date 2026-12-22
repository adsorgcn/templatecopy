# ledger — design direction

A light editorial marketing site for a B2B SaaS, fintech, billing and API product. The sample product is **Clearbook**, a (fictional) programmable multi-currency billing, jurisdiction tax split and double-entry ledger API. Everything below is documented so a member's AI can rebrand the site for any software or financial infrastructure product without breaking the visual system.

## Motif: Cotton Ledger Paper & Live Double-Entry Balance Line

Most developer billing and fintech sites default to cold neon-on-slate dashboards or purple gradients. `ledger` takes its cue from five centuries of statutory accounting books and engraved banknotes: *warm cotton rag paper, crisp charcoal ink, banknote green settlements and copper debit audit marks.*

1. **Concentric borderless folios.** Every card and console sits inside a soft borderless stone folio (`rounded-2xl` = `20px`, `padding: 8px`) holding an inner cotton ledger sheet (`rounded-xl` = `12px`, `20 − 8 = 12px` concentric radius). No drop-shadow clutter, no purple, no icon soup.
2. **Folio index markers & double balance rules.** Sections carry numbered ledger folio tags (`FOLIO 01 // PROGRAMMABLE DOUBLE-ENTRY LEDGER API`, `FOLIO 02 // SETTLEMENT ARCHITECTURE`, through `FOLIO 07`). Trial-balance totals close with an authentic accounting double-underline (`.double-rule`).
3. **Copperplate geometric engravings.** All illustrations (`src/components/Engraving.astro` and `scripts/make-og.mjs`) are deterministic fine-stroke SVG financial diagrams—`journal-split`, `escrow-vault`, `fx-bridge`, `webhook-seal`, `audit-tree`, and `settlement-ring`—drawn strictly in banknote green, charcoal and copper hairlines over ruled cotton paper.

## Signature interaction: Hero Double-Entry API Sandbox & Fee Reconciler

The hero (`src/components/LedgerSandbox.astro`) is an interactive, integer-exact miniature of a double-entry split engine, driven entirely by data files in `src/content/sandbox/*.json`:

- Visitors pick from four realistic billing events (`Subscription Renewal · $240.00`, `Marketplace Split · €1,250.00`, `Usage Overage · $89.40`, and a contra-entry `Partial Refund · £64.00`).
- Visitors drag an accessible **Monthly Volume Tier** slider (`$10k/mo` to `$2M/mo`) or press **Post entry** (`↵`).
- **Left pane (`POST /v1/entries`)**: updates the `idempotency_key` sequence, HTTP latency readout and integer minor-unit `legs[]` JSON payload in real time.
- **Right pane (Double-Entry T-Account Ledger)**: sweeps a copper-to-banknote **Live Balance Line** across the T-account horizontal crossbar and reconciles `Customer Receivable`, `Platform Fee`, `Jurisdiction Tax Reserve`, and `Merchant Net Payout` down to the exact cent (`Debits == Credits · Balanced 0.00 Δ`), displaying the effective basis-point platform fee rate at that volume.
- Integer conservation (`net = gross − tax − fee`) guarantees zero floating-point drift at every slider position.

Supporting interactive primitives:
- **Monthly Volume Cost & Savings Estimator** (`src/components/VolumeCalculator.astro`) on `/` and `/pricing/`.
- **Accessible Request / Response Payload Tabs** (`src/pages/reference.astro`) with keyboard arrow/Home/End navigation and forced-colors-safe border indicators.
- **Monthly / Annual Radio Billing Toggle** (`src/components/PlanCards.astro`).

## Colour & WCAG Contrast

All contrast ratios are measured directly against `--color-cotton` (`#F7F4EE`, relative luminance `0.905`) and `--color-stone` (`#ECE7DD`, relative luminance `0.806`).

| Token | Hex | Role | Contrast on Cotton | Contrast on Stone |
| --- | --- | --- | --- | --- |
| `--color-cotton` | `#F7F4EE` | Primary cotton rag paper ground & inner sheets | — | — |
| `--color-stone` | `#ECE7DD` | Outer concentric folio panels & recessed bands | — | — |
| `--color-parchment` | `#E1DACD` | Deep structural surface | — | — |
| `--color-ruling` | `#D6CFC1` | Ledger ruling hairlines & dividers | decorative | decorative |
| `--color-ink` | `#141816` | Primary charcoal ink headings & body | **16.2 : 1** (AAA) | **14.5 : 1** (AAA) |
| `--color-slate` | `#4F5652` | Secondary copy, labels & mono captions | **6.8 : 1** (AA+) | **6.1 : 1** (AA) |
| `--color-banknote` | `#115738` | Primary CTA fill, credit (`CR`) amounts, active focus | **8.2 : 1** (AAA) | **7.4 : 1** (AAA) |
| `--color-banknote-deep` | `#0C422A` | Primary button hover state | **10.3 : 1** (AAA) | **9.3 : 1** (AAA) |
| `--color-copper` | `#99411B` | Debit (`DR`) markers, folio numbers & audit accents | **5.8 : 1** (AA) | **5.2 : 1** (AA) |

Primary button text on `--color-banknote` uses `--color-on-banknote` (`#F7F4EE`) at **8.2 : 1** contrast. Slider unfilled tracks (`#847D72`) and form input borders (`#918A7E`) maintain `≥ 3.1 : 1` non-text contrast across both paper surfaces.

## Typography

All fonts are self-hosted via local `@fontsource-variable` packages (`font-display: swap`), with zero external requests:

- **Display — Crimson Pro Variable** (`@fontsource-variable/crimson-pro`, weights 400–600, normal & italic). Authoritative book-serif display headlines (`letter-spacing: -0.024em`), with italic banknote green (`.banknote-em`) or copper (`.copper-em`) marking key financial guarantees.
- **UI & Prose — DM Sans Variable** (`@fontsource-variable/dm-sans`, weights 400–700). Clean, open counters at 16px–18px for dense financial and architectural prose.
- **Ledger Figures & Code — JetBrains Mono Variable** (`@fontsource-variable/jetbrains-mono`, weights 400–700). Account identifiers (`acct_*`), JSON payloads, HTTP status badges, folio tags and `tabular-nums` debit/credit currency columns.

The social share card (`scripts/make-og.mjs` → `public/og.png`, `1200×630`) converts headline and readout glyphs directly into SVG `<path>` outlines via `opentype.js` using static `@fontsource/crimson-pro` and `@fontsource/jetbrains-mono` `.woff` files in `devDependencies`, then rasterizes with `sharp`.

## Grid, Spacing & 320px Responsiveness

- Max container width `82.5rem` (`1320px`), fluid gutters `clamp(1rem, 3.8vw, 3rem)`, vertical section rhythm `clamp(4.75rem, 9.5vw, 9.25rem)`, long-form prose measure `68ch`.
- Verified down to `320px` viewports:
  - The `/pricing/` capability matrix uses `@container (width < 620px)` inside a keyboard-focusable `<div tabindex="0" role="region" aria-label="Plan comparison">` wrapper to stack plan rows cleanly with injected CSS variable labels—eliminating horizontal page overflow on narrow phones while keeping wide desktop tables scannable.
  - All JSON `<pre>` blocks scroll internally (`overflow-x: auto`) within `min-w-0` grid cells.

## Motion & Accessibility

- Single curve: `--ease-ledger: cubic-bezier(0.2, 0.7, 0.1, 1)`. Durations: `160ms` (controls), `560ms` (T-account balance sweep), `620ms` (scroll posting reveal).
- `@media (prefers-reduced-motion: reduce)` disables the T-account sweep animation, smooth scrolling and reveal transitions immediately; content never depends on JS to remain visible.
- Skip link, `2px` banknote `:focus-visible` outlines, native `<input type="range">` sliders with separate WebKit/Firefox pseudo-element blocks and `aria-valuetext`, native `<fieldset>` radio groups for billing cycles, native `<details>` accordions, `aria-pressed` password visibility toggle, and polite `aria-live` balance announcements in the hero sandbox.
