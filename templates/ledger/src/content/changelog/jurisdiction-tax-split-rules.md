---
title: Declarative jurisdiction tax split tables
version: 2.13.0
date: 2026-11-12
summary: Versioned tax reserve rules let POST /v1/splits route VAT, GST and US state sales tax into segregated liability accounts automatically.
kinds:
  - new
---

## Version-pinned tax rules on every split

Hardcoding tax percentages inside checkout handlers makes historical refund math brittle whenever a jurisdiction changes its statutory rate on January 1.

You can now define versioned tax split schedules (`us_ma_saas`, `eu_de_vat_1900`, `uk_vat_standard`) with effective date ranges. When `POST /v1/splits` executes, {{site.name}} stamps the exact rule version onto the committed journal entry. Any partial refund posted months later automatically reverses tax from the exact rate and liability account used on the original sale.
