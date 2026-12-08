---
name: Ticketfold
summary: Decisions, exceptions and workarounds live in old tickets. Lampwright reads them so nobody has to remember the ticket number.
category: Tickets & projects
glyph: ticket
reads:
  - Issues, descriptions and every comment
  - Status, labels, assignees and linked issues
  - Resolution notes on closed tickets
permissions:
  - Read issues in the projects you select
  - Read project roles to respect private projects
sync: Every 5 minutes
setupMinutes: 4
builtBy: Lampwright
docsUrl: https://docs.example.org/lampwright/ticketfold
order: 2
---

## The knowledge nobody writes up

The real policy is often the exception someone approved in a ticket comment eight months ago. Ticketfold is where that precedent lives, and Lampwright treats it like any other source: quoted, dated and linked.

## How answers use tickets

- **Closed tickets** count as precedent and are cited with their resolution note.
- **Open tickets** are flagged as unresolved, so an answer never presents a proposal as settled.
- **Linked issues** are followed one level deep, which is usually where the context is.

## Setup

1. Go to **Sources → Add source → Ticketfold** and approve read-only access.
2. Choose projects. Most teams start with support, finance and platform.
3. Optional: exclude labels such as `spam` or `duplicate`.
