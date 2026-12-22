---
title: "Privacy Policy"
description: "How Watchpost Telemetry Inc. collects, minimizes, encrypts and retains synthetic monitoring telemetry, status subscriber addresses and workspace records."
updated: 2026-12-01
---

## 1. Scope and controller

This Privacy Policy explains how **{{company.legalName}}** ("{{site.name}}", "we", "us"), located at {{company.address}}, processes personal data when you visit `{{site.url}}`, operate a {{site.name}} monitoring workspace, subscribe to a hosted status page or request compliance documentation from a hosted Trust Center.

## 2. Data minimization in synthetic probes

{{site.name}} is engineered to monitor infrastructure availability without ingesting your end-users' personal data:

- **Zero response-body retention by default**: Synthetic HTTP and TLS probes evaluate status codes, latency timers and header assertions inside ephemeral micro-sandboxes, discarding response payloads in memory immediately after each check.
- **Encrypted probe credentials**: Any custom authorization headers or client certificates configured for synthetic probes are encrypted at rest with per-workspace AES-256-GCM envelope keys.

## 3. Categories of personal data we process

1. **Workspace account records**: Name, business email address, role, authentication logs and billing contact metadata needed to provision your workspace and enforce security controls.
2. **Status page subscriber contacts**: Email addresses or webhook URLs voluntarily submitted by visitors who subscribe to incident notifications on a hosted status page.
3. **Trust Center request records**: Corporate email address, organization name and download timestamps recorded when requesting watermarked security audit documentation.
4. **Minimal operational logs**: IP addresses and TLS request metadata retained for up to 14 days strictly for abuse prevention and DDoS mitigation.

## 4. Sub-processors and international transfers

We engage vetted infrastructure sub-processors listed on our [Trust Center](/trust/) under binding Data Processing Addenda (DPAs) and Standard Contractual Clauses where data crosses jurisdictional borders. We provide 30 days' advance notice via our sub-processor feed before onboarding any new sub-processor that handles customer data.

## 5. Cookies, analytics and optional advertising

{{site.name}} uses strictly necessary session cookies on authenticated workspace routes only. Marketing and documentation pages run without third-party tracking pixels. Where an operator explicitly configures optional display advertising on technical blog posts, advertising scripts are disclosed and governed by applicable consent rules.

## 6. Retention and deletion

When you delete a workspace, active probe configurations and encrypted secrets are purged immediately, and rolling backups expire within 30 days. Statutory billing invoices are retained for 7 years as required by tax law.

## 7. Your rights and contact

You may request access, correction, export or deletion of your personal data at any time by writing to [{{site.email}}](mailto:{{site.email}}) or our security desk at [{{site.security}}](mailto:{{site.security}}).
