---
title: Privacy Policy
description: How {{site.name}} collects, processes, retains and safeguards workspace, billing and ledger metadata.
updated: 2026-11-01
---

## Who we are

This Privacy Policy describes how **{{company.legalName}}** ("{{site.name}}", "we", "us"), located at {{company.address}}, handles personal and operational information when you visit `{{site.url}}`, use our developer sandbox, or process ledger entries through our APIs.

## Information we collect

We collect only the minimum data required to operate accounts, prevent abuse and maintain auditable financial logs:

- **Workspace account details**: your name, work email address, organization name, billing address and authentication credentials when you create a workspace or contact our team.
- **Ledger & API metadata**: account identifiers, idempotency keys, timestamps, IP addresses of API callers and user-supplied `metadata` key-value pairs submitted to `/v1/*` endpoints.
- **Billing records**: subscription plan tier, invoice history and payment confirmation references from our payment processor. We never store raw payment card numbers on {{site.name}} servers.

## Zero third-party tracking scripts by default

This marketing website loads all fonts, stylesheets and illustrations locally from our own domain. We do not sell personal information, build cross-site behavioral profiles, or train external machine-learning models on your ledger payloads. If optional display advertising is enabled on editorial blog articles in the future, it is clearly labeled as an advertisement.

## Data retention and deletion

Immutable journal entries in live workspaces are retained for the life of your contract—or up to seven years where required by statutory accounting retention rules—until an authorized workspace owner triggers partition decommissioning. Sandbox test partitions may be purged immediately from workspace settings. Account deletion requests sent to `{{site.email}}` are fulfilled within thirty days.

## Security controls

All API and webhook traffic is encrypted in transit via TLS 1.3 and encrypted at rest using AES-256 envelope keys. Production ledger partitions enforce strict tenant isolation and append-only cryptographic hash chains. To report a security concern, write directly to `{{site.security}}`.

## Your rights and contact

Depending on your jurisdiction, you have the right to access, correct, export or erase personal data we hold about you, and to object to or restrict certain processing. Send any privacy request to `{{site.email}}` and a member of our compliance team will respond within five business days.
