// robots.txt: closed while the site still uses the placeholder domain.
import type { APIRoute } from 'astro';
import { absolute, isPlaceholder } from '../lib/manual';

export const GET: APIRoute = () => {
  const body = isPlaceholder
    ? ['# Placeholder domain: set `url` in src/site.config.ts to open the site to crawlers.', 'User-agent: *', 'Disallow: /', '']
    : ['User-agent: *', 'Allow: /', '', `Sitemap: ${absolute('/sitemap-index.xml')}`, ''];
  return new Response(body.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
