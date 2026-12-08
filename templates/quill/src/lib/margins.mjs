/**
 * Markdown helpers for Quill (hast plugins for Astro's built-in Markdown engine).
 *
 *   inkFootnotes   – turns ordinary Markdown footnotes ([^1]) into margin notes:
 *                    each note is moved next to its reference so it can sit in the
 *                    right-hand margin on wide screens and fold open on phones.
 *   sectionMarks   – gives h2/h3 a stable id and a ¶ anchor (drawn with CSS).
 *   outboundLinks  – links that leave the site open in a new tab with rel=noopener.
 *   adBreaks       – drops two invisible <!--ad-break--> markers into long articles.
 *                    The article page swaps them for <AdSlot />, which prints nothing
 *                    until an ad client is configured in src/site.config.ts.
 *
 * Nothing here needs editing when you change the site's content.
 */

const isEl = (n, tag) => n && n.type === 'element' && (!tag || n.tagName === tag);

function walk(node, fn, parent = null) {
  fn(node, parent);
  if (node.children) for (const child of node.children) walk(child, fn, node);
}

const text = (value) => ({ type: 'text', value });
const el = (tagName, properties = {}, children = []) => ({ type: 'element', tagName, properties, children });

/** Footnotes → margin notes. */
export const inkFootnotes = {
  name: 'quill-ink-footnotes',
  after(root, ctx) {
    let section = null;
    const bodies = new Map();
    walk(root, (node) => {
      if (isEl(node, 'section') && node.properties && node.properties.dataFootnotes) section = node;
    });
    if (!section) return;

    walk(section, (node) => {
      if (!isEl(node, 'li') || typeof node.properties.id !== 'string') return;
      const phrasing = [];
      for (const block of node.children) {
        if (!isEl(block)) continue;
        const inner = isEl(block, 'p') ? block.children : [block];
        if (phrasing.length) phrasing.push(text(' '));
        for (const bit of inner) {
          if (isEl(bit, 'a') && bit.properties && 'dataFootnoteBackref' in bit.properties) continue;
          phrasing.push(bit);
        }
      }
      while (phrasing.length && phrasing.at(-1).type === 'text' && !phrasing.at(-1).value.trim()) phrasing.pop();
      const last = phrasing.at(-1);
      if (last && last.type === 'text') phrasing[phrasing.length - 1] = text(last.value.trimEnd());
      bodies.set(node.properties.id, phrasing);
    });

    walk(root, (node) => {
      if (!isEl(node, 'sup')) return;
      const ref = node.children.find((c) => isEl(c, 'a') && c.properties && c.properties.dataFootnoteRef);
      if (!ref) return;
      const target = String(ref.properties.href || '').replace(/^#/, '');
      const body = bodies.get(target);
      if (!body) return;
      const num = ctx.textContent(ref).trim();
      const id = `note-${num}`;
      ctx.replaceNode(node, [
        el('sup', { className: ['mn-ref'] }, [
          el('a', { href: `#${id}`, id: `ref-${num}`, dataNote: num, ariaLabel: `Margin note ${num}` }, [text(num)]),
        ]),
        el('span', { className: ['mn'], id, role: 'note', dataNote: num, dataMargin: '' }, [
          el('span', { className: ['mn__num'], ariaHidden: 'true' }, [text(num)]),
          ...body,
        ]),
      ]);
    });

    ctx.removeNode(section);
  },
};

const slugify = (value) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 64);

/** ids + ¶ anchors on h2 and h3. */
export const sectionMarks = () => {
  const seen = new Map();
  return {
    name: 'quill-section-marks',
    element: {
      filter: ['h2', 'h3'],
      visit(node, ctx) {
        let id = typeof node.properties.id === 'string' ? node.properties.id : slugify(ctx.textContent(node)) || 'section';
        const count = seen.get(id) || 0;
        seen.set(id, count + 1);
        if (count) id = `${id}-${count}`;
        ctx.setProperty(node, 'id', id);
        ctx.appendChild(node, el('a', { className: ['pilcrow'], href: `#${id}`, ariaLabel: 'Link to this section' }));
      },
    },
  };
};

/** Every link that leaves the site opens in a new tab. */
export const outboundLinks = (siteUrl = '') => ({
  name: 'quill-outbound-links',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      const href = String(node.properties.href || '');
      if (!/^https?:\/\//i.test(href)) return;
      if (siteUrl && href.startsWith(siteUrl)) return;
      ctx.setProperty(node, 'target', '_blank');
      ctx.setProperty(node, 'rel', ['noopener', 'noreferrer']);
    },
  },
});

/** Two ad markers, roughly a third and two thirds of the way down a long article. */
export const adBreaks = {
  name: 'quill-ad-breaks',
  after(root, ctx) {
    const paragraphs = root.children.filter((n) => isEl(n, 'p'));
    if (paragraphs.length < 5) return;
    const marks = [Math.floor(paragraphs.length * 0.3), Math.floor(paragraphs.length * 0.68)];
    const used = new Set();
    for (const at of marks) {
      const p = paragraphs[Math.max(1, at)];
      if (!p || used.has(p)) continue;
      used.add(p);
      ctx.insertAfter(p, { type: 'comment', value: 'ad-break' });
    }
  },
};

export const AD_BREAK = '<!--ad-break-->';
