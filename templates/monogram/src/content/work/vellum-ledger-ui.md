---
code: "WRK-2025-02"
year: "2024–2025"
yearSort: 2025
clientSystem: "Vellum Ledger UI"
title: "Semantic Token Consolidation & Multi-Entity Treasury Workbench"
summary: "Collapsed 312 ad-hoc color and spacing tokens into a 64-token tri-paper system while re-architecting multi-currency reconciliation tables."
sector: "B2B Treasury & Accounting Infrastructure"
role: "Principal Design Systems Advisor"
duration: "6 months · 1 day/wk"
outcomeMetric: "312 → 64 semantic tokens"
outcomeDetail: "Pruned 79% of token surface area and cut frontend UI regression bugs across four product squads by half."
diagram: "token-cascade"
deliverables:
  - "64-token semantic cascade (Light, Archival Warm, Night Study)"
  - "Virtualized 120,000-row ledger table keyboard navigation spec"
  - "Split-pane audit trail & cryptographic sign-off drawer"
  - "Automated CI token-drift linter rules"
stack:
  - "TypeScript"
  - "W3C Design Tokens JSON"
  - "CSS Grid Subgrid"
  - "ARIA Grid Pattern"
metrics:
  - label: "Token Surface Area"
    value: "-79%"
    context: "Reduced 312 brittle component tokens to 64 governed semantic primitives"
  - label: "Batch Sign-Off Speed"
    value: "2.4x"
    context: "Controllers reconcile 50-invoice settlement batches via keyboard alone"
  - label: "Theme Adoption"
    value: "100%"
    context: "Zero custom per-screen overrides needed for Archival Warm & Dark modes"
externalSpecUrl: "https://specs.example.org/vellum-token-cascade"
featured: true
order: 2
---

## Architectural Context

Over four years of rapid product expansion, Vellum's treasury workbench had accumulated 312 CSS custom properties named after legacy screens, deprecated modals, and one-off customer demos. Controllers spending seven hours a day auditing multi-currency ledgers suffered from harsh pure-white glare, misaligned decimal columns, and inconsistent keyboard focus traps.

I was brought in on a fractional one-day-per-week retainer to prune the design system down to load-bearing primitives without halting feature delivery.

## Structural Decisions

1. **Three-Tier Token Restraint**: Every visual decision was routed through seven foundational paper variables (`bg`, `surface`, `card`, `ink`, `muted`, `rule`, `accent`). If a component seemed to need an eighth shade of gray, the layout hierarchy itself was fixed instead.
2. **Archival Warm Mode for Extended Reading**: Financial controllers reviewing quarterly closing ledgers overwhelmingly adopted the *Archival Rag* warm paper palette, reporting noticeably lower eye fatigue during month-end reconciliation marathons.
3. **Decimal-Aligned Ledger Geometry**: Currency codes, FX spreads, and settlement timestamps were locked to monospaced tabular columns with sticky row identifiers and non-destructive inline diffing.

## Outcome

Within two quarters, all four engineering squads migrated onto the 64-token cascade. New ledger modules now ship without bespoke CSS overrides, and accessibility audits pass out of the box across all three reading surfaces.
