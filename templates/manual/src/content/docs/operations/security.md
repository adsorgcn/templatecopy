---
title: Security and data handling
description: The addresses our requests come from, how data is encrypted and how long it is kept, and how to report a vulnerability to us.
group: operations
order: 4
updated: 2026-11-14
keywords: ["IP addresses", "allow-listing", encryption, "data retention", "security: reporting", TLS]
---

Halftick sits between your schedule and your systems, so it is built to know as little as it can and keep it for as short a time as possible.

## Where requests come from

All requests to your targets leave from a fixed set of addresses. If your endpoint sits behind a firewall, allow these and nothing else:

```text
192.0.2.10   192.0.2.11   192.0.2.12   192.0.2.13
198.51.100.20   198.51.100.21
```

We announce new addresses in the [changelog](/changelog/) at least 30 days before we start using them. Do not rely on reverse DNS; check the address or, better, the [signature](/docs/guides/verify-signatures/).

## Transport

We only call `https://` targets in live mode, and we require TLS 1.2 or newer with a certificate that validates against public roots. Self-signed certificates are accepted in test mode only.

## What we store, and for how long

| Data | Kept for |
| --- | --- |
| Job definitions | Until you delete the job |
| Run history, including the first 2 KB of responses | Your plan's history window |
| API request logs | 30 days |
| Deleted jobs | Removed from backups within 35 days |

All data is encrypted at rest with AES-256 and keys that are rotated every 90 days. Secrets you put in job headers are encrypted separately and never shown again after you save them; the dashboard shows only their last four characters.

> [!WARNING]
> Do not send personal data in job bodies unless you have to. If a response from your endpoint contains personal data, remember that its first 2 KB lands in run history; return a short status message instead.

## Reporting a vulnerability

Write to [{{email}}](mailto:{{email}}) with the subject line "Security". We reply within one working day, keep you updated until the issue is fixed, and credit you in the changelog if you would like.
