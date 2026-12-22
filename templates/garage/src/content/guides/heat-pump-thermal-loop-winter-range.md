---
bulletinNo: "TSB-27-03"
title: "Inside Your EV’s Heat-Pump & Dielectric Coolant Loop: Protecting Winter Range and DC Fast-Charge Speed"
description: "How proportional multi-port thermal valves scavenge inverter waste heat at -10°C, why 120 grams of missing refrigerant throttles fast charging, and why coolant conductivity matters."
date: 2026-12-06
author: "darius-thorne"
category: "800V Thermal Systems"
schematic: "hv-coolant-loop"
keySpec: "< 5 µS/cm Coolant · ±5 g Refrigerant Mass"
relatedService: "ac-heatpump-service"
featured: true
draft: false
---

## One Integrated Thermal Network, Three Jobs

Early first-generation electric cars treated cabin heating and battery cooling as detached islands: a resistive `5 kW` PTC toaster coil warmed the windscreen while draining winter range by `30%`, and a simple radiator fan cooled the drive motor. Contemporary `400V` and `800V` architectures merge cabin, traction pack, power electronics and DC fast-charge preconditioning through a **brazed refrigerant-to-coolant chiller plate** and an electronically indexed **multi-port rotary coolant manifold**.

At `-8°C` highway cruising, the system deliberately runs the drive inverter in a slightly lossier switching map or harvests stator heat, transfers that thermal energy across the chiller evaporator into the refrigerant loop, steps it up via the high-voltage scroll compressor, and warms the cabin at a Coefficient of Performance (`COP`) of `2.4 to 3.2` — using less than half the battery watt-hours of pure resistive heat.

## Two Silent Degradations That Cut Range & Fast-Charge kW

Because there is no visible radiator cap steaming at the traffic lights, thermal-loop drift hides behind subtle symptoms until a fault code latches:

1. **Refrigerant Charge Under-Weight (`-15%` to `-25%`):** Elastomeric O-rings and shaft seals naturally permeate `25 g to 45 g` of refrigerant per year. On a compact `680 g` R-1234yf heat-pump loop, losing `130 g` barely registers on mild spring commutes — yet during a summer `220 kW` DC fast-charge session, the battery chiller plate starves of liquid subcooling. Cell temperatures hit `48°C` four minutes early and the Battery Management System (BMS) cuts charging power in half.
2. **Rising Battery Glycol Conductivity (`> 5 µS/cm`):** Traction battery cooling plates circulate specially inhibited, **de-ionised low-conductivity coolant**. Over four to five years, inhibitor depletion and aluminum oxide leaching raise electrical conductivity, while topping up with ordinary hardware-store green antifreeze (`2,500+ µS/cm`) creates an immediate high-voltage ground-fault hazard if any internal seal weeps.

## What Our Bay 01 & Bay 06 Thermal Audit Measures

- **Closed-Loop Refrigerant Mass Verification:** Recovering, dehydrating under `< 500 micron` deep vacuum, verifying zero pressure decay, and weighing back the exact gram specification (`±5 g`) through a dedicated **non-conductive POE oil** hose manifold.
- **Rotary Valve End-Stop Calibration & Vacuum Bleed:** Commanding the proportional coolant manifold through every port index via CAN-FD diagnostics while refilling under `-0.85 bar` venturi vacuum — purging trapped air pockets that cause cabin gurgling and localized inverter hot-spots.
