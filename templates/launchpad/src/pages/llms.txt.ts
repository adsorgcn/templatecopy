import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

// Plain-text index of the project for LLM tools (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [plugins, releases, blog, legal] = await Promise.all([
    getCollection('plugins'),
    getCollection('releases'),
    getCollection('blog', (p) => !p.data.draft),
    getCollection('legal'),
  ]);
  const byDate = <T extends { data: { date: Date } }>(a: T, b: T) => +b.data.date - +a.data.date;

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Core routes',
    `- [Home](${url('/')}): interactive CLI playground, millisecond build flamegraph, architecture and benchmarks`,
    `- [Quickstart & CLI Flags](${url('/quickstart/')}): 5-minute setup guide, anvil.toml example, CLI flag reference and CI recipe`,
    `- [Plugins](${url('/plugins/')}): capability-scoped Core, Community and commercial Pro WASI modules`,
    `- [Pricing & Licenses](${url('/pricing/')}): MIT Open-Source Core, Pro Solo, Team Commercial and Enterprise SLA`,
    `- [Binary Releases](${url('/releases/')}): static binaries, SHA-256 checksums and performance delta notes`,
    `- [Engineering Notes](${url('/blog/')}): technical essays on zero-allocation HTML scanning, static binaries and open-core keys`,
    `- [About](${url('/about/')}): maintainers, design constraints and sustainability model`,
    `- [Contact](${url('/contact/')}): commercial licensing, Enterprise SLAs, sponsorship and security disclosure`,
    '',
    '## Plugins',
    ...plugins
      .sort((a, b) => a.data.order - b.data.order)
      .map((p) => `- [${p.data.packageName} (${p.data.category})](${url(`/plugins/${p.id}/`)}): ${p.data.summary}`),
    '',
    '## Binary releases',
    ...releases
      .sort(byDate)
      .map((r) => `- [v${r.data.version}: ${r.data.title}](${url(`/releases/${r.id}/`)}): ${r.data.summary}`),
    '',
    '## Engineering notes',
    ...blog
      .sort(byDate)
      .map((p) => `- [${p.data.title}](${url(`/blog/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Legal & EULA',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
