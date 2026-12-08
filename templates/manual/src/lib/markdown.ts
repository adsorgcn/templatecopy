// Markdown add-ons for the Sätteri pipeline (Astro's default Markdown processor).
// You normally never touch this file. It gives every .md page:
//   • GitHub-style callouts:  > [!NOTE]  > [!TIP]  > [!WARNING]
//   • a precise address on every block (the "cite any line" feature)
//   • a header with language name and a copy button on every code block
//   • {{name}} {{email}} {{company}} {{url}} placeholders filled from site.config.ts
//   • new-tab + noopener on links that leave the site
import { site } from '../site.config';

type Node = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: Node[] };
type Ctx = {
  setProperty(node: Node, key: string, value: unknown): void;
  replaceNode(node: Node, next: Node | Node[]): void;
  textContent(node: Node): string;
};

const el = (tagName: string, properties: Record<string, unknown>, children: Node[] = []): Node => ({
  type: 'element',
  tagName,
  properties,
  children,
});
const text = (value: string): Node => ({ type: 'text', value });

const KINDS: Record<string, string> = { NOTE: 'Note', TIP: 'Tip', WARNING: 'Warning', CAUTION: 'Warning', IMPORTANT: 'Note' };

/** > [!NOTE] … becomes <aside class="callout" data-kind="note"> */
const callouts = {
  name: 'manual-callouts',
  element: {
    filter: ['blockquote'],
    visit(node: Node) {
      const kids = (node.children ?? []).filter((c) => c.type === 'element');
      const first = kids[0];
      const lead = first?.tagName === 'p' ? first.children?.[0] : undefined;
      const match = lead?.type === 'text' ? lead.value?.match(/^\[!(NOTE|TIP|WARNING|CAUTION|IMPORTANT)\][ \t]*\n?/) : null;
      if (!first || !lead || !match) return;
      const key = match[1];
      const kind = key === 'TIP' ? 'tip' : key === 'WARNING' || key === 'CAUTION' ? 'warning' : 'note';
      const rest = (lead.value ?? '').slice(match[0].length);
      const firstKids = [...(rest ? [text(rest)] : []), ...(first.children ?? []).slice(1)];
      const body = (node.children ?? []).flatMap((c) => {
        if (c !== first) return [c];
        return firstKids.length ? [{ ...first, children: firstKids }] : [];
      });
      return el('aside', { className: ['callout'], dataKind: kind }, [
        el('p', { className: ['callout-label'] }, [text(KINDS[key])]),
        ...body,
      ]);
    },
  },
};

/** Fill {{tokens}} from the site config (used by the legal pages). */
const TOKENS: Record<string, string> = {
  name: site.name,
  email: site.email,
  company: site.company,
  url: site.url,
};
const fill = (s: string) => s.replace(/\{\{\s*(\w+)\s*\}\}|%7B%7B(\w+)%7D%7D/g, (all, a, b) => TOKENS[a ?? b] ?? all);

const tokens = {
  name: 'manual-tokens',
  text(node: Node) {
    if (node.value && node.value.includes('{{')) return { ...node, value: fill(node.value) };
  },
  element: {
    filter: ['a'],
    visit(node: Node, ctx: Ctx) {
      const href = String(node.properties?.href ?? '');
      if (/\{\{|%7B%7B/.test(href)) ctx.setProperty(node, 'href', fill(href));
      const out = fill(href);
      const own = out.startsWith(site.url);
      if (/^https?:\/\//.test(out) && !own) {
        ctx.setProperty(node, 'target', '_blank');
        ctx.setProperty(node, 'rel', 'noopener noreferrer');
      }
    },
  },
};

/**
 * Give each top-level block an address. Inside a doc at 2.3:
 *   the 2nd paragraph after the 1st h2  →  id="p-1-2"  data-a="1¶2"
 * The page prefixes the doc number, so the reader sees 2.3.1¶2.
 */
const BLOCKS = new Set(['p', 'ul', 'ol', 'pre', 'div', 'aside', 'blockquote', 'figure', 'dl']);
const addresses = {
  name: 'manual-addresses',
  after(root: Node, ctx: Ctx) {
    let section = 0;
    let para = 0;
    for (const child of root.children ?? []) {
      if (child.type !== 'element') continue;
      const tag = child.tagName ?? '';
      if (tag === 'h2') {
        section++;
        para = 0;
        ctx.setProperty(child, 'dataS', String(section));
        continue;
      }
      if (!BLOCKS.has(tag)) continue;
      para++;
      ctx.setProperty(child, 'id', `p-${section}-${para}`);
      ctx.setProperty(child, 'dataA', `${section}¶${para}`);
    }
  },
};

/** Wrap highlighted code in a figure with a language label and copy button. */
const LANGS: Record<string, string> = {
  sh: 'Shell', bash: 'Shell', shell: 'Shell', js: 'JavaScript', javascript: 'JavaScript', ts: 'TypeScript',
  typescript: 'TypeScript', json: 'JSON', py: 'Python', python: 'Python', http: 'HTTP', txt: 'Text',
  text: 'Text', plaintext: 'Text', yaml: 'YAML', ini: 'INI', go: 'Go', ruby: 'Ruby', php: 'PHP', html: 'HTML', css: 'CSS',
};
const codeFrames = {
  name: 'manual-code-frames',
  element: {
    filter: ['pre'],
    visit(node: Node) {
      const lang = String(node.properties?.dataLanguage ?? 'text');
      const label = LANGS[lang] ?? lang.toUpperCase();
      return el('figure', { className: ['code'] }, [
        el('figcaption', { className: ['code-bar'] }, [
          el('span', { className: ['code-lang'] }, [text(label)]),
          el('button', { type: 'button', className: ['code-copy'], dataCopy: '' }, [text('Copy')]),
        ]),
        node,
      ]);
    },
  },
};

/** Let wide tables scroll sideways on small screens. */
const tables = {
  name: 'manual-tables',
  element: {
    filter: ['table'],
    visit(node: Node) {
      return el('div', { className: ['table-scroll'], tabIndex: 0, role: 'region', ariaLabel: 'Table' }, [node]);
    },
  },
};

export const hastPlugins = [callouts, tokens, codeFrames, tables, addresses];
