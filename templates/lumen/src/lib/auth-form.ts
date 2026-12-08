/**
 * Sign-in and sign-up forms post to the URLs in site.config.ts (app.signinAction,
 * app.signupAction). Until those are set, submitting shows a friendly note
 * instead of going nowhere.
 */
export function wireAuthForm() {
  document.querySelectorAll<HTMLFormElement>('[data-auth-form]').forEach((form) => {
    if (form.getAttribute('action')) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = form.querySelector<HTMLElement>('[data-auth-note]');
      if (!note) return;
      note.classList.remove('hidden');
      note.textContent =
        'Accounts aren’t open on this site yet. Leave your email on the contact page and we’ll set up your workspace by hand.';
    });
  });
}
