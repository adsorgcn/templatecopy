---
name: Inkwell Mail
summary: Index shared inboxes like facilities@ or partners@, where the context for half your contracts quietly lives.
category: Email
glyph: envelope
reads:
  - Messages in the shared inboxes you choose
  - Attachments (PDF, documents, spreadsheets)
  - Thread structure, so answers quote the latest reply
permissions:
  - Read selected shared mailboxes only
  - No access to personal inboxes, ever
sync: Every 10 minutes
setupMinutes: 6
builtBy: Lampwright
docsUrl: https://docs.example.org/lampwright/inkwell-mail
order: 5
---

## Shared inboxes only

Lampwright connects to shared mailboxes that an admin selects, never to anyone's personal inbox. That keeps the useful part (vendor threads, partner agreements, facilities requests) and leaves private conversations alone.

## Answers that know which reply is current

Email threads change their mind. Lampwright reads the whole thread and prefers the most recent agreed position, citing the reply where it was agreed rather than the opening message.

## Setup

1. An email admin approves the app for your domain.
2. Choose the shared mailboxes to include.
3. Optionally set a start date, for example only mail from the last two years.
