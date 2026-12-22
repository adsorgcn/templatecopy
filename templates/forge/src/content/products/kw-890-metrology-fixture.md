---
partNo: "KW-890"
name: "Kinematic Datum Pallet & CMM Inspection Fixture"
category: "Metrology & Tooling"
summary: "Stress-relieved anodized tooling baseplate with ground steel kinematic bushings, quick-release toggle nests and laser-engraved CMM datum spheres."
drawing: "cmm-probe"
hsCode: "9031.80.90"
primaryAlloy: "7075-T6 + Hardened Tool Steel"
headlineTolerance: "±0.003 mm"
surfaceRoughness: "Ra 0.2 µm locators"
protectionRating: "Lab Repeat < 3 µm"
envelopeMm: "300.0 × 220.0 × 28.0 mm"
unitMassKg: 2.35
nreUsd: 800
baseLeadDays: 10
sampleKitId: "alloy-swatch"
featured: true
order: 6
tiers:
  - qty: 25
    label: "Prototype"
    unitUsd: 112.00
    leadDays: 10
  - qty: 250
    label: "Pilot"
    unitUsd: 78.00
    leadDays: 15
  - qty: 1000
    label: "Production"
    unitUsd: 59.50
    leadDays: 20
  - qty: 5000
    label: "Annual Blanket"
    unitUsd: 49.80
    leadDays: 25
callouts:
  - pin: "01"
    subCode: "KW-890-A"
    title: "Ground Cast-Tooling Plate"
    tolerance: "0.008 mm overall flatness"
    material: "Stress-Relieved 7075-T651"
    qcTest: "Electronic level & granite CMM scan"
  - pin: "02"
    subCode: "KW-890-B"
    title: "Hardened RPS Datum Pins"
    tolerance: "±0.003 mm center-to-center"
    material: "60 HRC Ground Round/Diamond"
    qcTest: "Master gauge-ring calibration"
  - pin: "03"
    subCode: "KW-890-C"
    title: "Ceramic Reference Sphere"
    tolerance: "Sphericity ≤ 0.0005 mm"
    material: "Grade 5 Ruby / Si3N4 Ball"
    qcTest: "Traceable artifact calibration sheet"
  - pin: "04"
    subCode: "KW-890-D"
    title: "Probe Clearance Windows"
    tolerance: "5-axis stylus access ≥ 45°"
    material: "Chamfered Relief Pockets"
    qcTest: "Offline CMM collision simulation"
  - pin: "05"
    subCode: "KW-890-E"
    title: "Zero-Point Pull Studs"
    tolerance: "0.002 mm clamp repeatability"
    material: "Case-Hardened Receiver Spigots"
    qcTest: "50-cycle load/unload gauge R&R"
  - pin: "06"
    subCode: "KW-890-F"
    title: "Laser Coordinate Legend"
    tolerance: "Datum A / B / C schema"
    material: "High-Contrast Anodize Etch"
    qcTest: "Visual & barcode verification"
dimensions:
  - code: "DIM-01"
    feature: "Primary Datum A Rest Pad Coplanarity (3× Pads)"
    nominal: "Z = 28.000 mm"
    tolerance: "±0.003 mm coplanarity"
    gauge: "Bridge CMM High-Accuracy Z-Scan"
  - code: "DIM-02"
    feature: "Round-to-Diamond Locator Pin Span"
    nominal: "240.000 mm"
    tolerance: "±0.004 mm at 20.0 °C"
    gauge: "CMM Temperature-Compensated Routine"
  - code: "DIM-03"
    feature: "Zero-Point Receiver Bore Grid"
    nominal: "200.000 mm pitch"
    tolerance: "±0.003 mm"
    gauge: "Master Zero-Point Subplate Test"
  - code: "DIM-04"
    feature: "10-Operator Gauge R&R Study (%GRR)"
    nominal: "0.0% variance"
    tolerance: "< 6.5% of part tolerance"
    gauge: "30-Trial ANOVA Capability Protocol"
---

## Identical Datums on the Factory Floor and the Customer's Receiving Lab

Cross-border hardware disputes almost always stem from mismatched inspection fixturing between the supplier's outgoing CMM and the buyer's incoming quality lab. Whenever we tool up a high-volume OEM housing, we machine matched pairs of `KW-890` kinematic inspection pallets—keeping Fixture `#01` in our `20 °C` bridge CMM room and shipping Fixture `#02` directly to your receiving engineering team alongside a shared `<6.5%` Gauge R&R correlation study.
