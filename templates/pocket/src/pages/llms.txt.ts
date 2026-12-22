import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

// Plain-text index of the site for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [builds, plans, changelog, help, blog, legal] = await Promise.all([
    getCollection('builds'),
    getCollection('plans'),
    getCollection('changelog'),
    getCollection('help'),
    getCollection('blog', (p) => !p.data.draft),
    getCollection('legal'),
  ]);
  const byDate = <T extends { data: { date: Date } }>(a: T, b: T) => +b.data.date - +a.data.date;

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Main pages',
    `- [Home](${url('/')}): live playable device preview, form-factor switcher, core architecture and FAQ`,
    `- [Download](${url('/download/')}): signed v${site.release.version} packages, SHA-256 checksums and QR codes`,
    `- [Pricing](${url('/pricing/')}): Free Forever, Lifetime Key (${site.payments.symbol}68) and Pro Annual plans`,
    `- [Changelog](${url('/changelog/')}): versioned release notes with UI specimens`,
    `- [User Manual](${url('/help/')}): setup, plain-text Markdown format, sync and offline license activation`,
    `- [Blog](${url('/blog/')}): essays on calm software, file longevity and low-power timers`,
    `- [About](${url('/about/')}): studio background, operating rules and team`,
    `- [Contact](${url('/contact/')}): support, licensing and security addresses`,
    '',
    '## Platform builds',
    ...builds
      .sort((a, b) => a.data.position - b.data.position)
      .map((b) => `- [${b.data.title}](${url(`/download/#${b.data.id}`)}): v${b.data.version} · ${b.data.size} · SHA-256 ${b.data.sha256}`),
    '',
    '## Plans',
    ...plans
      .sort((a, b) => a.data.order - b.data.order)
      .map((p) => `- [${p.data.name}](${url('/pricing/')}): ${site.payments.symbol}${p.data.price} (${p.data.cadence}) — ${p.data.blurb}`),
    '',
    '## Changelog',
    ...changelog.sort(byDate).map((c) => `- [v${c.data.version}: ${c.data.title}](${url(`/changelog/${c.id}/`)}): ${c.data.summary}`),
    '',
    '## User manual',
    ...help
      .sort((a, b) => a.data.order - b.data.order)
      .map((h) => `- [${h.data.title}](${url(`/help/${h.id}/`)}): ${h.data.description}`),
    '',
    '## Blog',
    ...blog.sort(byDate).map((p) => `- [${p.data.title}](${url(`/blog/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
