---
name: Webhooks & API
summary: Push content from any internal tool and ask questions from your own product. The same citations, over HTTPS.
category: Developer
glyph: hook
reads:
  - Any document you send to the ingest endpoint
  - Plain text, Markdown, HTML and PDF
  - Your own access lists, attached per document
permissions:
  - Scoped API keys per environment
  - Keys can be limited to ingest, ask, or both
sync: As soon as you send it
setupMinutes: 10
builtBy: Lampwright
docsUrl: https://docs.example.org/lampwright/api
order: 10
---

## Ingest anything

If a tool isn't on the list, send its content yourself. Each document carries an ID, a title, a URL for the citation link and the list of people or groups allowed to see it.

```bash
curl https://api.example.net/v1/documents \
  -H "Authorization: Bearer $LAMPWRIGHT_KEY" \
  -d '{"id":"hr-42","title":"Parental leave","url":"https://intranet.example.net/hr/42","text":"…","allow":["group:everyone"]}'
```

## Ask from your product

The ask endpoint returns the answer, the citations and the quoted passages as structured data, so you can render them however you like.

## Limits

Lamp includes 10,000 API calls a month. Lighthouse limits are set per contract. Responses stream by default; pass `stream=false` for a single JSON response.
