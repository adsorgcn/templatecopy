/**
 * Synchronizes ARIA attributes (`aria-invalid` and dynamic `aria-describedby` error links)
 * with native CSS `:user-invalid` post-interaction validation, plus a polite screen-reader
 * live region announcer and fallback for browsers without `:user-invalid`.
 */
export function bindAccessibleFormValidation(form: HTMLFormElement) {
  const linkError = (el: HTMLElement, shown: boolean) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.className = 'visually-hidden';
  document.body.append(announcer);

  let announceTimer: ReturnType<typeof setTimeout> | undefined;
  let announcedField: Element | null = null;

  const announceError = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    const errorId = el.dataset.error;
    const error = errorId ? document.getElementById(errorId) : null;
    if (!error) return;
    const labelText = el.labels?.[0]?.textContent?.replace(/\s+/g, ' ').trim();
    const prefix = labelText ? `${labelText}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = `${prefix}${(error.textContent || '').replace(/\s+/g, ' ').trim()}`;
    }, 450);
  };

  const supportsUserInvalid =
    typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('selector(:user-invalid)');

  const flagged = new WeakSet<Element>();
  const announced = new WeakSet<Element>();
  const dirty = new WeakMap<Element, { touched: boolean; blurred: boolean }>();

  const syncField = (target: EventTarget | null, shouldAnnounce = false) => {
    if (
      !(
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      )
    ) {
      return;
    }

    let isInvalid = false;
    if (supportsUserInvalid) {
      isInvalid = target.matches(':user-invalid');
    } else {
      const state = dirty.get(target);
      isInvalid = Boolean(state?.touched && state?.blurred && !target.validity.valid);
      target.classList.toggle('user-invalid-fallback', isInvalid);
      target.classList.toggle('user-valid-fallback', Boolean(state?.touched && state?.blurred && target.validity.valid));
    }

    if (isInvalid) {
      if (shouldAnnounce && !announced.has(target)) {
        announceError(target);
        announced.add(target);
      }
      target.setAttribute('aria-invalid', 'true');
      linkError(target, true);
      flagged.add(target);
    } else if (flagged.has(target) || target.getAttribute('aria-invalid') !== 'true') {
      target.setAttribute('aria-invalid', 'false');
      linkError(target, false);
      flagged.delete(target);
      announced.delete(target);
      if (announcedField === target) {
        clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  form.querySelectorAll('input, select, textarea').forEach((el) => syncField(el, false));

  form.addEventListener(
    'blur',
    (e) => {
      if (e.target instanceof Element) {
        const s = dirty.get(e.target) ?? { touched: false, blurred: false };
        s.blurred = true;
        dirty.set(e.target, s);
      }
      syncField(e.target, true);
    },
    true,
  );

  form.addEventListener('input', (e) => {
    if (e.target instanceof Element) {
      const s = dirty.get(e.target) ?? { touched: false, blurred: false };
      s.touched = true;
      dirty.set(e.target, s);
      if (e.target.hasAttribute('aria-invalid')) syncField(e.target, false);
    }
  });

  form.addEventListener(
    'change',
    (e) => {
      if (e.target instanceof Element) {
        const s = dirty.get(e.target) ?? { touched: true, blurred: true };
        s.touched = true;
        dirty.set(e.target, s);
      }
      syncField(e.target, true);
    },
    true,
  );

  form.addEventListener(
    'invalid',
    (e) => {
      if (e.target instanceof Element) {
        dirty.set(e.target, { touched: true, blurred: true });
        announced.add(e.target);
      }
      syncField(e.target, false);
    },
    true,
  );

  form.addEventListener('reset', () => {
    setTimeout(() => {
      form.querySelectorAll('input, select, textarea').forEach((el) => {
        dirty.delete(el);
        el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
        syncField(el, false);
      });
    }, 0);
  });
}
