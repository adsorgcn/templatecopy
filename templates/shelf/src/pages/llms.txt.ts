// llms.txt: a plain-text map of the site for AI assistants.
import { getCollection } from 'astro:content';
import { site } from '../site.config';
import { getProducts, getCategories, productUrl, priceFrom } from '../lib/shop';

export async function GET() {
  const abs = (p: string) => new URL(p, site.url).href;
  const [products, categories, posts, help, pages] = await Promise.all([
    getProducts(),
    getCategories(),
    getCollection('journal', (p) => !p.data.draft),
    getCollection('help'),
    getCollection('pages', (p) => p.data.kind === 'policy'),
  ]);
  const fmt = new Intl.NumberFormat(site.locale, { style: 'currency', currency: site.currency, maximumFractionDigits: 0 });
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `Prices are in ${site.currency}. Current batch: Firing No. ${site.firing.number}. Contact: ${site.email}.`,
    '',
    '## Main pages',
    `- [Shop](${abs('/shop/')}): every piece from the current firing`,
    `- [Glaze library](${abs('/glazes/')}): the six glazes, how they behave and which pieces come in each`,
    `- [Journal](${abs('/journal/')}): notes on glazes, firings and care`,
    `- [Help center](${abs('/help/')}): shipping, returns, sizes, care and payment`,
    `- [About](${abs('/about/')}): who makes everything and how`,
    `- [Contact](${abs('/contact/')}): email and studio visits`,
    '',
    '## Categories',
    ...categories.map((c) => `- [${c.data.title}](${abs(`/shop/${c.id}/`)}): ${c.data.blurb}`),
    '',
    '## Products',
    ...products.map((p) => `- [${p.data.title}](${abs(productUrl(p))}): ${fmt.format(priceFrom(p))}${p.data.left > 0 ? '' : ' (sold out)'}. ${p.data.summary}`),
    '',
    '## Journal',
    ...posts.map((p) => `- [${p.data.title}](${abs(`/journal/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Help',
    ...help.map((h) => `- [${h.data.title}](${abs(`/help/${h.id}/`)}): ${h.data.summary}`),
    '',
    '## Policies',
    ...pages.map((p) => `- [${p.data.title}](${abs(`/${p.id}/`)}): ${p.data.summary}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
