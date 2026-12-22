---
code: PRJ-2026-03
title: Northfork Solar Dissolved-Oxygen & Thermal Buoy Array
summary: Eight autonomous LoRaWAN water-quality buoys monitoring dissolved oxygen, water temperature, conductivity, and turbidity across Northfork Weir and its mill-lade confluence.
basin: Northfork Weir
category: Open Water Telemetry
status: Telemetry Live
targetUsd: 26400
fundedUsd: 26400
metricLabel: Solar buoys streaming
metricValue: 8 / 8 stations live
sensorsDeployed: 8
plate: telemetry-buoy
reachTag: Reach NW-01–08 · 84m ASL
grantCycle: FY 2026 Fully Funded
order: 3
milestones:
  - date: "2026-02-11"
    title: Open PCB assembly & optical sonde bench calibration
    state: completed
    note: Two-point 0% and 100% air-saturated water calibration logged for all 8 probes.
  - date: "2026-04-25"
    title: Helical bed mooring & LoRaWAN gateway installation
    state: completed
    note: Mounted receiver mast on Old Mill Weir House roof with 14 km line-of-sight.
  - date: "2026-08-16"
    title: Summer low-flow thermal stratification alert feed
    state: completed
    note: Detected 21.4°C afternoon thermal pocket above mill weir; triggered bypass flow adjustment.
  - date: "2026-12-10"
    title: Q4 bio-fouling wiper inspection & battery audit
    state: active
    note: All 8 LiFePO4 cells holding >94% state-of-charge entering winter solstice.
---

## Why Water Data Must Belong to the Public Commons

Spot sampling a river once a month with a handheld meter misses `99%` of ecological stress events: pre-dawn dissolved-oxygen sags during warm July nights, flash road-runoff conductivity spikes, and post-storm sediment plumes. Worse, when water telemetry sits behind proprietary vendor dashboards, civic groups and downstream anglers cannot audit basin health independently.

Every buoy built under **PRJ-2026-03** transmits signed, unencrypted readings every 15 minutes directly into the public domain under `CC0 1.0`.

## Hardware Stack & Operating Ledger

- **Optical Luminescent DO Probe:** Submersible sonde suspended at `1.20 m` depth measuring `0.0–20.0 mg/L` (`±0.1 mg/L`) without membrane replacement.
- **Solar & Winter Autonomy:** 12-watt monocrystalline top plate paired with a `24 Ah LiFePO4` pack calculated for 18 consecutive overcast winter days.
- **Audited Daily Cost:** Hardware amortization, quarterly calibration standards, and gateway relay hosting average exactly `$2.75` per station-day. Raw CSV and JSON feeds are mirrored at [Northfork Live Telemetry Endpoint](https://data.example.org/watershed-trust/northfork-buoys).
