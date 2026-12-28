#!/usr/bin/env node
// npm test: checks the library is whole before anything ships.
//   1 templates.json and templates/ match one to one, every entry complete
//   2 every template has its required files
//   3 books, skill and manifests are in shape
//   4 the CLI lists, prints JSON, copies (with .gitignore) and refuses a non-empty folder
//   5 npm pack --dry-run carries no node_modules, dist or site/, and the real tarball
//     restores .gitignore when its own CLI copies a template and loads as a DSH plugin
//   6 the DeepSeek Harness plugin: Cordis shape, skill and tool registered, the book
//     handed out in parts under 8000 characters, the book pinned by sha256, and the
//     npm name written in one place (lib/names.js)
import { readFileSync, readdirSync, existsSync, statSync, mkdtempSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PACKAGE, SHORT_BIN, NPX, CREATE, NPM_PAGE } from '../lib/names.js';
import { SHOWS_COMMANDS } from '../scripts/sync-names.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cli = join(root, 'bin', 'templatecopy.mjs');
const REQUIRED = ['AGENTS.md', 'README.md', 'LICENSE', 'package.json', 'wrangler.jsonc', 'src/site.config.ts', 'scripts/check-site.mjs', '.gitignore'];
const BOOK_MARK = '::ILANG::v5.0::ENGINEERING_BOOK';
/** TEMPLATECOPY 1.0, the book that ships: sha256 of its LF text. One character off fails here; change the book on purpose, then re-pin. */
const BOOK_SHA256_LF = '55b87c26d99db6adecbcf04a3b6907efc50a168272b9114ee5d5d38c7437186b';
const TRIM = 8192; // DSH cuts a tool result or a skill body past this
const PART_LIMIT = 8000;

