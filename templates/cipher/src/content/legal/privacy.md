---
title: "Privacy Policy"
subtitle: "Zero-telemetry static docs & ephemeral witness handling."
description: "How Nullproof Foundation handles visitor privacy, zero-retention hosted prover witness enclaves, contact inquiries and optional research advertising."
updated: 2026-12-01
---

## 1. Scope and controller

This Privacy Policy applies to the public documentation site at `{{site.url}}`, the open-source `{{site.sdkPackage}}` libraries, and the hosted proving endpoints operated by **{{company.legalName}}** ({{company.address}}). Questions or data requests may be sent directly to [{{site.email}}](mailto:{{site.email}}).

## 2. Static website visits (zero third-party tracking by default)

This documentation site is compiled to static HTML, CSS, local self-hosted fonts and inline vector plates. By default:

- We load **zero** third-party analytics pixels, session replay scripts or external font CDNs.
- The interactive SHA-256 commitment verifier on `/` and `/verifier/` executes 100% locally inside your browser tab via `window.crypto.subtle.digest('SHA-256')`. Payloads typed into the playground are never transmitted over the network.
- Standard edge HTTP access logs (IP address, request path, timestamp and user-agent) are retained for up to 14 days solely for DDoS mitigation and abuse prevention, then rotated automatically.

## 3. Hosted Prover Cluster witness data

Customers submitting private witness payloads to our Hosted Prover Cluster transmit frames over mutually authenticated TLS 1.3 directly into locked, non-swappable worker RAM (`mlock`):

- **Zero witness persistence** — private witness inputs are never written to NVMe/SSD storage, object buckets or application logs, and memory pages are cryptographically zeroized upon completion or error unwind.
- **Billing metadata** — we record only aggregate operational counters per API key (`circuit_id`, `constraint_count`, `prove_duration_ms`, `status_code`, `timestamp`) required to enforce quota limits and generate monthly invoices.

## 4. Contact inquiries & enterprise contracts

When you email us or submit `/contact/`, we process your name, organization, email address and message content solely to answer your technical inquiry, scope a prover SLA or coordinate security disclosures. We never sell or rent contact records to brokers or marketing lists.

## 5. Optional advertising on research notes

If `ads.adsenseClient` is configured by the site operator on `/research/*` pages, Google AdSense may read or set cookies to serve contextual or personalized advertisements in accordance with Google's publisher policies and regional consent prompts. When `ads.adsenseClient` is left empty (the default), zero advertising scripts or cookies are loaded anywhere on this domain.

## 6. Your rights

Depending on your jurisdiction, you may request access to, correction of, export of, or deletion of personal billing or contact records held by {{company.legalName}} by emailing [{{site.email}}](mailto:{{site.email}}). We respond to verified requests within 15 calendar days.
