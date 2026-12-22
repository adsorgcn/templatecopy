---
title: "Branching Alibi Clocks: Building a Non-Linear Mystery That Never Soft-Locks"
description: "How we coupled every suspect's watch schedule to a tampered float-driven bell tower so players can crack contradictions in any order."
date: 2026-10-06
dispatchCode: "DEVLOG // 02"
author: "Tamsin Rourke"
authorRole: "Narrative Designer & Systems Writer"
readingTime: "7 min read"
diorama: "escapement"
tags: ["Narrative Systems", "Clockwork", "Investigation"]
featured: false
draft: false
---

In most detective games, time only advances when you click the final glowing object in a room. That structure works for linear visual novels, but aboard a tidal lock station where four thousand cubic meters of salt water rise and fall on a lunar schedule, frozen time breaks the central premise.

At the same time, real-time countdown timers punish thoughtful deduction. Nobody wants to lose an interrogation thread because they spent four minutes cross-checking **Archivist Senna's** paper marigram against **Harbormaster Ivo's** sluice log.

## Shift-Quantized Time Steps

Our compromise in **Clockwork Harbor** is what we call the **Six-Shift Escapement Ledger**:

- Each act spans two paired tidal states: a **1.1m Low-Tide Day Shift** and a **5.8m Spring-Tide Lantern Night**.
- Exploring rooms, reading documents, and tuning contraptions within a shift takes zero clock ticks—you can linger over schematics as long as you wish.
- Performing one of three major mechanical actions (cycling the caisson paddles, winding a test run on the **Tidal Escapement**, or convening a formal watch inquiry) advances the harbor drum by one discrete bell stroke.

## The Nine-Minute Ebb Offset

Because every member of the cast relies on the **Chronograph Bell-Tower** to timestamp their movements, time itself becomes an inspectable physical mechanism. Early testers gasped the first time they climbed down into the gear gallery, discovered a missing phosphor-bronze shim on Tooth 04 of the ebb ratchet, and realized every time-card punched during low water stamped **nine minutes early**.

```text
[STAMPED CARD 08:06] + [EBB CAM SHIM MISSING: +09m] => [TRUE SOLAR TIME 08:15]
Result: Deckhand's gate-watch alibi overlaps Sluice 4B tampering window by 0 minutes.
```

Instead of nudging players through dialogue trees until one highlighted "Gotcha!" line lights up, our notebook lets you pin any mechanical offset directly onto a suspect's timeline bar and watch the contradiction resolve visually.
