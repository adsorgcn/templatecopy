#!/usr/bin/env node
// Build a structured JSON catalog of every template's Design DNA (@theme tokens,
// self-hosted Fontsource stacks, content collections, routes, I-Lang book ID) and
// modular Astro building blocks (src/components/*.astro) across the repository.
//
// Usage:
//   node scripts/index-blocks.mjs                     # full JSON catalog to stdout
//   node scripts/index-blocks.mjs --summary           # human-readable inventory table
//   node scripts/index-blocks.mjs --out blocks.json   # write JSON catalog to a file
//   node scripts/index-blocks.mjs --template nexus    # inspect one template's DNA + blocks
//   node scripts/index-blocks.mjs --group interactive # filter blocks by canonical group
//
// MIT, Copyright (c) 2026 Eastsoft Inc.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildBlockIndex, CANONICAL_GROUPS } from '../lib/blocks.js';

export { buildBlockIndex, CANONICAL_GROUPS };

const defaultRoot = fileURLToPath(new URL('..', import.meta.url));

export function formatBlockSummary(catalog) {
  const lines = [];
  const { stats } = catalog;
  lines.push(
    `templatecopy block index (${catalog.schema}): ${stats.templateCount} template DNAs (${stats.registeredCount} in templates.json), ${stats.blockCount} Astro blocks`,
  );
  lines.push(
    `  interactive (<script>): ${stats.interactiveBlockCount}  |  inline SVG (<svg>): ${stats.svgArtBlockCount}  |  explicit @block tag: ${stats.annotatedBlockCount}/${stats.blockCount}`,
  );
  const groupPairs = Object.entries(stats.groups)
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `${k}:${v}`)
    .join('  ');
  lines.push(`  groups: ${groupPairs}`);
  lines.push('');
  lines.push('  SLUG         BRAND                  SCHEME       ROUTES  BLOCKS  BOOK ID');
  lines.push('  -----------  ---------------------  -----------  ------  ------  ---------------------------');
  for (const d of catalog.dnas) {
    const slug = d.slug.padEnd(11);
    const brand = (d.demoBrand || '-').slice(0, 21).padEnd(21);
    const scheme = d.colorScheme.slice(0, 11).padEnd(11);
    const routes = String(d.routeCount).padStart(6);
    const blk = String(d.blockCount).padStart(6);
    const book = d.engineeringBookId || '-';
    lines.push(`  ${slug}  ${brand}  ${scheme}  ${routes}  ${blk}  ${book}`);
  }
  return lines.join('\n');
}

function main(argv = process.argv.slice(2)) {
  let outFile = null;
  let summaryOnly = false;
  let filterTemplate = null;
  let filterGroup = null;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--summary' || arg === '-s') summaryOnly = true;
    else if (arg === '--out' || arg === '-o') outFile = argv[++i];
    else if (arg === '--template' || arg === '-t') filterTemplate = argv[++i];
    else if (arg === '--group' || arg === '-g') filterGroup = argv[++i];
    else if (arg === '--help' || arg === '-h') {
      console.log(
        `Usage: node scripts/index-blocks.mjs [--summary] [--out <file>] [--template <slug>] [--group <${CANONICAL_GROUPS.join('|')}>]`,
      );
      return;
    }
  }

  const catalog = buildBlockIndex(defaultRoot);
  if (filterTemplate) {
    catalog.dnas = catalog.dnas.filter((d) => d.slug === filterTemplate);
    catalog.blocks = catalog.blocks.filter((b) => b.template === filterTemplate);
  }
  if (filterGroup) {
    catalog.blocks = catalog.blocks.filter((b) => b.group === filterGroup);
  }

  if (outFile) {
    const target = resolve(process.cwd(), outFile);
    writeFileSync(target, JSON.stringify(catalog, null, 2) + '\n');
    console.log(`index-blocks: wrote ${catalog.dnas.length} DNAs and ${catalog.blocks.length} blocks to ${target}`);
    return;
  }

  if (summaryOnly) {
    console.log(formatBlockSummary(catalog));
    return;
  }

  process.stdout.write(JSON.stringify(catalog, null, 2) + '\n');
}

const self = fileURLToPath(import.meta.url).toLowerCase();
if (process.argv[1] && resolve(process.argv[1]).toLowerCase() === self) main();
