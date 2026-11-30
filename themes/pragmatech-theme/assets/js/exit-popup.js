// Exit intent popup of the course landing page (partials/course/exit-popup.html).
// Opens when the mouse leaves the window at the top, so only on devices with a mouse.
// Shows at most once every 7 days: the time of the last display is kept in localStorage.
document.addEventListener('DOMContentLoaded', () => {
  const popup = document.querySelector('[data-exit-popup]');
  if (!popup) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const storageKey = 'exitPopup:lastShownAt';
  const repeatIntervalMillis = 7 * 24 * 60 * 60 * 1000;
  // A visitor who leaves right away has not read the page yet.
  const armDelayMillis = 5000;

  if (wasShownRecently()) return;

  popup.querySelector('[data-exit-popup-close]').addEventListener('click', () => popup.close());
  popup.addEventListener('close', () => trackPopup('Closed'));

  setTimeout(() => document.addEventListener('mouseout', handleExitIntent), armDelayMillis);

  function handleExitIntent(event) {
    // relatedTarget is empty only when the mouse leaves the window.
    if (event.relatedTarget || event.clientY > 0) return;
    document.removeEventListener('mouseout', handleExitIntent);
    // Another tab can have shown the popup since this page loaded.
    if (wasShownRecently() || !rememberDisplay()) return;
    popup.showModal();
    trackPopup('Shown');
  }

  // Without storage we cannot keep the 7 day limit, so we then do not show the popup.
  function wasShownRecently() {
    try {
      const lastShownAt = Number(window.localStorage.getItem(storageKey));
      return Date.now() - lastShownAt < repeatIntervalMillis;
    } catch (error) {
      return true;
    }
  }

  function rememberDisplay() {
    try {
      window.localStorage.setItem(storageKey, String(Date.now()));
      return true;
    } catch (error) {
      return false;
    }
  }

  function trackPopup(action) {
    window._paq = window._paq || [];
    window._paq.push(['trackEvent', 'ExitPopup', action, popup.dataset.campaign]);
  }
});
