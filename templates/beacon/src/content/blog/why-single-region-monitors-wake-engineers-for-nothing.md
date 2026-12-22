---
title: "Why Single-Region Monitors Wake Engineers at 03:00 for Nothing"
description: "Transient carrier BGP convergence drops packets in single cities every night. Here is how ASN-diverse 3-of-5 quorum probing filters false alarms without hiding real outages."
date: 2026-12-10
author: tariq-al-mansoor
tags: ["Reliability", "BGP Quorum", "On-Call"]
cover: "quorum-mesh"
featured: true
---

Ask any infrastructure team how many of last quarter's midnight pages required human intervention, and the honest answer usually sits below thirty percent. The culprit is rarely a buggy application server. More often, an external uptime check running from a single colocation facility hit a four-second BGP convergence window on an upstream transit peer, timed out twice, and woke the primary on-call engineer—only to auto-resolve ninety seconds later before their laptop finished waking from sleep.

When false alarms outnumber genuine customer-facing incidents three to one, engineers adapt in the worst possible way: they add five-minute retry delays to every alert rule. The false pages stop, and so does fast detection when a deployment actually breaks production.

## Why "retry three times from the same city" fails

Retrying a failed HTTP check from the same probe node tests the exact same network path that just stalled. If an optical line card between a single Frankfurt transit exchange and your edge router drops 15% of TCP `SYN` packets for forty seconds while BGP hold timers expire, three sequential retries from that node will all fail—even while 99.8% of your European users on other carriers see `35 ms` responses.

Conversely, waiting five minutes before alerting means a genuine `HTTP 502` deploy regression burns more than **11% of a monthly 99.9% error budget** before anyone even receives a notification.

## Designing a deterministic 3-of-5 multi-ASN quorum

At {{site.name}}, every synthetic check separates **anomaly detection** from **quorum confirmation**:

1. **Scheduled primary probe (10s cadence)**: Lightweight regional POPs run continuous HTTP/2, TCP and TLS 1.3 checks against your endpoint.
2. **Immediate out-of-cycle fan-out (< 5s)**: The instant a primary probe observes a non-2xx response, TLS alert or latency threshold breach, the Quorum Router dispatches four parallel verification probes from geographically and **Autonomous-System-diverse** POPs.
3. **Deterministic quorum gate**:
   - `1/5` or `2/5` isolated failures on a single carrier ASN are classified as `carrier_noise_suppressed`, recorded on the internal telemetry timeline, and **never page on-call**.
   - `3/5` or higher failures across independent ASNs confirm a real target or multi-homing outage and trigger your escalation policy within `15 seconds` of onset.

```json
{
  "check_id": "chk_01JEV8Q4K9",
  "target": "https://api.customer-specimen.example.org/healthz",
  "window_utc": "2026-12-10T03:14:20Z",
  "quorum_rule": "3_of_5_distinct_asn",
  "votes": [
    { "pop": "FRA-02", "asn": "AS64519", "result": "tcp_timeout", "elapsed_ms": 3000 },
    { "pop": "AMS-01", "asn": "AS64521", "result": "200_ok", "elapsed_ms": 31 },
    { "pop": "DUB-01", "asn": "AS64524", "result": "200_ok", "elapsed_ms": 38 },
    { "pop": "IAD-01", "asn": "AS64514", "result": "200_ok", "elapsed_ms": 26 },
    { "pop": "TYO-01", "asn": "AS64533", "result": "200_ok", "elapsed_ms": 54 }
  ],
  "decision": "SUPPRESSED_SINGLE_ASN_NOISE",
  "paged_oncall": false
}
```

> Fast detection and quiet nights are not a trade-off when your monitor understands the difference between a broken origin and a noisy transit hop.

## Measuring alert signal-to-noise as an SLO

Treat on-call page quality with the same rigor as API availability. Track the **Actionable Page Ratio**—the share of pages that correspond to verified customer impact or require an explicit engineering action. Teams moving from single-node retries to a 3-of-5 ASN quorum routinely lift actionable pages above 92% while cutting mean time to detection from four minutes to under twenty seconds.
