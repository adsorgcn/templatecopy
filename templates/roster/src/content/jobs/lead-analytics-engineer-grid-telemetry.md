---
code: DS-104
title: Lead Analytics Engineer, Grid Telemetry
summary: Model five-minute wholesale tariff curves, battery state-of-charge degradations, and ClickHouse backtest marts across APAC and European power markets.
company: sable-grid
discipline: data
level: Lead
workMode: Remote
locationNote: Remote · APAC & Europe (UTC+1 to UTC+11)
salaryMin: 160000
salaryMax: 190000
equity: 0.15% – 0.28% early-exercise options
utcMin: 1
utcMax: 11
teamCoreStartUtc: 2
teamCoreEndUtc: 10
minOverlapHours: 3
pinned: false
posted: 2026-12-17
validThrough: 2027-02-17
applyUrl: https://careers.example.org/sable-grid/ds-104
stack:
  - ClickHouse
  - Python
  - dbt
  - Apache Arrow
  - Dagster
rituals:
  - Three-hour Eastern Hemisphere sync window (06:00–09:00 UTC)
  - Reproducible backtest snapshots required on every model PR
  - Quarterly recharge Fridays off in addition to 26 leave days
benefits:
  - 10-year option exercise window for all employees
  - $3,000 home solar, battery, or ergonomic office grant
  - Annual all-team summit in Melbourne or Singapore
  - Private health insurance stipend tailored to country of residence
process:
  - step: Technical screen with VP of Data
    duration: 30 minutes
    detail: Align on time-series modeling background, timezone overlap, and verified base band.
  - step: Paid time-series SQL & schema lab ($350 honorarium)
    duration: 2.5 hours async
    detail: Model a five-minute dispatch settlement table handling late-arriving meter revisions.
  - step: Architecture discussion with Forecasting & Platform leads
    duration: 75 minutes
    detail: Walk through your schema choices, partitioning keys, and backfill strategies.
  - step: Offer & onboarding plan
    duration: Within 48 hours
    detail: Direct feedback sent to every applicant regardless of outcome.
---

Utility-scale batteries earn their margin in volatile fifteen-minute windows when transmission constraints, cloud cover, and market re-bids collide. Sable Grid ingests 1.8 million inverter and market-clearing data points per minute into ClickHouse to drive both automated bidding and operator analytics.

## What you will lead

- **Canonical settlement & telemetry marts:** Architect versioned ClickHouse and Arrow datasets that reconcile sub-second inverter readings against T+3 market operator settlement revisions without silent drift.
- **Backtest reproducibility:** Give our quantitative forecasting scientists point-in-time historical views so no price-forecast model ever leaks future tariff revisions into training runs.
- **Data contract reliability:** Establish automated anomaly checks on missing meter intervals, unit mismatches (MW vs MWh), and timezone DST boundary transitions across five grid jurisdictions.
