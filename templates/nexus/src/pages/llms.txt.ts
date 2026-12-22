import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

// Machine-readable site directory for coding agents and LLM tools (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [skills, bundles, posts, legal] = await Promise.all([
    getCollection('skills'),
    getCollection('bundles'),
    getCollection('blog', (p) => !p.data.draft),
    getCollection('legal'),
  ]);

  const sortedSkills = skills.sort((a, b) => a.data.featuredOrder - b.data.featuredOrder);
  const sortedBundles = bundles.sort((a, b) => a.data.order - b.data.order);
  const sortedPosts = posts.sort((a, b) => +b.data.date - +a.data.date);

  const lines = [
    `# ${site.name} (${site.edition})`,
    '',
    `> ${site.description}`,
    '',
    '## Core Routes',
    `- [Home](${url('/')}): interactive 5-host config morph patchbay, dry-run trace inspector and zero-trust capability overview`,
    `- [Registry](${url('/skills/')}): searchable catalog of verified skills, MCP protocol servers and workflows`,
    `- [Pro Bundles](${url('/bundles/')}): commercial signed offline lockfile packs for engineering teams`,
    `- [Open Spec v2.4](${url('/spec/')}): normative 500-token manifest, capability declaration and JSON Schema contract`,
    `- [Submit Package](${url('/submit/')}): 6-point verification checklist, free community queue and featured publisher slots`,
    `- [Engineering Blog](${url('/blog/')}): technical notes on context budgets, sandboxing and tool determinism`,
    `- [About](${url('/about/')}): governance invariants and specification maintainers`,
    `- [Contact](${url('/contact/')}): licensing, publisher intake and security disclosure channels`,
    '',
    '## Verified Skills, MCP Servers & Workflows',
    ...sortedSkills.map(
      (s) =>
        `- [${s.data.title} (${s.data.kind} · ~${s.data.tokens} tok · ${
          s.data.capabilities.network === 'none' ? 'Offline-Safe' : 'Network'
        })](${url(`/skills/${s.id}/`)}): ${s.data.summary}`,
    ),
    '',
    '## Pro Workflow Bundles',
    ...sortedBundles.map(
      (b) =>
        `- [${b.data.name} (${site.payments.symbol}${b.data.price})](${url('/bundles/')}): ${b.data.tagline}`,
    ),
    '',
    '## Engineering Blog',
    ...sortedPosts.map((p) => `- [${p.data.title}](${url(`/blog/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Policies',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
