// robots.txt: blocks everything while the site still lives on example.com,
// opens up automatically once src/site.config.ts has your real domain.
import { site, isLive } from '../site.config';

export function GET() {
  const body = isLive
    ? `User-agent: *\nAllow: /\nDisallow: /cart/\nDisallow: /checkout/\n\nSitemap: ${new URL('/sitemap-index.xml', site.url).href}\n`
    : `# Placeholder domain: search engines are kept out until you set your real address in src/site.config.ts\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
