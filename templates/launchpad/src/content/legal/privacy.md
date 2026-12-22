---
title: "Privacy Policy"
description: "How we handle website visits, commercial license checkout records and support correspondence—and why the CLI binary collects zero telemetry."
updated: 2026-11-01
---

## 1. Zero CLI telemetry

The {{site.name}} command-line executable (`{{site.binary}}`) and official WASI plugins collect **zero usage telemetry, crash beacons, IP addresses or machine fingerprints**. Running `{{site.binary}}` locally or inside CI opens no analytics connections to {{company.legalName}} or any third party. Commercial `.anvilkey` files are verified offline using an embedded Ed25519 public key.

## 2. Information we collect on this website

{{company.legalName}} ("we", "us") collects only the minimum data needed to deliver commercial license keys, answer support messages and keep `{{site.url}}` operational:

- **Commercial license orders:** When you purchase a Pro Solo, Team Commercial or Enterprise SLA license through our payment processor, we receive your name, billing email address, company name (if entered), country/tax jurisdiction and transaction reference so we can issue your signed `.anvilkey` and tax invoice. We never store raw payment card numbers.
- **Support, sales and security email:** When you write to `{{site.email}}`, `{{site.support}}` or `{{site.security}}`, we keep your message thread to resolve your request and maintain audit trails for SLA customers.
- **Static edge server logs:** Our static hosting edge briefly processes standard HTTP request metadata (IP address, user-agent string and requested path) for DDoS mitigation and abuse prevention, rotated within 30 days.

## 3. Cookies and optional advertising

By default, this website sets **zero tracking cookies** and stores only optional UI preferences (such as your selected CLI install channel) in local browser `sessionStorage`. If optional display advertising is enabled on engineering notes, advertising partners may read standard ad-delivery cookies subject to your browser and regional consent controls.

## 4. Data retention and deletion

Order and tax invoice records are retained for seven (7) years as required by UK and international accounting regulations. Support threads are archived after twenty-four (24) months of inactivity. You may request a copy, correction or erasure of your personal data at any time by emailing `{{site.email}}`.

## 5. Data controller

{{company.legalName}}, {{company.address}}. Direct privacy inquiries to `{{site.email}}`.
