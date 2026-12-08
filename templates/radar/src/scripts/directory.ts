/**
 * Directory filters on /tools/: instant search, sector / price / tag filters,
 * sorting, URL sync (?q=&cat=&price=&tag=&sort=) and talking to the scope.
 */

const root = document.querySelector<HTMLElement>('[data-directory]');
if (root) init(root);

function init(root: HTMLElement) {
  const q = root.querySelector<HTMLInputElement>('[data-search-primary]')!;
  const sort = root.querySelector<HTMLSelectElement>('[data-sort]')!;
  const list = root.querySelector<HTMLElement>('[data-results]')!;
  const rows = [...list.querySelectorAll<HTMLElement>('[data-tool]')];
  const count = root.querySelector<HTMLElement>('[data-count]')!;
  const empty = root.querySelector<HTMLElement>('[data-empty]')!;
  const clearButtons = [...root.querySelectorAll<HTMLButtonElement>('[data-clear]')];
  const scope = root.querySelector<HTMLElement>('[data-scope]');
  const rail = root.querySelector<HTMLDetailsElement>('[data-rail]');
  const tagBox = root.querySelector<HTMLDetailsElement>('[data-tags]');
  const boxes = (name: string) => [...root.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`)];
  const cats = boxes('cat');
  const bands = boxes('price');
  const tags = boxes('tag');

  // Keep the scope folded away on small screens so results come first.
  if (rail && window.matchMedia('(max-width: 63.99rem)').matches) rail.open = false;

  /* ---------- state from the URL ---------- */
  const initial = new URLSearchParams(location.search);
  const listParam = (key: string) => (initial.get(key) ?? '').split(',').filter(Boolean);
  q.value = initial.get('q') ?? '';
  for (const [inputs, key] of [
    [cats, 'cat'],
    [bands, 'price'],
    [tags, 'tag'],
  ] as const) {
    const wanted = listParam(key);
    inputs.forEach((b) => (b.checked = wanted.includes(b.value)));
  }
  if (tags.some((t) => t.checked) && tagBox) tagBox.open = true;
  const sortParam = initial.get('sort');
  if (sortParam && [...sort.options].some((o) => o.value === sortParam)) sort.value = sortParam;
  if (initial.has('focus')) q.focus();

  /* ---------- helpers ---------- */
  const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  function highlight(row: HTMLElement, term: string) {
    const a = row.querySelector<HTMLElement>('[data-name-target]');
    if (!a) return;
    a.dataset.plain ??= a.textContent ?? '';
    const plain = a.dataset.plain;
    const at = term ? plain.toLowerCase().indexOf(term) : -1;
    a.innerHTML =
      at < 0
        ? escapeHtml(plain)
        : `${escapeHtml(plain.slice(0, at))}<mark>${escapeHtml(plain.slice(at, at + term.length))}</mark>${escapeHtml(plain.slice(at + term.length))}`;
  }

  const comparators: Record<string, (a: HTMLElement, b: HTMLElement) => number> = {
    signal: (a, b) => Number(b.dataset.signal) - Number(a.dataset.signal),
    new: (a, b) => Number(b.dataset.added) - Number(a.dataset.added),
    name: (a, b) => (a.dataset.name ?? '').localeCompare(b.dataset.name ?? ''),
  };

  /* ---------- apply ---------- */
  function apply() {
    const terms = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const catOn = cats.filter((b) => b.checked);
    const bandOn = bands.filter((b) => b.checked);
    const tagOn = tags.filter((b) => b.checked).map((b) => b.value);
    const sectorSet = catOn.map((b) => b.dataset.order!);
    const bandSet = bandOn.map((b) => b.dataset.band!);

    const visible: string[] = [];
    for (const row of rows) {
      const d = row.dataset;
      const rowTags = (d.tags ?? '').split(' ');
      const ok =
        (!sectorSet.length || sectorSet.includes(d.cat!)) &&
        (!bandSet.length || bandSet.includes(d.band!)) &&
        tagOn.every((t) => rowTags.includes(t)) &&
        terms.every((t) => (d.text ?? '').includes(t));
      row.hidden = !ok;
      if (ok) visible.push(d.tool!);
      highlight(row, terms[0] ?? '');
    }

    const key = sort.value in comparators ? sort.value : 'signal';
    const pinFirst = key === 'signal';
    const ordered = [...rows].sort(
      (a, b) =>
        (pinFirst ? Number(b.dataset.sponsored ?? 0) - Number(a.dataset.sponsored ?? 0) : 0) || comparators[key]!(a, b),
    );
    list.append(...ordered);

    count.textContent = String(visible.length);
    empty.hidden = visible.length > 0;
    const active = terms.length + catOn.length + bandOn.length + tagOn.length > 0;
    clearButtons.forEach((b) => (b.hidden = !active && !b.closest('[data-empty]')));

    scope?.dispatchEvent(
      new CustomEvent('scope:filter', {
        detail: { visible, sectors: sectorSet.map(Number), bands: bandSet.map(Number) },
      }),
    );

    const next = new URLSearchParams();
    if (q.value.trim()) next.set('q', q.value.trim());
    if (catOn.length) next.set('cat', catOn.map((b) => b.value).join(','));
    if (bandOn.length) next.set('price', bandOn.map((b) => b.value).join(','));
    if (tagOn.length) next.set('tag', tagOn.join(','));
    if (key !== 'signal') next.set('sort', key);
    const qs = next.toString();
    history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
  }

  /* ---------- wiring ---------- */
  q.addEventListener('input', apply);
  q.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && q.value) {
      q.value = '';
      apply();
    }
  });
  sort.addEventListener('change', apply);
  [...cats, ...bands, ...tags].forEach((b) => b.addEventListener('change', apply));

  clearButtons.forEach((b) =>
    b.addEventListener('click', () => {
      q.value = '';
      [...cats, ...bands, ...tags].forEach((x) => (x.checked = false));
      apply();
      q.focus();
    }),
  );

  // Sector clicked on the scope → toggle that sector's checkbox.
  root.addEventListener('scope:sector', (e) => {
    const sector = String((e as CustomEvent<{ sector: number }>).detail.sector);
    const box = cats.find((b) => b.dataset.order === sector);
    if (!box) return;
    box.checked = !box.checked;
    apply();
  });

  // Hovering or focusing a price chip lights up its ring on the scope.
  bands.forEach((b) => {
    const chip = b.closest('label')!;
    const hot = (band: number | null) => scope?.dispatchEvent(new CustomEvent('scope:band', { detail: { band } }));
    chip.addEventListener('pointerenter', () => hot(Number(b.dataset.band)));
    chip.addEventListener('pointerleave', () => hot(null));
    b.addEventListener('focus', () => hot(Number(b.dataset.band)));
    b.addEventListener('blur', () => hot(null));
  });

  // The scope may finish setting up after this script; sync it when it does.
  root.addEventListener('scope:ready', apply);
  apply();
}
