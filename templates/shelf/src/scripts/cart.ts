// The cart ("your shelf"): saved in localStorage, shown in the side drawer,
// on /cart/ and on /checkout/. No server, no cookies.
import { drawPot, glazeVars, type Form } from '../lib/pottery';

export interface Line {
  key: string;
  id: string;
  title: string;
  url: string;
  price: number;
  qty: number;
  max: number;
  glaze?: string;
  glazeName?: string;
  size?: string;
  form?: Form;
  clay?: string;
  colors?: { color: string; edge: string; inside: string };
  photo?: string;
  buyUrl?: string;
}

const KEY = 'shelf.cart.v1';
const root = document.documentElement;
const locale = root.dataset.locale || 'en-US';
const currency = root.dataset.currency || 'USD';
const freeOver = Number(root.dataset.freeOver || 0);

export const money = (n: number) =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n);

export function read(): Line[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v.filter((l) => l && l.key && l.qty > 0) : [];
  } catch {
    return [];
  }
}

function write(lines: Line[], added?: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    /* storage full or blocked: the cart still works for this page view */
  }
  document.dispatchEvent(new CustomEvent('cart:change', { detail: { lines, added } }));
}

export const count = (lines = read()) => lines.reduce((n, l) => n + l.qty, 0);
export const subtotal = (lines = read()) => lines.reduce((n, l) => n + l.qty * l.price, 0);

export function add(line: Line) {
  const lines = read();
  const found = lines.find((l) => l.key === line.key);
  if (found) found.qty = Math.min(found.qty + line.qty, found.max || 99);
  else lines.push({ ...line, qty: Math.min(line.qty, line.max || 99) });
  write(lines, line.key);
}

export function setQty(key: string, qty: number) {
  const lines = read();
  const l = lines.find((x) => x.key === key);
  if (!l) return;
  l.qty = Math.max(0, Math.min(qty, l.max || 99));
  write(lines.filter((x) => x.qty > 0));
}

export const remove = (key: string) => write(read().filter((l) => l.key !== key));

let n = 0;
/** Small drawing of a line's piece, for the shelf and the line list. */
export function mini(l: Line, cls = ''): string {
  if (l.photo) return `<img src="${l.photo}" alt="" width="96" height="96" class="${cls}" loading="lazy">`;
  if (!l.form || !l.colors) return `<span class="${cls}" aria-hidden="true"></span>`;
  return drawPot({ form: l.form, uid: `m${n++}`, view: 'front', grain: false, seed: l.id, vars: glazeVars(l.colors, l.clay ?? 'buff'), className: cls }, true);
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function lineMeta(l: Line) {
  return [l.glazeName, l.size].filter(Boolean).map((s) => esc(s!)).join(' · ');
}

function stepper(l: Line) {
  return `<div class="stepper" role="group" aria-label="Quantity of ${esc(l.title)}">
    <button type="button" data-qty="${esc(l.key)}" data-step="-1" aria-label="One fewer">−</button>
    <output aria-live="polite">${l.qty}</output>
    <button type="button" data-qty="${esc(l.key)}" data-step="1" aria-label="One more" ${l.qty >= l.max ? 'disabled' : ''}>+</button>
  </div>`;
}

export function lineItem(l: Line, big = false) {
  return `<li class="line${big ? ' line-big' : ''}" data-key="${esc(l.key)}">
    <a href="${esc(l.url)}${l.glaze ? `?glaze=${encodeURIComponent(l.glaze)}` : ''}" class="line-thumb" tabindex="-1" aria-hidden="true">${mini(l, 'line-pot')}</a>
    <div class="line-body">
      <div class="line-top">
        <a href="${esc(l.url)}${l.glaze ? `?glaze=${encodeURIComponent(l.glaze)}` : ''}" class="line-title">${esc(l.title)}</a>
        <span class="line-price tnum">${money(l.price * l.qty)}</span>
      </div>
      <p class="line-meta">${lineMeta(l)}${l.qty > 1 ? ` · ${money(l.price)} each` : ''}</p>
      <div class="line-actions">${stepper(l)}<button type="button" class="line-remove" data-remove="${esc(l.key)}">Remove</button></div>
    </div>
  </li>`;
}

export function freeShipping(total: number) {
  if (!freeOver) return '';
  const left = Math.max(0, freeOver - total);
  const pct = Math.min(100, Math.round((total / freeOver) * 100));
  return `<div class="ship-meter">
    <p>${left > 0 ? `Add <strong class="tnum">${money(left)}</strong> for free shipping` : '<strong>Shipping is on us.</strong> Your order is over the free-shipping line.'}</p>
    <div class="ship-track" role="progressbar" aria-label="Progress to free shipping" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
  </div>`;
}

// ── shared listeners: quantity buttons and remove links anywhere on the page
document.addEventListener('click', (ev) => {
  const t = ev.target as Element;
  const q = t.closest?.<HTMLButtonElement>('[data-qty]');
  if (q) {
    const key = q.dataset.qty!;
    const l = read().find((x) => x.key === key);
    if (l) setQty(key, l.qty + Number(q.dataset.step));
    return;
  }
  const r = t.closest?.<HTMLButtonElement>('[data-remove]');
  if (r) remove(r.dataset.remove!);
});

// other tabs
window.addEventListener('storage', (e) => {
  if (e.key === KEY) document.dispatchEvent(new CustomEvent('cart:change', { detail: { lines: read() } }));
});

// ── header counters
function renderCounts(bump = false) {
  const c = count();
  document.querySelectorAll<HTMLElement>('[data-cart-count]').forEach((el) => {
    el.textContent = String(c);
    el.toggleAttribute('data-empty', c === 0);
    if (bump) {
      el.classList.remove('bump');
      void el.offsetWidth;
      el.classList.add('bump');
    }
  });
  document.querySelectorAll<HTMLElement>('[data-cart-label]').forEach((el) => {
    el.textContent = c === 0 ? 'Your shelf is empty' : `${c} ${c === 1 ? 'piece' : 'pieces'} on your shelf`;
  });
}

// ── drawer
const drawer = document.querySelector<HTMLDialogElement>('[data-drawer]');

function renderDrawer(added?: string) {
  if (!drawer) return;
  const lines = read();
  const shelf = drawer.querySelector<HTMLElement>('[data-shelf]')!;
  const list = drawer.querySelector<HTMLElement>('[data-lines]')!;
  const foot = drawer.querySelector<HTMLElement>('[data-drawer-foot]')!;
  const empty = drawer.querySelector<HTMLElement>('[data-drawer-empty]')!;
  const total = subtotal(lines);
  const pieces: string[] = [];
  lines.forEach((l) => {
    for (let i = 0; i < Math.min(l.qty, 3); i++) {
      pieces.push(`<span class="shelf-piece${l.key === added && i === Math.min(l.qty, 3) - 1 ? ' drop' : ''}">${mini(l, 'shelf-pot')}</span>`);
    }
  });
  shelf.innerHTML = pieces.slice(0, 9).join('');
  list.innerHTML = lines.map((l) => lineItem(l)).join('');
  empty.hidden = lines.length > 0;
  foot.hidden = lines.length === 0;
  drawer.querySelector('[data-meter]')!.innerHTML = freeShipping(total);
  drawer.querySelector('[data-subtotal]')!.textContent = money(total);
}

export function openDrawer() {
  if (!drawer) {
    window.location.href = '/cart/';
    return;
  }
  if (!drawer.open) {
    drawer.removeAttribute('data-closing');
    drawer.showModal();
  }
}

function closeDrawer() {
  if (!drawer?.open) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return drawer.close();
  drawer.setAttribute('data-closing', '');
  drawer.addEventListener(
    'animationend',
    () => {
      drawer.removeAttribute('data-closing');
      drawer.close();
    },
    { once: true },
  );
}

if (drawer) {
  drawer.addEventListener('cancel', (e) => {
    e.preventDefault();
    closeDrawer();
  });
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer || (e.target as Element).closest('[data-drawer-close]')) closeDrawer();
  });
}

