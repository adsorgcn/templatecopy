---
monographNo: "HI-MONO-2026-01"
title: "Battery-Free Piezoelectric Acoustic Telemetry for Structural Timber Creep"
subtitle: "Sub-milliwatt crack-initiation localization across multi-year ambient humidity cycles"
authors:
  - "Jonas Reutlinger"
  - "Clara Lindqvist"
lab: "Chair of Embedded Sensing & Field Instrumentation"
journal: "Proceedings of Robotic Timber Mechanics"
volume: "Vol. 9, Issue 1, pp. 12–43"
year: 2026
date: "2026-03-11"
doi: "10.5555/hi.2026.01"
pages: 32
license: "CC BY 4.0 Open Monograph"
plate: "mesh"
keywords:
  - "Structural Health Monitoring"
  - "Acoustic Emission"
  - "Energy Harvesting"
  - "Timber Creep"
abstract: "Long-span dry-jointed timber trusses undergo seasonal mechano-sorptive creep that can redistribute contact pressures at mortise shoulders years after commissioning. To eliminate battery replacement inside concealed structural cavities, we design a self-triggered piezoelectric acoustic-emission node powered solely by micro-strain transients and indoor diffuse photovoltaics. Deployed across 36 nodes for 18 months, the array localized simulated micro-fracture events within 28 mm while consuming 14 microwatts quiescent power."
bibtex: |
  @article{reutlinger2026batteryfree,
    author  = {Reutlinger, Jonas and Lindqvist, Clara},
    title   = {Battery-Free Piezoelectric Acoustic Telemetry for Structural Timber Creep},
    journal = {Proceedings of Robotic Timber Mechanics},
    volume  = {9},
    number  = {1},
    pages   = {12--43},
    year    = {2026},
    doi     = {10.5555/hi.2026.01}
  }
apa: "Reutlinger, J., & Lindqvist, C. (2026). Battery-free piezoelectric acoustic telemetry for structural timber creep. Proceedings of Robotic Timber Mechanics, 9(1), 12–43. https://doi.org/10.5555/hi.2026.01"
artifactUrl: "https://archive.helvetia-demo.example.org/records/hi-mono-2026-01"
featured: false
draft: false
---

## 1. Zero-Maintenance Instrumentation Inside Concealed Joinery

Structural timber nodes concealed above acoustic ceilings or exterior rain-screens cannot rely on lithium primary cells requiring replacement every four years. At the same time, continuous high-rate waveform digitization (`250 kS/s`) drains conventional wireless sensor nodes within hours.

## 2. Analog Envelope Wake-Up & Time-Difference Localization

Our sensor architecture keeps the microcontroller completely unpowered during quiescent structural equilibrium. A passive piezoelectric transducer drives a zero-bias analog comparator cascade that wakes the time-to-digital timestamp register within `3.4 microseconds` of an elastic stress-wave arrival, recording arrival deltas across four orthogonal wood-screw waveguides.
