---
title: "SEO Link Surgeon"
summary: "Audits built static HTML trees offline to repair broken internal routes, missing canonicals, duplicate H1 headings and unsafe external anchors."
kind: "Skill"
category: "Web & Accessibility"
tier: "Free"
version: "2.1.0"
tokens: 290
sha256: "4b7e19d0c3a85f6120e49b7d81c2f3a4567890abcdef1234567890abcdef31b2"
publisher: "Skillloom Core Working Group"
verifiedPublisher: true
heroFeatured: true
featuredOrder: 2
updated: "2026-12-02"
toolName: "audit_static_html_graph"
capabilities:
  filesystem: "read-only"
  network: "none"
  networkHosts: []
  secrets: []
inputParams:
  - name: "buildDir"
    type: "string"
    required: true
    description: "Compiled static output folder containing HTML routes and sitemap XML."
  - name: "trailingSlashPolicy"
    type: "string"
    required: true
    description: "Expected canonical URL suffix convention across internal anchors."
    enumValues: ["always", "never"]
sampleArgs:
  buildDir: "./dist"
  trailingSlashPolicy: "always"
trace:
  trigger:
    prompt: "Scan ./dist for broken internal links, missing canonicals or H1 drift."
    matchedRule: "static_dist_link_graph (290-token skill)"
    latencyMs: 8
  toolCall:
    callId: "call_4b7e_02"
    latencyMs: 26
    payload:
      tool: "audit_static_html_graph"
      buildDir: "./dist"
      scannedPages: 28
      checkedAnchors: 412
  verdict:
    status: "PASS"
    latencyMs: 6
    output:
      brokenInternalLinks: 0
      unsafeExternalAnchors: 0
      singleH1Compliance: "28/28 pages"
      sitemapParity: "verified"
prompts:
  - "Run SEO Link Surgeon against ./dist and fix any anchor missing a trailing slash or rel=noopener."
  - "Audit all generated HTML pages for single-H1 discipline and meta descriptions under 50 characters."
  - "Compare sitemap-index.xml entries against actual built index.html files and report orphan pages."
---

## Built for static site pre-flight gates

Static site generators compile templates cleanly even when a dynamic route emits a dead relative link, two `<h1>` tags, or an external link missing `rel="noopener"`. **SEO Link Surgeon** compresses a complete HTML graph audit rubric into a 290-token skill manifest that runs directly against `dist/` before deployment.

## Audit invariants enforced

1. **Exact route resolution**: Resolves relative, root-relative, and trailing-slash URLs against the compiled file tree without spinning up a local HTTP server.
2. **Heading & metadata discipline**: Verifies one `<h1>` per document, non-empty `<title>`, `<link rel="canonical">`, and unique descriptions.
3. **External link hygiene**: Flags external links missing `target="_blank"` and `rel="noopener"`, and preserves `rel="sponsored noopener"` on commercial affiliate links.

## Zero-network guarantee

All crawling happens in-memory over local build artifacts. No external URLs are fetched, so pre-launch staging routes remain completely private.
