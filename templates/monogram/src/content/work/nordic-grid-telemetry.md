---
code: "WRK-2024-03"
year: "2023–2024"
yearSort: 2024
clientSystem: "Nordic Grid Telemetry"
title: "Substation Fault State-Machine & Calm Alarm Hierarchy"
summary: "Re-engineered real-time grid frequency telemetry boards and alarm escalation workflows for regional high-voltage dispatch operators."
sector: "Energy Infrastructure & SCADA Telemetry"
role: "Lead Interface Architect (Advisory)"
duration: "8 months · Fixed-phase + retainer"
outcomeMetric: "-58% alarm triage latency"
outcomeDetail: "Eliminated chromatic alarm saturation so operators isolate cascading feeder faults in under 19 seconds."
diagram: "state-machine"
deliverables:
  - "Deterministic 5-state alarm acknowledgement statechart"
  - "Monochrome-by-default single-line schematic symbol library"
  - "Shift-handover ledger & immutable incident timeline"
  - "24-hour dark-room calibrated Night Study palette"
stack:
  - "SVG Vector Schematics"
  - "WebSockets Telemetry"
  - "Finite State Machines"
  - "ISO 11064 Ergonomics"
metrics:
  - label: "Fault Isolation Time"
    value: "18.4 sec"
    context: "Down from 44 seconds during simulated cascading storm faults"
  - label: "Chromatic Noise"
    value: "-82%"
    context: "Reserved saturated vermilion strictly for unacknowledged Tier-1 trips"
  - label: "Shift Handover Clarity"
    value: "98.6%"
    context: "Operator comprehension score across 120 logged shift transitions"
featured: true
order: 3
---

## Architectural Context

Legacy utility control screens treat every telemetry fluctuation as an emergency: bright green for nominal feeders, amber for routine maintenance locks, cyan for reactive power, and blinking red for faults. When an ice storm trips fourteen substations simultaneously, the wall becomes unreadable confetti.

Nordic Grid Telemetry engaged my practice to establish a **calm control-room grammar** where color carries strict semantic scarcity.

## Structural Decisions

1. **Grayscale Nominal Baseline**: Healthy grid topology renders entirely in neutral ink and `1px` hairlines. When nothing is broken, nothing glows. Saturated vermilion appears exclusively when an operator action is required.
2. **Explicit Acknowledgement State Machine**: Every feeder event moves predictably through `NOMINAL → TRIPPED → ACKNOWLEDGED → ISOLATED → RESTORED`. Visual weight steps down the moment an operator claims ownership of a fault, keeping newly arriving anomalies unmistakable.
3. **Shift-Handover Dossier**: Replaced free-text sticky notes with a structured chronological ledger tied directly to substation breaker IDs and UTC timestamps.

## Outcome

In full-scale simulator stress tests with twelve dispatchers, time-to-isolation on cascading feeder faults dropped by 58%, and the visual standard became the baseline specification for three subsequent regional control centers.
