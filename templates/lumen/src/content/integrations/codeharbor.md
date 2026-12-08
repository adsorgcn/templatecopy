---
name: Codeharbor
summary: READMEs, runbooks in the repo and the commit that changed the behaviour, cited down to the line.
category: Code
glyph: branch
reads:
  - Markdown and text files in the default branch
  - Code comments and docstrings
  - Pull request descriptions and review threads
  - Commit messages for the last 12 months
permissions:
  - Read repository contents in the organisations you select
  - Read team membership to respect private repositories
sync: On every push to the default branch
setupMinutes: 5
builtBy: Lampwright
docsUrl: https://docs.example.org/lampwright/codeharbor
order: 4
---

## For the questions engineers get asked twice a day

"How do I run this locally?", "why does the worker restart after a deploy?", "who changed the retry limit?" The answers are in the repository, but only if you know where to look.

## Line-level citations

Answers that rely on code cite the file, the line range and the commit. Click through and you land on the exact lines, at the version that was current when the answer was written.

## What it skips

Lampwright ignores lockfiles, generated code, vendored dependencies and anything matched by your ignore rules. Secrets detected in files are never indexed, and the file's owner gets a heads-up.

## Setup

Install the Codeharbor app for your organisation, choose repositories, done. Large monorepos index in under an hour.
