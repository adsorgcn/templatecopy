---
title: Every automation needs an off switch
description: The most important part of an automated workflow is not the clever step in the middle. It is knowing when it ran, knowing when it failed, and being able to stop it in one click.
pubDate: 2026-08-19
author: jonah-whitlock
tags: [automation, operations]
---

A client once asked me to look at an automation that "sometimes sends invoices twice". It turned out it had been sending some invoices four times for three months. Nobody noticed because nobody was looking, and the customers who noticed were too polite to say.

Nothing about the automation was clever or broken in an interesting way. It simply had no log, no check and no off switch. Those three things are now the first lesson in every workflow I build.

## The log

Every run writes one line somewhere you can read it: a spreadsheet row, a message in a quiet channel, an entry in a text file. Date, what triggered it, what it did, and whether it finished.

It sounds tedious. It takes five minutes to add, and it is the difference between "I think it ran" and "it ran at 09:14 and created invoice 2207".

## The check

A check is a simple rule that should always be true. *No customer receives more than one invoice per order. Every new enquiry gets a reply within a day. The total in the export matches the total in the bank.*

You do not need many checks. One per automation, run once a day, catches most problems while they are still small.

## The off switch

Every automation must be stoppable in one action by someone who did not build it. A toggle in the tool, a cell in a spreadsheet that the workflow reads before it runs, a clearly named switch in a settings page.

Write down where it is. When something goes wrong at nine on a Saturday, nobody wants to read documentation.

## A note on AI assistants

Assistants are excellent at drafting, sorting and summarising, and the same three rules apply to them, with one addition: decide in advance what an assistant may do on its own and what it may only suggest. Drafting a reply is fine. Sending it to a customer unread is a decision you should make deliberately, not by default.

## Start with what you already have

Pick the automation you trust most and add a log to it this week. If you cannot answer "when did it last run, and what did it do?" in under a minute, the log is overdue. You will probably find something surprising. Almost everyone does.
