// Glaze dip: a wavy curtain of the new glaze runs down from the rim to the
// dip line across every drawing inside a glaze scope. The foot stays raw.
import { curtainPath } from '../lib/pottery';

export interface GlazeData {
  id: string;
  name: string;
  code?: string;
  color: string;
  edge: string;
  inside: string;
  note?: string;
}

const finishers = new WeakMap<HTMLElement, () => void>();
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setVars(scope: HTMLElement, prefix: 'g' | 'h', g: GlazeData) {
  scope.style.setProperty(`--${prefix}`, g.color);
  scope.style.setProperty(`--${prefix}e`, g.edge);
  scope.style.setProperty(`--${prefix}i`, g.inside);
}

function commit(scope: HTMLElement, g: GlazeData) {
  setVars(scope, 'g', g);
  scope.querySelectorAll<SVGPathElement>('[data-curtain]').forEach((p) => p.setAttribute('d', 'M0 0Z'));
  scope.removeAttribute('data-dipping');
  scope.dataset.glazeId = g.id;
}

export function dip(scope: HTMLElement, g: GlazeData, opts: { instant?: boolean; duration?: number } = {}): Promise<void> {
  finishers.get(scope)?.();
  if (scope.dataset.glazeId === g.id && !opts.instant) return Promise.resolve();
  setVars(scope, 'h', g);
  const curtains = [...scope.querySelectorAll<SVGPathElement>('[data-curtain]')];
  if (opts.instant || reduced() || curtains.length === 0) {
    commit(scope, g);
    return Promise.resolve();
  }
  const duration = opts.duration ?? 1150;
  const start = performance.now();
  scope.setAttribute('data-dipping', '');
  return new Promise((resolve) => {
    let raf = 0;
    // if frames stop (background tab, headless renderer) the colour still lands
    const guard = window.setTimeout(() => finish(), duration + 400);
    const finish = () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(guard);
      finishers.delete(scope);
      commit(scope, g);
      resolve();
    };
    finishers.set(scope, finish);
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const d = curtainPath(-40 + e * 520, t * 9, 7 * (1 - t * 0.75));
      for (const p of curtains) p.setAttribute('d', d);
      if (t < 1) raf = requestAnimationFrame(frame);
      else finish();
    };
    raf = requestAnimationFrame(frame);
  });
}

const parse = (el: Element): GlazeData | null => {
  try {
    return JSON.parse(el.getAttribute('data-glaze') || 'null');
  } catch {
    return null;
  }
};

function scopesFor(selector: string | null): HTMLElement[] {
  if (!selector) return [];
  return [...document.querySelectorAll<HTMLElement>(selector)];
}

export function initDip() {
  // test tiles (radio buttons)
  document.addEventListener('change', (ev) => {
    const input = ev.target as HTMLInputElement;
    if (!input.matches?.('[data-glaze-input]')) return;
    const g = parse(input);
    if (!g) return;
    scopesFor(input.dataset.dipTarget ?? null).forEach((s) => dip(s, g));
    const note = input.dataset.noteTarget ? document.querySelector(input.dataset.noteTarget) : null;
    if (note) {
      note.querySelector('[data-note-name]')!.textContent = g.name;
      note.querySelector('[data-note-text]')!.textContent = g.note ?? '';
    }
    input.dispatchEvent(new CustomEvent('glaze:change', { bubbles: true, detail: g }));
  });

  // glaze dots on product cards
  document.addEventListener('click', (ev) => {
    const btn = (ev.target as Element).closest?.<HTMLButtonElement>('[data-dip-swatch]');
    if (!btn || btn.disabled) return;
    const g = parse(btn);
    if (!g) return;
    scopesFor(btn.dataset.dipTarget ?? null).forEach((s) => dip(s, g));
    btn.parentElement?.querySelectorAll('[data-dip-swatch]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    const link = btn.closest('[data-card]')?.querySelector<HTMLAnchorElement>('[data-card-link]');
    if (link) {
      const first = btn.parentElement?.querySelector('[data-dip-swatch]') === btn;
      link.href = first ? link.dataset.base! : `${link.dataset.base}?glaze=${encodeURIComponent(g.id)}`;
    }
  });

  // the hero pot starts as bare bisque and is dipped once on arrival
  document.querySelectorAll<HTMLElement>('[data-autodip]').forEach((scope) => {
    const g = parse(scope);
    if (!g) return;
    const run = () => window.setTimeout(() => dip(scope, g, { duration: 1500 }), 650);
    if (document.readyState === 'complete') run();
    else window.addEventListener('load', run, { once: true });
  });
}
