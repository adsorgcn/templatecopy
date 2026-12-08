---
title: Verify webhook signatures
description: Prove that a request really came from Halftick by checking its HMAC signature and timestamp, with complete examples in Node.js and Python.
group: guides
order: 1
updated: 2026-11-28
keywords: [signatures, HMAC, "signing secret", "replay attacks", "Halftick-Signature", "webhooks: verifying"]
---

Anyone who learns your endpoint's URL can send it a request. Halftick signs every request it makes, so your handler can reject the ones that did not come from us.

## The signature header

Each request carries a `Halftick-Signature` header with a Unix timestamp and one or more signatures:

```http
Halftick-Signature: t=1764834600,v1=5f0c2d8e9a…41be
```

The signature is an HMAC-SHA256 of the string `{t}.{raw request body}`, keyed with the job's signing secret and written in lowercase hex. Find the secret on the job's page in the dashboard; it starts with `whsec_`.

## Verifying

1. Read the raw body **before** any JSON parsing. Re-serialised JSON will not match.
2. Split the header into `t` and the `v1` values.
3. Reject the request if `t` is more than 300 seconds away from your clock.
4. Compute the HMAC and compare it to each `v1` with a constant-time comparison.

### Node.js

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

export function verify(rawBody, header, secret, toleranceSec = 300) {
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=')));
  const age = Math.abs(Date.now() / 1000 - Number(parts.t));
  if (!parts.t || age > toleranceSec) return false;

  const expected = createHmac('sha256', secret).update(`${parts.t}.${rawBody}`).digest();
  const given = Buffer.from(parts.v1 ?? '', 'hex');
  return given.length === expected.length && timingSafeEqual(given, expected);
}
```

### Python

```python
import hmac, hashlib, time

def verify(raw_body: bytes, header: str, secret: str, tolerance: int = 300) -> bool:
    parts = dict(p.split("=", 1) for p in header.split(","))
    if "t" not in parts or abs(time.time() - int(parts["t"])) > tolerance:
        return False
    signed = parts["t"].encode() + b"." + raw_body
    expected = hmac.new(secret.encode(), signed, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, parts.get("v1", ""))
```

> [!WARNING]
> Compare signatures with `timingSafeEqual` or `hmac.compare_digest`, never with `==`. A normal string comparison returns early on the first wrong character, which leaks how much of a forged signature was right.

## Rotating the secret

Choose **Roll secret** on the job. For the next 24 hours we sign with both the old and the new secret, so the header carries two `v1` values. Deploy the new secret, then let the old one expire.

## Clock trouble

If valid requests are rejected as too old, your server clock has drifted. Turn on NTP synchronisation rather than widening the tolerance; a wider window makes replayed requests easier to use.
