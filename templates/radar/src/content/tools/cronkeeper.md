---
name: Cronkeeper
tagline: Scheduled AI jobs that run on your own server.
summary: An open-source scheduler for recurring AI tasks — weekly reports, inbox triage, data clean-ups — that you host yourself, with any model you choose and a plain log of every run.
category: agents
pricing: free
priceLine: Free and open source · You host it
plans:
  - name: Self-hosted
    price: $0
    detail: Full scheduler, any model, unlimited jobs
tags: [open-source, self-hosted, scheduling, api]
platforms: [self-hosted, cli, api]
features:
  - Recurring jobs written as short text files
  - Works with hosted or local models
  - Run log with inputs, outputs and cost per run
  - Hard spending limit per job
strengths:
  - Your data and keys never leave your server
  - Per-job spending caps are built in
  - Text-file jobs are easy to review and version
weaknesses:
  - You need to run a server and keep it updated
  - No visual editor
bestFor: Technical teams who want scheduled AI jobs without handing data to another vendor.
scores: { quality: 7, ease: 5, value: 10, privacy: 10 }
mark: ring
tone: paper
website: https://cronkeeper.example.org
alternatives: [relaybird, taskloom, termline]
reviewer: theo-okafor-reyes
added: 2026-08-04
tested: 2026-09-04
---

Cronkeeper is for people who would rather own the machine. Jobs are short text files — a schedule, a prompt, the tools it may use and a spending limit — and everything runs on a server you control, with whichever model you point it at.

We set up our weekly "stale support tickets" errand in about twenty minutes, most of which was installing it. It has run every Monday since without a miss, and the log shows the inputs, the output and what each run cost.

Ease is its weak score: there is no visual editor and you must keep a server patched. In exchange, privacy and value are as good as they get.
