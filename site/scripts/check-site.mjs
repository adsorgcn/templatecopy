#!/usr/bin/env node
// 成品站自检（GitHub Pages 伴生页版）：npm run build 之后运行 npm run check:site（等于 node scripts/check-site.mjs）
// 退出码 0 = 全过；1 = 有问题（逐条列出）。不依赖任何第三方包。
//
// 和模板里那份的区别：本站挂在子路径下（https://adsorgcn.github.io/templatecopy/），
// dist 里的 /index.html 上线后是 /templatecopy/index.html。所以这里：
//   1 从 src/site.config.ts 的 url 读出 base（/templatecopy）；
//   2 站内链接、图片、脚本、样式、字体、srcset、canonical、og、sitemap、robots、llms.txt 里的站内地址
//     都必须带 base，去掉 base 以后要能在 dist 里找到文件；
//   3 不带 base 的根路径（例如 /cli/）算错，因为上线后会指到 adsorgcn.github.io 根上。
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const root = resolve(process.argv[2] || '.');
const dist = join(root, 'dist');
// 本站必须有的页面（去掉 base 后的路径）
const REQUIRED_PAGES = ['/', '/cli/', '/anatomy/', '/add-a-template/', '/privacy/'];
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

// 站点网址：从 src/site.config.ts 里读 url 字段，拆成 origin 和 base
let siteUrl = '';
try {
  const cfg = readFileSync(join(root, 'src', 'site.config.ts'), 'utf8');
  const m = cfg.match(/url\s*:\s*['"`](https?:\/\/[^'"`]+)['"`]/);
  if (m) siteUrl = m[1].replace(/\/$/, '');
} catch {
  bad('src/site.config.ts', '找不到站点配置文件');
}
if (!siteUrl) {
  console.error('src/site.config.ts 里没有读到 url');
  process.exit(1);
}
const { origin } = new URL(siteUrl);
const base = new URL(siteUrl).pathname.replace(/\/+$/, ''); // '/templatecopy'，挂在根上时是 ''

/** 线上路径（带 base）→ dist 里的文件是否存在 */
function resolves(livePath) {
  let p = livePath.split('#')[0].split('?')[0];
  if (!p) return true;
  try { p = decodeURI(p); } catch {}
  if (base) {
    if (p === base) p = '/';
    else if (p.startsWith(base + '/')) p = p.slice(base.length);
    else return false;
  }
  if (fileSet.has(p)) return true;
  if (fileSet.has(p.replace(/\/$/, '') + '/index.html')) return true;
  if (fileSet.has(p.replace(/\/$/, '') + '.html')) return true;
  return false;
}

/** 把一个地址分成：external（别的网站）、ok、或错误说明 */
function checkLocal(url, pageLivePath) {
  if (/^(mailto:|tel:|javascript:|data:|#)/i.test(url)) return 'ok';
  if (url.startsWith('//')) return `协议相对地址 ${url}`;
  if (/^https?:\/\//i.test(url)) {
    if (url === siteUrl || url.startsWith(siteUrl + '/') || url.startsWith(siteUrl + '#') || url.startsWith(siteUrl + '?')) {
      const path = new URL(url).pathname;
      return resolves(path) ? 'ok' : `站内绝对地址打不开 ${url}`;
    }
    return 'external';
  }
  if (url.startsWith('/')) {
    if (base && !(url === base || url.startsWith(base + '/'))) return `站内地址没带 ${base} 前缀 ${url}`;
    return resolves(url) ? 'ok' : `站内地址打不开 ${url}`;
  }
  const abs = new URL(url, origin + pageLivePath).pathname;
  return resolves(abs) ? 'ok' : `站内相对地址打不开 ${url}`;
}

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[2] ?? m[3] ?? m[4] ?? '') : null;
};
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

let pages = 0;
let localRefs = 0;
for (const f of html) {
  const r = rel(f);
  const live = base + r.replace(/index\.html$/, ''); // 这一页上线后的路径
  const s = readFileSync(f, 'utf8');
  pages++;
  if (!/<html[^>]*\slang=["'][a-z]/i.test(s)) bad(r, '<html> 没有 lang');
  const title = s.match(/<title>([^<]*)<\/title>/i);
  if (!title || !title[1].trim()) bad(r, '缺 <title>');
  if (!/<meta[^>]+name=["']description["'][^>]+content=["'][^"']{20,}/i.test(s) &&
      !/<meta[^>]+content=["'][^"']{20,}["'][^>]+name=["']description["']/i.test(s)) bad(r, '缺 meta description（或少于 20 字符）');
  if (!/<meta[^>]+name=["']viewport["']/i.test(s)) bad(r, '缺 viewport');
  const is404 = /404/.test(r);
  if (!is404) {
    const canon = s.match(/<link[^>]+rel=["']canonical["'][^>]*>/i);
    if (!canon) bad(r, '缺 canonical');
    else {
      const href = attr(canon[0], 'href') || '';
      const want = origin + live;
      if (href !== want) bad(r, `canonical 应为 ${want}，实际 ${href}`);
    }
    if (!/<meta[^>]+property=["']og:title["']/i.test(s)) bad(r, '缺 og:title');
  }
  for (const prop of ['og:url', 'og:image', 'twitter:image']) {
    const m = s.match(new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]*>`, 'i'));
    if (!m) continue;
    const c = attr(m[0], 'content') || '';
    const res = checkLocal(c, live);
    if (res === 'external') bad(r, `${prop} 不在本站 ${c}`);
    else if (res !== 'ok') bad(r, `${prop}: ${res}`);
  }
  const h1 = (s.match(/<h1[\s>]/gi) || []).length;
  if (h1 !== 1) bad(r, `h1 数量 ${h1}（应为 1）`);

  for (const m of s.matchAll(/<a\b[^>]*>/gi)) {
    const tag = m[0];
    const href = attr(tag, 'href');
    if (href == null || href === '') { bad(r, `空 href: ${tag.slice(0, 80)}`); continue; }
    const res = checkLocal(decode(href), live);
    if (res === 'external') {
      const target = attr(tag, 'target');
      const relv = (attr(tag, 'rel') || '').toLowerCase();
      if (target !== '_blank' || !relv.includes('noopener')) bad(r, `外链没新窗口打开 ${href}`);
      continue;
    }
    if (res !== 'ok') bad(r, `链接 ${res}`);
    else localRefs++;
  }

  for (const m of s.matchAll(/<(script|link|img|source|iframe)\b[^>]*>/gi)) {
    const tag = m[0];
    const isLink = /^<link/i.test(tag);
    const relAttr = (attr(tag, 'rel') || '').toLowerCase();
    const urls = [];
    const src = attr(tag, 'src');
    if (src) urls.push(src);
    if (isLink && /stylesheet|preload|icon|modulepreload|alternate/.test(relAttr)) urls.push(attr(tag, 'href') || '');
    const srcset = attr(tag, 'srcset');
    if (srcset) for (const part of srcset.split(',')) urls.push(part.trim().split(/\s+/)[0]);
    for (const u of urls.filter(Boolean)) {
      const res = checkLocal(decode(u), live);
      if (res === 'external') bad(r, `加载了外部资源 ${u}`);
      else if (res !== 'ok') bad(r, `资源 ${res}`);
      else localRefs++;
    }
  }
  for (const m of s.matchAll(/<img\b[^>]*>/gi)) {
    // alt="" 会被 Astro 写成不带值的 alt，同样算有（装饰图）
    if (attr(m[0], 'alt') == null && !/\salt(?=[\s/>])/i.test(m[0])) bad(r, `img 缺 alt: ${m[0].slice(0, 80)}`);
  }
  // 行内样式里的 url(...)
  for (const m of s.matchAll(/url\((['"]?)([^'")]+)\1\)/gi)) {
    const u = m[2];
    if (u.startsWith('#') || u.startsWith('data:')) continue;
    const res = checkLocal(u, live);
    if (res === 'external') bad(r, `样式里引用了外部资源 ${u}`);
    else if (res !== 'ok') bad(r, `样式里的 ${res}`);
  }
  if (/lorem ipsum/i.test(s)) bad(r, '有 lorem ipsum 占位文字');
}

// 打包出来的 CSS：字体等 url(...) 也要带 base、能找到
for (const f of files.filter((x) => x.endsWith('.css'))) {
  const r = rel(f);
  const s = readFileSync(f, 'utf8');
  for (const m of s.matchAll(/url\((['"]?)([^'")]+)\1\)/gi)) {
    const u = m[2];
    if (u.startsWith('#') || u.startsWith('data:')) continue;
    const res = checkLocal(u, base + r);
    if (res === 'external') bad(r, `CSS 引用了外部资源 ${u}`);
    else if (res !== 'ok') bad(r, `CSS ${res}`);
    else localRefs++;
  }
}

// robots.txt、llms.txt、sitemap 里的本站地址都要能打开
const textChecks = [
  ['/robots.txt', /Sitemap:\s*(\S+)/g],
  ['/llms.txt', /\((https?:\/\/[^)\s]+)\)|(https?:\/\/[^\s)`'"]+)/g],
  ['/sitemap-index.xml', /<loc>([^<]+)<\/loc>/g],
];
for (const f of files.filter((x) => /\/sitemap-\d+\.xml$/.test(rel(x)))) textChecks.push([rel(f), /<loc>([^<]+)<\/loc>/g]);
let textUrls = 0;
for (const [file, re] of textChecks) {
  if (!fileSet.has(file)) continue;
  const s = readFileSync(join(dist, file.slice(1)), 'utf8');
  for (const m of s.matchAll(re)) {
    const u = (m[1] || m[2] || '').replace(/[.,;:]+$/, '');
    if (!u.startsWith(origin + '/')) continue;
    if (!u.startsWith(siteUrl + '/') && u !== siteUrl) { bad(file, `本站地址没带 ${base} ${u}`); continue; }
    textUrls++;
    if (!resolves(new URL(u).pathname)) bad(file, `地址打不开 ${u}`);
  }
}

for (const need of ['/robots.txt', '/sitemap-index.xml', '/llms.txt', '/404.html']) {
  if (!fileSet.has(need)) bad('dist', `缺 ${need}`);
}
if (![...fileSet].some((p) => /^\/favicon\.(svg|ico|png)$/.test(p))) bad('dist', '缺 favicon');
for (const need of REQUIRED_PAGES) {
  if (!resolves(base + need)) bad('dist', `缺页面 ${need}`);
}

console.log(`检查了 ${pages} 个页面，${files.length} 个文件，站点 ${siteUrl}（base ${base || '/'}）`);
console.log(`站内链接和资源 ${localRefs} 处，robots/llms/sitemap 里的本站地址 ${textUrls} 处`);
if (/(^|\.)example\.com$/i.test(new URL(siteUrl).hostname)) console.log('提醒：网址还是 example.com，全站不会被搜索引擎收录');
if (problems.length) {
  const shown = problems.slice(0, 200);
  console.log(`问题 ${problems.length} 条:\n  ` + shown.join('\n  '));
  if (problems.length > shown.length) console.log(`  ……另有 ${problems.length - shown.length} 条`);
  process.exit(1);
}
console.log('全部通过');
