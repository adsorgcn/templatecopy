---
title: Requests failing TLS handshakes for some targets
impact: major
started: 2026-11-04T13:40:00Z
resolved: 2026-11-04T14:52:00Z
systems: [delivery]
---

**13:40 UTC — Investigating.** Requests to targets whose certificates use a particular intermediate chain began failing with `tls_handshake_failed`.

**14:05 UTC — Identified.** A routine update to our certificate bundle removed an intermediate certificate that some hosting providers still serve without the full chain.

**14:52 UTC — Resolved.** The bundle was rolled back. Affected runs had retried and most succeeded on their second or third attempt; 312 runs across 41 workspaces ended as `failed`. Each workspace received a list of its affected runs to re-trigger.
