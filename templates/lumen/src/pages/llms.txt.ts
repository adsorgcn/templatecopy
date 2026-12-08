import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

// A plain-text map of the site for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [integrations, customers, blog, changelog, help, legal] = await Promise.all([
    getCollection('integrations'),
    getCollection('customers'),
    getCollection('blog', (p) => !p.data.draft),
    getCollection('changelog'),
    getCollection('help'),
    getCollection('legal'),
  ]);
  const byDate = <T extends { data: { date: Date } }>(a: T, b: T) => +b.data.date - +a.data.date;

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Main pages',
    `- [Home](${url('/')}): what ${site.name} does, a live demo of cited answers, features and pricing overview`,
    `- [Pricing](${url('/pricing/')}): plans, monthly and annual prices and a full feature comparison`,
    `- [Integrations](${url('/integrations/')}): every source ${site.name} can read`,
    `- [Customers](${url('/customers/')}): case studies with measured results`,
    `- [Changelog](${url('/changelog/')}): every release, newest first`,
    `- [Blog](${url('/blog/')}): articles on citations, search and permissions`,
    `- [Help center](${url('/help/')}): setup, sources, answers, security and billing guides`,
    `- [About](${url('/about/')}): who we are and the rules we build by`,
    `- [Contact](${url('/contact/')}): sales, support and security contacts`,
    '',
    '## Integrations',
    ...integrations.sort((a, b) => a.data.order - b.data.order).map((i) => `- [${i.data.name}](${url(`/integrations/${i.id}/`)}): ${i.data.summary}`),
    '',
    '## Customer stories',
    ...customers.sort(byDate).map((c) => `- [${c.data.headline}](${url(`/customers/${c.id}/`)}): ${c.data.summary}`),
    '',
    '## Blog',
    ...blog.sort(byDate).map((p) => `- [${p.data.title}](${url(`/blog/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Changelog',
    ...changelog.sort(byDate).map((c) => `- [v${c.data.version}: ${c.data.title}](${url(`/changelog/${c.id}/`)}): ${c.data.summary}`),
    '',
    '## Help',
    ...help.sort((a, b) => a.data.order - b.data.order).map((h) => `- [${h.data.title}](${url(`/help/${h.id}/`)}): ${h.data.description}`),
    '',
    '## Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
