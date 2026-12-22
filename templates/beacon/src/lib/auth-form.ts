/**
 * Sign-in and sign-up forms post to `site.app.signinAction` and `site.app.signupAction`.
 * When those endpoints are empty, submitting reveals an accessible status note.
 */
export function wireAuthForm() {
  document.querySelectorAll<HTMLFormElement>('[data-auth-form]').forEach((form) => {
    const toggle = form.querySelector<HTMLButtonElement>('[data-pw-toggle]');
    const pw = form.querySelector<HTMLInputElement>('input[type="password"]');
    if (toggle && pw) {
      toggle.addEventListener('click', () => {
        const show = pw.type === 'password';
        pw.type = show ? 'text' : 'password';
        toggle.setAttribute('aria-pressed', String(show));
        toggle.textContent = show ? 'Hide' : 'Show';
      });
    }

    if (form.getAttribute('action')) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = form.querySelector<HTMLElement>('[data-auth-note]');
      if (!note) return;
      note.classList.remove('hidden');
      note.textContent =
        'Self-serve workspace provisioning is not connected on this demo site yet. Send a note on the contact page and our engineering desk will issue probe API keys directly.';
    });
  });
}
