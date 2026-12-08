// Product page: gallery views, zoom, size price, glaze ↔ URL, quantity, sticky bar.
import { dip, type GlazeData } from './dip';

const money = (n: number) =>
  new Intl.NumberFormat(document.documentElement.dataset.locale || 'en-US', {
    style: 'currency',
    currency: document.documentElement.dataset.currency || 'USD',
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
  }).format(n);

const form = document.querySelector<HTMLFormElement>('[data-add-form]');
const scope = document.querySelector<HTMLElement>('[data-gallery-scope]');

// ── views
const gallery = document.querySelector<HTMLElement>('[data-gallery]');
const panels = [...(gallery?.querySelectorAll<HTMLElement>('[data-panel]') ?? [])];
const thumbs = [...(gallery?.querySelectorAll<HTMLButtonElement>('[data-thumb]') ?? [])];
let current = 0;

function show(i: number) {
  if (!panels.length) return;
  current = (i + panels.length) % panels.length;
  panels.forEach((p, n) => (p.hidden = n !== current));
  thumbs.forEach((t, n) => t.setAttribute('aria-pressed', String(n === current)));
  const label = gallery?.querySelector('[data-view-label]');
  if (label) label.textContent = thumbs[current]?.dataset.name ?? '';
}
thumbs.forEach((t, i) => t.addEventListener('click', () => show(i)));

// ── zoom
const zoom = document.querySelector<HTMLDialogElement>('[data-zoom]');
const zoomStage = zoom?.querySelector<HTMLButtonElement>('[data-zoom-stage]');
let zoomed = false;

function fillZoom() {
  if (!zoom || !zoomStage || !panels[current]) return;
  const html = panels[current].innerHTML.replace(/(id="|url\(#|href="#)([^")]+)/g, (_m, p: string, id: string) => `${p}${id}-z`);
  zoomStage.innerHTML = html;
  zoomStage.setAttribute('style', scope?.getAttribute('style') ?? '');
  zoomStage.querySelectorAll('[role="img"]').forEach((el) => el.setAttribute('aria-hidden', 'true'));
  const label = zoom.querySelector('[data-zoom-label]');
  if (label) label.textContent = thumbs[current]?.dataset.name ?? '';
  setZoom(false);
}

function setZoom(on: boolean) {
  zoomed = on;
  zoomStage?.toggleAttribute('data-zoomed', on);
  zoomStage?.setAttribute('aria-label', on ? 'Zoom out' : 'Zoom in');
}

document.querySelectorAll('[data-zoom-open]').forEach((b) =>
  b.addEventListener('click', () => {
    if (!zoom) return;
    fillZoom();
    zoom.showModal();
  }),
);
zoom?.querySelector('[data-zoom-close]')?.addEventListener('click', () => zoom.close());
zoom?.querySelector('[data-zoom-prev]')?.addEventListener('click', () => {
  show(current - 1);
  fillZoom();
});
zoom?.querySelector('[data-zoom-next]')?.addEventListener('click', () => {
  show(current + 1);
  fillZoom();
});
zoom?.addEventListener('click', (e) => {
  if (e.target === zoom) zoom.close();
});
zoom?.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    show(current + 1);
    fillZoom();
  } else if (e.key === 'ArrowLeft') {
    show(current - 1);
    fillZoom();
  }
});
zoomStage?.addEventListener('click', (e) => {
  setZoom(!zoomed);
  pan(e);
});
function pan(e: PointerEvent | MouseEvent) {
  if (!zoomStage) return;
  const r = zoomStage.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * 100;
  const y = ((e.clientY - r.top) / r.height) * 100;
  zoomStage.style.setProperty('--zx', `${Math.max(0, Math.min(100, x))}%`);
  zoomStage.style.setProperty('--zy', `${Math.max(0, Math.min(100, y))}%`);
}
zoomStage?.addEventListener('pointermove', (e) => zoomed && pan(e));

// ── price follows the size
const priceEl = document.querySelector<HTMLElement>('[data-price]');
const stickyPrice = document.querySelector<HTMLElement>('[data-sticky-price]');
form?.addEventListener('change', (e) => {
  const t = e.target as HTMLInputElement;
  if (t.name === 'size' && t.dataset.price) {
    const p = money(Number(t.dataset.price));
    if (priceEl) priceEl.textContent = p;
    if (stickyPrice) stickyPrice.textContent = p;
  }
});

// ── glaze ↔ kiln card ↔ URL
function applyGlaze(g: GlazeData) {
  document.querySelectorAll('[data-kiln-glaze]').forEach((el) => (el.textContent = g.name));
  document.querySelectorAll('[data-kiln-code]').forEach((el) => (el.textContent = g.code ? `(${g.code})` : ''));
  document.querySelectorAll('[data-sticky-glaze]').forEach((el) => (el.textContent = g.name));
  const url = new URL(window.location.href);
  url.searchParams.set('glaze', g.id);
  history.replaceState(null, '', url);
  // photos tagged with this glaze jump to the front
  const photo = panels.findIndex((p) => p.dataset.glaze === g.id);
  if (photo >= 0) show(photo);
}
document.addEventListener('glaze:change', (e) => applyGlaze((e as CustomEvent<GlazeData>).detail));

const wanted = new URL(window.location.href).searchParams.get('glaze');
if (wanted && form) {
  const input = form.querySelector<HTMLInputElement>(`input[name="glaze"][value="${CSS.escape(wanted)}"]`);
  if (input && !input.checked) {
    input.checked = true;
    const g: GlazeData = JSON.parse(input.dataset.glaze || '{}');
    if (scope) dip(scope, g, { instant: true });
    const note = document.querySelector('[data-glaze-note]');
    if (note) {
      note.querySelector('[data-note-name]')!.textContent = g.name;
      note.querySelector('[data-note-text]')!.textContent = g.note ?? '';
    }
    applyGlaze(g);
  }
}

// ── quantity stepper
document.querySelectorAll<HTMLElement>('[data-qty-field]').forEach((wrap) => {
  const input = wrap.querySelector<HTMLInputElement>('input')!;
  wrap.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) =>
    b.addEventListener('click', () => {
      const max = Number(input.max || 99);
      input.value = String(Math.max(1, Math.min(max, Number(input.value || 1) + Number(b.dataset.step))));
    }),
  );
});

// ── sticky add-to-cart bar on small screens once the main button scrolls away
const sticky = document.querySelector<HTMLElement>('[data-sticky-buy]');
const mainBtn = document.querySelector<HTMLElement>('[data-add-btn]');
if (sticky && mainBtn && 'IntersectionObserver' in window) {
  new IntersectionObserver(
    ([entry]) => {
      const past = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      sticky.toggleAttribute('data-show', past);
    },
    { threshold: 0 },
  ).observe(mainBtn);
}
