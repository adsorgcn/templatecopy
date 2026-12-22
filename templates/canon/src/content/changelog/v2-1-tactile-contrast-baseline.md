---
version: "v2.1.0"
title: "Dark Concourse Monolith Baseline & Saffron Dark-Ink Mandate"
description: "Establishes Night Canvas (#101215) as the system-wide exhibition baseline and prohibits white/chalk typography over Transit Saffron (#F4B942)."
date: 2026-02-09
category: "Accessibility"
breaking: true
affectedChapters:
  - "Color"
  - "Logo"
  - "Voice"
authorRole: "Accessibility & Civic Lighting Standards Board"
draft: false
---

## Why Meridian Transit Adopted a Dark Monolith Baseline

Subsurface rail mezzanines and covered ferry terminals operate across dramatic ambient light swings—from bright coastal noon glare to `40-lux` night service. Large expanses of pure white backlit LCD kiosks caused pupil constriction ("veiling glare") for passengers transitioning toward dark platform edges.

By anchoring digital kiosks, departure boards, and **Northstar Manual** itself on **Night Canvas (`#101215` / `MT-Coat 01`)** and **Concourse Panel (`#181B20` / `MT-Coat 02`)**, luminous emission drops by `78%` while Signal Chalk (`#F3F4F6`) achieves a crisp **`17.2 : 1` WCAG AAA** contrast ratio.

## Breaking Rule: Dark Ink on Transit Saffron

Effective **v2.1.0**, placing white or Signal Chalk (`#F3F4F6`) text or icons over **Transit Saffron (`#F4B942` / `MT-Coat 06`)** is classified as a **`PROHIBITED PAIR`** (`1.61 : 1` relative luminance ratio).

- **Approved Foreground on `#F4B942`:** Night Canvas (`#101215`) exclusively — yielding **`10.68 : 1` (`AAA PASS`)**.
- **Automated CI Enforcement:** Partner UI kits (`LIC-UI-01`) fail build checks automatically if any CSS rule pairs light ink over Saffron fills.

Run any foreground/background token combination in our live [Color Contrast Lab](/color/) to verify compliance before submitting layouts to the [Brand Review Desk](/contact/).
