---
title: Answers start appearing twice as fast
version: "3.5"
date: 2026-09-10
summary: Median time to the first word of an answer dropped from 1.9 to 0.8 seconds, with no change to citation accuracy.
kinds: [improved]
---

We rebuilt the retrieval step so that passages are ranked while they're still being fetched, and answers start streaming as soon as the first well-supported sentence is ready.

| Measure | Before | Now |
| --- | --- | --- |
| Median time to first word | 1.9 s | 0.8 s |
| 95th percentile | 4.6 s | 2.1 s |
| Citation accuracy (internal set) | 97.8% | 97.9% |

## Also in this release

- Fixed answers occasionally repeating a citation number twice in the same sentence.
- The answer view now keeps your scroll position when a long answer finishes streaming.
