// robots.txt — blocks everything while the site address is still the example placeholder.
import { site, isPlaceholderSite } from '../site.config';

export function GET() {
  const body = isPlaceholderSite
    ? ['# The site address in src/site.config.ts is still the placeholder.', '# Crawling is switched off until it changes.', 'User-agent: *', 'Disallow: /', '']
    : ['User-agent: *', 'Allow: /', 'Disallow: /commonplace/', '', `Sitemap: ${site.url}/sitemap-index.xml`, ''];
  return new Response(body.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
