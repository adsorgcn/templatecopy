---
partNo: "KW-630"
name: "Skived Fin Heat-Sink & Liquid Cold-Plate Chassis"
category: "Thermal & Fluid"
summary: "High-aspect-ratio skived fin array paired with CNC-milled serpentine coolant channels, friction-stir welded cover plate and lapped IGBT contact pad."
drawing: "heatsink-array"
hsCode: "8419.50.00"
primaryAlloy: "6061-T6 / C11000 Copper"
headlineTolerance: "0.012 mm flatness"
surfaceRoughness: "Ra 0.4 µm pad"
protectionRating: "6.0 bar Proof Tested"
envelopeMm: "240.0 × 160.0 × 34.0 mm"
unitMassKg: 1.15
nreUsd: 1450
baseLeadDays: 11
sampleKitId: "alloy-swatch"
featured: true
order: 4
tiers:
  - qty: 25
    label: "Prototype"
    unitUsd: 74.00
    leadDays: 11
  - qty: 250
    label: "Pilot"
    unitUsd: 51.00
    leadDays: 16
  - qty: 1000
    label: "Production"
    unitUsd: 38.40
    leadDays: 21
  - qty: 5000
    label: "Annual Blanket"
    unitUsd: 31.90
    leadDays: 26
callouts:
  - pin: "01"
    subCode: "KW-630-A"
    title: "High-Density Skived Fins"
    tolerance: "0.50 mm fin / 1.20 mm pitch"
    material: "Monolithic Skived 6063/C11000"
    qcTest: "Airflow pressure-drop bench check"
  - pin: "02"
    subCode: "KW-630-B"
    title: "Lapped Semiconductor Pad"
    tolerance: "0.012 mm per 100 mm flatness"
    material: "Fly-Cut Diamond Finish"
    qcTest: "Optical interferometry flatness map"
  - pin: "03"
    subCode: "KW-630-C"
    title: "Serpentine Micro-Channel"
    tolerance: "±0.025 mm channel width"
    material: "High-Speed Trochoidal Mill"
    qcTest: "Flow-rate & ΔP hydraulic curve"
  - pin: "04"
    subCode: "KW-630-D"
    title: "Friction-Stir Weld Seam"
    tolerance: "100% void-free solid bond"
    material: "FSW Flush-Milled Cap"
    qcTest: "Ultrasonic C-scan + 6.0 bar burst"
  - pin: "05"
    subCode: "KW-630-E"
    title: "SAE Straight-Thread Ports"
    tolerance: "G 1/4 & ORB O-ring boss"
    material: "CNC Form-Milled Seat"
    qcTest: "Dry-air decay leak test"
  - pin: "06"
    subCode: "KW-630-F"
    title: "Spring-Clip Dowel Holes"
    tolerance: "Ø 4.000 +0.012 / -0.000 mm"
    material: "Reamed H7 Alignment Pins"
    qcTest: "CMM positional verification"
dimensions:
  - code: "DIM-01"
    feature: "Power Module Thermal Contact Zone"
    nominal: "140.0 × 90.0 mm"
    tolerance: "0.012 mm flatness · Ra 0.4"
    gauge: "Optical Flatness Scanner"
  - code: "DIM-02"
    feature: "Skived Fin Height & Pitch Uniformity"
    nominal: "22.00 mm fin height"
    tolerance: "±0.10 mm height / ±0.04 mm pitch"
    gauge: "Vision Coordinate System"
  - code: "DIM-03"
    feature: "Coolant Manifold Port Thread Axis"
    nominal: "2× G 1/4 BSPP"
    tolerance: "⊥ 0.020 mm to seal face"
    gauge: "Thread Plug + Squareness Gauge"
  - code: "DIM-04"
    feature: "Baseplate Thickness Under TIM Pad"
    nominal: "4.500 mm"
    tolerance: "±0.025 mm"
    gauge: "Ultrasonic Thickness Probe"
---

## Monolithic Thermal Path Without Brazing Filler Resistance

Power inverter modules and edge-AI compute blades suffer severe thermal interface penalties when fins are epoxied or soldered onto separate baseplates. By skiving `0.5 mm` fins directly out of solid wrought bar or oxygen-free `C11000` copper and friction-stir welding the liquid manifold cap on the reverse face, `KW-630` preserves 100% parent-metal thermal conductivity.

After welding, the semiconductor mounting land receives a final stress-free diamond fly-cut to `0.012 mm` per `100 mm` flatness so thin phase-change TIM pads wet out uniformly without pumping out over thermal cycles.
