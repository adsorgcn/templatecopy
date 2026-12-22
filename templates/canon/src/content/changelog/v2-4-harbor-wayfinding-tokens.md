---
version: "v2.4.0"
title: "Harbor Cobalt Ferry Livery & Bilingual Pier Departure Boards"
description: "Unifies F1–F6 catamaran hull polyurethane finish MT-Coat 08 with digital Harbor Cobalt (#3B82F6) and standardizes pier slip departure matrices."
date: 2026-11-18
category: "Tokens & Wayfinding"
breaking: false
affectedChapters:
  - "Color"
  - "Grid & Motion"
  - "Voice"
authorRole: "Marine & Multimodal Wayfinding Committee"
draft: false
---

## Summary of Changes

Release **v2.4.0** brings the six harbor ferry crossings (`F1` through `F6`) onto full token parity with our four regional rail corridors. Previously, pier totems used a legacy slate-blue enamel that drifted below `4.5:1` under sodium fog lamps at Pier 14.

With **Harbor Cobalt (`#3B82F6` / `MT-Coat 08`)**, both physical catamaran hull bands and digital transfer badges share one calibrated chromaticity target aligned with the [W3C Design Tokens Community Format](https://specs.example.org/w3c-design-tokens).

## Token Diff Matrix

| Token | Previous Spec | v2.4.0 Canonical Value | Coat Designation |
| :--- | :--- | :--- | :--- |
| `--color-cobalt` | `#2E6BC6` (Legacy Pier Blue) | `#3B82F6` | `MT-Coat 08` |
| `--color-panel` | `#171A1E` | `#181B20` | `MT-Coat 02` |
| `--color-pass` | `#2EB88A` | `#34D399` | `MT-Coat 09` |

## Bilingual Pier Departure Layout Rules

1. **Primary Destination Line:** Set in `Inter Variable` SemiBold (`600`) in Signal Chalk (`#F3F4F6`), flush left beside a two-character corridor badge (`F1`–`F6`).
2. **Secondary Coastal District Legend:** Set in Ballast Ash (`#9DA4B0`) at `0.82×` the primary cap height with `0.02em` positive tracking so humid pier glass never blurs letterforms.
3. **Slip & Boarding Countdown:** Set strictly in `JetBrains Mono Variable` (`tabular-nums`) so single-minute countdown transitions never shift adjacent destination text.

Review updated swatch tolerances in the [Color & MT-Coat chapter](/color/) or download the updated bundle from [Press & Asset Kits](/downloads/).