document.addEventListener('click', (e) => {
  const opener = (e.target as Element).closest?.('[data-cart-open]');
  if (opener && drawer) {
    e.preventDefault();
    renderDrawer();
    openDrawer();
  }
});

// ── add-to-cart forms on product pages
interface ProductData {
  id: string;
  title: string;
  url: string;
  price: number;
  left: number;
  form?: Form;
  clay?: string;
  photo?: string;
  buyUrl?: string;
  sizes: { label: string; price: number }[];
  glazes: Record<string, { name: string; color: string; edge: string; inside: string }>;
}

document.addEventListener('submit', (e) => {
  const form = e.target as HTMLFormElement;
  if (!form.matches('[data-add-form]')) return;
  e.preventDefault();
  const p: ProductData = JSON.parse(form.dataset.product || '{}');
  const fd = new FormData(form);
  const glaze = String(fd.get('glaze') || Object.keys(p.glazes)[0] || '');
  const sizeIdx = Number(fd.get('size') ?? 0);
  const size = p.sizes[sizeIdx];
  const qty = Math.max(1, Number(fd.get('qty') || 1));
  const g = p.glazes[glaze];
  const line: Line = {
    key: [p.id, glaze, size?.label ?? ''].join('|'),
    id: p.id,
    title: p.title,
    url: p.url,
    price: size?.price ?? p.price,
    qty,
    max: Math.max(1, p.left),
    glaze,
    glazeName: g?.name,
    size: size?.label,
    form: p.form,
    clay: p.clay,
    colors: g ? { color: g.color, edge: g.edge, inside: g.inside } : undefined,
    photo: p.photo,
    buyUrl: p.buyUrl,
  };
  add(line);
  const btn = form.querySelector<HTMLButtonElement>('[data-add-btn]');
  if (btn) {
    btn.classList.add('is-added');
    window.setTimeout(() => btn.classList.remove('is-added'), 1800);
  }
  const live = document.querySelector('[data-live]');
  if (live) live.textContent = `${p.title}${g ? ` in ${g.name}` : ''} added to your shelf.`;
  openDrawer();
});

document.addEventListener('cart:change', (e) => {
  const added = (e as CustomEvent).detail?.added as string | undefined;
  renderCounts(Boolean(added));
  renderDrawer(added);
});

renderCounts();
renderDrawer();
