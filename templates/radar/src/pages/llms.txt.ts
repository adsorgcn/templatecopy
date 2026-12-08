/**
 * /llms.txt — a plain-text map of the site for AI assistants:
 * the main pages and every tool, list and article with one line each.
 */
import type { APIRoute } from 'astro';
import { site } from '../site.config';
import { getCategories, getLists, getPosts, getTools, WEIGHTS } from '../lib/data';
import { PRICE_LABEL } from '../lib/taxonomy';

export const GET: APIRoute = async () => {
  const [tools, categories, lists, posts] = await Promise.all([getTools(), getCategories(), getLists(), getPosts()]);
  const u = (path: string) => new URL(path, site.url).href;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `Signal score (0–100) = 10 × (${WEIGHTS.quality} × quality + ${WEIGHTS.value} × value + ${WEIGHTS.ease} × ease + ${WEIGHTS.privacy} × privacy), each scored 1–10 after a thirty-day test. Sponsored placements are labelled and do not affect scores.`,
    '',
    '## Main pages',
    `- [Directory](${u('/tools/')}): all ${tools.length} tools, filterable by sector, price band and tag`,
    `- [Sectors](${u('/categories/')}): the ${categories.length} categories and how each is tested`,
    `- [Best-of lists](${u('/lists/')}): shortlists for a specific reader and job`,
    `- [Field notes](${u('/blog/')}): method, buying advice and disclosure`,
    `- [Submit a tool](${u('/submit/')}): free and fast-track review`,
    `- [Advertise](${u('/advertise/')}): sponsored placements and prices`,
    `- [Newsletter](${u('/newsletter/')}): ${site.newsletterName}, weekly`,
    `- [About](${u('/about/')}): the editors and the independence policy`,
    `- [Contact](${u('/contact/')}): corrections and questions`,
    '',
    '## Sectors',
    ...categories.map((c) => `- [${c.data.name}](${u(`/categories/${c.id}/`)}): ${c.data.short}`),
    '',
    '## Tools',
    ...tools.map(
      (t) =>
        `- [${t.data.name}](${u(t.href)}): ${t.data.tagline} (${t.category.data.name}, ${PRICE_LABEL[t.data.pricing]}, signal ${t.signal}${t.data.sponsored ? ', sponsored placement' : ''})`,
    ),
    '',
    '## Best-of lists',
    ...lists.map((l) => `- [${l.data.title}](${u(`/lists/${l.id}/`)}): ${l.data.description}`),
    '',
    '## Field notes',
    ...posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Policies',
    `- [Privacy](${u('/privacy/')})`,
    `- [Terms](${u('/terms/')})`,
    `- [Refunds](${u('/refund/')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
