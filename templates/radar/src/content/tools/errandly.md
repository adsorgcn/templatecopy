---
name: Errandly
tagline: A browser agent for the repetitive web chores nobody automates.
summary: A browser extension that watches you do a web task once, then repeats it across a list — filling forms, copying data between sites, downloading reports — with a pause before each submit.
category: agents
pricing: trial
priceLine: 7-day trial · then $16 / month
plans:
  - name: Trial
    price: $0 for 7 days
    detail: 100 task runs
  - name: Personal
    price: $16 / month
    detail: 2,000 task runs, scheduled runs
tags: [browser-agent, extension, approvals]
platforms: [extension]
features:
  - Learns a task from one demonstration
  - Repeats it across a spreadsheet of inputs
  - Pauses before every form submission by default
  - Runs on a schedule while the browser is open
strengths:
  - Learning by demonstration is easy to grasp
  - Works on old internal tools with no API
weaknesses:
  - Breaks when a site changes its layout
  - Only 6 of our 10 errands finished cleanly
  - Runs inside your logged-in browser, so permissions need care
bestFor: People stuck copying data between web tools that will never get an integration.
scores: { quality: 6, ease: 7, value: 6, privacy: 5 }
mark: spark
tone: paper
website: https://errandly.example.org
alternatives: [relaybird, taskloom]
reviewer: theo-okafor-reyes
added: 2026-06-24
tested: 2026-07-25
---

Errandly is the only agent we tested that learns by watching. You do a task once — log in, open a report, export it, rename the file — and it repeats the steps across a list. On a company's ancient internal timesheet tool, which has no API and never will, that felt like magic.

Then the magic wears off. Six of our ten errands finished cleanly; the other four failed when a page loaded slowly or a button moved. It runs inside your own logged-in browser, which is powerful and worth thinking hard about before you give it a banking tab.

Use it for narrow, boring chores on stable sites, keep the pause-before-submit setting on, and it earns its fee.
