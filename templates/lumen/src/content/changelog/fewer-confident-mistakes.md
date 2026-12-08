---
title: Fewer confident wrong answers
version: "3.2"
date: 2026-06-30
summary: A stricter support check means Lampwright says "I can't find that" more often, and is wrong far less often when it does answer.
kinds: [improved, fixed]
---

An answer that sounds right and isn't is the worst thing we can show you. This release tightens the check that every sentence in an answer is supported by the passage it cites.

## What you'll notice

- Slightly more *"I couldn't find support for that"* responses, each with the closest passages listed so you can see what's missing.
- Unsupported claims in our internal test set dropped from 2.4% to 0.6%.

## Fixed

- Answers no longer cite a page's title when the supporting text is in an attachment; they cite the attachment.
- Dates written as `03/04` are now read according to your workspace's region instead of guessed.
