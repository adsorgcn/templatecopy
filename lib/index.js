/**
 * Template Copy as a DeepSeek Harness plugin.
 *
 * One skill, `templatecopy`, loaded when the user says 建站 or build a site.
 * One tool, `templatecopy_book`, that hands the model the bundled engineering book
 * one part at a time: DSH trims a tool result past 8192 characters, so no part is
 * longer than 8000. The book, the thirty-six templates and the copy command all ship inside
 * this package and are read from disk: no network request, no key, nothing written.
 * MIT, Copyright (c) 2026 Eastsoft Inc.
 */
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PACKAGE, NPX, CREATE } from './names.js';

export const name = 'templatecopy';
export const inject = ['skills', 'tools'];

export const SKILL_NAME = 'templatecopy';
export const TOOL_NAME = 'templatecopy_book';
export const PART_LIMIT = 8000;
const MARKER = '::ILANG::v5.0::ENGINEERING_BOOK';
const TAG = 'templatecopy';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const VERSION = readJson('package.json')?.version ?? '0.0.0';

function readJson(rel) {
  try {
    return JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
  } catch {
    return undefined;
  }
}

/* ---------- files that ship in the package ---------- */

export function pkgRoot() {
  return ROOT;
}

export function bookPath() {
  return path.join(ROOT, 'books', 'BOOK.md');
}

export function bookText() {
  return fs.readFileSync(bookPath(), 'utf8');
}

export function skillPath() {
  return path.join(ROOT, 'skills', SKILL_NAME, 'SKILL.md');
}

export function cliPath() {
  return path.join(ROOT, 'bin', 'templatecopy.mjs');
}

/** sha256 of the text with CRLF folded to LF: the digest a registry records for a book. */
export function sha256Lf(text) {
  return createHash('sha256').update(String(text).replace(/\r\n/g, '\n'), 'utf8').digest('hex');
}

/* ---------- the skill ---------- */

/** Split a SKILL.md into its front matter (one `key: value` per line, quotes optional) and the body. */
export function parseSkill(raw) {
  const text = String(raw).replace(/\r\n/g, '\n');
  const m = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!m) return { meta: {}, body: text };
  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.length >= 2 && v.startsWith('"') && v.endsWith('"')) {
      try {
        v = JSON.parse(v);
      } catch {
        v = v.slice(1, -1);
      }
    } else if (v.length >= 2 && v.startsWith("'") && v.endsWith("'")) {
      v = v.slice(1, -1).replace(/''/g, "'");
    }
    meta[kv[1]] = v;
  }
  return { meta, body: text.slice(m[0].length).replace(/^\n+/, '') };
}

export function skillDefinition() {
  const { meta, body } = parseSkill(fs.readFileSync(skillPath(), 'utf8'));
  return {
    name: SKILL_NAME,
    description: meta.description || '建站：用户说「建站」或 build a site 时加载，从原创 Astro 模板里挑一套改成用户的站。',
    whenToUse: meta.whenToUse || '用户说建站、做个网站，或说 build a site、make me a website 时。',
    source: 'runtime',
    content: body,
    metadata: { plugin: PACKAGE, version: VERSION },
  };
}

/* ---------- the book, split into parts ---------- */

