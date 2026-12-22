---
title: "i18n Key Harmonizer"
summary: "Audits ICU message catalogs and locale JSON trees for missing plural forms, orphan keys and mismatched interpolation variables."
kind: "Skill"
category: "Frontend & Docs"
tier: "Free"
version: "1.2.3"
tokens: 265
sha256: "6d4b18f9e0a273c51234567890abcdef1234567890abcdef1234567890cd88a3"
publisher: "Skillloom Core Working Group"
verifiedPublisher: true
heroFeatured: false
featuredOrder: 8
updated: "2026-11-15"
toolName: "audit_locale_catalogs"
capabilities:
  filesystem: "workspace-write"
  network: "none"
  networkHosts: []
  secrets: []
inputParams:
  - name: "localesDir"
    type: "string"
    required: true
    description: "Directory holding source and translated locale JSON or YAML catalogs."
  - name: "sourceLocale"
    type: "string"
    required: true
    description: "Canonical BCP-47 reference locale used as the structural source of truth."
sampleArgs:
  localesDir: "src/locales"
  sourceLocale: "en"
trace:
  trigger:
    prompt: "Verify every locale under src/locales matches en interpolation placeholders."
    matchedRule: "icu_locale_parity (265-token skill)"
    latencyMs: 7
  toolCall:
    callId: "call_6d4b_08"
    latencyMs: 19
    payload:
      tool: "audit_locale_catalogs"
      localesChecked: ["en", "de", "ja", "fr", "pl"]
      totalKeys: 318
  verdict:
    status: "PASS"
    latencyMs: 5
    output:
      missingKeys: 0
      placeholderMismatches: 0
      cldrPluralCompliance: "verified (including pl few/many branches)"
prompts:
  - "Audit src/locales against en.json and report missing keys or renamed {count} placeholders."
  - "Validate CLDR plural categories across Polish, Arabic and Japanese message catalogs."
---

## Lightweight locale integrity at 265 tokens

At just **265 tokens**, **i18n Key Harmonizer** is the smallest verified skill in the Skillloom core catalog. It equips any coding agent with deterministic ICU MessageFormat validation rules so translated bundles never crash at runtime due to a mistyped `{userName}` placeholder or missing CLDR plural branch (`one`, `few`, `many`, `other`).
