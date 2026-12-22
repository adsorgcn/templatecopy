import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '../site.config';

export const getStaticPaths: GetStaticPaths = () => {
  const client = site.ads.adsenseClient.trim();
  if (!client) return [];
  const pubId = client.replace(/^ca-/, '');
  return [
    {
      params: { file: 'ads' },
      props: { content: `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n` },
    },
  ];
};

export const GET: APIRoute = ({ props }) => {
  return new Response(String(props.content ?? ''), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
