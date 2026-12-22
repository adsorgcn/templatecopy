---
title: Plain files outlive every application you install
description: Ten years from now your operating system and favorite apps will look different, but a folder of UTF-8 YYYY-MM-DD.md files will still open in a millisecond.
date: 2026-11-12
author: maren-solberg
tags: [Plaintext, Local-first, Longevity]
screen: plaintext
featured: false
---

Every few years a beloved notes or task service shuts down its servers, changes ownership, or locks existing notebooks behind a new subscription tier. Users scramble over a weekend to run brittle JSON export scripts that lose half their timestamps.

The mistake is not choosing the wrong startup; the mistake is letting an application invent a private container for sentences that belong to you.

## The twenty-year grep test

Before we froze the file schema for {{site.name}} 1.0, we set a simple rule: **every piece of state the user cares about must make sense when printed with `cat` in a 1995 terminal.**

```markdown
---
date: 2026-11-12
anchor: "Verify reed-relay contact bounce under cold soak"
focus_min: 70
---

- [x] **Anchor:** Verify reed-relay contact bounce under cold soak `#lab` (45m)
- [x] Mail signed calibration sheet `#dispatch` (25m)
```

Because that file is ordinary UTF-8 text on your own disk:

- Standard command-line tools (`rg`, `awk`, `wc`, `git`) become instant extensions of {{site.name}} without waiting for us to build a plugin API.
- Your daily backup routine already protects your entire work history with zero special hooks.
- Leaving {{site.name}} requires zero migration steps — you simply stop opening the binary and keep the folder.

Software vendors often treat zero lock-in as a business risk. In practice, people trust and recommend a tool far more readily once they see the exit door is wide open.
