---
title: "Terms of Service & Legal Notice"
subtitle: "Open-source licensing, prover RPC terms & non-financial notice."
description: "Terms governing use of the Nullproof open-source prover SDK, Hosted Prover Cluster RPC endpoints, and explicit non-financial / no-token-solicitation legal notice."
updated: 2026-12-01
---

## 1. Non-financial & no-token-solicitation legal notice

**{{site.name}}** and **{{company.legalName}}** provide deterministic cryptographic software libraries, arithmetic circuit compilers and verifiable-compute server infrastructure only.

- **No token or security offering** — {{company.legalName}} does not issue, sell, broker or solicit any cryptographic token, coin, equity share, yield instrument or investment contract through this website or its software repositories.
- **No custody or financial intermediation** — neither the open-source `{{site.cliBinary}}` prover nor the Hosted Prover Cluster takes custody of user funds, private signing keys or digital assets, nor does {{company.legalName}} act as a clearinghouse, exchange, fiduciary or financial advisor.
- **Technical benchmarks** — throughput figures, proving latencies and amortized settlement cost comparisons shown in documentation or interactive simulators represent deterministic engineering measurements under stated batch parameters, not financial return projections.

## 2. Open-source software license

Unless otherwise noted in a file header, the core `{{site.cliBinary}}` prover, `{{site.sdkPackage}}` verifier libraries and standard circuit definitions are dual-licensed under the **Apache License, Version 2.0** and the **MIT License**, at the licensee's option. Open-source components are provided *"AS IS"*, without warranty of merchantability, fitness for a particular purpose, or absence of cryptographic defects.

## 3. Hosted Prover Cluster acceptable use

Subscribers to the Hosted Prover Cluster or Dedicated Sequencer tiers agree not to:

1. Submit intentionally malformed decompression bombs or attempt to escape worker memory isolation boundaries;
2. Resell raw shared-pool API keys without an executed enterprise sub-licensing addendum;
3. Use hosted infrastructure in violation of applicable export-control, sanctions or computer-misuse laws.

We reserve the right to throttle or suspend API keys generating abusive traffic bursts that threaten multi-tenant availability, with immediate notice to the account's technical contact.

## 4. Independent audits & limitation of liability

While {{site.name}} standard circuits undergo formal verification and third-party cryptographic audits published on `/audits/`, zero-knowledge proof systems remain complex mathematical software. Users modifying standard circuits or authoring custom constraints assume full responsibility for auditing their own constraint completeness before production deployment.

To the maximum extent permitted by governing law, {{company.legalName}}'s aggregate liability under any paid Hosted Prover Cluster subscription shall not exceed the fees paid by the customer during the twelve (12) months preceding the claim.

## 5. Governing law

These Terms are governed by the substantive laws of Switzerland, excluding conflict-of-law rules, with exclusive venue in the courts of Zug, Switzerland, unless superseded by a signed Dedicated Sequencer Master Services Agreement. Contact [{{site.email}}](mailto:{{site.email}}) for legal notices.
