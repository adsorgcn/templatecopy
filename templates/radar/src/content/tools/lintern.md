---
name: Lintern
tagline: Explains compiler and linter errors in plain language, offline.
summary: An open-source command-line tool that reads your build output, explains each error in two or three sentences, and points at the exact line to fix — with a local model.
category: coding
pricing: free
priceLine: Free and open source
plans:
  - name: Community
    price: $0
    detail: Full tool, permissive licence, runs locally
tags: [open-source, self-hosted, offline, linting]
platforms: [cli, self-hosted]
features:
  - Pipes any build or lint output through a local model
  - Two-to-three-sentence explanation per error
  - Links each explanation to the exact file and line
  - Plain-text output that works in any terminal or CI log
strengths:
  - Nothing leaves your machine, ever
  - Excellent for juniors and for unfamiliar languages
  - Tiny install, no account, no telemetry
weaknesses:
  - Explanations only; it will not write the fix for you
  - First run downloads a 1.2 GB model
bestFor: Developers learning a new language, and teams that cannot send code to anyone.
scores: { quality: 7, ease: 7, value: 10, privacy: 10 }
mark: plus
tone: paper
website: https://lintern.example.org
alternatives: [diffsmith, repohand]
reviewer: theo-okafor-reyes
added: 2026-05-08
tested: 2026-06-09
---

Lintern is a humble tool that does one thing very well. Pipe your build output into it and every cryptic error comes back with a short, correct explanation and a pointer to the line. On our test repository's 140 warnings, its explanations were accurate 92% of the time.

It will not fix anything for you, and that is the point: it is designed for understanding, not autopilot. Our junior tester said it was the first tool that made a strict type checker feel like a teacher rather than a wall.

Because everything runs locally, it earns a perfect privacy score — and because it is free and open source, a perfect value score too. The 1.2 GB model download on first run is the only real friction.
