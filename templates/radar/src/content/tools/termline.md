---
name: Termline
tagline: A terminal agent that asks before it runs anything.
summary: A command-line agent for chores like dependency upgrades and log digging. It plans in plain English, shows every command, and waits for your approval before running it.
category: coding
pricing: paid
priceLine: $20 / month · usage included
plans:
  - name: Individual
    price: $20 / month
    detail: Included model usage, approval mode, history
  - name: Team
    price: $32 / seat / month
    detail: Shared command policies, audit log, single sign-on
tags: [terminal, agent, cli, approvals]
platforms: [cli]
features:
  - Turns a request into a step-by-step plan before acting
  - Shows each command and waits for approval by default
  - Allow-lists for commands it may run without asking
  - Full session history you can replay or share
strengths:
  - Approval-first design makes it safe to try on real machines
  - Clear plans; easy to stop it halfway
weaknesses:
  - Slower than agents that run commands freely
  - No free tier to try it properly
bestFor: Developers who want help with chores in the terminal without handing over the keyboard.
scores: { quality: 8, ease: 6, value: 7, privacy: 7 }
mark: steps
tone: ink
website: https://termline.example.org
alternatives: [diffsmith, errandly, cronkeeper]
reviewer: theo-okafor-reyes
added: 2026-11-03
tested: 2026-11-28
---

Termline treats your terminal as something that can be broken, which is the correct attitude. We asked it to upgrade the test repository's dependencies, fix whatever broke and run the tests. It produced a nine-step plan, showed each command, and waited for our approval every time.

It finished the job in 34 minutes with two failed attempts it diagnosed itself. A free-running agent would have been faster; it would also have been allowed to delete things.

The allow-list lets you speed it up as trust builds — we let it run tests and read logs freely after day three. There is no free tier, which makes it harder to recommend casually.
