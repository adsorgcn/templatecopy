---
code: SES-103
title: Deterministic Telemetry Across Three Thousand Mountain Switches
summary: Replicating timetable state and axle-counter health over narrowband links that drop for twenty minutes in winter storms.
day: day-1
start: "11:00"
end: "12:00"
room: stage-b
track: Systems
level: Advanced
speaker: clara-voss
requiresWorkshop: false
featured: true
takeaways:
  - Designing fixed-size ring buffers that guarantee bounded memory usage during multi-hour backhaul partitions.
  - Testing distributed state machines under deterministic simulated clocks to reproduce five-year edge cases in four seconds.
  - Keeping wire frames human-inspectable over a standard RS-485 diagnostic tap.
---

Cloud telemetry stacks assume gigabit pipes, elastic retries and disposable containers. Trackside signalling cabinets bolted inside alpine tunnels enjoy none of those luxuries: bandwidth is measured in kilobits, solar enclosures freeze solid, and every state reconciliation after a link blackout must be monotonic and provably stale-safe.

Clara Voss unpacks the framing protocol and deterministic simulator used at Monolith Rail. Attendees will see how eliminating dynamic allocation and timestamp guesswork cut false maintenance dispatches by more than half across remote mountain passes.
