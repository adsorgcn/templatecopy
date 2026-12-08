---
title: Why every answer needs a footnote
description: An answer you can't check is a rumour with good grammar. Why we built Lampwright around citations, and what changed when we did.
date: 2026-11-04
author: mara-ellison
tags: [Product, Trust]
cover: lens
featured: true
---

Before Lampwright, I ran support operations at a company with a good wiki, a busy ticket queue and a team chat that never slept. We were not short of information. We were short of *confidence*. People found an answer and then asked a colleague whether it was still true.

That second question is the expensive one. It interrupts someone, it waits for a reply, and it teaches everyone that the documentation is a starting point for a conversation rather than an answer.

## A confident paragraph is not the same as a correct one

When we started building, the obvious demo was a chat box that writes fluent answers. It was impressive for about a week. Then a customer asked it about their refund policy, got a beautiful paragraph, followed it, and refunded someone they shouldn't have. The paragraph merged the current policy with a version from two years earlier. Every sentence sounded right.

The problem wasn't the writing. It was that nobody could see where each sentence came from, so nobody could notice that two of them came from different eras.

## What a citation actually does

A footnote sounds academic, but in practice it does three very ordinary jobs:

- **It lets you check.** One click and you're reading the passage, in context, with its date and author.
- **It makes disagreement visible.** If sentence two cites a page from 2024 and sentence three cites a ticket from last month, you see the tension instead of a smooth blend.
- **It moves the trust to the right place.** You aren't trusting Lampwright. You're trusting your own team's writing, and Lampwright is showing you which piece.

## The rule we built around

Every sentence in an answer must be supported by a passage it cites. If a sentence can't be supported, it doesn't get written. If nothing supports an answer at all, Lampwright says so and shows you the closest material.

That rule costs us something. Answers are sometimes shorter than a free-writing model would produce, and sometimes the honest answer is "I can't find that". We think that's the right trade. A shorter answer you can verify beats a longer one you have to double-check with a colleague.

## What changed for our customers

The most interesting change wasn't speed, though answers are fast. It was behaviour. Teams started *reading the source*. Kestrel Freight's dispatchers click through on roughly a third of answers, more often at night and on anything involving customs. That's not a failure of trust. That's what trust looks like when it's earned rather than assumed.

And because every citation points at a real page, every bad citation points at a page that needs fixing. Footnotes turned out to be the best documentation feedback loop we've ever had.