/** Split an I-Lang engineering book into head (everything before the first MODULE), the modules, and tail. */
export function splitBook(text) {
  const lines = String(text).replace(/\r\n/g, '\n').split('\n');
  const starts = [];
  for (let i = 0; i < lines.length; i++) if (lines[i].startsWith('::') && !lines[i].startsWith(MARKER)) starts.push(i);
  const blocks = starts.map((s, k) => {
    const end = k + 1 < starts.length ? starts[k + 1] : lines.length;
    const m = /^::([A-Z_]+)\{([^|}]*)/.exec(lines[s]);
    return { kind: m ? m[1] : 'BLOCK', id: m ? m[2].trim() : lines[s].slice(2, 40), text: lines.slice(s, end).join('\n').replace(/\n+$/, '') };
  });
  const first = blocks.findIndex((b) => b.kind === 'MODULE');
  const last = blocks.map((b) => b.kind).lastIndexOf('MODULE');
  const preamble = lines.slice(0, starts.length ? starts[0] : lines.length).join('\n').replace(/\n+$/, '');
  const headBlocks = first < 0 ? blocks : blocks.slice(0, first);
  const modules = first < 0 ? [] : blocks.slice(first, last + 1).filter((b) => b.kind === 'MODULE');
  const tailBlocks = first < 0 ? [] : blocks.slice(last + 1);
  return {
    title: (/^\[ID:([^\]]+)\]/m.exec(text) || [])[1] || '',
    version: (/^\[VERSION:([^\]]+)\]/m.exec(text) || [])[1] || '',
    head: [preamble, ...headBlocks.map((b) => b.text)].filter(Boolean).join('\n\n'),
    modules,
    tail: tailBlocks.map((b) => b.text).join('\n\n'),
    chars: String(text).length,
  };
}

/** Cut text into pages of at most PART_LIMIT characters, only before a line that starts a block or at a blank line. */
export function pages(text) {
  if (text.length <= PART_LIMIT) return [text];
  const out = [];
  let cur = [];
  let len = 0;
  const flush = () => {
    if (cur.length) out.push(cur.join('\n'));
    cur = [];
    len = 0;
  };
  for (const line of text.split('\n')) {
    if (cur.length && len + line.length + 1 > PART_LIMIT) {
      if (line.startsWith('::') || line.trim() === '') {
        flush();
      } else {
        let k = cur.length - 1;
        while (k > 0 && cur[k].trim() !== '') k--;
        if (k > 0) {
          const carry = cur.slice(k);
          cur = cur.slice(0, k);
          flush();
          cur = carry;
          len = carry.reduce((a, l) => a + l.length + 1, 0);
        } else {
          flush(); // one block longer than a page: cut between its lines
        }
      }
    }
    cur.push(line);
    len += line.length + 1;
  }
  flush();
  return out;
}

function moduleTitle(b) {
  const m = /\|title:([^|}]*)/.exec(b.text.split('\n')[0]);
  return m ? m[1].trim() : '';
}

function pageNote(label, text) {
  const n = pages(text).length;
  return n > 1 ? `，${n} 页 ${label}#1 到 ${label}#${n}` : '';
}

/** The table of contents the tool returns for part=toc, plus the local facts DSH needs (where the CLI and templates are). */
export function toc(book, extra = []) {
  const out = [`书：${book.title || '?'}  版本 ${book.version || '?'}  共 ${book.chars} 字符；一次取一段，part 填下面的名字。`];
  out.push(`- head  （${book.head.length} 字符${pageNote('head', book.head)}）：角色、模板对照、目标、边界、规矩。先读它。`);
  for (const b of book.modules) {
    const t = moduleTitle(b);
    out.push(`- ${b.id}  （${b.text.length} 字符${pageNote(b.id, b.text)}）${t ? '：' + t : ''}`);
  }
  out.push(`- tail  （${book.tail.length} 字符${pageNote('tail', book.tail)}）：验收项（RUBRIC）、兜底（FALLBACK）、优先级。每一步做完对照一次。`);
  out.push('顺序：head → 模块按列出的次序 → tail。');
  for (const line of extra) out.push(line);
  return out.join('\n');
}

