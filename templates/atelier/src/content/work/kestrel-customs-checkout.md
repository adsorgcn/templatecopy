---
client: "Kestrel Freight Systems"
title: "Re-architecting cross-border freight booking from four fragile screens into one sub-second ledger"
summary: "How an 8-week fixed-scope sprint cut P75 Largest Contentful Paint from 3.4s to 0.8s and lifted self-serve freight checkout completion by 38.4%."
industry: "Logistics & Customs"
category: "Conversion & Speed"
deliverables:
  - "Conversion & Speed Audit"
  - "Single-ledger Checkout UI"
  - "Performance Budget Enforcement"
services:
  - "conversion-audits"
  - "product-engineering"
timeline: "8 weeks · Fixed scope"
year: 2026
date: 2026-10-18
featured: true
order: 1
plate: "checkout-flow"
stats:
  - label: "Checkout completion"
    value: "+38.4%"
    before: "41.2% baseline"
    after: "57.0% (+38.4%)"
  - label: "LCP P75 latency"
    value: "3.4s → 0.8s"
    before: "3.4s blocked paint"
    after: "0.8s static edge"
  - label: "Sprint payback"
    value: "19 days"
    before: "$48k/mo stalled quotes"
    after: "19 days net payback"
redline:
  drawingNo: "DWG-KF-104"
  bottleneckTitle: "4-step modal wizard + 1.1 MB blocking tariff script"
  bottleneckNotes:
    - "Duty & customs surcharge hidden until Step 4 caused 37% final-screen abandonment"
    - "Eager validation fired red errors while shippers were still typing HS tariff codes"
    - "Client-rendered currency bundle stalled mobile paint for 3.4 seconds on port cellular"
  shippedTitle: "Single-sheet tariff ledger with instant server-computed duties"
  shippedNotes:
    - "Live duty, VAT and lane transit table visible upfront in tabular-nums column rail"
    - "Deferred constraint validation (:user-invalid) + keyboard-complete HS code lookup"
    - "Zero-hydration static shell with 28 KB island calculator painting in 0.8s P75"
quote:
  text: "Plumbline found the exact customs surcharge surprise that was bleeding half our self-serve quotes, rewrote the flow inside our repo, and paid back their entire fee in nineteen days."
  author: "Hendrik van der Berg"
  role: "VP of Product, Kestrel Freight Systems"
---

## The problem: shippers abandoned quotes nine seconds from payment

Kestrel Freight Systems handles palletized freight bookings across fourteen European customs corridors. Their self-serve booking portal attracted high-intent industrial shippers, yet **58.8% of visitors who started a lane quote abandoned before confirming dispatch**.

Internal stakeholders assumed price sensitivity was to blame and considered discounting lane margins. Before touching pricing, Kestrel commissioned a seven-day {{site.name}} Redline & Speed Audit to inspect the live funnel waterfall and cohort telemetry.

## What our Week 1 redlines uncovered

When we overlaid network traces against step-by-step funnel events, three structural defects stood out immediately:

1. **Late fee disclosure:** Base freight rates appeared in Step 1, while mandatory customs brokerage and fuel surcharges appeared only after creating an account in Step 4. Buyers felt ambushed and opened competitor tabs to verify rates.
2. **Hostile inline validation:** The commodity HS-code input triggered red error banners on every keystroke before six digits were entered, shifting the form vertically by 34 pixels (`CLS 0.24`) and breaking mobile tap targets.
3. **1.1 MB client bundle tax:** Four legacy analytics tags and an unsplit tariff lookup table blocked the main thread for 2.1 seconds on mid-tier devices commonly used on warehouse loading docks.

## The architectural intervention

Rather than reskinning the four-step wizard, two {{site.name}} principals embedded in Kestrel's repository for a fixed seven-week build following the audit:

- **One ruled booking sheet:** We collapsed four sequential screens into a two-column architectural ledger. The left eight columns group origin, destination, pallet dimensions and customs codes; the sticky right four columns update landed cost, transit window and brokerage line items immediately — zero surprises at confirmation.
- **Edge-indexed HS lookup:** We moved the 9,400-row customs tariff dictionary out of the client bundle into a 14ms edge endpoint with local prefix caching, cutting JavaScript shipped to the browser from **1,120 KB to 31 KB**.
- **Forgiving input mechanics:** Every input received explicit `inputmode`, `autocomplete` and post-blur validation rules, preserving form state in `sessionStorage` across accidental mobile refreshes.

## Measured outcome at 60 days post-cutover

We rolled the new ledger from 20% traffic to 100% over ten days while holding lane pricing completely constant:

| Metric (60-day verified window) | Before Redline | Shipped Ledger | Measured Delta |
| --- | --- | --- | --- |
| Self-serve quote-to-booking rate | 41.2% | 57.0% | **+38.4% relative lift** |
| P75 Largest Contentful Paint (LCP) | 3.4s | 0.8s | **−2.6s (−76%)** |
| P75 Interaction to Next Paint (INP) | 310ms | 48ms | **−262ms** |
| Support tickets on customs fee clarity | 94 / week | 19 / week | **−80%** |
