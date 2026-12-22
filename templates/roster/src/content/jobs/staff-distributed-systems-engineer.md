---
code: DS-101
title: Staff Distributed Systems Engineer
summary: Design deterministic siding-conflict resolvers and low-latency wayside telemetry ingestion in Rust for regional freight and passenger rail corridors.
company: northbeam-rail
discipline: engineering
level: Staff
workMode: Remote
locationNote: Remote · Americas & Europe (UTC-8 to UTC+1)
salaryMin: 185000
salaryMax: 215000
equity: 0.20% – 0.35% early-exercise options
utcMin: -8
utcMax: 1
teamCoreStartUtc: 13
teamCoreEndUtc: 21
minOverlapHours: 4
pinned: true
posted: 2026-12-20
validThrough: 2027-02-20
applyUrl: https://careers.example.org/northbeam-rail/ds-101
stack:
  - Rust
  - Tokio
  - PostgreSQL
  - OpenTelemetry
  - Raft
rituals:
  - Four-hour synchronous pairing and RFC review window (13:00–17:00 UTC)
  - Numbered written architecture RFCs instead of status standups
  - Daylight-only production rotation with paid post-shift rest day
benefits:
  - Location-independent base band reviewed twice annually
  - 25 days paid vacation plus full year-end corridor shutdown
  - $3,500 home workstation and ergonomic setup allowance
  - Full medical, dental, and pension match from day one
process:
  - step: Written application & 25-minute intro call
    duration: Within 3 business days
    detail: Meet the VP of Corridor Systems to verify mutual scope, pay expectations, and UTC overlap.
  - step: Paid asynchronous RFC critique ($400 honorarium)
    duration: 3 hours self-paced
    detail: Review a sanitized 3-page track-occupancy failover spec and annotate edge cases in your own editor.
  - step: Pairing & systems walkthrough
    duration: 90 minutes live
    detail: Walk through your notes with two future teammates and trace a real Tokio backpressure trace together.
  - step: Written offer & reference call
    duration: Within 48 hours of final interview
    detail: Every candidate who interviews receives written feedback — zero silent rejections.
---

Regional rail controllers rely on Northbeam's conflict engine to project train meet-and-pass windows across single-track corridors where wayside cellular links routinely drop for minutes at a time. As a Staff Distributed Systems Engineer, you will own our state-replication and deterministic replay layer.

## What you will build in your first 90 days

- **Deterministic replay harness:** Extend our simulation runner so every production axle-counter anomaly can be shrunk into a reproducible 50-kilobyte seed trace and replayed in CI in under two seconds.
- **Partition-tolerant lease handoff:** Tighten failover guarantees between regional dispatch nodes and wayside edge gateways during winter fiber cuts without requiring manual dispatcher resets.
- **Latency budget telemetry:** Instrument end-to-end p99 ingestion spans from wayside serial frames through Postgres logical replication into live operator consoles.

## Who thrives in this seat

You have shipped and operated stateful distributed services in Rust, Go, or C++ where correctness under partial network failure mattered more than raw throughput benchmarks. You enjoy writing clear, calm technical prose so a teammate five timezones east can pick up your thread without booking a call.
