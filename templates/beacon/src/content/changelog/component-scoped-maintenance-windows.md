---
title: "Component-Scoped Maintenance Windows & SLA Exclusion Export"
version: "3.5.4"
date: 2026-10-06
summary: "Scheduled maintenance windows now pause non-critical paging per component while preserving transparent public telemetry bars."
kinds: ["improved", "fixed"]
---

## Honest telemetry during planned maintenance

- Maintenance windows can now target individual sub-components (for example, `HSM Key Rotation` or `EU Search Replica`) without muting unrelated synthetic alerts.
- Monthly CSV and JSON SLA reports separately tabulate **raw availability** alongside **contractual availability** excluding pre-announced maintenance windows.
- Fixed an issue where overlapping maintenance windows across UTC midnight double-counted 60 seconds of excluded budget.
