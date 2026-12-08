---
title: How syncing works
description: How often each source updates, what gets indexed and what is skipped on purpose.
category: Connecting sources
order: 3
updated: 2026-11-02
---

## Sync frequency

| Plan | Default sync |
| --- | --- |
| Candle | Once a day |
| Lamp | Every 5 minutes |
| Lighthouse | Real time, where the source supports it |

Some sources push changes instantly (for example, team chat). Others are checked on a schedule. You can see the last sync time for each source in **Sources**.

## What gets indexed

Text, tables, comments, attachments up to 50 MB and, for spreadsheets, every visible tab. Scanned PDFs are read with text recognition.

## What's skipped on purpose

- Personal drives, private messages and personal inboxes, always.
- Generated files, lockfiles and vendored code in repositories.
- Anything that looks like a secret (keys, tokens, passwords). The owner of the file gets a notice.

## Forcing a refresh

Open a source and choose **Sync now**. It's rate limited to once every ten minutes per source.
