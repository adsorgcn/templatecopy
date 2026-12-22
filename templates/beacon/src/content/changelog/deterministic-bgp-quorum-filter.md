---
title: "Deterministic 3-of-5 BGP Quorum Filter & Sub-Processor RSS Diffs"
version: "3.8.0"
date: 2026-12-09
summary: "ASN-aware quorum voting now rejects correlated carrier flaps within 5 seconds, and Trust Centers emit signed Atom/RSS diffs whenever a sub-processor entry changes."
kinds: ["new", "improved"]
---

## ASN-diverse quorum confirmation

Previously, regional verification selected the four nearest standby POPs by geographic distance alone. In dense European and East Coast corridors, two cities could share the same upstream Tier-1 transit carrier—allowing a single carrier line-card flap to trip two regional votes.

Release `v3.8.0` enforces **Autonomous System diversity** on every quorum vote:

- Out-of-cycle verification checks automatically select standby POPs across distinct upstream ASNs within `5 seconds` of an initial anomaly.
- Single-ASN packet loss below `3/5` quorum is tagged `carrier_noise_suppressed` in your telemetry timeline without firing a midnight on-call page.
- Webhook payloads now include `quorum_asns[]` and per-POP TCP SYN / TLS handshake breakdowns.

## Signed sub-processor RSS & webhook diffs

Enterprise procurement teams require 30-day advance notice before a new infrastructure sub-processor handles workspace data. Every {{site.name}} Trust Center now publishes a deterministic diff feed whenever your sub-processor register is updated, complete with SHA-256 snapshot digests.
