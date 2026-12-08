#!/usr/bin/env node
// Rename the npm package from one place. Change PACKAGE in lib/names.js, then run
//   node scripts/sync-names.mjs
// It reads the old name from package.json, builds the old and the new commands with
// namesFor() from lib/names.js, and rewrites package.json (name and bin),
// cordis.patch.yml and every file in SHOWS_COMMANDS. Afterwards npm test fails on the
// book's pinned sha256 until you re-pin BOOK_SHA256_LF in test/run.mjs.
// MIT, Copyright (c) 2026 Eastsoft Inc.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PACKAGE, SHORT_BIN, namesFor } from '../lib/names.js';

/** Every file that shows the package name or a command built from it. test/run.mjs checks the same list. */
export const SHOWS_COMMANDS = [
  'README.md',
  'README.zh.md',
  'AGENTS.md',
  'CHANGELOG.md',
  'books/BOOK.md',
  'skills/templatecopy/SKILL.md',
  'bin/templatecopy.mjs',
  'cordis.patch.yml',
];

const root = fileURLToPath(new URL('..', import.meta.url));
const path = (rel) => join(root, rel);

function main() {
  const pkg = JSON.parse(readFileSync(path('package.json'), 'utf8'));
  const from = namesFor(pkg.name);
  const to = namesFor(PACKAGE);
  if (from.PACKAGE === to.PACKAGE) {
    console.log(`sync-names: package.json already says ${PACKAGE}; nothing to rename`);
    return;
  }
  // A bare name like "templatecopy" also names the repository and the skill, so it is only
  // replaced inside commands and links, never on its own.
  // the bare name is swapped only as a whole word, and never when it is the short command name
  const bareIsSafe = from.PACKAGE !== SHORT_BIN;
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const swaps = [
    [new RegExp(esc(from.CREATE), 'g'), to.CREATE],
    [new RegExp(`${esc(from.NPX)}(?![\\w-])`, 'g'), to.NPX],
    [new RegExp(esc(from.NPM_PAGE), 'g'), to.NPM_PAGE],
    [new RegExp(`name: '${esc(from.PACKAGE)}'`, 'g'), `name: '${to.PACKAGE}'`],
  ];
  if (bareIsSafe) swaps.push([new RegExp(`(?<![\\w-])${esc(from.PACKAGE)}(?![\\w-])`, 'g'), to.PACKAGE]);

  for (const rel of SHOWS_COMMANDS) {
    const before = readFileSync(path(rel), 'utf8');
    let after = before;
    for (const [re, s] of swaps) after = after.replace(re, s);
    if (after !== before) {
      writeFileSync(path(rel), after);
      console.log(`sync-names: rewrote ${rel}`);
    }
  }

  const bin = {};
  for (const [k, v] of Object.entries(pkg.bin || {})) if (k !== from.PACKAGE) bin[k] = v;
  pkg.bin = { [to.PACKAGE]: 'bin/templatecopy.mjs', ...bin, [SHORT_BIN]: 'bin/templatecopy.mjs' };
  pkg.name = to.PACKAGE;
  writeFileSync(path('package.json'), JSON.stringify(pkg, null, 2) + '\n');
  console.log(`sync-names: package.json ${from.PACKAGE} -> ${to.PACKAGE}`);
  if (!bareIsSafe) console.log(`sync-names: the old name "${from.PACKAGE}" was only replaced inside commands and links; check the prose by hand`);
  console.log('sync-names: books/BOOK.md changed, so re-pin BOOK_SHA256_LF in test/run.mjs, then run npm test');
}

const self = fileURLToPath(import.meta.url).toLowerCase();
if (process.argv[1] && resolve(process.argv[1]).toLowerCase() === self) main();
