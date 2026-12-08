/**
 * Author's margin notes. On wide screens they already sit in the margin, so a
 * note number just lights its note. On phones the number opens the note in place.
 */
const wide = window.matchMedia('(min-width: 75rem)');

document.querySelectorAll<HTMLAnchorElement>('.mn-ref a[data-note]').forEach((ref) => {
  const note = document.getElementById(`note-${ref.dataset.note}`);
  if (!note) return;
  ref.setAttribute('aria-controls', note.id);

  const sync = () => {
    if (wide.matches) ref.removeAttribute('aria-expanded');
    else ref.setAttribute('aria-expanded', String(note.classList.contains('is-open')));
  };
  sync();
  wide.addEventListener('change', sync);

  const light = (on: boolean) => {
    note.classList.toggle('is-lit', on);
    ref.classList.toggle('is-lit', on);
  };
  for (const el of [ref, note]) {
    el.addEventListener('pointerenter', () => wide.matches && light(true));
    el.addEventListener('pointerleave', () => light(false));
  }
  ref.addEventListener('focus', () => wide.matches && light(true));
  ref.addEventListener('blur', () => light(false));

  ref.addEventListener('click', (event) => {
    event.preventDefault();
    if (wide.matches) {
      light(true);
      window.setTimeout(() => light(false), 1600);
      return;
    }
    note.classList.toggle('is-open');
    sync();
  });
});
