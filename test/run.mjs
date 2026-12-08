#!/usr/bin/env node
// npm test: checks the library is whole before anything ships.
//   1 templates.json and templates/ match one to one, every entry complete
//   2 every template has its required files
//   3 books, skill and manifests are in shape
//   4 the CLI lists, prints JSON, copies (with .gitignore) and refuses a non-empty folder
//   5 npm pack --dry-run carries no node_modules, dist or site/, and the real tarball
//     restores .gitignore when its own CLI copies a template
import { readFileSync, readdirSync, existsSync, statSync, mkdtempSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cli = join(root, 'bin', 'templatecopy.mjs');
const REQUIRED = ['AGENTS.md', 'README.md', 'LICENSE', 'package.json', 'wrangler.jsonc', 'src/site.config.ts', 'scripts/check-site.mjs', '.gitignore'];
const BOOK_MARK = '::ILANG::v5.0::ENGINEERING_BOOK';

let failed = 0;
const results = [];
function check(name, fn) {
  try {
    const note = fn();
    results.push(`ok    ${name}${note ? `  (${note})` : ''}`);
  } catch (e) {
    failed += 1;
    results.push(`FAIL  ${name}\n      ${String(e.message).split('\n').join('\n      ')}`);
  }
}
function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}
const read = (p) => readFileSync(join(root, p), 'utf8');
const json = (p) => JSON.parse(read(p));
const tmp = (tag) => mkdtempSync(join(tmpdir(), `templatecopy-${tag}-`));
const node = (args, opts = {}) => spawnSync(process.execPath, args, { encoding: 'utf8', ...opts });
function npm(args, opts = {}) {
  const npmCli = process.env.npm_execpath;
  if (npmCli && /\.c?js$/.test(npmCli)) return node([npmCli, ...args], opts);
  return spawnSync('npm', args, { encoding: 'utf8', shell: process.platform === 'win32', ...opts });
}
function lines(text) {
  return text.replace(/\r\n/g, '\n').split('\n').map((l) => l.trim()).filter(Boolean);
}

const templates = json('templates.json');
const dirs = readdirSync(join(root, 'templates')).filter((d) => statSync(join(root, 'templates', d)).isDirectory());

// 1 ---------------------------------------------------------------------------
check('templates.json matches templates/ one to one', () => {
  const names = templates.map((t) => t.name);
  assert(new Set(names).size === names.length, `duplicate names in templates.json: ${names}`);
  const missingDir = names.filter((n) => !dirs.includes(n));
  const missingEntry = dirs.filter((d) => !names.includes(d));
  assert(!missingDir.length, `in templates.json but no folder: ${missingDir.join(', ')}`);
  assert(!missingEntry.length, `folder but no templates.json entry: ${missingEntry.join(', ')}`);
  return `${names.length} templates: ${names.join(', ')}`;
});

check('every templates.json entry is complete', () => {
  for (const t of templates) {
    const where = `templates.json "${t.name}"`;
    assert(/^[a-z][a-z0-9-]*$/.test(t.name), `${where}: name must be lowercase letters, digits and hyphens`);
    assert(typeof t.title === 'string' && t.title, `${where}: title missing`);
    for (const k of ['kind', 'earns', 'signature']) {
      assert(t[k] && typeof t[k].en === 'string' && t[k].en && typeof t[k].zh === 'string' && t[k].zh, `${where}: ${k}.en and ${k}.zh required`);
    }
    assert(t.demo === `https://${t.name}.templatecopy.com/`, `${where}: demo must be https://${t.name}.templatecopy.com/`);
    assert(t.path === `templates/${t.name}`, `${where}: path must be templates/${t.name}`);
    assert(/^\d+\.\d+\.\d+$/.test(t.version), `${where}: version must be x.y.z`);
  }
});

// 2 ---------------------------------------------------------------------------
check('every template has its required files', () => {
  const missing = [];
  for (const d of dirs) for (const f of REQUIRED) if (!existsSync(join(root, 'templates', d, f))) missing.push(`templates/${d}/${f}`);
  assert(!missing.length, `missing: ${missing.join(', ')}`);
  return `${REQUIRED.length} files x ${dirs.length}`;
});

