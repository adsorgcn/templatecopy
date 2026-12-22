---
title: "Why We Cap Every Agent Skill Manifest at 500 Tokens"
description: "Benchmarks across twelve workspace tasks show compact 300-to-450-token skill manifests trigger more reliably and leave context headroom for real repository diffs."
date: "2026-12-04"
author: "kieran-cho"
tags: ["Context Budget", "Skill Design", "Benchmarks"]
diagram: "budget"
featured: true
draft: false
---

Open an uncurated skill repository today and you will find 3,800-token Markdown files stuffed with personality preambles, twelve redundant examples, and defensive capitalization (`CRITICAL: NEVER FORGET TO...`). When a developer loads six of those skills into a coding agent simultaneously, nearly **23,000 tokens** disappear before a single source file or compiler stack trace enters the context window.

At {{site.name}}, Manifest Specification v2.4 enforces a hard ceiling: **500 tokens maximum** for the active skill body, including YAML frontmatter and tool trigger declarations.

## What happens when skill files bloat past 1,500 tokens

In our synthetic workspace benchmark suite (48 multi-file refactoring, SQL migration, and static-link audit tasks), we measured identical tool contracts wrapped in three manifest sizes:

| Manifest Footprint | Trigger Precision | Schema Argument Validity | Median Turn Latency |
| --- | --- | --- | --- |
| **320 tokens** (Surgical spec) | 98.4% | 99.1% | 1.8 s |
| **1,450 tokens** (Verbose guide) | 93.2% | 95.0% | 2.6 s |
| **3,900 tokens** (Mega-prompt) | 84.7% | 88.3% | 4.1 s |

*(Note: Benchmark figures above come from {{site.name}} internal synthetic evaluations and serve as template sample copy.)*

Two failure modes explain the drop:

1. **Instruction dilution**: When every paragraph claims highest priority, the model treats edge-case prose and core parameter invariants with equal weight.
2. **Diff eviction**: Long sessions compact older context turns sooner when static skill headers occupy twenty kilobytes of fixed prompt prefix.

## How to cut a 2,400-token prompt down to 340 tokens

Every high-performing skill in our registry separates **when to invoke** from **deterministic execution**:

- **Push branching logic into a typed tool or script**: Instead of explaining Postgres lock acquisition rules in 900 words of prose, expose `plan_safe_migration(dialect, migrationPath)` and return structured verdicts.
- **Declare negative boundaries once**: One line (`Never open a live database socket; parse workspace .sql files read-only`) beats four paragraphs of warnings.
- **Keep reference tables lazy-loaded**: If an edge case needs a 60-row lookup table, store it in an auxiliary resource file loaded only on demand.

```yaml
---
name: seo-link-surgeon
version: 2.1.0
tokens: 290
permissions:
  filesystem: read-only
  network: none
---
Trigger when building or auditing static HTML output in ./dist.
Call `audit_static_html_graph` before proposing link or canonical edits.
```

## Verify your token footprint locally

Before submitting a package to {{site.name}}, run the manifest counter against your file. If the active body exceeds 500 tokens, move deterministic checks into code where they execute in milliseconds with zero hallucination variance.
