---
name: Helmdesk
summary: A sidebar that drafts cited replies for support agents and learns from the macros and tickets you already have.
category: Help desk
glyph: buoy
reads:
  - Solved conversations and internal notes
  - Macros and saved replies
  - Help center articles
permissions:
  - Read conversations and macros
  - Show the sidebar app to agents you choose
  - Never sends anything to customers on its own
sync: Every 5 minutes
setupMinutes: 5
builtBy: Lampwright
docsUrl: https://docs.example.org/lampwright/helmdesk
order: 8
---

## The sidebar

When an agent opens a conversation, the sidebar suggests an answer drawn from your help center, internal docs and similar solved tickets. Every sentence is cited, so the agent can check it in seconds before using it.

## Agents stay in charge

Lampwright never replies to customers directly. Agents copy, edit or ignore the suggestion. What they actually send is what the dark corners report learns from: if agents keep rewriting the same suggestion, the source page probably needs fixing.

## Setup

Install the app from the Helmdesk marketplace, then choose which agent groups see the sidebar. Most teams start with tier-one support.