check('every template is a buildable Astro project with check:site and deploy', () => {
  for (const d of dirs) {
    const p = json(`templates/${d}/package.json`);
    for (const s of ['dev', 'build', 'preview', 'check:site', 'deploy']) assert(p.scripts && p.scripts[s], `templates/${d}/package.json: scripts.${s} missing`);
    assert(p.dependencies && p.dependencies.astro, `templates/${d}/package.json: astro dependency missing`);
    assert(p.license === 'MIT', `templates/${d}/package.json: license must be MIT`);
  }
});

check('template AGENTS.md books open and close with the book marker', () => {
  for (const d of dirs) {
    const l = lines(read(`templates/${d}/AGENTS.md`));
    assert(l[0] === BOOK_MARK && l[l.length - 1] === BOOK_MARK, `templates/${d}/AGENTS.md: first and last lines must be ${BOOK_MARK}`);
  }
});

check('no build output or installed packages inside templates/', () => {
  const found = [];
  for (const d of dirs) for (const x of ['node_modules', 'dist', '.astro', '.wrangler']) if (existsSync(join(root, 'templates', d, x))) found.push(`templates/${d}/${x}`);
  return found.length ? `present locally, never packed or committed: ${found.join(', ')}` : '';
});

// 3 ---------------------------------------------------------------------------
check('LICENSE is MIT, Copyright (c) 2026 Eastsoft Inc.', () => {
  for (const p of ['LICENSE', ...dirs.map((d) => `templates/${d}/LICENSE`)]) {
    const t = read(p);
    assert(t.startsWith('MIT License') && t.includes('Copyright (c) 2026 Eastsoft Inc.'), `${p} is not the MIT license of Eastsoft Inc.`);
  }
});

check('books/BOOK.md opens and closes with the book marker and names every template', () => {
  const text = read('books/BOOK.md');
  const l = lines(text);
  assert(l[0] === BOOK_MARK && l[l.length - 1] === BOOK_MARK, `first and last lines must be ${BOOK_MARK}`);
  assert(text.split('\n').filter((x) => x.trim() === BOOK_MARK).length === 2, 'the marker must appear exactly twice');
  const absent = templates.map((t) => t.name).filter((n) => !text.includes(`${n}:`));
  assert(!absent.length, `@PICK does not map: ${absent.join(', ')}`);
});

check('skills/templatecopy/SKILL.md: Agent Skills frontmatter and an I-Lang GENE fence', () => {
  const text = read('skills/templatecopy/SKILL.md').replace(/\r\n/g, '\n');
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  assert(fm, 'YAML frontmatter missing');
  const name = (fm[1].match(/^name:\s*(.+)$/m) || [])[1];
  assert(name === 'templatecopy', 'frontmatter name must be templatecopy, the folder name');
  assert(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) && name.length <= 64, 'name breaks the Agent Skills rules');
  let desc = (fm[1].match(/^description:\s*(.+)$/m) || [])[1] || '';
  if (desc.startsWith('"')) desc = JSON.parse(desc);
  assert(desc.length > 0 && [...desc].length <= 1024, `description must be 1-1024 characters, is ${[...desc].length}`);
  const allowed = new Set(['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools']);
  const keys = fm[1].split('\n').filter((x) => /^[a-zA-Z-]+:/.test(x)).map((x) => x.split(':')[0]);
  const extra = keys.filter((k) => !allowed.has(k));
  assert(!extra.length, `frontmatter fields outside the Agent Skills spec: ${extra.join(', ')}`);
  const fences = [...text.matchAll(/```[a-z]*\n([\s\S]*?)```/g)].map((m) => m[1]);
  assert(fences.some((f) => f.startsWith('::ILANG::v5.0') && f.includes('::GENE{')), 'no fence that starts with ::ILANG::v5.0 and contains ::GENE{');
  assert(text.includes('books/BOOK.md'), 'the skill must point to books/BOOK.md');
  return `description ${[...desc].length} chars`;
});

