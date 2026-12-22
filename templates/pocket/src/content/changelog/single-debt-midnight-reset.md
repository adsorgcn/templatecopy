---
title: Single-anchor slot & clean midnight slate rollover
version: 2.1.0
codename: Meridian
date: 2026-06-18
summary: Dedicated top anchor slot separates the one task you truly owe today from up to three smaller errands, with automatic zero-badge rollover at local midnight.
kinds: [new, fixed]
screen: today
specimenLabel: ANCHOR SLOT & MIDNIGHT ROLL
specimenValue: 1 ANCHOR + 3 ERRANDS
---

Early testers told us that even a short checklist can hide the hardest task in plain sight: people checked off four five-minute errands while avoiding the single piece of work that mattered.

## The anchor slot

- The first line in **Today** is now an explicit **Anchor Task** highlighted with a warm amber LED bar and serialized in Markdown as `- [ ] **Anchor:** ...`.
- Supporting errands below the divider are capped at three items. Trying to add a fifth prompts you to swap one out or leave it for tomorrow.
- At local midnight, {{site.name}} closes yesterday's file untouched and opens a clean blank page. A subtle one-line recall banner lets you pull an unfinished anchor forward only if it still deserves today.

## Fixes

- Fixed UTF-8 grapheme cursor movement when editing task titles containing CJK characters or mathematical symbols.
- Prevented accidental task completion on handhelds when scrolling vertically across checkboxes.
