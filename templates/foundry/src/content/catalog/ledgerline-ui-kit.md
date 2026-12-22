---
title: Ledgerline Data & Table UI Kit
category: Astro/UI Kits
price: 58
summary: 36 accessible, container-query UI components for specification sheets, pricing calculators, sortable tables, range sliders and keyboard dialogs.
tagline: High-density data interfaces built on native HTML primitives.
specimenMode: grotesk
artVariant: ledger-wire
sampleText: Container-Query Matrices, Native Range Sliders & Pricing Desks
formats:
  - .astro
  - .html
  - .css
  - .zip
itemCount: 36 components
packageSize: 215 kB
version: 1.7.0
released: 2026-12-06
axes: "@container responsive · native <dialog> & popover"
features:
  - Container-query tables
  - Native range sliders
  - Dialog & Popover UI
  - Keyboard shortcuts
  - Forced-colors safe
freeTrial: false
featured: false
order: 7
paymentKey: ledgerline-ui-kit
specs:
  - label: Component count
    value: 36 .astro blocks + standalone vanilla .html/.css reference sheets
  - label: Accessibility target
    value: WCAG 2.2 AA/AAA · full keyboard navigation & screen-reader labels
  - label: Client JS budget
    value: Under 4.2 kB gzipped progressive enhancement across all interactive blocks
  - label: Browser baseline
    value: Modern evergreen browsers with graceful CSS @supports fallbacks
changelog:
  - version: 1.7.0
    date: 2026-12-06
    note: Replaced legacy JS modal traps with native <dialog> light-dismiss and Invoker Commands copy buttons.
  - version: 1.4.0
    date: 2026-05-22
    note: Added @container stacked data-table transformations and dual-vendor stylized range inputs.
---

Dense data interfaces rarely fail from lack of decoration — they fail when tables clip at 360px, custom `<div>` sliders ignore keyboard arrows, and focus rings vanish against bordered cards. **Ledgerline Data & Table UI Kit** gives product teams 36 battle-tested components built strictly on native HTML primitives.

## Native Platform Mechanics First

Every interactive control uses the browser's built-in semantics first: `<input type="range">` with cross-browser track progress sync, `@container` tables that stack cleanly inside narrow sidebars, `<dialog>` sheets with native Esc handling, and forced-colors-safe tab indicators.
