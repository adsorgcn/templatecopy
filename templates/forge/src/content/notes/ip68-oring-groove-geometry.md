---
docNo: "DFM-02"
title: "Static Face and Radial O-Ring Gland Geometry for IP68 Submersion Enclosures"
description: "How to dimension gland fill ratio, compression squeeze, lead-in chamfers and non-helical surface lay so machined housings pass 2.0 to 30 bar helium and hydrostatic tests."
date: 2026-10-28
author: "arvid-lindqvist"
topic: "Sealing & IP68"
tags: ["IP68", "O-Ring Design", "FKM Elastomer", "Surface Roughness", "Subsea"]
drawing: "oring-gland"
keyRule: "Target 18–25% cross-sectional squeeze on static face seals, <= 78% maximum gland fill after thermal swell, and Ra 0.4 um circumferential lay."
relatedProducts: ["kw-204-bulkhead-gland", "kw-512-telemetry-enclosure"]
---

Over-compressing an elastomer cord inside an undersized CNC groove is the single most common failure we catch during incoming customer DFM reviews. Rubber is nearly incompressible (`Poisson ratio ≈ 0.499`): if groove width does not leave room for lateral expansion and thermal swell, closing the lid acts like a hydraulic jack—bowing thin covers between screws and extruding the O-ring into the flange gap.

## 1. Static Face vs. Radial Piston Squeeze Targets

Choose static face sealing whenever flange width permits; it tolerates wider machining bands and zero assembly insertion drag. Switch to radial piston grooves for cylindrical canisters and bulkhead connectors where axial bolt preload must land metal-to-metal against an anti-vibration shoulder.

| Seal Configuration | Cord Cross-Section (`CS`) | Recommended Squeeze | Max Gland Volume Fill | Groove Floor Roughness |
| --- | --- | --- | --- | --- |
| Static Face Gland | `1.78 – 2.62 mm` | `20% – 26%` | `75% – 80%` | `Ra 0.8 µm` (no radial scratches) |
| Static Radial Bore | `1.78 – 3.53 mm` | `15% – 22%` | `75% – 78%` | `Ra 0.4 µm` (plunge burnished) |
| Dynamic Slow Rotary | `2.62 – 3.53 mm` | `8% – 13%` | `70% – 75%` | `Ra 0.2 – 0.4 µm` shaft (`>= 50 HRC` / Hardcoat) |

## 2. Lead-In Chamfers and Burr-Free Thread Crossings

An unchamfered bore edge slices a micro-ribbon off a `Shore 75A` FKM seal on the very first assembly stroke—an invisible defect that passes bench air-decay testing at `0.5 bar` yet leaks at `15 bar` water depth.

1. **Specify a `15°–20°` lead-in chamfer** (`1.2 – 1.8 mm` axial length) blended with a `R 0.3 mm` tangent transition into the sealing bore. Never use a `45°` deburring chamfer for radial piston insertion; `45°` pinches rather than compresses the elastomer.
2. **Step threads below the seal bore:** If an external locknut thread precedes a radial O-ring journal, keep the thread major diameter at least `0.4 mm` smaller than the sealing bore diameter so the elastomer never drags across thread crests.

## 3. Why Surface Lay Direction Matters as Much as `Ra`

An average roughness value (`Ra 0.8 µm`) alone does not prevent gas or low-surface-tension fluid creep. A single-point lathe feed creates a continuous spiral groove from outside to inside; milling across a narrow flange perimeter with radial cutter marks bridges the seal width. On every `{{site.name}}` IP68 print, toolpaths follow the groove centerline so finishing lay runs **parallel to the seal perimeter**, never across it.
