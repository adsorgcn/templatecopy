---
title: Permissions at question time, not index time
description: Copying access lists into a search index is how private documents leak. Why Lampwright checks permissions at the moment you ask, and what it costs us.
date: 2026-09-03
author: tobias-renner
tags: [Engineering, Security]
cover: aperture
---

The easiest way to build workplace search is to copy everything into one index, copy each document's access list alongside it, and filter results at query time using the copy. It's fast. It's also wrong as soon as anything changes.

## How copies go stale

Someone is removed from a private project. Someone shares a folder by mistake and un-shares it ten minutes later. A channel goes from public to private. In each case the source of truth changes instantly, and the copied access list changes whenever the next sync happens to run.

For a search engine that returns links, a stale permission is a privacy bug. For a system that *quotes* documents back in an answer, it's worse: the quote is the leak.

## What we do instead

Lampwright keeps its index, because answering in seconds requires one. But the index stores passages and a pointer to their source, and the final check happens at question time:

1. Retrieve candidate passages for the question.
2. Ask each source, in batches, whether this person can currently open the documents those passages came from.
3. Drop everything that fails, *then* write the answer from what's left.

Step 3 matters. Filtering after writing would mean an answer shaped by a document you can't see, even if that document's text never appears. We filter before a single word is generated.

## What it costs

Checking with the source adds latency, typically 40 to 120 milliseconds, more for tools with slow permission endpoints. We hide most of it by checking in parallel with ranking and caching positive results for 60 seconds. We never cache a negative result, so removing access takes effect immediately.

## Edge cases we had to decide

- **Meeting transcripts** use the invite list, not the recording's sharing settings, because that's what people expect.
- **Chat channels** that become private stop contributing to anyone's answers until a member re-adds them.
- **Deleted documents** disappear from answers on the next question, even before the index catches up, because the permission check fails.

None of this is glamorous. It's the part of the product we're proudest of anyway.
