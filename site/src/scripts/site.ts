/**
 * The site's only script.
 * 1. The top sheet: a site name typed once and a template picked once come through
 *    on every command, like carbon. Kept in session storage, so the other pages of
 *    this copy show the same commands until the tab is closed.
 * 2. Copy buttons.
 * 3. The "On this page" index marks the section in view.
 * Everything works without it: commands show the defaults and stay selectable.
 */

const DEFAULT_NAME = 'my-site';
const KEY_NAME = 'templatecopy:name';
const KEY_SLUG = 'templatecopy:slug';
const still = matchMedia('(prefers-reduced-motion: reduce)');
const status = document.querySelector<HTMLElement>('[data-status]');

const say = (msg: string) => {
  if (!status) return;
  status.textContent = '';
  requestAnimationFrame(() => (status.textContent = msg));
};

const store = {
  get: (k: string) => {
    try {
      return sessionStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      sessionStorage.setItem(k, v);
    } catch {}
  },
};

const press = (el: Element) => {
  el.classList.remove('is-pressed');
  void (el as HTMLElement).offsetWidth;
  el.classList.add('is-pressed');
};

type Key = 'name' | 'slug' | 'title' | 'kind' | 'files' | 'demo';
const bind = (key: Key, value: string, animate = true) => {
  document.querySelectorAll(`[data-bind="${key}"]`).forEach((el) => {
    if (el.textContent === value) return;
    el.textContent = value;
    if (animate && !still.matches) press(el);
  });
};

/* 1. the top sheet --------------------------------------------------------- */

const clean = (raw: string) =>
  raw
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9.-]/g, '')
    .replace(/-{2,}/g, '-')
    .replace(/^[-.]+/, '')
    .slice(0, 48);

const nameInput = document.querySelector<HTMLInputElement>('#site-name');
const radios = [...document.querySelectorAll<HTMLButtonElement>('[data-pick]')];
const transcript = document.querySelector<HTMLElement>('[data-transcript]');

const setName = (name: string, animate = true) => {
  bind('name', name, animate);
  store.set(KEY_NAME, name);
};

/** Template data rides on the picker buttons; pages without a picker only know the slug. */
const setSlug = (slug: string, animate = true) => {
  const r = radios.find((x) => x.dataset.pick === slug);
  radios.forEach((x) => {
    const on = x === r;
    x.setAttribute('aria-checked', String(on));
    x.tabIndex = on ? 0 : -1;
  });
  const changed = [...document.querySelectorAll('[data-bind="slug"]')].some((el) => el.textContent !== slug);
  bind('slug', slug, animate);
  if (r) {
    bind('title', r.dataset.title ?? '', false);
    bind('kind', r.dataset.kind ?? '', false);
    bind('files', r.dataset.files ?? '', false);
    bind('demo', r.dataset.demo ?? '', false);
  }
  store.set(KEY_SLUG, slug);
  if (changed && animate && transcript && !still.matches) {
    transcript.classList.remove('is-reprint');
    void transcript.offsetWidth;
    transcript.classList.add('is-reprint');
  }
};

// Restore what was typed on another page of this copy.
const savedName = store.get(KEY_NAME);
if (savedName && clean(savedName) === savedName) {
  setName(savedName, false);
  if (nameInput) nameInput.value = savedName;
}
const savedSlug = store.get(KEY_SLUG);
if (savedSlug && /^[a-z][a-z0-9-]*$/.test(savedSlug) && (radios.length === 0 || radios.some((r) => r.dataset.pick === savedSlug))) {
  setSlug(savedSlug, false);
}

if (nameInput) {
  let first = true;
  nameInput.addEventListener('focus', () => {
    if (first) nameInput.select();
    first = false;
  });
  nameInput.addEventListener('input', () => setName(clean(nameInput.value) || DEFAULT_NAME));
  nameInput.addEventListener('change', () => {
    nameInput.value = clean(nameInput.value) || DEFAULT_NAME;
  });
}

radios.forEach((r, i) => {
  r.addEventListener('click', () => {
    setSlug(r.dataset.pick!);
    say(`Template: ${r.dataset.pick}`);
  });
  r.addEventListener('keydown', (e) => {
    const n = radios.length;
    const go = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key];
    if (go === undefined) return;
    e.preventDefault();
    const next = radios[(go + n) % n];
    setSlug(next.dataset.pick!);
    next.focus();
  });
});

/* 2. copy buttons ---------------------------------------------------------- */

const textOf = (btn: HTMLElement) => {
  const src = btn.closest('[data-copy-scope]')?.querySelector('[data-cmd]');
  if (!src) return '';
  const clone = src.cloneNode(true) as HTMLElement;
  clone.querySelectorAll('.p').forEach((p) => p.remove());
  return (clone.textContent ?? '').replace(/[ \t]+$/gm, '').trim();
};

const fallbackCopy = (text: string) => {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
  document.body.append(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {}
  ta.remove();
  return ok;
};

document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  let timer = 0;
  btn.addEventListener('click', async () => {
    const text = textOf(btn);
    if (!text) return;
    let ok = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      ok = fallbackCopy(text);
    }
    if (!ok) {
      say('Copy failed. Select the text and copy it by hand.');
      return;
    }
    btn.dataset.state = 'done';
    btn.textContent = 'Copied';
    say(text.includes('\n') ? 'Copied.' : `Copied: ${text}`);
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      delete btn.dataset.state;
      btn.textContent = 'Copy';
    }, 1800);
  });
});

/* 3. "On this page" -------------------------------------------------------- */

// The current section is the last one whose top has passed a line a third of the way down.
const toc = document.querySelector<HTMLElement>('[data-toc]');
if (toc) {
  const links = new Map<string, HTMLAnchorElement>();
  toc.querySelectorAll<HTMLAnchorElement>('[data-toc-link]').forEach((a) => links.set(a.dataset.tocLink!, a));
  const sections = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
  let queued = false;
  const mark = () => {
    queued = false;
    const line = window.innerHeight * 0.33;
    let current: HTMLElement | undefined;
    for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s;
    links.forEach((a, id) => {
      if (current && id === current.id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(mark);
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  mark();
}
