// Copy buttons on code blocks (rendered at build time, wired up here).
export function initCopy(root: ParentNode = document) {
  root.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    if (button.dataset.ready) return;
    button.dataset.ready = '1';
    button.setAttribute('aria-label', 'Copy code to clipboard');
    button.addEventListener('click', async () => {
      const frame = button.closest('figure, .code-panel');
      const code =
        frame?.querySelector<HTMLElement>('[role="tabpanel"]:not([hidden]) pre') ?? frame?.querySelector<HTMLElement>('pre');
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code.innerText.replace(/\n$/, ''));
        button.textContent = 'Copied';
        button.classList.add('is-done');
        const live = document.getElementById('announcer');
        if (live) live.textContent = 'Code copied to clipboard';
        setTimeout(() => {
          button.textContent = 'Copy';
          button.classList.remove('is-done');
        }, 1600);
      } catch {
        button.textContent = 'Select and copy';
      }
    });
  });
}
