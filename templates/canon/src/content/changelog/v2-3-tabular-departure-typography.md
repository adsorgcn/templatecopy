---
version: "v2.3.0"
title: "Tabular Numeral Locks & Optical Display Sizing in Fraunces"
description: "Introduces strict font-variant-numeric tabular locks across all timetable components and pins Fraunces SOFT/WONK axes for exhibition headers."
date: 2026-08-24
category: "Typography"
breaking: false
affectedChapters:
  - "Typography"
  - "Downloads"
authorRole: "Editorial & Kiosk Typography Working Group"
draft: false
---

## Why Optical Axis Governance Matters

Variable display serif fonts offer expressive latitude, but unregulated axis interpolation across third-party vendor teams caused inconsistent terminal curves between our printed annual timetable covers and concourse exhibition pylons.

Starting in **v2.3.0**, all display headings in **Northstar Manual** lock `Fraunces Variable` to `"SOFT" 20, "WONK" 0`. This preserves crisp architectural serifs that echo carved stone station lintels without whimsical glyph alternates.

## Mandatory Tabular Telemetry

Every clock readout, headway interval, fare table, and WCAG contrast ratio across Meridian Transit digital properties must apply:

```css
.telemetry-readout {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums lining-nums;
  letter-spacing: 0.02em;
}
```

## Viewing-Distance Cap-Height Formula

- **Kiosk & Handheld (`0.5 m`–`1.2 m`):** Minimum body size `16px` (`1rem`), line-height `1.65`.
- **Mezzanine Fare Gate (`4 m`–`8 m`):** Minimum cap height `28 mm` on matte `MT-Coat 02` housings.
- **Platform Overhead Blade (`15 m`–`25 m`):** Minimum cap height `75 mm` in `MT-Coat 04` Signal Chalk.

Inspect the full scale ramp and live specimen blocks in the [Typography chapter](/typography/).