check('plugin manifests parse and agree on name and version', () => {
  const pkg = json('package.json');
  const cm = json('.claude-plugin/marketplace.json');
  const cp = json('.claude-plugin/plugin.json');
  const bm = json('.codebuddy-plugin/marketplace.json');
  const bp = json('.codebuddy-plugin/plugin.json');
  for (const [file, m] of [['.claude-plugin/marketplace.json', cm], ['.codebuddy-plugin/marketplace.json', bm]]) {
    assert(m.name === 'templatecopy' && m.owner && m.owner.name, `${file}: name and owner.name required`);
    const entry = m.plugins.find((p) => p.name === 'templatecopy');
    assert(entry && entry.source === './', `${file}: plugin entry templatecopy with source "./" required`);
  }
  for (const [file, p] of [['.claude-plugin/plugin.json', cp], ['.codebuddy-plugin/plugin.json', bp]]) {
    assert(p.name === 'templatecopy', `${file}: name must be templatecopy`);
    assert(p.version === pkg.version, `${file}: version ${p.version} differs from package.json ${pkg.version}`);
    assert(p.license === 'MIT', `${file}: license must be MIT`);
  }
  assert((bp.skills || []).every((s) => existsSync(join(root, s, 'SKILL.md'))), '.codebuddy-plugin/plugin.json: a listed skill has no SKILL.md');
  assert(bm.version === pkg.version && bm.plugins[0].version === pkg.version, '.codebuddy-plugin/marketplace.json: version differs from package.json');
});

check('package.json is ready to publish', () => {
  const p = json('package.json');
  assert(p.name === 'templatecopy' && p.license === 'MIT' && p.author === 'Eastsoft Inc.', 'name, license or author wrong');
  assert(p.bin && p.bin.templatecopy === 'bin/templatecopy.mjs', 'bin.templatecopy must be bin/templatecopy.mjs');
  assert(p.engines && p.engines.node === '>=22.12', 'engines.node must be >=22.12');
  assert(p.repository && p.repository.url === 'git+https://github.com/adsorgcn/templatecopy.git', 'repository url wrong');
  assert(p.homepage === 'https://templatecopy.com', 'homepage wrong');
});

check('entry files point to AGENTS.md and the book', () => {
  assert(read('CLAUDE.md').includes('@AGENTS.md'), 'CLAUDE.md must import @AGENTS.md');
  assert(read('GEMINI.md').includes('@./AGENTS.md'), 'GEMINI.md must import @./AGENTS.md');
  assert(read('AGENTS.md').includes('books/BOOK.md'), 'AGENTS.md must point to books/BOOK.md');
});

// 4 ---------------------------------------------------------------------------
check('CLI with no arguments lists every template', () => {
  const r = node([cli]);
  assert(r.status === 0, `exit ${r.status}: ${r.stderr}`);
  const absent = templates.filter((t) => !r.stdout.includes(t.name) || !r.stdout.includes(t.demo)).map((t) => t.name);
  assert(!absent.length, `not listed: ${absent.join(', ')}`);
});

check('CLI --json prints templates.json', () => {
  const r = node([cli, '--json']);
  assert(r.status === 0, `exit ${r.status}: ${r.stderr}`);
  assert(JSON.stringify(JSON.parse(r.stdout)) === JSON.stringify(templates), '--json output differs from templates.json');
});

check('CLI book prints books/BOOK.md', () => {
  const r = node([cli, 'book']);
  assert(r.status === 0 && r.stdout.trim() === read('books/BOOK.md').trim(), 'book output differs from books/BOOK.md');
});

check('CLI rejects an unknown template and a non-empty folder', () => {
  const t = tmp('reject');
  try {
    const a = node([cli, 'no-such-template', join(t, 'x')]);
    assert(a.status === 1 && /no template named/.test(a.stderr), 'unknown template was not refused');
    writeFileSync(join(t, 'keep.txt'), 'x');
    const b = node([cli, templates[0].name, t]);
    assert(b.status === 1 && /not empty/.test(b.stderr), 'non-empty folder was not refused');
  } finally {
    rmSync(t, { recursive: true, force: true });
  }
});

