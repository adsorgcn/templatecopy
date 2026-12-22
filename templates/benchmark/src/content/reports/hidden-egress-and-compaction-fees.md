---
title: Hidden Egress and Background Compaction Multipliers in Serverless Stores
description: Invoice auditing across 500 million operations reveals how egress tariffs and internal compaction metering can inflate headline $/1M rates by 2.7x.
date: 2026-12-05
author: claire-vance
figure: cost-multiplier
keyFinding: Headline operation pricing accounts for only 44% of actual monthly spend on high-egress workloads once outbound transfer exceeds $0.08/GiB.
contendersTested:
  - borealcache
  - voltstore
  - quarrydb
  - tidegraph
tags:
  - Cloud Economics
  - Egress Audit
  - Pricing Transparency
---

## How We Audit Invoices Against Wire Bytes

Every contender evaluated by {{site.name}} runs inside an isolated billing account with dedicated invoicing enabled. Rather than trusting pricing-page calculators, we divide the settled post-run invoice by the exact number of 4 KB operations verified at the harness client socket.

In Cycle 2026-W51, three billing mechanics separated cost-transparent platforms from invoice traps:

1. **Internal Compaction Metering:** Two platforms originally tested in early 2026 billed background LSM merge reads as billable customer read units. Every contender currently sitting on our Pareto Frontier — **BorealCache**, **StrataKV**, **VoltStore**, **KestrelMesh**, and **HelixRun** — meters strictly at the external client boundary.
2. **Idle Cluster Minimums:** A `$49/month` base cluster floor (**TideGraph**) or `$29/month` consensus floor (**LoomSQL**) dominates unit cost below 30 million monthly operations, whereas **$0-floor** engines (**BorealCache**, **StrataKV**, **VoltStore**, **QuarryDB**, **CinderVec**) scale cleanly down to zero on staging branches.
3. **Egress Spread (`$0.02/GiB` vs `$0.09/GiB`):** At 200 GiB of monthly outbound response payloads, **BorealCache** adds `$4.00` in transfer fees while **TideGraph** adds `$18.00` on top of its `$49` base.

| Platform | Base Floor | $/1M Ops | Egress / GiB | Audited 200M Op + 150 GiB Bill |
| --- | --- | --- | --- | --- |
| BorealCache 1.19.4 | $0 | $0.14 | $0.02 | $28.90 |
| QuarryDB 6.0.3 | $0 | $0.38 | $0.03 | $77.46 |
| VoltStore 3.8.2 | $0 | $0.42 | $0.04 | $87.90 |
| TideGraph 4.9.0 | $49 | $1.48 | $0.09 | $357.02 |

Every review page in `/reviews/` includes an interactive **Monthly Cost Estimator** wired directly to these audited parameters so you can model your own operation, storage, and egress ratios.
