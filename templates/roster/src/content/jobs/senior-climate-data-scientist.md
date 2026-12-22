---
code: DS-109
title: Senior Climate & Watershed Data Scientist
summary: Build high-resolution snowpack runoff ensembles, fuel-moisture grids, and compact on-device hazard forecasts for offline field tablets.
company: cinder-maps
discipline: data
level: Senior
workMode: Remote
locationNote: Remote · Americas (UTC-9 to UTC-3)
salaryMin: 150000
salaryMax: 178000
equity: 0.14% – 0.24% options
utcMin: -9
utcMax: -3
teamCoreStartUtc: 15
teamCoreEndUtc: 23
minOverlapHours: 4
pinned: false
posted: 2026-12-12
validThrough: 2027-02-12
applyUrl: https://careers.example.org/cinder-maps/ds-109
stack:
  - Python
  - Xarray / Zarr
  - DuckDB
  - Rust / PyO3
  - Geospatial Raster
rituals:
  - Weekly model calibration review against SNOTEL & stream-gauge stations
  - Calm Americas-only working hours (minimum 4h overlap)
  - Upstream open-source contributions encouraged on company time
benefits:
  - 100% employer-covered family medical, dental, and vision insurance
  - Three paid volunteer weeks annually for conservation or emergency response
  - $2,500 workstation + $1,500 outdoor field kit allowance
  - Transparent base pay with zero location penalty across the Americas
process:
  - step: Intro call with Chief Scientist
    duration: 30 minutes
    detail: Discuss your spatial modeling background, verification habits, and UTC overlap.
  - step: Paid raster downscaling notebook ($350 honorarium)
    duration: 3 hours async
    detail: Evaluate calibration error across elevation bands on a compact watershed dataset.
  - step: Technical walkthrough with Data & Cartography engineers
    duration: 60 minutes
    detail: Discuss quantization strategies to ship forecasts inside 40MB offline delta bundles.
  - step: Offer within 48 hours
    duration: 2 days
    detail: Every interviewee receives candid written notes within 72 hours.
---

Field hydrologists and fire behavior analysts don't just want a single point prediction—they need calibrated uncertainty bands that fit inside an offline tablet pack before they drive out of cellular coverage at dawn.

## What you will build

- **Topography-aware downscaling:** Blend coarse synoptic weather ensembles with 10-meter LiDAR aspect, canopy density, and cold-air drainage models across mountain watersheds.
- **Quantized raster packaging:** Work with our Rust systems engineers to compress 72-hour soil-moisture and runoff probability grids by 12× without distorting extreme-tail thresholds.
- **Honest verification dashboards:** Publish continuous Brier-score and reliability diagrams comparing our forecasts against physical stream gauges and remote automated weather stations.
