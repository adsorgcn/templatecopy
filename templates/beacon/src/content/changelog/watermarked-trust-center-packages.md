---
title: "Per-Recipient Watermarked Audit Packages in Trust Center"
version: "3.6.2"
date: 2026-10-27
summary: "Security teams can approve audit report requests in one click and issue time-bounded, recipient-watermarked PDF bundles."
kinds: ["new", "security"]
---

## Streamlined security review fulfillment

Fulfilling enterprise security reviews should not mean emailing unencrypted compliance attachments around procurement inboxes:

- Approved visitors receive a `72-hour` single-tenant download token scoped to their verified corporate domain.
- Every page of the downloaded audit dossier carries a cryptographic footer watermark recording the recipient email, UTC timestamp and SHA-256 document hash.
- Full access logs stream directly to your workspace audit webhook.
