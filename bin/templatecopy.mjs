#!/usr/bin/env node
// templatecopy: copy an original Astro site template or extract modular building blocks.
// Installed as two commands, tplcopy and templatecopy (see lib/names.js):
//   npx tplcopy <name> [dir]           copy a template
//   npx tplcopy                        list the templates
//   npx tplcopy --json                 the same list as JSON, for agents
//   npx tplcopy book                   print the build book agents follow
//   npx tplcopy blocks [options]       list or search the 458 modular Astro building blocks
//   npx tplcopy dna <name> [--json]    inspect a template's Design DNA (@theme, fonts, DESIGN.md)
//   npx tplcopy block <id> [dest]      print or extract one building block (with local helpers)
//   npx tplcopy mcp                    run the local offline Model Context Protocol (MCP) server
// No dependencies. MIT, Copyright (c) 2026 Eastsoft Inc.
import { readFileSync } from 'node:fs';
import { join, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NPX, CREATE } from '../lib/names.js';
import {
  buildBlockIndex,
  CANONICAL_GROUPS,
  copyBlockToDir,
  getBlockDetail,
  getDnaDetail,
  searchBlocks,
} from '../lib/blocks.js';
import { copyTemplateToDir, startMcpStdioServer } from '../lib/mcp.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const templates = JSON.parse(readFileSync(join(root, 'templates.json'), 'utf8'));

const out = (s = '') => process.stdout.write(s + '\n');
const fail = (msg) => {
  process.stderr.write(`templatecopy: ${msg}\n`);
  process.exit(1);
};

function list() {
  const w = Math.max(...templates.map((t) => t.name.length)) + 2;
  out(`templatecopy ${pkg.version}: original Astro site templates any AI agent can turn into your own site.`);
  out();
  for (const t of templates) {
    out(`  ${t.name.padEnd(w)}${t.kind.en} · ${t.kind.zh}`);
    out(`  ${''.padEnd(w)}${t.demo}`);
  }
  out();
  out(`Copy one:    ${CREATE} <name> [dir]`);
  out(`         or  ${NPX} <name> [dir]`);
  out(`Blocks/MCP:  ${NPX} blocks    ${NPX} dna <name>    ${NPX} block <id> [dest]    ${NPX} mcp`);
  out(`For agents:  ${NPX} --json    ${NPX} book`);
  out(`Gallery:     ${pkg.homepage}`);
}

function help() {
  out(`templatecopy ${pkg.version}`);
  out();
  out('Usage:');
  const rows = [
    [NPX, 'list the templates'],
    [`${NPX} --json`, 'the list as JSON'],
    [`${NPX} <name> [dir]`, 'copy a template into dir (default ./<name>); dir must be empty'],
    ...(CREATE !== NPX ? [[`${CREATE} <name> [dir]`, 'the same copy through npm create']] : []),
    [`${NPX} book`, 'print the build book (books/BOOK.md) for your AI'],
    [`${NPX} blocks [--json]`, `list or filter modular blocks (--group <${CANONICAL_GROUPS.join('|')}> --template <name> --query <kw>)`],
    [`${NPX} dna <name> [--json]`, 'inspect one template Design DNA (@theme tokens, Fontsource stack, DESIGN.md)'],
    [`${NPX} block <id> [dest]`, 'print or copy one Astro block (<name>/<group>/<Block>) and its local helpers'],
    [`${NPX} mcp`, 'start the offline Stdio MCP server for AI agents and engineering books'],
    [`${NPX} --version`, ''],
  ];
  const w = Math.max(...rows.map(([c]) => c.length)) + 3;
  for (const [c, what] of rows) out(`  ${what ? c.padEnd(w) + what : c}`);
  if (CREATE !== NPX) {
    out();
    out(`With npm create, put -- before options: ${CREATE} -- --json`);
  }
}

