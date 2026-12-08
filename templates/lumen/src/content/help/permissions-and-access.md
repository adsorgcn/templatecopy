---
title: Permissions and access
description: How answers respect the access rules of each source, and what admins can and can't see.
category: Admin & security
order: 7
updated: 2026-09-03
---

## The short version

You only get answers built from documents you can already open in the original tool. {{site.name}} checks this every time you ask, not just when content is indexed.

## What this means in practice

- Remove someone from a private project and their next answer won't use it.
- Share a folder by mistake and un-share it: answers stop using it immediately.
- Two people asking the same question may get different answers, because they can see different documents.

## What admins can see

Admins can see which sources are connected, usage counts and the audit log (on Lamp and Lighthouse). Admins cannot read other people's questions or answers unless audit logging of content is turned on, which is a Lighthouse setting shown to every member when enabled.

## Data handling

Your content is encrypted in transit and at rest, kept in the region you choose on Lighthouse, and never used to train models. Our full privacy policy is on the [privacy page](/privacy/). Security questions go to {{site.security}}.
