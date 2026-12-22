---
title: "Sub-15-Second Out-of-Band Status Snapshot Replication"
version: "3.4.0"
date: 2026-09-15
summary: "Re-architected static status page publishing to push immutable signed HTML and JSON bundles across our isolated status ASN in under 15 seconds."
kinds: ["improved"]
---

## Out-of-band by construction

Your public status page is the one surface that must survive a control-plane outage:

- Status updates compile into self-contained, zero-dependency static HTML and `status.json` artifacts signed by an offline-rooted ed25519 key.
- Artifacts replicate across independent object storage regions and anycast edges in `11.4 seconds` median (`p95: 14.8 seconds`).
- Even if the primary {{site.name}} dashboard were completely unreachable, engineers can publish signed incident updates from our standalone CLI directly to the isolated status edge.
