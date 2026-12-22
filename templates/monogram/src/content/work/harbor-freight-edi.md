---
code: "WRK-2022-05"
year: "2021–2022"
yearSort: 2022
clientSystem: "Harbor Freight EDI"
title: "Baltic Maritime Manifest Clearing & Customs Diff Workbench"
summary: "Transformed raw EDIFACT container manifests into a side-by-side schema validation and exception-clearing workbench for port brokers."
sector: "Maritime Logistics & Customs EDI"
role: "Principal Product & Systems Designer"
duration: "10 months · Fractional lead"
outcomeMetric: "99.4% first-pass clear"
outcomeDetail: "Cut customs manifest rejection holds by 71% across twelve short-sea container terminals."
diagram: "edi-pipeline"
deliverables:
  - "UN/EDIFACT segment-to-human bilingual diff inspector"
  - "Deterministic validation pipeline & vessel cutoff countdown strip"
  - "Bulk tariff-code reconciliation keyboard grammar"
  - "Printable port authority fallback manifest dossier"
stack:
  - "TypeScript"
  - "EDIFACT Parser AST"
  - "Keyboard Command Palette"
  - "Print CSS Dossiers"
metrics:
  - label: "First-Pass Customs Clear"
    value: "99.4%"
    context: "Up from 91.8% across short-sea ro-ro and container manifests"
  - label: "Exception Resolution"
    value: "22 sec"
    context: "Median broker fix time per mismatched HS tariff or seal number"
  - label: "Paper Fallback Parity"
    value: "100%"
    context: "Every electronic manifest prints cleanly to ISO A4 port dossiers"
featured: false
order: 5
---

## Architectural Context

Maritime freight clearing still runs on terse UN/EDIFACT telegrams designed in the late 1980s. When a container weight or customs seal mismatches thirty minutes before vessel departure, customs brokers cannot afford to hunt across seven nested SaaS tabs—they need raw segment lineage next to human-readable validation rules.

Harbor Freight EDI—a Baltic maritime clearing platform—commissioned a ground-up overhaul of their manifest ingestion and exception-handling console.

## Structural Decisions

1. **Dual-Column AST Inspector**: Selecting any flagged container highlights the exact raw EDIFACT segment (`BGM`, `NAD`, `EQD`) beside the parsed schema field, bridging thirty-year veteran brokers and junior operators in one view.
2. **Exception-Only Triage Queue**: A vessel carrying 1,400 compliant containers and 3 malformed hazardous-goods declarations displays only the 3 blockers by default, ordered strictly by berth cutoff countdown.
3. **Archival Print Dossiers**: Because port inspections frequently require wet-ink master copies during terminal outages, we built dedicated `@media print` stylesheets directly into the web application rather than maintaining a fragile server-side PDF renderer.

## Outcome

Deployed across twelve Baltic freight agencies; customs hold incidents fell by 71% in the first six months of operation.
