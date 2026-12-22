---
name: i18n Routes
packageName: "@anvil/i18n-routes"
category: Community
version: "1.0.3"
sizeKb: 27
author: Mateo Vance
installCmd: "anvil plugin add i18n-routes"
summary: "Validates localized URL trees, reciprocal hreflang link headers and missing translation dictionary keys at compile time."
capabilities:
  - "fs:read(src)"
  - "fs:read(dist)"
  - "net:none"
configToml: |
  [plugins.i18n-routes]
  default_locale = "en"
  locales = ["en", "de", "ja"]
  strategy = "prefix-except-default"
  fail_on_missing_key = true
featured: false
order: 6
---

## Catch asymmetric translations before deploy

Multilingual static sites frequently ship broken `rel="alternate" hreflang="..."` graphs when one locale renames a slug without updating sibling locales. `@anvil/i18n-routes` audits the entire route matrix before sealing the build.

## Checks performed

- **Reciprocal `hreflang` graph:** if `/pricing/` points to `/de/pricing/`, then `/de/pricing/` must point back to `/pricing/` and declare identical `x-default` targets.
- **Dictionary key parity:** compares locale JSON/TOML message tables against `default_locale` and flags missing or unused interpolation placeholders.
- **Locale-aware `lang` tag:** verifies every rendered `<html lang="...">` attribute matches its directory prefix.
