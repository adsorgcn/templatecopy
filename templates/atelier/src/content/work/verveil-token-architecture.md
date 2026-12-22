---
client: "Verveil Clinical Labs"
title: "Unifying three acquired diagnostic portals under one W3C token ledger and WCAG 2.2 AA kit"
summary: "Replacing 47 mismatched colour values and three forked component libraries with a single token specification that cut UI defects by 74%."
industry: "Diagnostic Hardware"
category: "Design Systems"
deliverables:
  - "W3C Design Token Ledger"
  - "28 Accessible UI Primitives"
  - "Repository Migration Codemods"
services:
  - "design-systems"
timeline: "6 weeks · Fixed scope"
year: 2026
date: 2026-08-24
featured: true
order: 2
plate: "token-grid"
stats:
  - label: "UI defect backlog"
    value: "−74%"
    before: "118 open UI defects"
    after: "31 open (−74%)"
  - label: "Feature cycle time"
    value: "14d → 5d"
    before: "14.2d median PR cycle"
    after: "5.1d median PR cycle"
  - label: "Accessibility audit"
    value: "100% AA"
    before: "58% screen pass rate"
    after: "100% WCAG 2.2 AA"
redline:
  drawingNo: "DWG-VC-208"
  bottleneckTitle: "3 forked UI kits, 47 ad-hoc hex greys & failing lab contrast"
  bottleneckNotes:
    - "Low-contrast grey status badges (2.6:1) were misread under bright laboratory lighting"
    - "Modal dialogs trapped keyboard focus inconsistently across three acquired web apps"
    - "Every new table view required custom CSS overrides across three separate repositories"
  shippedTitle: "Compiled W3C token pipeline + 28 native-first primitives"
  shippedNotes:
    - "Every surface/ink token mathematically locked above 6.5:1 body and 4.5:1 control contrast"
    - "Shared <dialog>, sticky <table> and form primitives published as an internal zero-dep package"
    - "Automated CI check rejects raw hex literals or unlabelled icon buttons at pull-request time"
quote:
  text: "For two years we debated unifying our three lab portals and assumed it would stall feature delivery for six months. Plumbline shipped the token architecture and migrated our core assay dashboard in six weeks."
  author: "Dr. Solène Marchand"
  role: "Head of Software Engineering, Verveil Clinical Labs"
---

## Three acquisitions, three incompatible interface dialects

Following two laboratory software acquisitions, Verveil Clinical Labs operated three web portals that clinicians often kept open side by side on the same workstation. Although all three wore the same logo in the top-left corner, nothing underneath matched: `Danger / Out-of-Range` alerts rendered crimson in one portal, amber in the second, and muted coral in the third.

Worse, clinicians working under bright overhead laboratory glare struggled to read faint `#9CA3AF` metadata captions, and hospital procurement teams began flagging WCAG 2.2 AA compliance gaps during contract renewals.

## Treating tokens as build-time infrastructure

We scoped a tight six-week engagement focused on production convergence rather than static brand manuals:

1. **Week 1 Forensic Inventory:** We parsed every stylesheet across all three repositories, collapsing 47 arbitrary neutral hex codes, 19 font sizes and 11 border styles into **22 semantic W3C tokens**.
2. **High-glare contrast calibration:** Every clinical status badge, numeric reference range and table header was calibrated on warm vellum and crisp slate surfaces with a minimum **6.5:1 text contrast ratio** and secondary shape indicators so colour-blind operators never rely on hue alone.
3. **28 zero-dependency primitives:** We engineered semantic data tables with sticky specimen identifiers, native `<dialog>` confirmation flows, and keyboard-navigable assay filters that worked identically across all three portals.

## Enforcing the system without policing meetings

Design systems survive only when the right thing is also the fastest thing for an engineer on Tuesday afternoon. Alongside the component package, we shipped automated style-lint rules and codemods that migrated 68% of legacy colour and spacing declarations automatically.

Within ninety days of handoff, Verveil's median UI pull-request cycle dropped from **14.2 days to 5.1 days**, open visual regression tickets fell by **74%**, and Verveil cleared two hospital system accessibility audits with zero remediation findings.
