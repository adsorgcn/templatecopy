#!/usr/bin/env node
// 成品站自检：npm run build 之后运行 npm run check:site（等于 node scripts/check-site.mjs）
// 退出码 0 = 全过；1 = 有问题（逐条列出）。不依赖任何第三方包。
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const root = resolve(process.argv[2] || '.');
const dist = join(root, 'dist');
// 填了广告 ID 以后，模板自己加载的谷歌广告脚本，放行
const ADS = /^https:\/\/pagead2\.googlesyndication\.com\//i;
const problems = [];
const bad = (file, msg) => problems.push(`${file}: ${msg}`);

if (!existsSync(dist)) {
  console.error(`没有 ${dist}，先 npm run build`);
  process.exit(1);
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const files = walk(dist);
const rel = (p) => '/' + relative(dist, p).split(sep).join('/');
const fileSet = new Set(files.map(rel));
const html = files.filter((f) => f.endsWith('.html'));

// 站点网址：从 src/site.config.ts 里读 url 字段
let siteUrl = '';
try {
  const cfg = readFileSync(join(root, 'src', 'site.config.ts'), 'utf8');
  const m = cfg.match(/url\s*:\s*['"`](https?:\/\/[^'"`]+)['"`]/);
  if (m) siteUrl = m[1].replace(/\/$/, '');
} catch {
  bad('src/site.config.ts', '找不到站点配置文件');
}

function resolves(href) {
  let p = href.split('#')[0].split('?')[0];
  if (!p) return true;
  try { p = decodeURI(p); } catch {}
  if (fileSet.has(p)) return true;
  if (fileSet.has(p.replace(/\/$/, '') + '/index.html')) return true;
  if (fileSet.has(p.replace(/\/$/, '') + '.html')) return true;
  return false;
}

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[2] ?? m[3] ?? m[4] ?? '') : null;
};

let pages = 0;
for (const f of html) {
  const r = rel(f);
  const s = readFileSync(f, 'utf8');
  pages++;
  if (!/<html[^>]*\slang=["'][a-z]/i.test(s)) bad(r, '<html> 没有 lang');
  const title = s.match(/<title>([^<]*)<\/title>/i);
  if (!title || !title[1].trim()) bad(r, '缺 <title>');
  if (!/<meta[^>]+name=["']description["'][^>]+content=["'][^"']{20,}/i.test(s) &&
      !/<meta[^>]+content=["'][^"']{20,}["'][^>]+name=["']description["']/i.test(s)) bad(r, '缺 meta description（或少于 20 字符）');
  if (!/<meta[^>]+name=["']viewport["']/i.test(s)) bad(r, '缺 viewport');
  const is404 = /404/.test(r);
  if (!is404 && !/<link[^>]+rel=["']canonical["']/i.test(s)) bad(r, '缺 canonical');
  if (!is404 && !/<meta[^>]+property=["']og:title["']/i.test(s)) bad(r, '缺 og:title');
  const h1 = (s.match(/<h1[\s>]/gi) || []).length;
  if (h1 !== 1) bad(r, `h1 数量 ${h1}（应为 1）`);

  for (const m of s.matchAll(/<a\b[^>]*>/gi)) {
    const tag = m[0];
    const href = attr(tag, 'href');
    if (href == null || href === '') { bad(r, `空 href: ${tag.slice(0, 80)}`); continue; }
    if (/^(mailto:|tel:|#|javascript:)/i.test(href)) continue;
    if (/^https?:\/\//i.test(href)) {
      if (siteUrl && href.startsWith(siteUrl)) {
        const path = href.slice(siteUrl.length) || '/';
        if (!resolves(path)) bad(r, `站内绝对链接打不开 ${href}`);
        continue;
      }
      const target = attr(tag, 'target');
      const relv = (attr(tag, 'rel') || '').toLowerCase();
      if (target !== '_blank' || !relv.includes('noopener')) bad(r, `外链没新窗口打开 ${href}`);
      continue;
    }
    if (href.startsWith('//')) { bad(r, `协议相对外链 ${href}`); continue; }
    const abs = href.startsWith('/') ? href : new URL(href, 'http://x' + r).pathname;
    if (!resolves(abs)) bad(r, `站内链接打不开 ${href}`);
  }

  for (const m of s.matchAll(/<(script|link|img|source|iframe)\b[^>]*>/gi)) {
    const tag = m[0];
    const src = attr(tag, 'src') ?? (/^<link/i.test(tag) && /stylesheet|preload|icon/i.test(attr(tag, 'rel') || '') ? attr(tag, 'href') : null);
    if (src && /^(https?:)?\/\//i.test(src) && !(siteUrl && src.startsWith(siteUrl)) && !ADS.test(src)) bad(r, `加载了外部资源 ${src}`);
  }
  for (const m of s.matchAll(/<img\b[^>]*>/gi)) {
    if (attr(m[0], 'alt') == null) bad(r, `img 缺 alt: ${m[0].slice(0, 80)}`);
  }
  if (/lorem ipsum/i.test(s)) bad(r, '有 lorem ipsum 占位文字');
}

for (const need of ['/robots.txt', '/sitemap-index.xml', '/llms.txt', '/404.html']) {
  if (!fileSet.has(need)) bad('dist', `缺 ${need}`);
}
if (![...fileSet].some((p) => /^\/favicon\.(svg|ico|png)$/.test(p))) bad('dist', '缺 favicon');
for (const need of ['/about', '/contact', '/privacy', '/terms']) {
  if (!resolves(need + '/')) bad('dist', `缺页面 ${need}/`);
}

console.log(`检查了 ${pages} 个页面，${files.length} 个文件${siteUrl ? `，站点 ${siteUrl}` : ''}`);
if (siteUrl === 'https://example.com') console.log('提醒：网址还是 https://example.com，全站不会被搜索引擎收录；上线前在 src/site.config.ts 改成正式域名');
if (problems.length) {
  const shown = problems.slice(0, 200);
  console.log(`问题 ${problems.length} 条:\n  ` + shown.join('\n  '));
  if (problems.length > shown.length) console.log(`  ……另有 ${problems.length - shown.length} 条`);
  process.exit(1);
}
console.log('全部通过');
