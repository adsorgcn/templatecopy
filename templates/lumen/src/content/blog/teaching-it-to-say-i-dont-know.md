---
title: How we taught Lampwright to say "I don't know"
description: Abstaining is a feature, not a failure. How we measure unsupported answers, why we accept more refusals and what the trade-off looks like in numbers.
date: 2026-10-09
author: priya-raman
tags: [Research]
cover: slit
---

Most evaluation of question answering asks one thing: was the answer right? We ask a second question that turns out to matter more in a workplace: *when the answer wasn't available, did the system notice?*

## Two kinds of wrong

A system can fail by refusing to answer something it could have answered. Annoying, but cheap: the person searches manually or asks a colleague. Or it can fail by answering something it couldn't support. That one is expensive, because the person acts on it.

We weight these very differently. In our internal scoring, an unsupported answer costs ten times as much as an unnecessary refusal.

## How we measure it

Our evaluation set has 4,800 questions written against anonymised document collections from volunteer customers. Around a fifth of them are deliberately unanswerable: the information was removed, or never existed, or exists only in a document the asker isn't allowed to see.

For each answer we check, sentence by sentence, whether the cited passage actually supports the claim. A sentence that merely sounds related doesn't count.

| Version | Answered correctly | Unsupported sentences | Unnecessary refusals |
| --- | --- | --- | --- |
| 3.1 | 86.2% | 2.4% | 4.1% |
| 3.2 | 85.7% | 0.6% | 5.3% |
| 3.5 | 87.9% | 0.5% | 4.4% |

Version 3.2 made a deliberate trade: slightly more refusals in exchange for a fourfold drop in unsupported sentences. Later retrieval improvements won most of the refusals back.

## What a good refusal looks like

"I don't know" on its own is useless. A good refusal says what was searched, lists the closest passages it found and explains why they don't answer the question, for example *"the billing handbook covers monthly plans, but nothing I can see covers annual plans bought through a reseller."*

That last part is the useful bit. It tells the person where the gap is, and it tells the page owner what to write next. Every refusal is logged for the dark corners report, which is how a gap in an answer becomes a new page in the wiki.

## What we're still working on

Questions that combine sources are hardest. "Has our refund policy changed since the reseller agreement?" needs two documents and a comparison, and the comparison itself has no single passage to cite. Right now we answer those as two cited statements side by side and leave the conclusion to the reader. We think that's honest. It's also an open problem.
