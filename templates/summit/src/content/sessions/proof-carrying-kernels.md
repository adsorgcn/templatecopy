---
code: SES-301
title: Proof-Carrying State Machines for Everyday Systems Engineers
summary: Extracting decidable safety and liveness checks directly from production state tables without hiring a theorem-proving team.
day: day-3
start: "10:00"
end: "11:00"
room: stage-a
track: Systems
level: Advanced
speaker: elena-rostova
requiresWorkshop: false
featured: true
takeaways:
  - Structuring explicit transition tables in systems code so model checkers can exhaustively explore state space in under five seconds.
  - Catching split-brain watchdog loops and livelock starvation inside ordinary CI pipelines.
  - Translating counterexample traces directly into reproducible unit tests.
---

Formal verification carries an undeserved reputation for requiring esoteric notation detached from the code that actually runs on hardware. When state machines are written as explicit data tables rather than tangled boolean flags, exhaustive model checking becomes fast enough to run on every commit.

Elena Rostova demonstrates how her team at Axiom Kernel Group uncovered three subtle power-recovery deadlocks in offshore telemetry buoys—bugs that had survived ten thousand hours of random soak testing—using fewer than two hundred lines of invariant checks.
