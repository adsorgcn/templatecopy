---
title: Audit log export and SCIM groups
version: "3.3"
date: 2026-07-22
summary: Lighthouse admins can export the full audit log and manage access with groups synced from their identity provider.
kinds: [security, improved]
---

Two features our larger customers' security teams kept asking for.

## Audit log export

Every question, answer, citation click, source change and admin action is recorded. Lighthouse admins can now export the log as JSON lines or stream it to their own storage every hour.

## SCIM groups

Groups from your identity provider now sync into Lampwright, so you can grant access to sources and features by group instead of by person. Removing someone from a group takes effect within a minute.

## Fixes

- Session length now follows the value set in your identity provider.
- API keys created by a deactivated user are revoked automatically, with an email to the workspace owner.