let failed = 0;
const results = [];
async function check(name, fn) {
  try {
    const note = await fn();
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
/** Blank lines are what the book splitter spends between blocks; every other line must survive in order. */
const norm = (t) => t.replace(/\r\n/g, '\n').split('\n').filter((l) => l.trim() !== '').join('\n');
/** A stand-in for the Cordis context DSH hands a plugin: skills.register, tools.register, effect, logger. */
function fakeCtx() {
  const skills = [];
  const tools = [];
  let disposed = 0;
  const ctx = {
    skills: { register: (x) => (skills.push(x), () => (disposed += 1)) },
    tools: { register: (x) => (tools.push(x), () => (disposed += 1)) },
    logger: { info() {}, warn() {} },
    effect(fn) {
      ctx.dispose = fn();
    },
  };
  return { ctx, skills, tools, disposed: () => disposed };
}

const templates = json('templates.json');
const dirs = readdirSync(join(root, 'templates')).filter((d) => statSync(join(root, 'templates', d)).isDirectory());

// 1 ---------------------------------------------------------------------------
await check('templates.json matches templates/ one to one', () => {
  const names = templates.map((t) => t.name);
  assert(new Set(names).size === names.length, `duplicate names in templates.json: ${names}`);
  const missingDir = names.filter((n) => !dirs.includes(n));
  const missingEntry = dirs.filter((d) => !names.includes(d));
  assert(!missingDir.length, `in templates.json but no folder: ${missingDir.join(', ')}`);
  assert(!missingEntry.length, `folder but no templates.json entry: ${missingEntry.join(', ')}`);
  return `${names.length} templates: ${names.join(', ')}`;
});

await check('every templates.json entry is complete', () => {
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
await check('every template has its required files', () => {
  const missing = [];
  for (const d of dirs) for (const f of REQUIRED) if (!existsSync(join(root, 'templates', d, f))) missing.push(`templates/${d}/${f}`);
  assert(!missing.length, `missing: ${missing.join(', ')}`);
  return `${REQUIRED.length} files x ${dirs.length}`;
});

await check('every template is a buildable Astro project with check:site and deploy', () => {
  for (const d of dirs) {
    const p = json(`templates/${d}/package.json`);
    for (const s of ['dev', 'build', 'preview', 'check:site', 'deploy']) assert(p.scripts && p.scripts[s], `templates/${d}/package.json: scripts.${s} missing`);
    assert(p.dependencies && p.dependencies.astro, `templates/${d}/package.json: astro dependency missing`);
    assert(p.license === 'MIT', `templates/${d}/package.json: license must be MIT`);
  }
});

await check('template AGENTS.md books open and close with the book marker', () => {
  for (const d of dirs) {
    const l = lines(read(`templates/${d}/AGENTS.md`));
    assert(l[0] === BOOK_MARK && l[l.length - 1] === BOOK_MARK, `templates/${d}/AGENTS.md: first and last lines must be ${BOOK_MARK}`);
  }
});

await check('no build output or installed packages inside templates/', () => {
  const found = [];
  for (const d of dirs) for (const x of ['node_modules', 'dist', '.astro', '.wrangler']) if (existsSync(join(root, 'templates', d, x))) found.push(`templates/${d}/${x}`);
  return found.length ? `present locally, never packed or committed: ${found.join(', ')}` : '';
});

// 3 ---------------------------------------------------------------------------
await check('LICENSE is MIT, Copyright (c) 2026 Eastsoft Inc.', () => {
  for (const p of ['LICENSE', ...dirs.map((d) => `templates/${d}/LICENSE`)]) {
    const t = read(p);
    assert(t.startsWith('MIT License') && t.includes('Copyright (c) 2026 Eastsoft Inc.'), `${p} is not the MIT license of Eastsoft Inc.`);
  }
});

await check('books/BOOK.md opens and closes with the book marker and names every template', () => {
  const text = read('books/BOOK.md');
  const l = lines(text);
  assert(l[0] === BOOK_MARK && l[l.length - 1] === BOOK_MARK, `first and last lines must be ${BOOK_MARK}`);
  assert(text.split('\n').filter((x) => x.trim() === BOOK_MARK).length === 2, 'the marker must appear exactly twice');
  const absent = templates.map((t) => t.name).filter((n) => !text.includes(`${n}:`));
  assert(!absent.length, `@PICK does not map: ${absent.join(', ')}`);
});

await check('skills/templatecopy/SKILL.md: Agent Skills frontmatter and an I-Lang GENE fence', () => {
  const text = read('skills/templatecopy/SKILL.md').replace(/\r\n/g, '\n');
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  assert(fm, 'YAML frontmatter missing');
  const name = (fm[1].match(/^name:\s*(.+)$/m) || [])[1];
  assert(name === 'templatecopy', 'frontmatter name must be templatecopy, the folder name');
  assert(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) && name.length <= 64, 'name breaks the Agent Skills rules');
  let desc = (fm[1].match(/^description:\s*(.+)$/m) || [])[1] || '';
  if (desc.startsWith('"')) desc = JSON.parse(desc);
  assert(desc.length > 0 && [...desc].length <= 1024, `description must be 1-1024 characters, is ${[...desc].length}`);
  // whenToUse is not in the Agent Skills spec: DeepSeek Harness routes on it, Claude Code's plugin validate accepts it
  const allowed = new Set(['name', 'description', 'whenToUse', 'license', 'compatibility', 'metadata', 'allowed-tools']);
  const keys = fm[1].split('\n').filter((x) => /^[a-zA-Z-]+:/.test(x)).map((x) => x.split(':')[0]);
  const extra = keys.filter((k) => !allowed.has(k));
  assert(!extra.length, `frontmatter fields outside the Agent Skills spec: ${extra.join(', ')}`);
  const fences = [...text.matchAll(/```[a-z]*\n([\s\S]*?)```/g)].map((m) => m[1]);
  assert(fences.some((f) => f.startsWith('::ILANG::v5.0') && f.includes('::GENE{')), 'no fence that starts with ::ILANG::v5.0 and contains ::GENE{');
  assert(text.includes('books/BOOK.md'), 'the skill must point to books/BOOK.md');
  let when = (fm[1].match(/^whenToUse:\s*(.+)$/m) || [])[1] || '';
  if (when.startsWith('"')) when = JSON.parse(when);
  for (const [k, v] of [['description', desc], ['whenToUse', when]]) {
    assert(v.includes('建站') && /build a site/i.test(v), `${k} must name 建站 and build a site`);
  }
  return `description ${[...desc].length} chars, whenToUse ${[...when].length}`;
});

await check('plugin manifests parse and agree on name and version', () => {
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

await check('package.json is ready to publish', () => {
  const p = json('package.json');
  assert(p.name === PACKAGE && p.license === 'MIT', 'name or license wrong');
  assert(p.author && p.author.name === 'Eastsoft Inc.' && !/@/.test(JSON.stringify(p.author)), 'author must be Eastsoft Inc., no mailbox');
  assert(p.bin && p.bin[PACKAGE] === 'bin/templatecopy.mjs' && p.bin[SHORT_BIN] === 'bin/templatecopy.mjs', `bin.${PACKAGE} and bin.${SHORT_BIN} must both be bin/templatecopy.mjs`);
  assert(p.engines && p.engines.node === '>=22.23.4', 'engines.node must be >=22.23.4 (what Astro 7.4.14 asks for)');
  assert(/^\d+\.\d+\.\d+$/.test(p.version), 'version must be x.y.z');
  assert(p.repository && p.repository.url === 'git+https://github.com/adsorgcn/templatecopy.git', 'repository url wrong');
  assert(p.homepage === 'https://templatecopy.com', 'homepage wrong');
});

await check('entry files point to AGENTS.md and the book', () => {
  assert(read('CLAUDE.md').includes('@AGENTS.md'), 'CLAUDE.md must import @AGENTS.md');
  assert(read('GEMINI.md').includes('@./AGENTS.md'), 'GEMINI.md must import @./AGENTS.md');
  assert(read('AGENTS.md').includes('books/BOOK.md'), 'AGENTS.md must point to books/BOOK.md');
});

// 4 ---------------------------------------------------------------------------
await check('CLI with no arguments lists every template', () => {
  const r = node([cli]);
  assert(r.status === 0, `exit ${r.status}: ${r.stderr}`);
  const absent = templates.filter((t) => !r.stdout.includes(t.name) || !r.stdout.includes(t.demo)).map((t) => t.name);
  assert(!absent.length, `not listed: ${absent.join(', ')}`);
});

await check('CLI --json prints templates.json', () => {
  const r = node([cli, '--json']);
  assert(r.status === 0, `exit ${r.status}: ${r.stderr}`);
  assert(JSON.stringify(JSON.parse(r.stdout)) === JSON.stringify(templates), '--json output differs from templates.json');
});

await check('CLI book prints books/BOOK.md', () => {
  const r = node([cli, 'book']);
  assert(r.status === 0 && r.stdout.trim() === read('books/BOOK.md').trim(), 'book output differs from books/BOOK.md');
});

await check('CLI rejects an unknown template and a non-empty folder', () => {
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

await check('CLI copies every template into a new folder with all files and .gitignore', () => {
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
function packInfo(stdout) {
  const raw = JSON.parse(stdout.slice(stdout.search(/[\[{]/)));
  return Array.isArray(raw) ? raw[0] : Object.values(raw)[0];
}

await check('npm pack --dry-run carries no node_modules, dist or site/', () => {
  const r = npm(['pack', '--dry-run', '--json', '--ignore-scripts=false'], { cwd: root });
  assert(r.status === 0, `npm pack failed: ${r.stderr}`);
  const info = packInfo(r.stdout);
  const paths = info.files.map((f) => f.path);
  const bad = paths.filter((p) => /(^|\/)(node_modules|dist|\.astro|\.wrangler)\//.test(p) || p.startsWith('site/') || p.startsWith('test/') || p.startsWith('.claude-plugin/'));
  assert(!bad.length, `should not be packed: ${bad.slice(0, 10).join(', ')}`);
  for (const d of dirs) assert(paths.includes(`templates/${d}/_gitignore`), `templates/${d}/_gitignore missing from the package`);
  const need = ['bin/templatecopy.mjs', 'templates.json', 'books/BOOK.md', 'lib/index.js', 'lib/names.js', 'cordis.patch.yml', 'skills/templatecopy/SKILL.md', 'README.md', 'README.zh.md', 'CHANGELOG.md', 'LICENSE', 'package.json'];
  const absent = need.filter((p) => !paths.includes(p));
  assert(!absent.length, `missing from the package: ${absent.join(', ')}`);
  const skills = paths.filter((p) => p.startsWith('skills/') && /^skills\/([^/]+\.md|[^/]+\/SKILL\.md)$/.test(p));
  assert(skills.length === 1, `the market takes the first skill it finds, so exactly one must ship: ${skills.join(', ')}`);
  assert(!paths.some((p) => p.startsWith('scripts/')), 'scripts/ is for this repo only');
  assert(!dirs.some((d) => existsSync(join(root, 'templates', d, '_gitignore'))), 'postpack left _gitignore files behind');
  const kb = (n) => `${(n / 1024).toFixed(1)} kB`;
  return `${info.entryCount} files, package ${kb(info.size)}, unpacked ${kb(info.unpackedSize)}`;
});

await check('packed tarball: its own CLI restores .gitignore and the plugin in it loads', async () => {
  const t = tmp('tgz');
  try {
    const r = npm(['pack', '--json', '--ignore-scripts=false', '--pack-destination', t], { cwd: root });
    assert(r.status === 0, `npm pack failed: ${r.stderr}`);
    const file = packInfo(r.stdout).filename;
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
    const plugin = await import(pathToFileURL(join(ex, 'package', 'lib', 'index.js')).href);
    const { ctx, skills, tools } = fakeCtx();
    plugin.apply(ctx, {});
    assert(skills.length === 1 && tools.length === 1, 'the packed plugin did not register one skill and one tool');
    const tocText = (await tools[0].execute({ part: 'toc' }, {})).content[0].text;
    assert(tocText.includes('TEMPLATECOPY') && tocText.includes(join(ex, 'package', 'bin', 'templatecopy.mjs')), 'the packed tool does not read its own book or point to its own CLI');
    return `${file}, loads as a DSH plugin`;
  } finally {
    rmSync(t, { recursive: true, force: true });
  }
});

// 6 ---------------------------------------------------------------------------
const plugin = await import(pathToFileURL(join(root, 'lib', 'index.js')).href);

await check('DSH plugin: lib/index.js loads with the Cordis shape', () => {
  assert(plugin.name === 'templatecopy', `name is ${plugin.name}`);
  assert(JSON.stringify(plugin.inject) === JSON.stringify(['skills', 'tools']), `inject is ${JSON.stringify(plugin.inject)}`);
  assert(typeof plugin.apply === 'function', 'apply(ctx) missing');
  assert(plugin.SKILL_NAME === 'templatecopy' && plugin.TOOL_NAME === 'templatecopy_book', 'skill or tool name changed');
});

await check('DSH plugin: apply registers the skill templatecopy and the tool templatecopy_book, dispose removes both', () => {
  const { ctx, skills, tools, disposed } = fakeCtx();
  plugin.apply(ctx, {});
  assert(skills.length === 1 && skills[0].name === 'templatecopy', `skills: ${skills.map((x) => x.name)}`);
  assert(tools.length === 1 && tools[0].name === 'templatecopy_book', `tools: ${tools.map((x) => x.name)}`);
  assert(typeof tools[0].execute === 'function' && tools[0].parameters?.properties?.part, 'the tool has no execute or no part parameter');
  ctx.dispose();
  assert(disposed() === 2, `dispose removed ${disposed()} of 2`);
});

await check('DSH plugin: the skill routes 建站 and build a site; its body names the tool and part=toc, asks one thing at a time, under 8192', () => {
  const raw = read('skills/templatecopy/SKILL.md');
  const { meta, body } = plugin.parseSkill(raw);
  const sk = plugin.skillDefinition();
  assert(sk.description === meta.description && sk.whenToUse === meta.whenToUse, 'description or whenToUse not taken from the front matter');
  for (const [k, v] of [['description', sk.description], ['whenToUse', sk.whenToUse]]) {
    assert(v.includes('建站') && /build a site/i.test(v), `${k} must name 建站 and build a site`);
  }
  assert(sk.source === 'runtime' && sk.metadata.plugin === PACKAGE, 'source must be runtime and metadata.plugin the package name');
  assert(sk.content === body && !sk.content.startsWith('---'), 'the front matter must not reach the model');
  assert(raw.replace(/\r\n/g, '\n').endsWith(body), 'the body must be the file minus its front matter');
  for (const needle of ['templatecopy_book', 'part=toc', '一次只问一件事', '建站', 'books/BOOK.md', NPX, CREATE, '::GENE{']) {
    assert(sk.content.includes(needle), `skill body lacks ${needle}`);
  }
  assert(sk.content.length > 300 && sk.content.length < TRIM, `skill body is ${sk.content.length} characters`);
  return `body ${sk.content.length} characters`;
});

await check('DSH plugin: templatecopy_book part=toc lists every part, the bundled version, the templates and the local copy command', async () => {
  const tool = plugin.toolDefinition();
  const t = (await tool.execute({ part: 'toc' }, {})).content[0].text;
  assert((await tool.execute({}, {})).content[0].text === t, 'no part must mean toc');
  const book = plugin.splitBook(plugin.bookText());
  for (const needle of ['TEMPLATECOPY', `版本 ${book.version}`, '- head', '- tail', ...book.modules.map((m) => `- ${m.id}`), PACKAGE, '不联网', plugin.cliPath()]) {
    assert(t.includes(needle), `toc lacks ${needle}`);
  }
  for (const tpl of templates) assert(t.includes(tpl.name) && t.includes(tpl.demo), `toc lacks template ${tpl.name}`);
  assert(t.length < TRIM, `toc is ${t.length} characters`);
  assert(tool.output.render({}, { content: [{ type: 'text', text: 'x' }] })[0].text === 'x', 'render must hand back the content');
  return `toc ${t.length} characters, modules ${book.modules.map((m) => m.id).join(', ')}`;
});

await check('DSH plugin: every part stays under 8000 characters and the parts add up to the book', async () => {
  const tool = plugin.toolDefinition();
  const book = plugin.splitBook(plugin.bookText());
  const got = [];
  for (const which of ['head', ...book.modules.map((m) => m.id), 'tail']) {
    let text = (await tool.execute({ part: which }, {})).content[0].text;
    const hint = new RegExp(`\\n\\[templatecopy: 这段共 (\\d+) 页 接着取 ${which}#2\\]$`).exec(text);
    if (hint) {
      const ps = [];
      for (let i = 1; i <= Number(hint[1]); i++) ps.push((await tool.execute({ part: `${which}#${i}` }, {})).content[0].text);
      text = ps.join('\n');
      for (const p of ps) assert(p.length <= PART_LIMIT, `a page of ${which} is ${p.length} characters`);
    } else {
      assert(text.length <= PART_LIMIT, `${which} is ${text.length} characters`);
    }
    got.push(text);
  }
  assert(norm(got.join('\n')) === norm(plugin.bookText()), 'what the tool hands out does not add up to the book');
  assert((await tool.execute({ part: 'flow' }, {})).content[0].text.startsWith('::MODULE{FLOW'), 'module names must match without case');
  let msg = '';
  try {
    await tool.execute({ part: 'NOPE' }, {});
  } catch (e) {
    msg = e.message;
  }
  assert(/没有叫「NOPE」/.test(msg), 'an unknown part must be refused with the list of parts');
  msg = '';
  try {
    await tool.execute({ part: 'head#9' }, {});
  } catch (e) {
    msg = e.message;
  }
  assert(/没有第 9 页/.test(msg), 'a page past the end must be refused');
});

await check('DSH plugin: a module longer than a page splits at line boundaries, toc labels the pages, #2 reaches the next one', () => {
  const steps = [];
  for (let n = 1; steps.join('\n').length < 20000; n++) steps.push(`  [STEP] ${n} ${'x'.repeat(190)}`, '');
  const text = [BOOK_MARK, '[TYPE:engineering_book]', '[ID:PAGES-BOOK]', '[VERSION:9.9]', '', '::STATE{@USER, role:x}', '', '::MODULE{LONG|title:很长的一段}', ...steps, '::RUBRIC{T1: ok|check:human}', '', BOOK_MARK, ''].join('\n');
  const b = plugin.splitBook(text);
  const long = b.modules.find((m) => m.id === 'LONG');
  const ps = plugin.pages(long.text);
  assert(long.text.length > PART_LIMIT && ps.length >= 3, `expected 3 or more pages, got ${ps.length}`);
  assert(ps.every((p) => p.length <= PART_LIMIT), `page sizes ${ps.map((p) => p.length)}`);
  assert(ps.join('\n') === long.text, 'the pages do not join back');
  assert(plugin.toc(b).includes(`${ps.length} 页 LONG#1 到 LONG#${ps.length}`), 'toc does not label the pages');
  assert(plugin.part(b, 'LONG').includes('接着取 LONG#2') && plugin.part(b, 'LONG#2') === ps[1], 'the first page must point to #2 and #2 must be the second page');
  return `${ps.length} pages of ${ps.map((p) => p.length).join(', ')}`;
});

await check('books/BOOK.md is the pinned TEMPLATECOPY book: LF only, one trailing newline, sha256_lf', () => {
  const buf = readFileSync(join(root, 'books', 'BOOK.md'));
  assert(!buf.includes(0x0d), 'the book must be LF, no CR bytes');
  const text = buf.toString('utf8');
  assert(text.endsWith('\n') && !text.endsWith('\n\n'), 'the book must end with exactly one newline');
  assert(/^\[ID:TEMPLATECOPY\]$/m.test(text) && /^\[VERSION:1\.0\]$/m.test(text), '[ID:TEMPLATECOPY] and [VERSION:1.0] required');
  const got = plugin.sha256Lf(text);
  assert(got === BOOK_SHA256_LF, `sha256_lf is ${got}, pinned ${BOOK_SHA256_LF}. Change the book on purpose, then re-pin.`);
  return `sha256_lf ${got.slice(0, 12)}`;
});

await check('package.json is a DSH plugin and cordis.patch.yml loads this package; no network, no key', () => {
  const p = json('package.json');
  assert(p.type === 'module' && p.main === 'lib/index.js', 'type module and main lib/index.js required');
  assert(p.exports && p.exports['.'] === './lib/index.js' && p.exports['./cordis.patch.yml'] === './cordis.patch.yml' && p.exports['./package.json'] === './package.json', 'exports wrong');
  assert(p.dsh && p.dsh.bundle && p.dsh.bundle.patch === './cordis.patch.yml', 'dsh.bundle.patch must be ./cordis.patch.yml');
  assert(p.engines && p.engines.dsh === '>=0.2.1-rc.5', 'engines.dsh must be >=0.2.1-rc.5 (no ceiling: DSH 0.3.0+ installs it)');
  assert(p.publishConfig && p.publishConfig.access === 'public', 'publishConfig.access must be public');
  for (const k of ['dsh', 'dsh-plugin', 'deepseek-harness']) assert(p.keywords.includes(k), `keywords lack ${k}`);
  for (const f of ['lib/', 'skills/', 'books/', 'templates/', 'templates.json', 'bin/', 'cordis.patch.yml', 'README.md', 'README.zh.md', 'CHANGELOG.md', 'LICENSE']) assert(p.files.includes(f), `files lacks ${f}`);
  assert(!Object.keys(p).some((k) => /dependencies/i.test(k)), 'no dependencies of any kind');
  assert(/^[a-z0-9][a-z0-9._-]*$/.test(p.name), 'the market index takes an unscoped lowercase name');
  assert(p.repository.url.replace(/^git\+/, '').replace(/\.git$/, '').startsWith('https://'), 'repository url must reduce to https://');
  const patch = read('cordis.patch.yml');
  assert(patch.includes('- insert:') && patch.includes('id: templatecopy') && patch.includes(`name: '${PACKAGE}'`), `cordis.patch.yml must insert id templatecopy with name '${PACKAGE}'`);
  assert(!/https?:\/\//.test(patch) && !/pass|token|secret|key/i.test(patch), 'the patch carries no address and no secret');
  const lib = read('lib/index.js');
  assert(!/fetch\(|node:https?|node:net|https?:\/\/|process\.env/.test(lib), 'the plugin makes no network request and reads no environment');
  assert(!/fetch\(|node:https?|node:net|process\.env/.test(read('lib/names.js')), 'lib/names.js only holds names');
});

await check('one place for the npm name: package.json, bins, patch and every command in the docs follow lib/names.js', () => {
  const p = json('package.json');
  assert(p.name === PACKAGE, `package.json name ${p.name} differs from lib/names.js ${PACKAGE}`);
  assert(JSON.stringify(Object.keys(p.bin).sort()) === JSON.stringify([PACKAGE, SHORT_BIN].sort()), `bin must be exactly ${PACKAGE} and ${SHORT_BIN}`);
  const createArg = CREATE.startsWith('npm create ') ? CREATE.slice('npm create '.length) : null;
  const stale = [];
  for (const rel of SHOWS_COMMANDS) {
    const text = read(rel);
    for (const m of text.matchAll(/npx ([a-z0-9@][\w.@/-]*)/g)) {
      const name = m[1].replace(/@latest$/, '');
      if (name.includes('templatecopy') && name !== PACKAGE) stale.push(`${rel}: ${m[0]}`);
    }
    for (const m of text.matchAll(/npm create ([a-z0-9@][\w.@/-]*)/g)) if (m[1] !== createArg) stale.push(`${rel}: ${m[0]}`);
    for (const m of text.matchAll(/npmjs\.com\/package\/([\w.-]+)/g)) if (m[1] !== PACKAGE) stale.push(`${rel}: ${m[0]}`);
  }
  assert(!stale.length, `commands that do not follow lib/names.js:\n${stale.join('\n')}`);
  for (const rel of ['README.md', 'README.zh.md', 'books/BOOK.md', 'skills/templatecopy/SKILL.md']) {
    const text = read(rel);
    assert(text.includes(NPX) && text.includes(CREATE), `${rel} must show ${NPX} and ${CREATE}`);
  }
  for (const rel of ['README.md', 'README.zh.md']) assert(read(rel).includes(NPM_PAGE), `${rel} must link ${NPM_PAGE}`);
});

await check('scripts/sync-names.mjs renames the package everywhere in a scratch copy', () => {
  const t = tmp('rename');
  try {
    const files = ['package.json', 'lib/names.js', 'scripts/sync-names.mjs', ...SHOWS_COMMANDS];
    for (const rel of new Set(files)) {
      mkdirSync(dirname(join(t, rel)), { recursive: true });
      writeFileSync(join(t, rel), read(rel));
    }
    const NEW = 'dsh-plugin-templatecopy';
    writeFileSync(join(t, 'lib/names.js'), read('lib/names.js').replace(`export const PACKAGE = '${PACKAGE}';`, `export const PACKAGE = '${NEW}';`));
    const r = node([join(t, 'scripts', 'sync-names.mjs')]);
    assert(r.status === 0, `sync-names failed: ${r.stderr}`);
    const p = JSON.parse(readFileSync(join(t, 'package.json'), 'utf8'));
    assert(p.name === NEW && p.bin[NEW] === 'bin/templatecopy.mjs' && p.bin[SHORT_BIN] && !p.bin[PACKAGE], `package.json after rename: ${p.name} ${JSON.stringify(p.bin)}`);
    const left = SHOWS_COMMANDS.filter((rel) => {
      const text = readFileSync(join(t, rel), 'utf8');
      return text.includes(PACKAGE) || text.includes(CREATE);
    });
    assert(!left.length, `old name or command left in ${left.join(', ')}`);
    assert(readFileSync(join(t, 'cordis.patch.yml'), 'utf8').includes(`name: '${NEW}'`), 'cordis.patch.yml not renamed');
    assert(readFileSync(join(t, 'books/BOOK.md'), 'utf8').includes(`npx ${NEW} <模板名> <目录>`), 'the book does not show the new command');
    const again = node([join(t, 'scripts', 'sync-names.mjs')]);
    assert(again.status === 0 && /nothing to rename/.test(again.stdout), 'a second run must change nothing');
  } finally {
    rmSync(t, { recursive: true, force: true });
  }
});

// 7 ---------------------------------------------------------------------------
const blocksMod = await import(pathToFileURL(join(root, 'lib', 'blocks.js')).href);

await check('every component across all templates is an annotated canonical block; blocks/mcp libs make no network or env read', () => {
  const catalog = blocksMod.buildBlockIndex(root);
  assert(catalog.stats.templateCount === templates.length, `DNA count ${catalog.stats.templateCount} != ${templates.length}`);
  assert(catalog.stats.blockCount >= templates.length * 6, `too few blocks: ${catalog.stats.blockCount}`);
  assert(
    catalog.stats.annotatedBlockCount === catalog.stats.blockCount,
    `unannotated blocks: ${catalog.stats.blockCount - catalog.stats.annotatedBlockCount}`,
  );
  const ids = catalog.blocks.map((b) => b.id);
  assert(new Set(ids).size === ids.length, 'duplicate block IDs found');
  const badGroups = catalog.blocks.filter((b) => !blocksMod.CANONICAL_GROUPS.includes(b.group));
  assert(!badGroups.length, `non-canonical block groups: ${badGroups.map((b) => b.id).join(', ')}`);
  for (const rel of ['lib/blocks.js', 'lib/mcp.js']) {
    assert(
      !/fetch\(|node:https?|node:net|https?:\/\/|process\.env/.test(read(rel)),
      `${rel} must make no network request and read no environment`,
    );
  }
  return `${catalog.stats.templateCount} DNAs, ${catalog.stats.blockCount}/${catalog.stats.blockCount} annotated blocks`;
});

await check('CLI blocks, dna and block commands inspect DNAs and graft blocks with local helpers', () => {
  const b = node([cli, 'blocks', '--group', 'interactive', '--json']);
  assert(b.status === 0, `blocks failed: ${b.stderr}`);
  const bJson = JSON.parse(b.stdout);
  assert(bJson.count >= 50 && bJson.blocks.every((x) => x.group === 'interactive'), 'interactive block filter broken');

  const d = node([cli, 'dna', 'forge', '--json']);
  assert(d.status === 0, `dna failed: ${d.stderr}`);
  const dJson = JSON.parse(d.stdout);
  assert(dJson.slug === 'forge' && dJson.themeBlock.includes('@theme') && dJson.designMd.length > 200, 'dna forge payload incomplete');

  const t = tmp('graft');
  try {
    mkdirSync(join(t, 'src'), { recursive: true });
    const g = node([cli, 'block', 'nexus/interactive/PatchbayConsole', t, '--json']);
    assert(g.status === 0, `block extract failed: ${g.stderr}`);
    for (const rel of ['src/components/PatchbayConsole.astro', 'src/components/HostSwitcher.astro', 'src/components/PatchGraph.astro', 'src/lib/hosts.ts']) {
      assert(existsSync(join(t, rel)), `missing extracted file ${rel}`);
    }
    return `extracted PatchbayConsole + 3 local helpers`;
  } finally {
    rmSync(t, { recursive: true, force: true });
  }
});

await check('CLI mcp runs an offline JSON-RPC 2.0 Stdio MCP server (newline and Content-Length framing)', () => {
  const reqs = [
    { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'test', version: '1.0' } } },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    { jsonrpc: '2.0', id: 2, method: 'tools/list' },
    { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'list_dnas', arguments: { colorScheme: 'dark' } } },
    { jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'search_blocks', arguments: { group: 'interactive', query: 'sha256' } } },
    { jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'get_block', arguments: { id: 'cipher/interactive/ProofVerifier', includeHelpers: false } } },
    { jsonrpc: '2.0', id: 6, method: 'resources/list' },
  ];
  const r = spawnSync(process.execPath, [cli, 'mcp'], {
    encoding: 'utf8',
    input: reqs.map((x) => JSON.stringify(x)).join('\n') + '\n',
  });
  assert(r.status === 0, `mcp exited ${r.status}: ${r.stderr}`);
  const resps = r.stdout.trim().split('\n').map((line) => JSON.parse(line));
  assert(resps.length === 6, `expected 6 JSON-RPC responses (notification ignored), got ${resps.length}`);
  assert(resps[0].result.serverInfo.name === 'templatecopy', 'initialize serverInfo wrong');
  assert(resps[1].result.tools.length === 6, `expected 6 MCP tools, got ${resps[1].result.tools.length}`);
  const darkDnas = JSON.parse(resps[2].result.content[0].text);
  assert(darkDnas.count >= 5 && darkDnas.dnas.every((d) => d.colorScheme === 'dark'), 'list_dnas dark filter broken');
  const shaBlocks = JSON.parse(resps[3].result.content[0].text);
  assert(shaBlocks.totalMatches >= 1, 'search_blocks sha256 returned no match');
  const proofBlock = JSON.parse(resps[4].result.content[0].text);
  assert(proofBlock.block.id === 'cipher/interactive/ProofVerifier' && proofBlock.source.includes('SHA-256'), 'get_block source wrong');
  assert(resps[5].result.resources.length === 3, 'resources/list count wrong');

  // Content-Length framing check
  const pingBody = JSON.stringify({ jsonrpc: '2.0', id: 99, method: 'ping' });
  const cl = spawnSync(process.execPath, [cli, 'mcp'], {
    encoding: 'utf8',
    input: `Content-Length: ${Buffer.byteLength(pingBody)}\r\n\r\n${pingBody}`,
  });
  assert(cl.status === 0 && /^Content-Length:\s*\d+\r\n\r\n/.test(cl.stdout) && cl.stdout.includes('"id":99'), 'Content-Length framing failed');
  return '6 MCP tools, 3 resources, line + Content-Length stdio';
});

console.log(results.join('\n'));
console.log(failed ? `\n${failed} check(s) failed` : `\nall ${results.length} checks passed`);
process.exit(failed ? 1 : 0);
