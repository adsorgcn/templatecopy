---
title: Citations now point to the exact spreadsheet row
version: "3.8"
date: 2026-11-20
summary: Answers that rely on a spreadsheet open the sheet at the row they used, with the cells highlighted and the column headers attached.
kinds: [new, improved]
---

Spreadsheet answers used to cite the whole file, which was honest but not very helpful when the file has 40 tabs. From today, a citation to a spreadsheet takes you to the tab, the row and the cells the answer actually used.

## What's new

- **Row-level citations.** The citation opens the sheet scrolled to the row, with the cells highlighted.
- **Headers travel with values.** When an answer quotes `€26,900`, it also quotes the column header (*Monthly rent*) and the row label (*Berlin*), so the number means something on its own.
- **Change detection.** If the row has been edited since the answer was written, the citation shows a small *changed since* marker and the previous value.

## Improvements

- Merged header cells are now read correctly, which fixes most budget templates.
- Hidden tabs are skipped by default. You can include them per source in **Sources → Settings**.

Available on every plan, for Gridleaf and spreadsheet files in Coffer Drive.
