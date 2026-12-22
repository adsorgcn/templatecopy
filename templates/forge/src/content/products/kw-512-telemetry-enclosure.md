---
partNo: "KW-512"
name: "5-Axis Milled RF & Subsea Telemetry Enclosure"
category: "Sealed Enclosures"
summary: "Monolithic pocketed aluminum chassis with integral EMI isolation ribs, conductive chromate gasket step and 2.0 bar helium-tested perimeter seal."
drawing: "milled-enclosure"
hsCode: "8538.10.00"
primaryAlloy: "6061-T6 / 7075-T6 / 316L"
headlineTolerance: "±0.010 mm"
surfaceRoughness: "Ra 0.8 µm"
protectionRating: "IP68 / 85 dB EMI"
envelopeMm: "186.0 × 124.0 × 46.0 mm"
unitMassKg: 0.68
nreUsd: 950
baseLeadDays: 10
sampleKitId: "enclosure-kit"
featured: true
order: 2
tiers:
  - qty: 25
    label: "Prototype"
    unitUsd: 62.00
    leadDays: 10
  - qty: 250
    label: "Pilot"
    unitUsd: 41.80
    leadDays: 15
  - qty: 1000
    label: "Production"
    unitUsd: 29.90
    leadDays: 20
  - qty: 5000
    label: "Annual Blanket"
    unitUsd: 24.10
    leadDays: 25
callouts:
  - pin: "01"
    subCode: "KW-512-A"
    title: "Monolithic Billet Tub"
    tolerance: "1.40 ±0.05 mm wall stability"
    material: "6061-T651 Rolled Plate"
    qcTest: "Ultrasonic wall gauge & CMM profile"
  - pin: "02"
    subCode: "KW-512-B"
    title: "RF Isolation Cavity Ribs"
    tolerance: "±0.015 mm step height"
    material: "Integral Milled Partition"
    qcTest: "Optical flatness scan across rib tops"
  - pin: "03"
    subCode: "KW-512-C"
    title: "Conductive Gasket Land"
    tolerance: "Ra 0.8 µm · <2.5 mΩ contact"
    material: "Selective Trivalent Chromate"
    qcTest: "4-wire Kelvin surface resistance test"
  - pin: "04"
    subCode: "KW-512-D"
    title: "Dual-Groove O-Ring Track"
    tolerance: "2.40 ±0.03 mm gland depth"
    material: "Dovetail Captive Channel"
    qcTest: "100% pressure decay & helium sniff"
  - pin: "05"
    subCode: "KW-512-E"
    title: "Wire-Insert Bosses"
    tolerance: "M3 × 0.5 6H pull-tested"
    material: "304 Wire Thread Inserts"
    qcTest: "Go/No-Go plug gauge & torque audit"
  - pin: "06"
    subCode: "KW-512-F"
    title: "Bulkhead Connector Ports"
    tolerance: "+0.025 / -0.000 mm D-flat"
    material: "5-Axis Angled Side Milling"
    qcTest: "Pin-gauge & mating connector check"
dimensions:
  - code: "DIM-01"
    feature: "Lid-to-Chassis Perimeter Seal Flatness"
    nominal: "186.0 × 124.0 mm"
    tolerance: "0.020 mm total flatness"
    gauge: "Bridge CMM Multi-Point Grid"
  - code: "DIM-02"
    feature: "Captive O-Ring Gland Depth"
    nominal: "2.400 mm"
    tolerance: "±0.030 mm · Ra 0.8"
    gauge: "Optical Depth Micrometer + CMM"
  - code: "DIM-03"
    feature: "RF Cavity Divider Rib Coplanarity"
    nominal: "32.000 mm"
    tolerance: "±0.015 mm to lid datum"
    gauge: "CMM Z-Axis Touch Trigger"
  - code: "DIM-04"
    feature: "PCB Mounting Standoff Pattern (14× M3)"
    nominal: "Grid per STEP"
    tolerance: "⌀ 0.030 mm true position"
    gauge: "CMM Automated Thread Center Routine"
---

## Selective Masking for Dual Environmental & EMI Sealing

Outdoor radio heads and marine telemetry nodes need corrosion-proof hard anodizing on the exterior while maintaining sub-milliohm electrical continuity across internal RF cavity walls and lid landings. We apply precision die-cut masking films after chromate conversion so internal EMI gasket lands remain conductive while external surfaces receive full anodized UV and salt-fog protection.

For volumes exceeding `2,500 pcs/year`, our engineering team can transition the outer tub to our `450T` vacuum high-pressure die-casting cell (`ADC12`) and finish-machine the sealing lands, cavity tops and bulkhead threads on palletized horizontal centers—cutting unit piece cost by `34–42%`.
