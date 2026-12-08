#!/usr/bin/env node
// npm leaves every .gitignore out of a package. Before packing (npm pack, npm publish)
// this copies templates/<name>/.gitignore to _gitignore so it travels with the package;
// after packing it removes the copies. bin/templatecopy.mjs turns _gitignore back into
// .gitignore when it copies a template.
//   node scripts/pack-gitignore.mjs add | remove
import { readdirSync, existsSync, copyFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const mode = process.argv[2];
if (mode !== 'add' && mode !== 'remove') {
  console.error('usage: node scripts/pack-gitignore.mjs add | remove');
  process.exit(2);
}
const dir = fileURLToPath(new URL('../templates/', import.meta.url));
let n = 0;
for (const name of readdirSync(dir)) {
  const from = join(dir, name, '.gitignore');
  const packed = join(dir, name, '_gitignore');
  if (mode === 'add' && existsSync(from)) {
    copyFileSync(from, packed);
    n += 1;
  }
  if (mode === 'remove' && existsSync(packed)) {
    rmSync(packed);
    n += 1;
  }
}
console.error(`pack-gitignore ${mode}: ${n} template(s)`);
