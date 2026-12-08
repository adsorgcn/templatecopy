---
title: Runs dispatched up to 40 seconds late in one region
impact: minor
started: 2026-11-21T08:12:00Z
resolved: 2026-11-21T08:50:00Z
systems: [scheduler]
---

**08:12 UTC — Investigating.** Dispatch lag for runs scheduled in the European region rose from under a second to as much as 40 seconds. No runs were missed.

**08:31 UTC — Identified.** One dispatcher node stopped taking work after a kernel update but kept its lease, so its share of runs waited for the lease to expire.

**08:50 UTC — Resolved.** The node was removed and its leases reassigned. Lag is back under one second. Leases now expire after 5 seconds instead of 30, which caps the effect of a stuck node.
