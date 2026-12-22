---
title: "SLA & Refund Policy"
subtitle: "Prover cluster billing, availability credits & 14-day refunds."
description: "Refund eligibility, SLA availability credits and cancellation rules for Nullproof Hosted Prover Cluster subscriptions and Dedicated Sequencer contracts."
updated: 2026-12-01
---

## 1. Self-Hosted Open Prover ($0)

The open-source `{{site.cliBinary}}` prover, standard circuits and `{{site.sdkPackage}}` verifiers are free forever under Apache-2.0 / MIT with no registration, credit card or license key required. Teams are encouraged to benchmark their workloads locally before provisioning a paid Hosted Prover Cluster key.

## 2. 14-day initial subscription refund

First-time subscribers to the **Hosted Prover Cluster** (monthly or annual billing) may request a **full 100% refund within 14 calendar days** of initial purchase, provided total consumption on the account has not exceeded `25,000` proved batch receipts (`10%` of the monthly base quota).

To request a refund, email [{{site.enterprise}}](mailto:{{site.enterprise}}) with your account email or invoice ID. Approved refunds are issued back to the original payment method within 5–10 business days, and the corresponding cluster API key is revoked immediately.

## 3. SLA availability credits

Hosted Prover Cluster accounts carry a **99.95% monthly proving availability SLA** across redundant regional endpoints:

| Monthly Uptime Percentage | Service Credit (% of Monthly Base Fee) |
| --- | --- |
| 99.00% to < 99.95% | 10% credit applied to next invoice |
| 95.00% to < 99.00% | 25% credit applied to next invoice |
| Below 95.00% | 50% credit or pro-rata unused refund |

## 4. Cancellations & Dedicated Sequencer contracts

- **Monthly cluster plans** may be canceled at any time prior to the next billing cycle; proving access remains active through the paid period with no pro-rata mid-month clawbacks.
- **Metered overage receipts** already computed on GPU worker pools above the included monthly quota are non-refundable once valid cryptographic receipts have been returned.
- **Dedicated Sequencer & custom audit contracts** follow the cancellation notice periods, hardware reservation schedules and milestone terms specified in the executed Master Services Agreement.
