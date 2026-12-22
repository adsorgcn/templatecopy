---
code: "DEPT-01"
bay: "BAY 01–02"
title: "High-Voltage EV & Hybrid Diagnostics"
tagline: "1,000V isolation testing, cell-delta telemetry and airlock-free dielectric coolant loops."
summary: "Level 4 live-work high-voltage diagnostics for 400V and 800V battery electric and plug-in hybrid drivetrains, from megohmmeter isolation checks to vacuum-purged coolant service."
schematic: "hv-coolant-loop"
flatRateFrom: 135
labourHours: "1.0 – 2.4 hrs flat"
turnaround: "Same-Day 16:30"
torqueOrSpec: "1,000V IEC 61557 · > 500 MΩ"
warranty: "24-month / 40,000 km parts & seal warranty"
defaultOpId: "hv-coolant-test"
includedChecks:
  - "1,000V DC megohmmeter isolation test across positive/negative HV rails to chassis ground"
  - "Module-by-module State-of-Health (SOH), millivolt cell-balance spread and internal resistance sweep"
  - "Dielectric battery coolant conductivity test (< 5 µS/cm limit) and -0.85 bar venturi vacuum fill"
  - "Equipotential bonding milliohm test across inverter, onboard AC charger and DC-DC converter"
  - "E-axle reduction gear oil magnetic drain-plug ferrous inspection and refill"
processSteps:
  - step: "01"
    phase: "Safe HV De-Energisation & Lockout"
    tolerance: "0.0V verified · LOTO padlock"
  - step: "02"
    phase: "CAN-FD Cell Telemetry & Megohm Sweep"
    tolerance: "> 500 MΩ · < 15 mV cell delta"
  - step: "03"
    phase: "Vacuum Purge & Conductivity Sign-Off"
    tolerance: "-0.85 bar hold · < 5 µS/cm"
order: 1
---

## Why 400V & 800V Platforms Need Metrology, Not Guesswork

Modern electric and dual-motor hybrid vehicles rarely fail mechanically in the middle of a commute; instead, they trigger preventative **high-voltage isolation warnings** when moisture enters an underbody harness connector, a PTC cabin heater element degrades internally, or aged battery glycol climbs in electrical conductivity. Dealerships routinely quote complete traction pack or drive-unit assemblies because component-level isolation pinpointing isn't in their standard service script.

In **Bays 01 and 02**, every HV diagnostic begins inside a physical barrier perimeter staffed by Level 4 live-work certified technicians. Before touching a fastener, we pull full CAN-FD and DoIP freeze-frame logs, inspect cell-group millivolt balance under load and rest, and isolate individual HV branches (traction inverter, DC fast-charge contactor box, electric A/C scroll compressor, and PTC heater) with a calibrated `1,000V IEC 61557` insulation tester.

## Dielectric Coolant & E-Axle Reduction Gear Maintenance

Even when an EV manufacturer labels drive-unit fluid or battery coolant "long-life," thermal cycling tells a different story:

- **Low-Conductivity Battery Glycol:** Standard automotive ethylene glycol conducts electricity and can trigger immediate HV isolation lockouts if an internal cold-plate O-ring weeps. We test existing fluid in microsiemens per centimetre (`µS/cm`) and refill exclusively under `-0.85 bar` venturi vacuum so zero micro-bubbles cavitate inside the battery cold plate.
- **E-Axle Reduction Transaxles:** High-torque initial break-in sheds fine metallic paste onto magnetic drain plugs during the first `40,000 km`. Replacing the low-viscosity synthetic gear oil and cleaning the magnet extends high-speed bearing life and keeps cabin whine silent.
- **12V / 16V Low-Voltage Auxiliary Health:** Over two-thirds of stranded EV callouts stem from a weak auxiliary AGM or Li-ion 12V/16V bus failing to close the main HV contactors. Every HV visit includes a ripple and quiescent sleep-draw curve check.
