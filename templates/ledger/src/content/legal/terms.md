---
title: Terms of Service
description: Contractual terms governing access to the {{site.name}} double-entry ledger API, sandbox and subscription plans.
updated: 2026-11-01
---

## Agreement to terms

These Terms of Service ("Terms") form a binding agreement between **{{company.legalName}}** ("{{site.name}}") and the business entity or individual ("Customer", "you") accessing `{{site.url}}` or calling {{site.name}} APIs.

## Nature of the service

{{site.name}} provides software infrastructure for recording double-entry accounting journals, computing split rules and emitting reconciliation webhooks. **{{site.name}} is not a bank, money transmitter, chartered depository institution or legal tax advisor.** Funds movement occurs solely through your own connected acquirer or banking partners, and you remain responsible for verifying tax rules applicable to your jurisdictions.

## API keys, idempotency and acceptable use

You are responsible for safeguarding live and sandbox API credentials and verifying `Clearbook-Signature` headers on incoming webhooks. You agree not to:

- Share API secret keys in public repositories or client-side browser bundles.
- Use {{site.name}} to record unlawful transactions, sanctions-evading flows or fraudulent schemes.
- Intentionally flood endpoints outside documented rate limits or attempt to probe other tenants' partitions.

## Fees, metered volume and taxes

Paid plans consist of a monthly or annual base platform fee plus tiered basis-point fees on live gross reconciled volume exceeding your plan's included allowance, as published on our Pricing page or an executed Enterprise Order Form. Sandbox traffic, reversals and internal ledger transfers are not metered as gross inflows. Listed prices exclude applicable sales tax or VAT.

## Availability and limitation of liability

Enterprise customers receive the uptime commitment specified in their executed Service Level Agreement. For self-serve tiers, {{site.name}} is provided on an "as available" basis. To the fullest extent permitted by law, neither party is liable for indirect, consequential or punitive damages, and {{company.legalName}}'s aggregate liability under these Terms is capped at the fees paid by Customer during the twelve months preceding the claim.

## Governing law and notices

These Terms are governed by the laws of the Commonwealth of Massachusetts, United States, without regard to conflict-of-laws principles. Formal notices may be sent to {{company.address}} or electronically to `{{site.email}}`.
