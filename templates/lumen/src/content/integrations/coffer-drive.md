---
name: Coffer Drive
summary: Contracts, policies and slide decks in shared folders, cited to the page.
category: Files
glyph: folder
reads:
  - Documents, PDFs and slide decks in shared drives you select
  - Scanned PDFs (text is recognised automatically)
  - File owners and last-modified dates
permissions:
  - Read files in the shared drives you select
  - Read sharing settings to mirror access
sync: Every 15 minutes
setupMinutes: 4
builtBy: Lampwright
docsUrl: https://docs.example.org/lampwright/coffer-drive
order: 9
---

## For the documents with signatures on them

Leases, vendor contracts, policies and board decks tend to live in shared drives as PDFs. Lampwright reads them page by page, including scanned documents, and cites the page and clause.

## Freshness

When several versions of a file exist (`policy-v3-final.pdf`, `policy-v3-final-2.pdf`), Lampwright prefers the most recently modified version and mentions that older copies exist.

## Setup

An admin approves read-only access and picks shared drives. Personal drives are never included.
