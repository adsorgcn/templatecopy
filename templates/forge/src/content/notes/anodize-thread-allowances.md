---
docNo: "DFM-03"
title: "Compensating Class 6H Threads and H6 Bearing Bores for Type III Hardcoat Anodizing"
description: "Anodizing grows half inward and half outward. Use this pre-plate machining offset schedule so dowel pins, cross-roller bearings and metric fasteners assemble cleanly."
date: 2026-11-11
author: "mei-lin-zhou"
topic: "Surface Finishing"
tags: ["Hardcoat Anodize", "GD&T", "Threads", "Bearing Fits", "Metrology"]
drawing: "rotary-actuator"
keyRule: "Type III hardcoat adds ~50% of total film thickness per surface. Either mask H6/6H features or machine bores +0.050 mm oversize for a 50 um specification."
relatedProducts: ["kw-408-rotary-actuator", "kw-890-metrology-fixture"]
---

Unlike electroplated nickel—which deposits `100%` on top of the parent metal—anodic aluminum oxide converts the substrate itself. Rough-rule physics across `6061-T6` and `7075-T6` baths is **50% penetration inward, 50% buildup outward**.

For a standard decorative Type II clear coat (`10–15 µm` total film), outward growth per wall is only `5–7 µm`, rarely troubling general `±0.05 mm` clearances. Once an actuator housing specifies **Type III Hardcoat (`50 µm` total film)**, every internal diameter shrinks by `0.050 mm` (`0.025 mm` per wall), seizing `H6` bearing fits and binding `M4 × 0.7` fasteners completely.

## 1. Pre-Plate Bore & Shaft Offset Table

When full anodic wear resistance is required inside the bore itself (such as a dynamic piston cylinder), do not mask—offset the pre-anodize CNC target instead:

| Anodize Class | Total Oxide Film | Radial Growth per Wall | Diameter Shift (Internal Bore) | Pre-Plate CNC Bore Offset |
| --- | --- | --- | --- | --- |
| Chromate Conversion | `< 1.0 µm` | Negligible | `0.000 mm` | Machine direct to final print |
| Type II Sulfuric (Clear/Black) | `12 – 18 µm` | `+0.006 to +0.009 mm` | `−0.012 to −0.018 mm` | `+0.015 mm` on `H7` bores |
| Type III Hardcoat | `45 – 55 µm` | `+0.022 to +0.028 mm` | `−0.045 to −0.055 mm` | `+0.050 mm` or Selective Plug Mask |

## 2. Three Ways to Handle Tapped Fastener Holes

1. **Silicone Taper Plugging (Best for Prototype & Pilot Lots):** Blind and through tapped holes are plugged prior to racking. Threads remain bare aluminum (or pre-treated chromate) and gauge true to `6H` Go/No-Go plugs immediately after unracking.
2. **Oversized Pitch-Diameter Thread Milling (Best for High-Volume Unmasked Parts):** On 5-axis parts with `20+` blind holes where hand-plugging adds labor risk, we helical thread-mill using compensated tool offsets (`H-limit +0.05 mm` pitch diameter) so the post-hardcoat thread gauges `6H`. Note that brittle oxide on sharp `60°` thread crests should not be repeatedly cycled; pair with 304 stainless helical wire inserts if field service requires frequent disassembly.
3. **Post-Anodize Thread & Bore Finishing:** Rack and hardcoat the outer shell first, then return the part to zero-point pallets to finish-bore the `H6` bearing journals and cut clean bare-metal ground threads.

## 3. Calling Out Pre- vs. Post-Plate on Your 2D Print

Eliminate ambiguity on your title block with one explicit note: **`ALL DIMENSIONS AND GD&T APPLY POST-SURFACE TREATMENT UNLESS NOTED OTHERWISE`**, and shade masked conductive or precision bearing zones with a cross-hatched datum boundary on Sheet 2.
