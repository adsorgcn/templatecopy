import type { APIRoute } from 'astro';
import { site, isDemoOrigin } from '../site.config';

export const GET: APIRoute = () => {
  const body = isDemoOrigin
    ? `User-agent: *\nDisallow: /\n`
    : `User-agent: *\nAllow: /\n\nSitemap: ${site.url.replace(/\/$/, '')}/sitemap-index.xml\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
