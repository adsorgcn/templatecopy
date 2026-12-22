import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../site.config';

// Plain-text index of the protocol, circuits, audits and research for LLM tools (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const url = (p: string) => `${site.url}${p}`;
  const [circuits, audits, research, legal] = await Promise.all([
    getCollection('circuits'),
    getCollection('audits'),
    getCollection('research', (p) => !p.data.draft),
    getCollection('legal'),
  ]);
  const byDate = <T extends { data: { date: Date } }>(a: T, b: T) => +b.data.date - +a.data.date;

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## Core protocol routes',
    `- [Home](${url('/')}): 1-bit Bayer witness architecture, live WebCrypto SHA-256 commitment verifier, circuit benchmarks and prover tiers`,
    `- [Interactive Proof Verifier](${url('/verifier/')}): browser WebCrypto SHA-256 Merkle inclusion tree, tamper detector and batch cost simulator`,
    `- [Standard Circuits](${url('/circuits/')}): audited R1CS & Plonkish circuits with constraint counts, proving times and SDK snippets`,
    `- [Security Audits](${url('/audits/')}): independent cryptographic audit dossiers, commit hashes and findings resolution tables`,
    `- [Prover Cluster Pricing](${url('/pricing/')}): Self-Hosted Open Prover, Hosted Multi-GPU Prover Cluster and Dedicated Sequencer SLA`,
    `- [Cryptography Research](${url('/research/')}): technical papers on recursive folding, LogUp SHA-256 tables and zero-retention witness enclaves`,
    `- [About](${url('/about/')}): ${site.company.legalName}, protocol design principles and core cryptographers`,
    `- [Contact](${url('/contact/')}): enterprise prover clusters, custom circuit audits, ecosystem grants and security disclosure`,
    '',
    '## Standard circuits',
    ...circuits
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (c) =>
          `- [${c.data.code} — ${c.data.name}](${url(`/circuits/${c.id}/`)}): ${c.data.constraints.toLocaleString('en-US')} gates, ${c.data.proofSizeKb} kB receipt — ${c.data.summary}`,
      ),
    '',
    '## Independent security audits',
    ...audits
      .sort((a, b) => a.data.order - b.data.order)
      .map(
        (a) =>
          `- [${a.data.firm} (${a.data.commitHash})](${url(`/audits/#${a.id}`)}): ${a.data.title} — ${a.data.summary}`,
      ),
    '',
    '## Cryptography research notes',
    ...research
      .sort(byDate)
      .map((p) => `- [${p.data.paperId}: ${p.data.title}](${url(`/research/${p.id}/`)}): ${p.data.description}`),
    '',
    '## Legal & non-financial notices',
    ...legal.map((l) => `- [${l.data.title}](${url(`/${l.id}/`)}): ${l.data.description}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
