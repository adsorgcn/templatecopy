#!/usr/bin/env node
// templatecopy: copy an original Astro site template into a folder of your own.
// Installed as two commands, create-templatecopy and templatecopy (see lib/names.js):
//   npm create templatecopy@latest <name> [dir]    copy a template (npx create-templatecopy <name> [dir] is the same)
//   npx create-templatecopy                        list the templates
//   npx create-templatecopy --json                 the same list as JSON, for agents
//   npx create-templatecopy book                   print the build book agents follow
// No dependencies. MIT, Copyright (c) 2026 Eastsoft Inc.
import { readFileSync, readdirSync, statSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { join, resolve, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NPX, CREATE } from '../lib/names.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const templates = JSON.parse(readFileSync(join(root, 'templates.json'), 'utf8'));

// Build output and installed packages never travel with a template.
const SKIP = new Set(['node_modules', 'dist', '.astro', '.wrangler', '.DS_Store']);
// npm drops every .gitignore from a package, so the package carries it as _gitignore.
const PACKED_GITIGNORE = '_gitignore';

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
    [`${CREATE} <name> [dir]`, 'the same copy through npm create'],
    [`${NPX} book`, 'print the build book (books/BOOK.md) for your AI'],
    [`${NPX} --version`, ''],
  ];
  const w = Math.max(...rows.map(([c]) => c.length)) + 3;
  for (const [c, what] of rows) out(`  ${what ? c.padEnd(w) + what : c}`);
  out();
  out(`With npm create, put -- before options: ${CREATE} -- --json`);
}

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  const names = readdirSync(from);
  const hasGitignore = names.includes('.gitignore');
  let count = 0;
  for (const name of names) {
    if (SKIP.has(name) || name.startsWith('.tmp')) continue;
    const src = join(from, name);
    if (statSync(src).isDirectory()) {
      count += copyTree(src, join(to, name));
      continue;
    }
    if (name === PACKED_GITIGNORE) {
      if (!hasGitignore) copyFileSync(src, join(to, '.gitignore'));
      count += hasGitignore ? 0 : 1;
      continue;
    }
    copyFileSync(src, join(to, name));
    count += 1;
  }
  return count;
}

function shellPath(p) {
  return /[\s"'$&()]/.test(p) ? `"${p}"` : p;
}

function copy(name, dirArg) {
  const t = templates.find((x) => x.name === name);
  if (!t) fail(`no template named "${name}". Run ${NPX} to see the list: ${templates.map((x) => x.name).join(', ')}`);
  const from = join(root, t.path);
  if (!existsSync(join(from, 'package.json'))) fail(`template files missing at ${from}`);
  const target = resolve(dirArg || name);
  if (existsSync(target)) {
    if (!statSync(target).isDirectory()) fail(`${target} exists and is not a folder`);
    if (readdirSync(target).length > 0) fail(`${target} is not empty. Pick a new folder name or empty this one first.`);
  }
  const files = copyTree(from, target);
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

const args = process.argv.slice(2);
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
