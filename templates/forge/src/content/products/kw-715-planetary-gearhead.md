---
partNo: "KW-715"
name: "Zero-Backlash Helical Planetary Gearhead Stage"
category: "Actuators & Motion"
summary: "Matched planetary carrier, wire-EDM internal ring spline and ground 17-4PH planet pins engineered for <3 arc-min robotic transmission assemblies."
drawing: "planetary-gearhead"
hsCode: "8483.40.50"
primaryAlloy: "17-4PH / 7075-T6 / Case-Hardened Alloy"
headlineTolerance: "±0.004 mm"
surfaceRoughness: "Ra 0.3 µm"
protectionRating: "< 2.5 arc-min"
envelopeMm: "Ø 90.0 × 64.0 mm"
unitMassKg: 0.82
nreUsd: 1600
baseLeadDays: 12
sampleKitId: "actuator-kit"
featured: true
order: 5
tiers:
  - qty: 25
    label: "Prototype"
    unitUsd: 89.00
    leadDays: 12
  - qty: 250
    label: "Pilot"
    unitUsd: 61.50
    leadDays: 17
  - qty: 1000
    label: "Production"
    unitUsd: 44.80
    leadDays: 22
  - qty: 5000
    label: "Annual Blanket"
    unitUsd: 37.20
    leadDays: 27
callouts:
  - pin: "01"
    subCode: "KW-715-A"
    title: "Monolithic Straddle Carrier"
    tolerance: "±0.004 mm pin chord spacing"
    material: "17-4PH H900 Single-Piece Cage"
    qcTest: "CMM 3-bore angular division audit"
  - pin: "02"
    subCode: "KW-715-B"
    title: "Internal Ring Spline"
    tolerance: "DIN Class 5 tooth profile"
    material: "Nitrided Ring + Skim EDM"
    qcTest: "CMM involute gear-tooth scan"
  - pin: "03"
    subCode: "KW-715-C"
    title: "Crowned Helical Planets"
    tolerance: "18° helix · Ra 0.3 flank"
    material: "Carburized 58–60 HRC Steel"
    qcTest: "Double-flank roll tester trace"
  - pin: "04"
    subCode: "KW-715-D"
    title: "Needle Roller Journals"
    tolerance: "+0.000 / -0.006 mm (g5)"
    material: "Centerless Ground Pins"
    qcTest: "Air-ring micrometer sorting"
  - pin: "05"
    subCode: "KW-715-E"
    title: "Clamping Sun Input Hub"
    tolerance: "0.005 mm dynamic balance"
    material: "Balanced Balanced Collar"
    qcTest: "6,000 RPM dynamic runout rig"
  - pin: "06"
    subCode: "KW-715-F"
    title: "Output ISO Flange Face"
    tolerance: "0.008 mm axial runout"
    material: "Hard-Turned Datum Shoulder"
    qcTest: "Loaded torsional hysteresis test"
dimensions:
  - code: "DIM-01"
    feature: "Planet Pin Bore Pitch Circle & Angularity"
    nominal: "3× Ø 12.000 on PCD 52.000"
    tolerance: "⌀ 0.005 mm true position"
    gauge: "Bridge CMM Ruby Star Probe"
  - code: "DIM-02"
    feature: "Output Pilot Spigot Diameter"
    nominal: "Ø 64.000 mm"
    tolerance: "-0.009 / -0.022 mm (g6)"
    gauge: "Snap Air Micrometer"
  - code: "DIM-03"
    feature: "Input Motor Shaft Clamp Bore"
    nominal: "Ø 14.000 mm"
    tolerance: "+0.011 / -0.000 mm (H6)"
    gauge: "Calibrated Cylindrical Air Plug"
  - code: "DIM-04"
    feature: "Assembled Torsional Backlash at 2% Rated Torque"
    nominal: "0.0 arc-min"
    tolerance: "≤ 2.5 arc-min bidirectional"
    gauge: "Optical Encoder Hysteresis Bench"
---

## Straddle-Supported Carrier Stiffness Under Shock Loads

Cantilevered planet pins deflect under peak servo deceleration, causing edge-loading across gear flanks and premature pitting. `KW-715` machines a double-wall straddle carrier from a single `17-4PH` precipitation-hardened billet, boring both upper and lower pin journals in one spindle orientation so pin parallelism stays inside `0.004 mm`.

Each gearset can be supplied as loose matched sub-components for integration inside your proprietary actuator casting or delivered fully greased, preloaded and backlash-certified with serialized hysteresis plots.
