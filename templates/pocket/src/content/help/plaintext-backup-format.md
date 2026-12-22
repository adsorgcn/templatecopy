---
title: Plain-text Markdown file specification & backups
description: Exact YAML frontmatter fields, checkbox syntax and session log lines written by Sundial so scripts and text editors interoperate cleanly.
category: Files & sync
order: 3
updated: 2026-12-10
readout: SPEC · UTF-8 MARKDOWN · LF
---

{{site.name}} commits to a stable, documented plain-text format across minor and major releases. Every file in your vault is valid UTF-8 Markdown with LF line endings.

## Daily file naming

Each calendar day in your local timezone maps to `YYYY-MM-DD.md` inside your vault root (for example, `2026-12-22.md`). Years never nest inside proprietary UUID folders, though optional `YYYY/` subfolders are detected automatically if you organize archives annually.

## YAML frontmatter schema

```yaml
---
date: 2026-12-22
anchor: "Draft acoustic enclosure tolerances for revision C"
focus_min: 60
rest: false
---
```

- `date`: ISO-8601 calendar date (`YYYY-MM-DD`).
- `anchor`: Plain string mirroring the top anchor task title.
- `focus_min`: Integer sum of completed Focus Dial minutes recorded that day.
- `rest` *(optional)*: When `true`, marks the day as an intentional rest ring in the 28-day Streak Ledger.

 Any custom YAML keys you add below `rest` (such as `project:` or `billable: true`) are preserved verbatim whenever {{site.name}} updates the file.

## Task and session lines

Tasks use standard GFM task-list checkboxes (`- [ ]` and `- [x]`), followed by optional `#tag` tokens and `(25m)` duration hints. Completed dial sessions append under a `## Sessions` heading as `- 09:15–09:40 (25m) · Draft acoustic enclosure tolerances`.

## Backing up your vault

Backing up {{site.name}} is identical to backing up any text directory: copy `~/Sundial/` to an external drive, commit it to a private version-control repository, or include it in your daily `rsync` snapshot.