function shellPath(p) {
  return /[\s"'$&()]/.test(p) ? `"${p}"` : p;
}

function copy(name, dirArg) {
  let res;
  try {
    res = copyTemplateToDir(name, dirArg, root);
  } catch (e) {
    if (/^no template named /.test(e.message)) {
      fail(`no template named "${name}". Run ${NPX} to see the list: ${templates.map((x) => x.name).join(', ')}`);
    }
    fail(e.message);
  }
  const { template: t, target, files } = res;
  const shown = dirArg ? dirArg : name;
  const rel = relative(process.cwd(), target);
  const cdTo = rel && !rel.startsWith('..') && !isAbsolute(rel) ? rel : target;
  out(`Copied ${t.title} (${t.kind.en}) to ${target}  [${files} files]`);
  out();
  out('Next:');
  out(`  cd ${shellPath(cdTo || shown)}`);
  out('  npm install          (Node 22.23.4 or newer)');
  out('  npm run dev          then open http://localhost:4321');
  out();
  out('Then hand AGENTS.md in that folder to your AI and tell it what site you want.');
  out('It asks five things (name, one-line pitch, topic, domain, contact email), edits,');
  out('checks, previews and deploys to Cloudflare. README.md is the same guide for humans.');
  out(`Live demo of this template: ${t.demo}`);
}

function runBlocksSubcommand(subArgs) {
  let asJson = false;
  let group = null;
  let template = null;
  let query = null;
  let interactiveOnly = false;
  let svgOnly = false;

  for (let i = 0; i < subArgs.length; i++) {
    const a = subArgs[i];
    if (a === '--json') asJson = true;
    else if (a === '--group' || a === '-g') group = subArgs[++i];
    else if (a === '--template' || a === '-t') template = subArgs[++i];
    else if (a === '--query' || a === '-q') query = subArgs[++i];
    else if (a === '--interactive') interactiveOnly = true;
    else if (a === '--svg') svgOnly = true;
    else fail(`unknown blocks option "${a}". Usage: ${NPX} blocks [--json] [--group <group>] [--template <name>] [--query <kw>] [--interactive] [--svg]`);
  }

  if (group && !CANONICAL_GROUPS.includes(group)) {
    fail(`unknown block group "${group}". Canonical groups: ${CANONICAL_GROUPS.join(', ')}`);
  }

  const hasFilters = Boolean(group || template || query || interactiveOnly || svgOnly);
  if (!hasFilters && asJson) {
    out(JSON.stringify(buildBlockIndex(root), null, 2));
    return;
  }

  const matches = searchBlocks({ group, template, query, interactiveOnly, svgOnly }, root);
  if (asJson) {
    out(JSON.stringify({ count: matches.length, blocks: matches }, null, 2));
    return;
  }

  out(`templatecopy ${pkg.version}: ${matches.length} modular Astro building blocks`);
  out(`Groups: ${CANONICAL_GROUPS.join(' · ')}`);
  out();
  const idW = Math.min(Math.max(28, ...matches.map((b) => b.id.length)) + 2, 46);
  for (const b of matches) {
    const flags = [b.hasClientScript ? 'JS' : '', b.hasSvg ? 'SVG' : ''].filter(Boolean).join('+');
    const tag = flags ? `[${flags}] ` : '';
    out(`  ${b.id.padEnd(idW)}${tag}${b.summary || b.path}`);
  }
}

function runDnaSubcommand(subArgs) {
  let asJson = false;
  const pos = [];
  for (const a of subArgs) {
    if (a === '--json') asJson = true;
    else if (a.startsWith('-')) fail(`unknown dna option "${a}". Usage: ${NPX} dna <name> [--json]`);
    else pos.push(a);
  }
  if (pos.length !== 1) fail(`Usage: ${NPX} dna <name> [--json]`);
  let detail;
  try {
    detail = getDnaDetail(pos[0], root);
  } catch (e) {
    fail(e.message);
  }
  if (asJson) {
    out(JSON.stringify(detail, null, 2));
    return;
  }
  out(`${detail.slug} (${detail.demoBrand || detail.title}) — ${detail.kind?.en || ''} · ${detail.kind?.zh || ''}`);
  out(`Scheme: ${detail.colorScheme}  |  Fonts: ${detail.fontPackages.join(', ') || 'system'}`);
  out(`Routes (${detail.routeCount}): ${detail.routes.join(' ')}`);
  out(`Blocks (${detail.blocks.length}): ${detail.blocks.map((b) => b.id).join(', ')}`);
  if (detail.themeBlock) {
    out();
    out(detail.themeBlock);
  }
}

function runBlockSubcommand(subArgs) {
  let asJson = false;
  let withHelpers = true;
  let overwrite = false;
  const pos = [];
  for (const a of subArgs) {
    if (a === '--json') asJson = true;
    else if (a === '--no-helpers') withHelpers = false;
    else if (a === '--overwrite') overwrite = true;
    else if (a.startsWith('-')) fail(`unknown block option "${a}". Usage: ${NPX} block <id> [dest] [--json] [--no-helpers] [--overwrite]`);
    else pos.push(a);
  }
  if (pos.length < 1 || pos.length > 2) {
    fail(`Usage: ${NPX} block <template>/<group>/<BlockName> [dest] [--json] [--no-helpers] [--overwrite]`);
  }
  const [blockId, destArg] = pos;
  try {
    if (destArg) {
      const res = copyBlockToDir(blockId, destArg, { withHelpers, overwrite }, root);
      if (asJson) {
        out(JSON.stringify(res, null, 2));
      } else {
        out(`Extracted ${res.id}:`);
        for (const f of res.written) out(`  wrote   ${f}`);
        for (const f of res.skipped) out(`  skipped ${f} (already exists)`);
        if (res.fontPackages.length) out(`Fonts used by parent DNA: ${res.fontPackages.join(', ')}`);
        const tokKeys = Object.keys(res.tokenDefaults);
        if (tokKeys.length) {
          out(`CSS tokens referenced: ${tokKeys.map((k) => `${k}: ${res.tokenDefaults[k]}`).join('; ')}`);
        }
      }
      return;
    }

    const detail = getBlockDetail(blockId, root);
    if (asJson) {
      out(JSON.stringify(detail, null, 2));
      return;
    }
    out(`/* Block: ${detail.block.id}`);
    out(` * Parent DNA: ${detail.dnaSummary.slug} (${detail.dnaSummary.colorScheme}) | Fonts: ${detail.dnaSummary.fontPackages.join(', ')}`);
    out(` * Props: ${detail.block.props.join(', ') || '(none)'}`);
    const tokEntries = Object.entries(detail.tokenDefaults);
    if (tokEntries.length) {
      out(` * Tokens: ${tokEntries.map(([k, v]) => `${k}=${v}`).join(', ')}`);
    }
    if (detail.helpers.length) {
      out(` * Local helpers: ${detail.helpers.map((h) => h.relToSrc).join(', ')}`);
    }
    out(' */');
    process.stdout.write(detail.source);
  } catch (e) {
    fail(e.message);
  }
}

const args = process.argv.slice(2);
const firstWord = args.find((a) => !a.startsWith('-'));

if (firstWord === 'mcp' && args.length === 1) {
  startMcpStdioServer(root);
} else if (firstWord === 'blocks' && args[0] === 'blocks') {
  runBlocksSubcommand(args.slice(1));
} else if (firstWord === 'dna' && args[0] === 'dna') {
  runDnaSubcommand(args.slice(1));
} else if (firstWord === 'block' && args[0] === 'block') {
  runBlockSubcommand(args.slice(1));
} else {
  const flags = new Set(args.filter((a) => a.startsWith('-')));
  const words = args.filter((a) => !a.startsWith('-'));
  const known = new Set(['--help', '-h', '--version', '-v', '--json']);
  for (const f of flags) if (!known.has(f)) fail(`unknown option ${f}. Run ${NPX} --help`);

  if (flags.has('--help') || flags.has('-h')) help();
  else if (flags.has('--version') || flags.has('-v')) out(pkg.version);
  else if (flags.has('--json')) out(JSON.stringify(templates, null, 2));
  else if (words.length === 0) list();
  else if (words[0] === 'book' && words.length === 1) out(readFileSync(join(root, 'books', 'BOOK.md'), 'utf8').trimEnd());
  else if (words.length > 2) fail(`too many arguments. Usage: ${NPX} <name> [dir]`);
  else copy(words[0], words[1]);
}
