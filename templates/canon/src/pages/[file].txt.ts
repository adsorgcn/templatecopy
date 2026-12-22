import type { APIRoute } from 'astro';
import { site } from '../site.config';

export function getStaticPaths() {
  const client = site.ads.adsenseClient.trim();
  if (!client) return [];
  return [{ params: { file: 'ads' } }];
}

export const GET: APIRoute = () => {
  const pubId = site.ads.adsenseClient.trim().replace(/^ca-/, '');
  const body = `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
