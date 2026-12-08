/**
 * Site-wide behaviour, kept tiny:
 *  - press "/" anywhere to jump to search
 *  - open and close the mobile menu (Escape closes it)
 */

const isTyping = (el: Element | null) =>
  !!el && (el.matches('input, textarea, select, [contenteditable="true"]') || (el as HTMLElement).isContentEditable);

document.addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || isTyping(document.activeElement)) return;
  const primary = document.querySelector<HTMLInputElement>('[data-search-primary]');
  const fallback = document.querySelector<HTMLInputElement>('[data-hotkey-fallback]');
  const target = primary ?? (fallback && fallback.offsetParent !== null ? fallback : null);
  e.preventDefault();
  if (target) {
    target.focus();
    target.select();
  } else {
    window.location.href = '/tools/?focus=1';
  }
});

const button = document.querySelector<HTMLButtonElement>('[data-menu-button]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
if (button && menu) {
  const setOpen = (open: boolean) => {
    button.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    document.documentElement.style.overflow = open ? 'hidden' : '';
  };
  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      button.focus();
    }
  });
  window.matchMedia('(min-width: 80rem)').addEventListener('change', (m) => m.matches && setOpen(false));
}
