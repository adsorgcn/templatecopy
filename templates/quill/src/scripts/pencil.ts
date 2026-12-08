/**
 * The reader's pencil — select a passage in an essay to underline it in
 * vermilion and, if you like, write a note in the margin beside it.
 * Marks are saved in this browser and collected on /commonplace/.
 */
import { readBook, writeBook, countMarks, type PencilMark } from './pencil-store';

const body = document.querySelector<HTMLElement>('[data-essay-body]');

if (body) {
  const slug = body.dataset.slug ?? location.pathname;
  const title = body.dataset.title ?? document.title;
  const url = location.pathname;
  const SKIP = '[data-margin], .mn-ref';

  const blocks = Array.from(body.querySelectorAll<HTMLElement>('p, li')).filter(
    (el) => !el.closest('[data-margin]') && !el.querySelector('p, li'),
  );

  /* ── text offsets inside a block (margin notes don't count) ─────────────── */
  const textNodes = (block: HTMLElement) => {
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => (node.parentElement?.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    const list: Text[] = [];
    while (walker.nextNode()) list.push(walker.currentNode as Text);
    return list;
  };
  const blockText = (block: HTMLElement) => textNodes(block).map((n) => n.data).join('');

  const offsetOf = (block: HTMLElement, container: Node, offset: number) => {
    const point = document.createRange();
    point.setStart(container, offset);
    let total = 0;
    for (const node of textNodes(block)) {
      if (node === container) return total + offset;
      if (point.comparePoint(node, 0) >= 0) return total;
      total += node.data.length;
    }
    return total;
  };

  const wrap = (block: HTMLElement, mark: PencilMark, fresh = false) => {
    const pieces: { node: Text; from: number; to: number }[] = [];
    let pos = 0;
    for (const node of textNodes(block)) {
      const start = pos;
      const end = pos + node.data.length;
      pos = end;
      if (end <= mark.s || start >= mark.e) continue;
      pieces.push({ node, from: Math.max(0, mark.s - start), to: Math.min(node.data.length, mark.e - start) });
    }
    let last: HTMLElement | null = null;
    for (const piece of pieces) {
      let node = piece.node;
      if (piece.to < node.data.length) node.splitText(piece.to);
      if (piece.from > 0) node = node.splitText(piece.from);
      if (!node.data.trim()) continue;
      const el = document.createElement('mark');
      el.className = 'pencil';
      if (mark.n) el.classList.add('has-note');
      if (fresh) el.classList.add('is-new');
      el.dataset.mark = mark.id;
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', mark.n ? `Your underline, with a note: ${mark.n}` : 'Your underline');
      node.parentNode?.insertBefore(el, node);
      el.appendChild(node);
      last = el;
    }
    if (last && mark.n) {
      const note = document.createElement('span');
      note.className = 'pn';
      note.dataset.margin = '';
      note.dataset.mark = mark.id;
      note.textContent = mark.n;
      last.after(note);
    }
    if (last && pieces[0]) {
      const first = block.querySelector<HTMLElement>(`mark[data-mark="${mark.id}"]`);
      if (first) first.id = `m-${mark.id}`;
    }
    return Boolean(last);
  };

  const unwrap = (id: string) => {
    body.querySelectorAll(`.pn[data-mark="${id}"]`).forEach((n) => n.remove());
    const parents = new Set<Node>();
    body.querySelectorAll<HTMLElement>(`mark[data-mark="${id}"]`).forEach((el) => {
      const parent = el.parentNode;
      if (!parent) return;
      while (el.firstChild) parent.insertBefore(el.firstChild, el);
      el.remove();
      parents.add(parent);
    });
    parents.forEach((p) => p.normalize());
  };

  /* ── storage ───────────────────────────────────────────────────────────── */
  let marks: PencilMark[] = readBook()[slug]?.marks ?? [];
  const save = () => {
    const book = readBook();
    if (marks.length) book[slug] = { title, url, marks };
    else delete book[slug];
    writeBook(book);
    document.dispatchEvent(new CustomEvent('pencil:change', { detail: { here: marks.length, total: countMarks(book) } }));
  };

  // Re-draw saved marks; if an essay was edited, find the quote again.
  for (const mark of marks) {
    const block = blocks[mark.b];
    if (!block) continue;
    const text = blockText(block);
    if (text.slice(mark.s, mark.e) !== mark.q) {
      const at = text.indexOf(mark.q);
      if (at < 0) continue;
      mark.s = at;
      mark.e = at + mark.q.length;
    }
    wrap(block, mark);
  }
  // Announce the count once every other script on the page is listening.
  window.setTimeout(() => {
    document.dispatchEvent(new CustomEvent('pencil:change', { detail: { here: marks.length, total: countMarks(readBook()) } }));
  }, 0);

  /* ── the floating toolbar ──────────────────────────────────────────────── */
  const bar = document.createElement('div');
  bar.className = 'pencil-bar';
  bar.setAttribute('role', 'toolbar');
  bar.setAttribute('aria-label', 'Pencil');
  bar.hidden = true;
  document.body.append(bar);

  const live = document.createElement('p');
  live.className = 'pencil-toast';
  live.setAttribute('role', 'status');
  live.setAttribute('aria-live', 'polite');
  document.body.append(live);
  let toastTimer = 0;
  const toast = (msg: string) => {
    live.textContent = msg;
    live.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => live.classList.remove('is-on'), 2600);
  };

  let pending: { block: HTMLElement; b: number; s: number; e: number; q: string } | null = null;
  let activeId: string | null = null;

  const place = (rect: DOMRect) => {
    bar.hidden = false;
    const width = bar.offsetWidth;
    const left = Math.min(Math.max(12, rect.left + rect.width / 2 - width / 2), window.innerWidth - width - 12);
    bar.style.left = `${left + window.scrollX}px`;
    bar.style.top = `${rect.bottom + window.scrollY + 12}px`;
  };

  const hide = () => {
    bar.hidden = true;
    bar.replaceChildren();
    pending = null;
    body.querySelectorAll('.is-lit').forEach((el) => el.classList.remove('is-lit'));
    activeId = null;
  };

  const button = (label: string, action: () => void, primary = false) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = label;
    if (primary) el.className = 'is-primary';
    el.addEventListener('click', action);
    return el;
  };

  const commit = (note?: string) => {
    if (!pending) return;
    const mark: PencilMark = {
      id: Math.random().toString(36).slice(2, 9),
      b: pending.b,
      s: pending.s,
      e: pending.e,
      q: pending.q,
      t: Date.now(),
      ...(note ? { n: note } : {}),
    };
    window.getSelection()?.removeAllRanges();
    if (wrap(pending.block, mark, true)) {
      marks.push(mark);
      save();
      toast(note ? 'Underlined, with your note in the margin.' : 'Underlined. It is in your commonplace book.');
    }
    hide();
  };

  const noteEditor = (initial: string, onSave: (text: string) => void, anchor: DOMRect) => {
    bar.replaceChildren();
    bar.classList.add('is-writing');
    const field = document.createElement('textarea');
    field.rows = 3;
    field.maxLength = 400;
    field.value = initial;
    field.placeholder = 'Write in the margin…';
    field.setAttribute('aria-label', 'Your note');
    const row = document.createElement('div');
    row.className = 'pencil-bar__row';
    const done = () => {
      const text = field.value.trim();
      bar.classList.remove('is-writing');
      onSave(text);
    };
    row.append(
      button('Cancel', () => {
        bar.classList.remove('is-writing');
        hide();
      }),
      button('Save note', done, true),
    );
    field.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) done();
    });
    bar.append(field, row);
    place(anchor);
    field.focus();
  };

  const offerNew = () => {
    if (!pending) return;
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    const rect = selection.getRangeAt(0).getBoundingClientRect();
    bar.replaceChildren(
      button('Underline', () => commit(), true),
      button('Underline + note', () => noteEditor('', (text) => commit(text || undefined), rect)),
    );
    place(rect);
  };

  const offerExisting = (id: string) => {
    const mark = marks.find((m) => m.id === id);
    const first = body.querySelector<HTMLElement>(`mark[data-mark="${id}"]`);
    if (!mark || !first) return;
    hide();
    activeId = id;
    body.querySelectorAll(`[data-mark="${id}"]`).forEach((el) => el.classList.add('is-lit'));
    const rect = first.getBoundingClientRect();
    const items: HTMLElement[] = [];
    if (mark.n) {
      const note = document.createElement('p');
      note.className = 'pencil-bar__note';
      note.textContent = mark.n;
      items.push(note);
    }
    items.push(
      button(mark.n ? 'Edit note' : 'Add a note', () =>
        noteEditor(mark.n ?? '', (text) => {
          unwrap(id);
          if (text) mark.n = text;
          else delete mark.n;
          const block = blocks[mark.b];
          if (block) wrap(block, mark);
          save();
          hide();
          toast(text ? 'Note saved in the margin.' : 'Note removed.');
        }, rect),
      ),
      button('Erase', () => {
        unwrap(id);
        marks = marks.filter((m) => m.id !== id);
        save();
        hide();
        toast('Erased.');
      }),
    );
    bar.replaceChildren(...items);
    place(rect);
    activeId = id;
  };

  /* ── reading the selection ─────────────────────────────────────────────── */
  const readSelection = () => {
    if (bar.classList.contains('is-writing')) return;
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
      if (!activeId) hide();
      return;
    }
    const range = selection.getRangeAt(0);
    const startEl = range.startContainer.nodeType === 1 ? (range.startContainer as Element) : range.startContainer.parentElement;
    const block = startEl?.closest<HTMLElement>('p, li');
    const b = block ? blocks.indexOf(block) : -1;
    if (!block || b < 0 || startEl?.closest(SKIP)) return hide();
    const text = blockText(block);
    let s = offsetOf(block, range.startContainer, range.startOffset);
    let e = block.contains(range.endContainer) ? offsetOf(block, range.endContainer, range.endOffset) : text.length;
    // Snap to whole words and drop surrounding spaces, the way a pencil would.
    const word = /[\p{L}\p{N}'’-]/u;
    while (s > 0 && word.test(text[s - 1]) && word.test(text[s])) s--;
    while (e < text.length && word.test(text[e]) && word.test(text[e - 1])) e++;
    while (s < e && /\s/.test(text[s])) s++;
    while (e > s && /\s/.test(text[e - 1])) e--;
    const q = text.slice(s, e);
    if (q.trim().length < 2) return hide();
    if (marks.some((m) => m.b === b && m.s < e && s < m.e)) {
      toast('That passage is already underlined.');
      return;
    }
    activeId = null;
    pending = { block, b, s, e, q };
    offerNew();
  };

  let pointerDown = false;
  let timer = 0;
  body.addEventListener('pointerdown', () => (pointerDown = true));
  document.addEventListener('pointerup', () => {
    if (!pointerDown) return;
    pointerDown = false;
    window.setTimeout(readSelection, 10);
  });
  document.addEventListener('selectionchange', () => {
    if (pointerDown) return;
    clearTimeout(timer);
    timer = window.setTimeout(readSelection, 380);
  });

  body.addEventListener('click', (event) => {
    const target = (event.target as HTMLElement).closest<HTMLElement>('mark.pencil');
    if (target && window.getSelection()?.isCollapsed) offerExisting(target.dataset.mark ?? '');
  });
  body.addEventListener('keydown', (event) => {
    const target = (event.target as HTMLElement).closest<HTMLElement>('mark.pencil');
    if (target && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      offerExisting(target.dataset.mark ?? '');
      bar.querySelector('button')?.focus();
    }
  });
  document.addEventListener('pointerdown', (event) => {
    const t = event.target as HTMLElement;
    if (!bar.hidden && !bar.contains(t) && !t.closest('mark.pencil') && !bar.classList.contains('is-writing')) hide();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !bar.hidden) {
      bar.classList.remove('is-writing');
      const back = activeId ? body.querySelector<HTMLElement>(`mark[data-mark="${activeId}"]`) : null;
      hide();
      back?.focus();
    }
  });

  // Arriving from the commonplace book: scroll to the passage and light it up.
  const hash = location.hash.match(/^#m-(.+)$/);
  if (hash) {
    const target = document.getElementById(`m-${hash[1]}`);
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ block: 'center' });
        body.querySelectorAll(`[data-mark="${hash[1]}"]`).forEach((el) => el.classList.add('is-lit'));
        window.setTimeout(() => body.querySelectorAll('.is-lit').forEach((el) => el.classList.remove('is-lit')), 2400);
      });
    }
  }
}
