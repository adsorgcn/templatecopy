import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

// Plain-text index of the site for LLM agents (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [endpoints, customers, blog, changelog, legal] = await Promise.all([
    getCollection('endpoints'),
    getCollection('customers'),
    getCollection('blog', (p) => !p.data.draft),
    getCollection('changelog'),
    getCollection('legal'),
  ]);
  const byDate = <T extends { data: { date: Date } }>(a: T, b: T) => +b.data.date - +a.data.date;

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Main pages',
    `- [Home](${url('/')}): interactive double-entry API sandbox, settlement architecture, primitives and volume calculator`,
    `- [API Reference](${url('/reference/')}): core REST endpoints and HMAC-signed reconciliation webhooks`,
    `- [Pricing](${url('/pricing/')}): monthly/annual plans, volume cost estimator and full capability matrix`,
    `- [Customers](${url('/customers/')}): production audit stories with measured speed and accuracy figures`,
    `- [Changelog](${url('/changelog/')}): numbered schema and storage engine releases`,
    `- [Blog](${url('/blog/')}): technical articles on double-entry accounting, idempotency and multi-currency rounding`,
    `- [About](${url('/about/')}): company thesis, ledger invariants and engineering leadership`,
    `- [Contact](${url('/contact/')}): sales, engineering support and security contacts`,
    '',
    '## Core API Endpoints',
    ...endpoints
      .sort((a, b) => a.data.order - b.data.order)
      .map((e) => `- [${e.data.method} ${e.data.path}](${url(`/reference/#${e.id}`)}): ${e.data.summary}`),
    '',
    '## Customer stories',
    ...customers.sort(byDate).map((c) => `- [${c.data.headline}](${url(`/customers/${c.id}/`)}): ${c.data.summary}`),
    '',
    '## Engineering blog',
    ...blog.sort(byDate).map((p) => `- [${p.data.title}](${url(`/blog/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Changelog',
    ...changelog
      .sort(byDate)
      .map((c) => `- [v${c.data.version}: ${c.data.title}](${url(`/changelog/${c.id}/`)}): ${c.data.summary}`),
    '',
    '## Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
