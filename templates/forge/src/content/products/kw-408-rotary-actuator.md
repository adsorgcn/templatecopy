---
partNo: "KW-408"
name: "Hollow-Shaft Sealed Rotary Actuator Housing"
category: "Actuators & Motion"
summary: "Single-setup 5-axis machined rotary joint shell with concentric H6 bearing seats, dual-lip IP68 shaft gland and Type III hardcoat exterior."
drawing: "rotary-actuator"
hsCode: "8412.90.90"
primaryAlloy: "7075-T6 / 6061-T6 / 316L"
headlineTolerance: "±0.008 mm"
surfaceRoughness: "Ra 0.4 µm"
protectionRating: "IP68 (2.0 bar)"
envelopeMm: "Ø 118.0 × 84.0 mm"
unitMassKg: 0.44
nreUsd: 1200
baseLeadDays: 9
sampleKitId: "actuator-kit"
featured: true
order: 1
tiers:
  - qty: 25
    label: "Prototype"
    unitUsd: 48.00
    leadDays: 9
  - qty: 250
    label: "Pilot"
    unitUsd: 31.50
    leadDays: 14
  - qty: 1000
    label: "Production"
    unitUsd: 23.20
    leadDays: 19
  - qty: 5000
    label: "Annual Blanket"
    unitUsd: 19.40
    leadDays: 24
callouts:
  - pin: "01"
    subCode: "KW-408-A"
    title: "7075-T6 Billet Shell"
    tolerance: "±0.008 mm concentricity"
    material: "7075-T651 Wrought Plate"
    qcTest: "Bridge CMM 14-point bore scan"
  - pin: "02"
    subCode: "KW-408-B"
    title: "FKM IP68 Dual-Lip Seal"
    tolerance: "0.20 ±0.03 mm radial squeeze"
    material: "Shore 75A Fluoroelastomer"
    qcTest: "2.0 bar Helium mass-spec leak test"
  - pin: "03"
    subCode: "KW-408-C"
    title: "Ceramic Bearing Seat"
    tolerance: "+0.009 / -0.000 mm (H6)"
    material: "Precision-Bored Si3N4 Seat"
    qcTest: "Pneumatic air-gauge bore sweep"
  - pin: "04"
    subCode: "KW-408-D"
    title: "Helical Pinion Journal"
    tolerance: "±0.005 mm true position"
    material: "17-4PH H900 Ground Sleeve"
    qcTest: "Optical axis runout check"
  - pin: "05"
    subCode: "KW-408-E"
    title: "Anodized Hardcoat"
    tolerance: "45 ±5 µm film build"
    material: "Type III PTFE-Sealed Coat"
    qcTest: "Eddy-current gauge & 500h salt spray"
  - pin: "06"
    subCode: "KW-408-F"
    title: "Laser Serial Matrix"
    tolerance: "0.15 mm cell contrast Grade A"
    material: "UV Fiber Laser UID Etch"
    qcTest: "100% inline vision verification"
dimensions:
  - code: "DIM-01"
    feature: "Primary Cross-Roller Bearing Bore"
    nominal: "Ø 68.000 mm"
    tolerance: "+0.009 / -0.000 mm (H6)"
    gauge: "Bridge CMM Scanning Probe + Air Plug"
  - code: "DIM-02"
    feature: "Stator Pilot Coaxiality to Datum A"
    nominal: "Ø 92.000 mm"
    tolerance: "⌀ 0.008 mm A-B"
    gauge: "Continuous Tactile CMM Circle Scan"
  - code: "DIM-03"
    feature: "Dynamic Rotary Seal Gland Bore"
    nominal: "Ø 44.000 mm"
    tolerance: "+0.016 / -0.000 mm (H7) · Ra 0.4"
    gauge: "Stylus Profilometer + CMM"
  - code: "DIM-04"
    feature: "Output Bolt Circle True Position (8× M4)"
    nominal: "PCD 104.00 mm"
    tolerance: "⌀ 0.025 mm M"
    gauge: "CMM Multi-Stylus Star Probe"
  - code: "DIM-05"
    feature: "Mounting Flange Flatness"
    nominal: "0.000 mm datum plane"
    tolerance: "0.010 mm over Ø 118"
    gauge: "Granite Optical Flat & CMM Plane"
---

## Machining & Workholding Architecture

The `KW-408` rotary actuator shell is machined from stress-relieved billet stock on simultaneous 5-axis trunnion centers using hydraulic expansion mandrels. Keeping both opposing bearing shoulders and the radial seal counterbore in a single clamping sequence eliminates re-chucking stack-up error and holds coaxiality within `0.008 mm` TIR across full production runs.

Before the housing enters the Type III hardcoat anodizing bath, critical `H6` bearing bores and `6H` threaded holes are either masked with custom CNC-turned silicone plugs or over-bored by `0.025 mm` per side so post-plate buildup lands squarely at nominal print midpoint.

## Custom OEM Modifications Supported

- **Bore & Flange Scaling:** Envelope scalable from `Ø 54 mm` wrist joints up to `Ø 240 mm` mobile robotics traction drives from customer STEP files.
- **Connector Bosses:** Angled M12, hybrid power-encoder feedthroughs or custom rectangular O-ring pockets milled in the same 5-axis cycle.
- **Subsea & Hygienic Variants:** Available in `316L` marine stainless steel or `Grade 5 Ti-6Al-4V` for washdown and `300 m` rated underwater thrusters.