check('CLI copies every template into a new folder with all files and .gitignore', () => {
  const t = tmp('copy');
  try {
    for (const tpl of templates) {
      const dest = join(t, `site-${tpl.name}`);
      const r = node([cli, tpl.name, dest]);
      assert(r.status === 0, `${tpl.name}: exit ${r.status}: ${r.stderr}`);
      const missing = REQUIRED.filter((f) => !existsSync(join(dest, f)));
      assert(!missing.length, `${tpl.name}: copy is missing ${missing.join(', ')}`);
      for (const x of ['node_modules', 'dist', '.astro', '_gitignore']) assert(!existsSync(join(dest, x)), `${tpl.name}: copy must not contain ${x}`);
      assert(/npm install/.test(r.stdout) && /AGENTS\.md/.test(r.stdout), `${tpl.name}: next steps not printed`);
    }
  } finally {
    rmSync(t, { recursive: true, force: true });
  }
});

// 5 ---------------------------------------------------------------------------
check('npm pack --dry-run carries no node_modules, dist or site/', () => {
  const r = npm(['pack', '--dry-run', '--json', '--ignore-scripts=false'], { cwd: root });
  assert(r.status === 0, `npm pack failed: ${r.stderr}`);
  const info = JSON.parse(r.stdout.slice(r.stdout.indexOf('[')))[0];
  const paths = info.files.map((f) => f.path);
  const bad = paths.filter((p) => /(^|\/)(node_modules|dist|\.astro|\.wrangler)\//.test(p) || p.startsWith('site/') || p.startsWith('test/') || p.startsWith('.claude-plugin/'));
  assert(!bad.length, `should not be packed: ${bad.slice(0, 10).join(', ')}`);
  for (const d of dirs) assert(paths.includes(`templates/${d}/_gitignore`), `templates/${d}/_gitignore missing from the package`);
  assert(paths.includes('bin/templatecopy.mjs') && paths.includes('templates.json') && paths.includes('books/BOOK.md'), 'bin, templates.json or books/BOOK.md missing from the package');
  assert(!dirs.some((d) => existsSync(join(root, 'templates', d, '_gitignore'))), 'postpack left _gitignore files behind');
  const kb = (n) => `${(n / 1024).toFixed(1)} kB`;
  return `${info.entryCount} files, package ${kb(info.size)}, unpacked ${kb(info.unpackedSize)}`;
});

check('packed tarball: its own CLI restores .gitignore', () => {
  const t = tmp('tgz');
  try {
    const r = npm(['pack', '--json', '--ignore-scripts=false', '--pack-destination', t], { cwd: root });
    assert(r.status === 0, `npm pack failed: ${r.stderr}`);
    const file = JSON.parse(r.stdout.slice(r.stdout.indexOf('[')))[0].filename;
    const ex = join(t, 'x');
    mkdirSync(ex);
    const x = spawnSync('tar', ['-xzf', file, '-C', 'x'], { cwd: t, encoding: 'utf8' }); // relative paths: GNU tar reads C: as a host
    assert(x.status === 0, `tar failed: ${x.stderr}`);
    const pkgCli = join(ex, 'package', 'bin', 'templatecopy.mjs');
    const dest = join(t, 'site');
    const c = node([pkgCli, templates[0].name, dest]);
    assert(c.status === 0, `copy from the tarball failed: ${c.stderr}`);
    assert(existsSync(join(dest, '.gitignore')) && !existsSync(join(dest, '_gitignore')), '.gitignore not restored from _gitignore');
    const missing = REQUIRED.filter((f) => !existsSync(join(dest, f)));
    assert(!missing.length, `copy from the tarball is missing ${missing.join(', ')}`);
    return file;
  } finally {
    rmSync(t, { recursive: true, force: true });
  }
});

console.log(results.join('\n'));
console.log(failed ? `\n${failed} check(s) failed` : `\nall ${results.length} checks passed`);
process.exit(failed ? 1 : 0);
