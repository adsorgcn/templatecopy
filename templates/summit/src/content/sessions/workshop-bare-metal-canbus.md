---
code: SES-204
title: "Workshop: Bare-Metal CAN-Bus Framing & Fault-Injection Bench"
summary: Hands-on hardware lab wiring two microcontroller nodes, injecting differential bus faults and verifying zero-drop recovery.
day: day-2
start: "14:00"
end: "16:30"
room: room-c
track: Workshop
level: Advanced
speaker: tomasz-zielinski
requiresWorkshop: true
seatCap: 32
featured: false
takeaways:
  - Configuring hardware acceptance filters and deterministic arbitration IDs on a live two-node CAN bench.
  - Triggering shorted-line, missing-termination and babbling-node faults while observing bus-off recovery curves.
  - Keeping the custom dual-node USB-C diagnostic transceiver board provided at your bench.
---

Protocol specs look tidy on paper until a welding rig fires up next to an unshielded cable run. In this 150-minute bench workshop in Room C, every pair of attendees works with a pre-assembled dual-node transceiver board and a portable logic analyser.

Tomasz Zielinski leads participants step by step from raw frame arbitration through deliberate fault injection—pulling termination resistors live, flooding high-priority frames and verifying deterministic watchdog recovery without dropping safety heartbeats. Each participant keeps their diagnostic board after the session.
