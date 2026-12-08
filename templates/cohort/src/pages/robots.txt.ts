// robots.txt. While site.url is still the example domain, crawlers are told to stay out.
import { site } from '../site.config';

export function GET() {
  const placeholder = /\/\/(www\.)?example\.com\b/.test(site.url);
  const body = placeholder
    ? ['# Placeholder domain: change `url` in src/site.config.ts to open the site to search engines.', 'User-agent: *', 'Disallow: /', ''].join('\n')
    : ['User-agent: *', 'Allow: /', '', `Sitemap: ${site.url}/sitemap-index.xml`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
