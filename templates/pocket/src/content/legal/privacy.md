---
title: Privacy Policy
description: How Sundial handles your data — local-first files on your own disk, zero analytics telemetry inside the application and zero-knowledge ciphertext if you enable peer sync.
updated: 2026-12-10
---

{{company.legalName}} ("we", "us") builds **{{site.name}}** on a simple premise: we cannot leak, sell or analyze data we never collect.

## 1. Inside the {{site.name}} application

- **Local files stay local**: By default, {{site.name}} reads and writes plain Markdown files strictly inside the folder you choose on your device. No task titles, focus durations, tags or usage events are transmitted to {{company.legalName}}.
- **Zero telemetry**: The {{site.name}} binaries contain no crash-reporting SDKs, behavioral analytics trackers, advertising identifiers or background license check-ins.
- **Optional encrypted peer relay**: If you enable Peer Relay under a Lifetime Key or Pro Annual plan, your files and filenames are encrypted on your device using XChaCha20-Poly1305 with keys generated locally. Our relay servers process only opaque ciphertext blocks, ephemeral routing identifiers and aggregate storage quotas, and automatically purge blocks older than 30 days.

## 2. On this website ({{site.url}})

- **Static delivery**: This website is served as static HTML, CSS and first-party fonts. We do not load third-party tracking pixels or cross-site profiling scripts unless optional display advertising is explicitly configured on blog articles.
- **Purchases & receipts**: When you buy a Lifetime Key or Pro Annual subscription, our payment processor collects your billing details and email address solely to process payment, handle tax compliance and deliver your signed `.lic` keyfile or receipt. We never see or store full payment card numbers.
- **Support correspondence**: Emails sent to {{site.email}}, {{site.support}} or {{site.security}} are retained only to resolve your inquiry and maintain license records.

## 3. Your rights & contact

You may request a copy or deletion of any purchase or support email record associated with your address at any time by writing to **{{site.email}}** or by mail to {{company.legalName}}, {{company.address}}.
