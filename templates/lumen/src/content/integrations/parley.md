---
name: Parley
summary: Ask Lampwright from any channel and get a cited answer in the thread, or let it index the channels where decisions get made.
category: Team chat
glyph: bubble
reads:
  - Messages and threads in public channels you choose
  - Pinned messages and channel bookmarks
  - Files shared in those channels
permissions:
  - Read messages in selected public channels
  - Post answers when someone mentions the app
  - Read user profiles to attribute quotes correctly
sync: Real time
setupMinutes: 2
builtBy: Lampwright
docsUrl: https://docs.example.org/lampwright/parley
order: 3
---

## Two ways to use it

**As a place to ask.** Mention the app in any channel or send it a direct message. The answer arrives in the thread with numbered citations; each one expands into the quoted passage.

**As a source.** Index the channels where decisions get made, like `#finance-ops` or `#incidents`. Pinned messages carry extra weight, because teams pin what they want remembered.

## Privacy defaults

Private channels and direct messages are never indexed. If you want a private channel included, a member of that channel has to add it, and its content is only used for people who are members too.

## Setup

Install the app from **Sources → Parley**, then add it to channels with `/invite`. That's it.
