---
title: Single sign-on and SCIM
description: Connect your identity provider so people sign in with company accounts and access follows your groups.
category: Admin & security
order: 8
updated: 2026-07-22
---

## Single sign-on (Lamp and Lighthouse)

1. Go to **Settings → Security → Single sign-on**.
2. Choose SAML or OpenID Connect and copy the values shown into your identity provider.
3. Paste your provider's metadata URL back into {{site.name}} and select **Test connection**.
4. When the test passes, choose whether SSO is optional or required.

Keep at least one owner able to sign in with email while you test, so a misconfiguration can't lock everyone out.

## SCIM provisioning (Lighthouse)

SCIM creates, updates and removes members automatically, and syncs groups so you can grant access to sources by group.

- Deactivating a user in your provider removes access within a minute.
- API keys created by that user are revoked and the workspace owner is notified.

## Session length

Sessions follow the length set in your identity provider. Without SSO, sessions last 14 days.
