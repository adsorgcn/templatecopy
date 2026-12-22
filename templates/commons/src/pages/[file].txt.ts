import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '../site.config';

export const getStaticPaths: GetStaticPaths = () => {
  const client = site.ads.adsenseClient.trim();
  if (!client) return [];
  return [{ params: { file: 'ads' } }];
};

export const GET: APIRoute = () => {
  const client = site.ads.adsenseClient.trim();
  const pubId = client.startsWith('ca-pub-')
    ? client.replace(/^ca-/, '')
    : client;
  const body = `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
