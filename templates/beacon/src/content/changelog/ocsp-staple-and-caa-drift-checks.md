---
title: "OCSP Staple Freshness & Split-Horizon DNS CAA Drift Checks"
version: "3.7.0"
date: 2026-11-18
summary: "Every TLS synthetic check now validates stapled OCSP responder TTLs, intermediate chain ordering and authoritative CAA record consistency."
kinds: ["new", "security"]
---

## Catching silent TLS renewal blockers early

Certificate outages rarely happen because a team forgot to run an ACME client. They happen because an authoritative DNS change dropped a `CAA` record 40 days earlier, preventing automated renewal 48 hours before expiry.

- **Authoritative CAA drift alerts**: {{site.name}} queries all authoritative nameservers directly every 60 minutes and alerts immediately if your configured certificate issuer disappears from `CAA` records.
- **OCSP staple TTL thresholds**: Configure warning thresholds when stapled OCSP responses fall below `12 hours` remaining validity or exceed `250 ms` cold handshake latency.
- **Intermediate chain completeness**: Detects missing cross-signed intermediates that pass desktop browsers with cached roots while breaking headless CLI and webhook clients.
