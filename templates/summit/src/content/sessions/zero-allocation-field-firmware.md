---
code: SES-203
title: Zero-Allocation Bare-Metal Firmware That Never Fragments After Reset
summary: Eliminating heap allocation, unbounded recursion and interrupt jitter in long-running industrial controllers.
day: day-2
start: "11:00"
end: "12:00"
room: stage-b
track: Hardware
level: Advanced
speaker: tomasz-zielinski
requiresWorkshop: false
featured: true
takeaways:
  - Enforcing compile-time stack depth proofs and linker-script guard pages on small microcontrollers.
  - Replacing dynamic packet queues with lock-free DMA descriptor rings verified under worst-case bus storms.
  - Embedding deterministic black-box fault snapshots in ferro-electric RAM for post-mortem inspection.
---

A firmware bug that leaks twelve bytes every Tuesday takes four months to crash a kiln mid-firing—always on a holiday weekend. At Vektor Lab, dynamic heap allocation after the startup hardware check is banned outright at the linker level.

Tomasz Zielinski walks through real linker scripts, static arena patterns and GPIO-instrumented oscilloscope captures, proving that static memory discipline makes embedded code simpler to read, faster to audit and immune to long-uptime fragmentation.
