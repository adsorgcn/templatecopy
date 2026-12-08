// "Cite any line": the address tab that slides along the gutter of a doc.
// Point at a block → the tab reads its address (2.3.1¶2). Click → the exact
// link is copied and written to the address bar. Arriving at such a link
// marks the block with registration brackets.

export function initCite() {
  const article = document.querySelector<HTMLElement>('[data-cite]');
  if (!article) return;
  const doc = article.dataset.cite ?? '';

  // Work out every block's full address from the data written at build time.
  type Block = { el: HTMLElement; address: string; id: string; heading: boolean };
  const blocks: Block[] = [];
  let section = 0;
  let sub = 0;
  for (const el of Array.from(article.children) as HTMLElement[]) {
    if (el.tagName === 'H2') {
      section = Number(el.dataset.s ?? section + 1);
      sub = 0;
      if (el.id) blocks.push({ el, address: `${doc}.${section}`, id: el.id, heading: true });
    } else if (el.tagName === 'H3') {
      sub++;
      if (el.id) blocks.push({ el, address: `${doc}.${section}.${sub}`, id: el.id, heading: true });
    } else if (el.dataset.a) {
      const [s, p] = el.dataset.a.split('¶');
      const base = s === '0' ? doc : `${doc}.${s}`;
      blocks.push({ el, address: `${base}¶${p}`, id: el.id, heading: false });
    }
  }
  if (!blocks.length) return;

  const rail = document.createElement('div');
  rail.className = 'cite-rail';
  rail.setAttribute('aria-hidden', 'true');
  const ticks = blocks.map(() => rail.appendChild(document.createElement('i')));

  const tab = document.createElement('button');
  tab.type = 'button';
  tab.className = 'cite-tab';
  tab.tabIndex = -1;
  tab.setAttribute('aria-hidden', 'true');
  article.append(rail, tab);

  const live = document.getElementById('announcer');
  let current: Block | null = null;
  let hideTimer = 0;
  let doneTimer = 0;

  const yOf = (b: Block) => {
    const cs = getComputedStyle(b.el);
    const pad = parseFloat(cs.paddingTop) || 0;
    if (b.el.tagName === 'H2') return b.el.offsetTop + pad + 2;
    if (b.el.tagName === 'H3') return b.el.offsetTop;
    if (b.el.tagName === 'FIGURE') return b.el.offsetTop + 7;
    if (b.el.tagName === 'ASIDE') return b.el.offsetTop + pad - 4;
    const lh = parseFloat(cs.lineHeight) || 27;
    return b.el.offsetTop + pad + (lh - 24) / 2;
  };

  const layout = () => {
    blocks.forEach((b, i) => {
      ticks[i].style.top = `${Math.round(yOf(b) + 12)}px`;
    });
    if (current) place(current);
    frame();
  };

  const place = (b: Block) => {
    tab.style.setProperty('--y', `${Math.round(yOf(b))}px`);
  };

  const show = (b: Block) => {
    clearTimeout(hideTimer);
    if (current !== b) {
      ticks.forEach((t, i) => t.classList.toggle('is-on', blocks[i] === b));
      current = b;
      if (!tab.classList.contains('is-done')) tab.textContent = b.address;
      place(b);
    }
    tab.classList.add('is-visible');
    tab.setAttribute('aria-label', `Copy link to ${b.address}`);
  };

  const hide = () => {
    hideTimer = window.setTimeout(() => {
      tab.classList.remove('is-visible');
      ticks.forEach((t) => t.classList.remove('is-on'));
      current = null;
    }, 450);
  };

  // Registration brackets drawn as an overlay, so scrolling tables and
  // code blocks cannot clip them.
  const bracket = document.createElement('div');
  bracket.className = 'cite-mark';
  bracket.setAttribute('aria-hidden', 'true');
  bracket.hidden = true;
  article.append(bracket);
  let cited: Block | null = null;
  const frame = () => {
    if (!cited) return;
    const pad = 10;
    Object.assign(bracket.style, {
      top: `${cited.el.offsetTop - pad}px`,
      left: `${cited.el.offsetLeft - pad}px`,
      width: `${cited.el.offsetWidth + pad * 2}px`,
      height: `${cited.el.offsetHeight + pad * 2}px`,
    });
  };
  const mark = (id: string) => {
    article.querySelectorAll('.is-cited').forEach((el) => el.classList.remove('is-cited'));
    cited = blocks.find((x) => x.id === id) ?? null;
    bracket.hidden = !cited;
    if (!cited) return;
    cited.el.classList.add('is-cited');
    frame();
  };

  article.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const target = e.target as HTMLElement;
    if (target === tab) return clearTimeout(hideTimer);
    let el: HTMLElement | null = target;
    while (el && el.parentElement !== article) el = el.parentElement;
    const b = el ? blocks.find((x) => x.el === el) : undefined;
    if (b) show(b);
  });
  article.addEventListener('pointerleave', hide);
  tab.addEventListener('pointerenter', () => clearTimeout(hideTimer));

  tab.addEventListener('click', async () => {
    if (!current) return;
    const b = current;
    const url = `${location.origin}${location.pathname}#${b.id}`;
    history.replaceState(null, '', `#${b.id}`);
    mark(b.id);
    try { await navigator.clipboard.writeText(url); } catch {}
    tab.classList.add('is-done');
    tab.textContent = `Copied ${b.address}`;
    if (live) live.textContent = `Link to ${b.address} copied`;
    clearTimeout(doneTimer);
    doneTimer = window.setTimeout(() => {
      tab.classList.remove('is-done');
      if (current) tab.textContent = current.address;
    }, 1400);
  });

  const fromHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) mark(id);
  };
  addEventListener('hashchange', fromHash);
  fromHash();

  layout();
  new ResizeObserver(layout).observe(article);
  document.fonts?.ready.then(layout);
}
