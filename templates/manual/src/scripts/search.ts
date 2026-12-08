// Ctrl+K / Cmd+K search over /search.json. No library: a small scorer that
// favours titles, then headings, then descriptions, then body text.
// Typing an address (2.3, A.4) jumps straight to that section.

interface Item {
  t: string; // title
  d: string; // description
  u: string; // url
  a: string; // address, e.g. "2.3" or "A.4" or "v2.14.0"
  k: string; // kind label
  h: [string, string, number][]; // headings: [text, slug, depth]
  x: string; // plain text
  s?: 1; // suggested when the box is empty
}

interface Hit { item: Item; score: number; url: string; sub?: string; snip: string; jump?: boolean; addr?: string }

/** "2.3", "2.3.1", "2.3.1¶2", "2.3.1p2", "A.4" → the exact place. */
function jumpTo(items: Item[], raw: string): Hit | null {
  const m = raw.replace(/^§\s*/, '').match(/^(\d+\.\d+|a\.\d+|v[\d.]+)((?:\.\d+)*)(?:\s*(?:¶|p)\s*(\d+))?$/i);
  if (!m) return null;
  const item = items.find((it) => it.a.toLowerCase() === m[1].toLowerCase());
  if (!item) return null;
  const parts = m[2].split('.').filter(Boolean).map(Number);
  let url = item.u;
  let sub: string | undefined;
  if (parts.length) {
    let h2 = 0;
    let h3 = 0;
    for (const [text, slug, depth] of item.h) {
      if (depth === 2) { h2++; h3 = 0; } else h3++;
      if (h2 === parts[0] && ((parts.length === 1 && depth === 2) || (depth === 3 && h3 === parts[1]))) {
        url = `${item.u}#${slug}`;
        sub = text;
        break;
      }
    }
  }
  if (m[3]) {
    url = `${item.u}#p-${parts[0] ?? 0}-${m[3]}`;
    sub = `${sub ? `${sub} ` : ''}¶${m[3]}`;
  }
  return { item, score: 1e6, url, sub, snip: item.d, jump: true, addr: raw.replace(/p(\d+)$/i, '¶$1') };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function highlight(text: string, terms: string[]) {
  let out = esc(text);
  for (const t of terms) {
    if (t.length < 2) continue;
    out = out.replace(new RegExp(`(${esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'), '<mark>$1</mark>');
  }
  return out;
}

function snippet(text: string, terms: string[]) {
  const lower = text.toLowerCase();
  let at = -1;
  for (const t of terms) {
    const i = lower.indexOf(t);
    if (i !== -1 && (at === -1 || i < at)) at = i;
  }
  if (at === -1) return text.slice(0, 150);
  let start = Math.max(0, at - 50);
  if (start > 0) start = text.indexOf(' ', start) + 1 || start;
  return (start > 0 ? '… ' : '') + text.slice(start, start + 170).replace(/\s+/g, ' ');
}

function rank(items: Item[], query: string): Hit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/).filter(Boolean);
  const hits: Hit[] = [];

  const jump = jumpTo(items, query.trim());
  if (jump) hits.push(jump);

  for (const item of items) {
    if (jump && item === jump.item) continue;
    const title = item.t.toLowerCase();
    const desc = item.d.toLowerCase();
    const body = item.x.toLowerCase();
    let score = 0;
    let heading: [string, string, number] | undefined;
    let headingHits = 0;
    let ok = true;
    for (const t of terms) {
      let s = 0;
      if (title.includes(t)) s += title.startsWith(t) || title.includes(` ${t}`) ? 14 : 9;
      if (item.h.some(([text]) => text.toLowerCase().includes(t))) s += 6;
      if (desc.includes(t)) s += 3;
      if (body.includes(t)) s += 1 + Math.min(3, body.split(t).length - 2);
      if (item.a.toLowerCase().startsWith(t)) s += 4;
      if (!s) { ok = false; break; }
      score += s;
    }
    if (!ok) continue;
    for (const h of item.h) {
      const n = terms.filter((t) => h[0].toLowerCase().includes(t)).length;
      if (n > headingHits) { headingHits = n; heading = h; }
    }
    const titleHit = terms.some((t) => title.includes(t));
    const useHeading = heading && !titleHit;
    hits.push({
      item,
      score,
      url: useHeading ? `${item.u}#${heading![1]}` : item.u,
      sub: useHeading ? heading![0] : undefined,
      snip: snippet(desc && terms.some((t) => desc.includes(t)) ? item.d : item.x || item.d, terms),
    });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 12);
}

export function initSearch() {
  const dialog = document.getElementById('search') as HTMLDialogElement | null;
  if (!dialog) return;
  const input = dialog.querySelector<HTMLInputElement>('#search-input')!;
  const list = dialog.querySelector<HTMLUListElement>('[data-search-results]')!;
  const status = dialog.querySelector<HTMLElement>('[data-search-status]')!;
  let items: Item[] | null = null;
  let pending: Promise<Item[]> | null = null;
  let hits: Hit[] = [];
  let active = 0;
  let opener: HTMLElement | null = null;

  const load = () =>
    (pending ??= fetch('/search.json')
      .then((r) => r.json())
      .then((data: Item[]) => (items = data))
      .catch(() => {
        pending = null;
        status.textContent = 'The search index could not be loaded.';
        return [];
      }));

  function paint() {
    const q = input.value.trim();
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!items) return;
    hits = q ? rank(items, q) : items.filter((i) => i.s).map((item) => ({ item, score: 0, url: item.u, snip: item.d }));
    active = Math.min(active, Math.max(0, hits.length - 1));
    status.textContent = q
      ? hits.length
        ? `${hits.length} result${hits.length > 1 ? 's' : ''}`
        : 'Nothing at that address. Try fewer words, or open the contents.'
      : 'Suggested';
    const span = (cls: string, html: string) => {
      const el = document.createElement('span');
      el.className = cls;
      el.innerHTML = html;
      return el;
    };
    const row = (i: number, url: string, parts: HTMLElement[], jump = false) => {
      const li = document.createElement('li');
      li.setAttribute('role', 'option');
      li.id = `sr-${i}`;
      li.setAttribute('aria-selected', String(i === active));
      const link = document.createElement('a');
      link.className = jump ? 'sr-hit sr-jump' : 'sr-hit';
      link.href = url;
      link.tabIndex = -1;
      link.append(...parts);
      li.append(link);
      return li;
    };
    const rows = hits.map((h, i) =>
      row(i, h.url, [
        span('sr-addr', esc(h.addr ?? h.item.a)),
        span('sr-title', `${h.jump ? 'Jump to ' : ''}${highlight(h.item.t, terms)}${h.sub ? ` <span class="sr-sub">› ${highlight(h.sub, terms)}</span>` : ''}`),
        span('sr-kind', esc(h.item.k)),
        span('sr-snip', highlight(h.snip, terms)),
      ], h.jump),
    );
    if (q && !hits.length) rows.push(row(0, '/docs/', [span('sr-addr', '0'), span('sr-title', 'Open the contents'), span('sr-kind', 'Docs')]));
    list.replaceChildren(...rows);
    input.setAttribute('aria-activedescendant', hits.length ? `sr-${active}` : '');
  }

  function move(delta: number) {
    if (!hits.length) return;
    active = (active + delta + hits.length) % hits.length;
    list.querySelectorAll('[aria-selected]').forEach((el) => el.setAttribute('aria-selected', 'false'));
    const row = list.querySelector<HTMLElement>(`#sr-${active}`);
    row?.setAttribute('aria-selected', 'true');
    row?.scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', `sr-${active}`);
  }

  function open() {
    if (dialog!.open) return;
    opener = document.activeElement as HTMLElement | null;
    dialog!.showModal();
    input.select();
    load().then(paint);
  }

  dialog.addEventListener('close', () => opener?.focus?.());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  input.addEventListener('input', () => { active = 0; paint(); });
  list.addEventListener('pointermove', (e) => {
    const li = (e.target as HTMLElement).closest<HTMLElement>('li[role="option"]');
    const i = li ? Number(li.id.slice(3)) : -1;
    if (i >= 0 && i !== active) move(i - active);
  });
  input.addEventListener('keydown', (e) => {
    // Esc closes at once; without this Firefox and Chromium spend the first Esc clearing the search field.
    if (e.key === 'Escape' && !e.isComposing) { e.preventDefault(); dialog.close(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      const hit = hits[active];
      if (hit) { dialog.close(); location.href = hit.url; }
      else if (input.value.trim()) location.href = '/docs/';
    }
  });

  document.querySelectorAll<HTMLElement>('[data-search-open]').forEach((b) => {
    b.addEventListener('click', open);
    b.addEventListener('pointerenter', load, { once: true });
    b.addEventListener('focus', load, { once: true });
  });

  document.addEventListener('keydown', (e) => {
    const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      dialog.open ? dialog.close() : open();
    } else if (e.key === '/' && !typing && !dialog.open) {
      e.preventDefault();
      open();
    }
  });
}
