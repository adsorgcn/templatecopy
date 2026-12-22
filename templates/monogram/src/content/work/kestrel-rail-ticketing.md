---
code: "WRK-2026-01"
year: "2025–2026"
yearSort: 2026
clientSystem: "Kestrel Rail Ticketing"
title: "Unified Timetable Matrix & Platform Kiosk Architecture"
summary: "Redesigned fare-class selection, split-journey seat allocation, and sub-zero glove-operable platform kiosks across 140 regional stations."
sector: "Intercity Rail & Public Transit"
role: "Fractional Principal Systems Designer"
duration: "9 months · 1.5 days/wk"
outcomeMetric: "-41% fare-selection time"
outcomeDetail: "Median kiosk transaction dropped from 84s to 49s while multi-leg transfer errors fell by 63%."
diagram: "timetable-grid"
deliverables:
  - "Tabular 4-column timetable & fare-rule matrix specification"
  - "High-contrast daylight/night kiosk token palette (WCAG AAA)"
  - "Deterministic offline-degraded state machine for intermittent station links"
  - "Keyboard-first conductor handheld terminal layout"
stack:
  - "Embedded Linux WebView"
  - "CSS Custom Properties"
  - "Statecharts"
  - "SVG Schematic Engine"
metrics:
  - label: "Median Kiosk Checkout"
    value: "49 sec"
    context: "Down from 84 seconds across 1.8M monthly regional departures"
  - label: "Transfer Misbookings"
    value: "-63%"
    context: "Eliminated ambiguous platform-change intervals under 6 minutes"
  - label: "Contrast Compliance"
    value: "14.2 : 1"
    context: "Measured under direct low-angle winter sun on matte LCD glass"
externalSpecUrl: "https://specs.example.org/kestrel-rail-dossier"
featured: true
order: 1
---

## Architectural Context

Regional rail ticketing fails when consumer e-commerce patterns are pasted onto time-critical transit hardware. Passengers standing on an exposed platform in January do not want promotional carousels or multi-step wizard modals; they need departure certainty, transfer buffer visibility, and a single unambiguous fare matrix.

Working directly alongside Kestrel Rail's embedded terminal engineers and tariff rules team, I replaced three diverging web, handheld, and kiosk codebases with a single **tabular timetable grammar**.

## Structural Decisions

1. **Time-Proportional Transfer Bars**: Rather than hiding connection durations inside collapsed accordions, every journey row plots transfer margin on a fixed horizontal scale. Tight connections under eight minutes trigger an inline vermilion marker before fare commitment.
2. **Tri-Surface Environmental Tokens**: Station terminals operate in direct snow glare at noon and unlit rural halts at midnight. We constrained the entire visual layer to 48 semantic surface and ink tokens switched automatically by ambient lux sensors.
3. **Zero-Modal Fare Comparison**: Standard, flexible, and sleeper supplements sit on a strict four-column hairline grid with tabular figures (`font-variant-numeric: tabular-nums`), letting passengers compare refund rules without opening a single overlay.

> Good transit software behaves like a printed Swiss departure board that happens to accept a contactless card.

## Handoff & Longevity

Instead of delivering static mockups that drift within two sprints, the engagement concluded with a versioned token package, documented state transition tables for offline card-reader fallback, and three paired-review workshops with Kestrel's internal frontend staff.
