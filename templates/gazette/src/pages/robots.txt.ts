import type { APIRoute } from 'astro';
import { site } from '../site.config';

export const GET: APIRoute = () => {
  const origin = site.url.replace(/\/$/, '');
  const isDemo = origin === 'https://example.com';

  const body = isDemo
    ? `# Demo origin (${origin}) — search indexing disabled until live domain is set in src/site.config.ts\nUser-agent: *\nDisallow: /\n`
    : `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap-index.xml\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