/** One part of the book: head, tail, a module id, or any of those with #page. Returns null for toc. */
export function part(book, which) {
  const w = String(which ?? 'toc').trim() || 'toc';
  if (w === 'toc') return null;
  const hash = w.indexOf('#');
  const base = (hash < 0 ? w : w.slice(0, hash)).trim();
  const pageNo = hash < 0 ? null : Number(w.slice(hash + 1).trim());
  let full;
  if (base === 'head') full = book.head;
  else if (base === 'tail') full = book.tail;
  else full = book.modules.find((x) => x.id === base || x.id.toLowerCase() === base.toLowerCase())?.text;
  if (full === undefined) {
    throw new Error(`${TAG}: 没有叫「${w}」的段。可取的是 toc、head、tail 和模块：${book.modules.map((x) => x.id).join('、')}`);
  }
  const ps = pages(full);
  if (pageNo !== null) {
    if (!Number.isInteger(pageNo) || pageNo < 1 || pageNo > ps.length) {
      throw new Error(`${TAG}: 没有第 ${w.slice(hash + 1).trim()} 页。可取的是 ${base}#1 到 ${base}#${ps.length}。`);
    }
    return ps[pageNo - 1];
  }
  return ps.length > 1 ? `${ps[0]}\n[${TAG}: 这段共 ${ps.length} 页 接着取 ${base}#2]` : ps[0];
}

/** Last line of defence: a page plus its one-line pointer stays under the 8192 trim. */
function render(text, label) {
  if (text.length > PART_LIMIT + 100) {
    return `${text.slice(0, PART_LIMIT)}\n\n[${TAG}: ${label} 超过 ${PART_LIMIT} 字符，这里截断了；请按 toc 一段一段取]`;
  }
  return text;
}

/** What the toc adds about this package: the bundled version, the templates and the local copy command. */
export function localFacts(book) {
  const cli = cliPath();
  const lines = [
    `- 这本书随插件 ${PACKAGE} ${VERSION} 带着，是 ${book.version || '?'} 版，从包里读，不联网。`,
    '- 模板（templates.json，挑模板以它为准）：',
  ];
  for (const t of readJson('templates.json') ?? []) lines.push(`  ${t.name}：${t.kind?.zh ?? ''}  演示 ${t.demo}`);
  lines.push(`- 三十六套模板也随插件带着。书里取模板那一步（${CREATE} <模板名> <目录>，或 ${NPX} <模板名> <目录>）在这里换成下面这条，效果一样，不联网：`);
  lines.push(`  node "${cli}" <模板名> <目录>`);
  lines.push(`- 每套的站型、赚钱方式、独有交互：node "${cli}" --json`);
  return lines;
}

/* ---------- the tool ---------- */

export function toolDefinition() {
  return {
    name: TOOL_NAME,
    description: '取「建站」的工程书 TEMPLATECOPY（从三十六套原创 Astro 模板里挑一套、用户点头后取下来、照那套的 AGENTS.md 改成用户的站、本机预览、用户说上线后部署）。书和模板随插件带着，不联网。先 part=toc 看目录，再按段取：head、各模块、tail。只在 templatecopy 技能让你取的时候调用。',
    parameters: {
      type: 'object',
      properties: { part: { type: 'string', description: 'toc（目录，默认）、head、tail，或模块名（如 FLOW）；一段分多页时写 段名#页号' } },
      additionalProperties: false,
    },
    output: {
      schema: { type: 'object', properties: { content: { type: 'array', items: {} } }, required: ['content'], additionalProperties: false },
      render(_args, value) {
        return value.content;
      },
    },
    async execute(args) {
      const book = splitBook(bookText());
      const which = args?.part;
      const text = part(book, which);
      return { content: [{ type: 'text', text: text === null ? render(toc(book, localFacts(book)), 'toc') : render(text, String(which)) }] };
    },
  };
}

/* ---------- the plugin ---------- */

export function apply(ctx) {
  ctx.effect(() => {
    const disposers = [];
    const disposeAll = () => {
      for (const d of disposers.splice(0)) {
        try {
          d?.();
        } catch {
          /* already gone */
        }
      }
    };
    try {
      disposers.push(ctx.skills.register(skillDefinition()));
      disposers.push(ctx.tools.register(toolDefinition()));
      ctx.logger?.info?.(`${TAG}: skill ${SKILL_NAME} and tool ${TOOL_NAME} registered`);
    } catch (err) {
      disposeAll();
      throw err;
    }
    return disposeAll;
  });
}
