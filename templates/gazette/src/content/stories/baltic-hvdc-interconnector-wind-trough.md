---
dispatchCode: "MW-418-03"
title: "Baltic HVDC Interconnector Reverses Flow at 04:30 UTC as Offshore Hydro Cushion Absorbs Wind Trough"
deck: "Day-ahead clearing softened 2.1% to €61.40/MWh after Solis Grid Interconnector unlocked 1,400 MW of automated bi-directional fast-frequency reserve."
summary: "Despite an overnight calm that cut coastal wind generation by 3.8 GW across the eastern basin, new converter-station firmware on the Baltic HVDC Grid flipped 1,400 MW of Nordic hydro power southward in under ninety seconds, preventing a morning industrial price spike."
desk: "energy"
deskLabel: "Grid & Energy"
dateline: "REYKJAVIK & BALTIC CABLE DESK"
filedAt: "05:49 UTC"
date: "2026-04-18"
author: "Henrik Solberg"
authorRole: "Senior Grid & Interconnector Editor"
readMinutes: 5
featured: true
leadStory: false
wireBullets:
  - "Baltic HVDC Day-Ahead (BHVD) settled at €61.40/MWh (-2.1%), defying a 3.8 GW coastal wind drop between 02:00 and 05:30 UTC."
  - "Solis Cable Bipolar Link 2 executed a 1,400 MW polarity reversal in 84 seconds under new synthetic-inertia rules."
  - "Electrolysis and foundry power buyers locked Q3 baseload strips at €58.75/MWh, narrowing the nordic-continental spread to €6.20."
marketDelta:
  ticker: "BHVD"
  label: "Baltic HVDC Day-Ahead"
  value: "€61.40/MWh"
  change: "-2.1%"
  direction: "down"
keyMetric:
  label: "HVDC Ramp Velocity"
  value: "1,400 MW / 84s"
  context: "Voltage-source converter polarity reversal during 04:30 UTC wind trough"
chartPlate: "hvdc-load"
chartCaption: "Figure 3 — 24-hour Baltic HVDC subsea cable load profile (MW net transfer) and day-ahead hourly clearing (€/MWh) across the 04:30 UTC wind-trough ramp."
sources:
  - "Baltic HVDC Grid Consortium Telemetry Log 2026-04-18"
  - "Solis Grid Interconnector Balancing Settlement Notice #89"
---

Industrial power desks braced on Friday evening for a familiar spring volatility pattern: a high-pressure ridge stalling across the eastern coastal shelf, forecast to drop offshore wind output from 6.1 GW to 2.3 GW right as continuous-process smelters and wafer fabs ramped Saturday shift loads. In prior quarters, that four-hour wind trough routinely pushed morning balancing prices above €115/MWh.

Instead, day-ahead and intraday clearing across the Baltic HVDC Grid settled **2.1% lower at €61.40/MWh**. Telemetry published at `05:15 UTC` by the [Baltic HVDC Grid Clearing Portal](https://grid-clearing.example.org/hvdc-flows) shows that Bipolar Link 2 — upgraded last month with voltage-source converter (VSC) synthetic inertia firmware — reversed net transfer from 420 MW northbound to **1,400 MW southbound** in eighty-four seconds at `04:30 UTC`.

## Why Fast-Ramp Subsea Firmware Changes Industrial Hedging

Legacy line-commutated HVDC cables required up to fifteen minutes of dead-band de-energization before flipping power direction, forcing grid operators to hold expensive gas-peaker spinning reserves ashore during dawn ramp hours. VSC multi-terminal control eliminates that dead band:

1. **Automated Frequency Droop Trigger:** When eastern synchronous frequency dipped to `49.91 Hz` at `04:29 UTC`, converter stations drew directly from northern pumped-hydro reservoirs without manual dispatcher intervention.
2. **Compressed Regional Basis Spreads:** The price spread between northern hydro zones and continental industrial nodes narrowed to **€6.20/MWh**, down from a 90-day rolling average of €14.80/MWh.
3. **Foundry Power Purchase Certainty:** High-load silicon crystal pullers, which tolerate zero voltage sag above 40 milliseconds, recorded zero harmonic excursions during the 1.4 GW step change.

## Transformer Bottlenecks Remain the Binding Constraint Ashore

While subsea converter availability reached 99.4% this week, onshore step-down substation upgrades still lag behind interconnector capacity. Two 400-kV autotransformers scheduled for the Southern Estuary Node remain delayed by grain-oriented electrical steel lead times stretching to forty-six weeks, keeping intraday congestion caps at 1,450 MW through late August.
