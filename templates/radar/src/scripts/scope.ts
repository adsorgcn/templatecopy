/**
 * Scope behaviour: the sweep, blip afterglow, the readout, keyboard
 * navigation between blips, and (in filter mode) sector clicks.
 *
 * Events (all bubble from the [data-scope] element):
 *   scope:sector  → detail { sector: number }   a sector was clicked
 *   scope:filter  ← detail { visible: string[]; sectors: number[]; bands: number[] }
 *   scope:band    ← detail { band: number | null }   highlight one price band
 */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

interface ScopeFilterDetail {
  visible: string[];
  sectors: number[];
  bands: number[];
}

function setup(root: HTMLElement) {
  if (root.dataset.ready) return;
  root.dataset.ready = '1';
  const mode = root.dataset.mode;
  if (mode === 'static') return;

  const svg = root.querySelector<SVGSVGElement>('svg')!;
  const sweep = root.querySelector<SVGGElement>('.sc-sweep');
  const lock = root.querySelector<SVGGElement>('[data-lock]');
  const blips = [...root.querySelectorAll<SVGAElement>('.blip')].sort(
    (a, b) => Number(a.dataset.brg) - Number(b.dataset.brg),
  );
  const out = {
    meta: root.querySelector<HTMLElement>('[data-r-meta]'),
    name: root.querySelector<HTMLElement>('[data-r-name]'),
    line: root.querySelector<HTMLElement>('[data-r-line]'),
    link: root.querySelector<HTMLAnchorElement>('[data-r-link]'),
    linkLabel: root.querySelector<HTMLElement>('[data-r-link-label]'),
  };

  let selected: SVGAElement | null = null;
  let lastPointer = 'mouse';

  /* ---------- readout + lock-on ---------- */

  function select(blip: SVGAElement) {
    if (selected === blip) return;
    selected?.classList.remove('is-sel');
    selected = blip;
    blip.classList.add('is-sel');
    const d = blip.dataset;
    const brg = String(Math.round(Number(d.brg))).padStart(3, '0');
    if (out.meta) out.meta.textContent = `BRG ${brg}° · RNG ${d.ring} ${d.price} · ${d.cat}${d.sponsored ? ' · Sponsored' : ''}`;
    if (out.name) out.name.textContent = d.name ?? '';
    if (out.line) out.line.textContent = d.line ?? '';
    if (out.link) {
      out.link.href = blip.getAttribute('href') ?? '/tools/';
      out.link.hidden = false;
    }
    if (out.linkLabel) out.linkLabel.textContent = `Signal ${d.signal} · Read the review`;
    if (lock) {
      lock.setAttribute('transform', blip.dataset.at ?? '');
      lock.classList.add('is-on');
    }
  }

  /* ---------- afterglow when the sweep passes ---------- */

  function flare(blip: SVGAElement, strong = true) {
    if (reduceMotion.matches || blip.classList.contains('is-out')) return;
    const core = blip.querySelector('.blip-core');
    const echo = blip.querySelector('.blip-echo');
    const base = getComputedStyle(blip).getPropertyValue('--base') || '0.6';
    if (strong && core && !blip.classList.contains('is-sel')) {
      core.animate(
        [
          { opacity: 1, transform: 'scale(1.45)' },
          { opacity: Number(base), transform: 'scale(1)' },
        ],
        { duration: 2400, easing: EASE },
      );
    }
    echo?.animate(
      [
        { opacity: 0.85, transform: 'scale(1)' },
        { opacity: 0, transform: 'scale(3.2)' },
      ],
      { duration: 950, easing: 'ease-out' },
    );
  }

  /* ---------- the sweep loop (only while visible) ---------- */

  const period = mode === 'filter' ? 12000 : 9000;
  let angle = 315;
  let last = 0;
  let raf = 0;
  let onScreen = false;

  function frame(t: number) {
    if (!last) last = t;
    const prev = angle;
    angle = (angle + ((t - last) / period) * 360) % 360;
    last = t;
    sweep?.setAttribute('transform', `rotate(${angle.toFixed(2)})`);
    for (const b of blips) {
      const brg = Number(b.dataset.brg);
      const crossed = prev <= angle ? brg > prev && brg <= angle : brg > prev || brg <= angle;
      if (crossed) flare(b);
    }
    raf = requestAnimationFrame(frame);
  }

  function run() {
    const should = onScreen && !document.hidden && !reduceMotion.matches && sweep;
    if (should && !raf) {
      last = 0;
      raf = requestAnimationFrame(frame);
    } else if (!should && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  new IntersectionObserver((entries) => {
    onScreen = entries.some((e) => e.isIntersecting);
    run();
  }).observe(svg);
  document.addEventListener('visibilitychange', run);
  reduceMotion.addEventListener('change', run);

  /* ---------- pointer, touch and keyboard ---------- */

  svg.addEventListener('pointerover', (e) => {
    const blip = (e.target as Element).closest<SVGAElement>('.blip');
    if (blip && e.pointerType === 'mouse') select(blip);
  });

  svg.addEventListener('pointerdown', (e) => {
    lastPointer = e.pointerType;
  });

  svg.addEventListener('click', (e) => {
    const target = e.target as Element;
    const blip = target.closest<SVGAElement>('.blip');
    if (blip) {
      // On touch screens the first tap reads the blip, the second opens it.
      if (lastPointer !== 'mouse' && selected !== blip) {
        e.preventDefault();
        select(blip);
        flare(blip, false);
      }
      return;
    }
    const wedge = target.closest<SVGPathElement>('.sc-wedge');
    if (wedge && mode === 'filter') {
      root.dispatchEvent(new CustomEvent('scope:sector', { bubbles: true, detail: { sector: Number(wedge.dataset.sector) } }));
    }
  });

  svg.addEventListener('focusin', (e) => {
    const blip = (e.target as Element).closest<SVGAElement>('.blip');
    if (blip) select(blip);
  });

  svg.addEventListener('keydown', (e) => {
    const current = (e.target as Element).closest<SVGAElement>('.blip');
    if (!current) return;
    const live = blips.filter((b) => !b.classList.contains('is-out'));
    if (!live.length) return;
    let i = live.indexOf(current);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') i = (i + 1) % live.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') i = (i - 1 + live.length) % live.length;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = live.length - 1;
    else return;
    e.preventDefault();
    move(live[i]!);
  });

  function move(to: SVGAElement) {
    for (const b of blips) b.setAttribute('tabindex', b === to ? '0' : '-1');
    to.focus();
  }

  /* ---------- filter mode ---------- */

  root.addEventListener('scope:filter', (e) => {
    const { visible, sectors, bands } = (e as CustomEvent<ScopeFilterDetail>).detail;
    const show = new Set(visible);
    for (const b of blips) {
      const was = b.classList.contains('is-out');
      const isOut = !show.has(b.dataset.id ?? '');
      b.classList.toggle('is-out', isOut);
      if (was && !isOut) flare(b, false);
    }
    root.querySelectorAll<SVGPathElement>('.sc-wedge').forEach((w) => {
      w.classList.toggle('is-on', sectors.includes(Number(w.dataset.sector)));
    });
    root.querySelectorAll<SVGPathElement>('.sc-band').forEach((band) => {
      band.classList.toggle('is-on', bands.includes(Number(band.dataset.band)));
    });
    // keep exactly one reachable tab stop among visible blips
    const first = blips.find((b) => !b.classList.contains('is-out'));
    const keep = blips.find((b) => b.getAttribute('tabindex') === '0' && !b.classList.contains('is-out')) ?? first;
    for (const b of blips) b.setAttribute('tabindex', b === keep ? '0' : '-1');
    if (selected?.classList.contains('is-out')) {
      selected.classList.remove('is-sel');
      selected = null;
      lock?.classList.remove('is-on');
    }
  });

  root.addEventListener('scope:band', (e) => {
    const band = (e as CustomEvent<{ band: number | null }>).detail.band;
    if (band) root.dataset.hotBand = String(band);
    else delete root.dataset.hotBand;
  });

  root.dispatchEvent(new CustomEvent('scope:ready', { bubbles: true }));
}

document.querySelectorAll<HTMLElement>('[data-scope]').forEach(setup);
