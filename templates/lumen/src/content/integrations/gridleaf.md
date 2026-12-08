---
name: Gridleaf
summary: Budgets, rotas and price lists answered from the exact row, with the column headers that make the number mean something.
category: Spreadsheets
glyph: grid
reads:
  - Every tab of the spreadsheets and folders you share
  - Header rows, so values keep their meaning
  - Cell notes and comments
permissions:
  - Read spreadsheets in the folders you select
  - Read sharing settings to mirror access
sync: Every 5 minutes
setupMinutes: 3
builtBy: Lampwright
docsUrl: https://docs.example.org/lampwright/gridleaf
order: 6
---

## Spreadsheets are where the numbers live

"What's the Berlin rent after renewal?" is a spreadsheet question. Lampwright reads tabs as tables, keeps the headers attached to every value and cites the row, so you can see the number in context.

## Line-level citations

Since version 3.8, a citation to a spreadsheet opens the sheet at the exact row and highlights the cells the answer used. If the row has changed since, the citation says so.

## Good to know

- Formulas are read as their computed values.
- Hidden tabs are skipped unless you include them.
- Sheets larger than 200,000 cells are indexed by their first 20 tabs.
