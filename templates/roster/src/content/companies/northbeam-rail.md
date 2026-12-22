---
name: Northbeam Rail
tagline: Precision timetable telemetry and wayside dispatch for regional rail operators.
summary: Northbeam builds dispatcher consoles, wheelset telemetry pipelines, and conflict-free siding schedules used by freight and passenger corridors across North America and Northern Europe.
mark: northbeam
sector: Rail & Corridor Telemetry
size: 42 people
founded: 2021
hq: Montreal, Canada
remotePolicy: Remote-first (optional Montreal & Halifax studios)
utcMin: -8
utcMax: 2
coreHoursUtc: 13:00–21:00 UTC
website: https://northbeam.example.org
stack:
  - Rust
  - TypeScript
  - PostgreSQL
  - Tokio
  - OpenTelemetry
perks:
  - Published pay bands reviewed twice a year against P75 benchmarks
  - 25 days paid leave plus Dec 24–Jan 2 corridor shutdown
  - $3,500 home workstation & low-glare monitor allowance
  - Annual rail pass stipend across North America or Europe
order: 1
---

Northbeam Rail started when three former signalling engineers noticed that regional short-line operators were still reconciling track-occupancy warrants across spreadsheets and voice radio logs. Today our dispatch engine processes wayside axle-counter events in under forty milliseconds and gives corridor controllers a calm, deterministic conflict horizon four hours ahead.

## How we work across timezones

Our engineering, product, and design teams span `UTC-8` (Vancouver) through `UTC+2` (Helsinki). We protect deep focus by holding a four-hour synchronous pairing and review window (`13:00–17:00 UTC`), while architecture decisions move through numbered written RFCs rather than recurring status calls.

- **No surprise on-call:** Production rotations follow daylight hours between Montreal and Edinburgh, with paid compensatory rest days after every primary week.
- **Written handoffs:** Every subsystem keeps a living runbook and weekly five-bullet dispatch log so teammates waking up five timezones away never have to chase context in chat.
- **Direct operator exposure:** Twice a year, product engineers and designers shadow live rail dispatch desks to watch how our interfaces hold up during winter weather advisories.
