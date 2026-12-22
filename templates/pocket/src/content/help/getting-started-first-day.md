---
title: Your first morning with Sundial
description: Install the binary, pick a plain folder on disk and choose the single anchor task you owe today in under two minutes.
category: Getting started
order: 1
updated: 2026-12-10
readout: SETUP · 2 MIN · NO ACCOUNT
---

{{site.name}} does not ask you to create a profile, verify an email address or import five hundred tasks from an older planner. Setup takes roughly ninety seconds.

## 1. Choose a local vault folder

On first launch, {{site.name}} asks where you want your daily Markdown files to live. Most people keep the default `~/Sundial/` directory, though any local folder works equally well.

- Inside that folder, {{site.name}} creates one file per active day named `YYYY-MM-DD.md`.
- Optional window preferences and custom timer presets live in a plain `config.toml` file right beside your notes.

## 2. Write today's single anchor task

Instead of dumping an entire backlog onto the screen, write **one concrete deliverable** in the top Anchor slot — something small enough to finish before dusk, yet important enough that finishing it makes the day honest.

```markdown
---
date: 2026-12-22
anchor: "Draft acoustic enclosure tolerances for revision C"
focus_min: 45
---

- [ ] **Anchor:** Draft acoustic enclosure tolerances for revision C `#anchor` (45m)
- [x] Sign SHA-256 manifest for winter field firmware `#release` (15m)
```

You can add up to three smaller supporting errands below the divider. {{site.name}} deliberately stops at four total lines so your day never turns into a scrolling wish list.

## 3. Turn the Focus Dial

Switch to **Focus Dial** (or press `2`), drag the bezel ring to `25m` or `45m`, and press `Space`. Lock your handset or minimize the window — {{site.name}} sleeps until the monotonic deadline arrives and appends the finished session straight into today's `.md` file.
