/* Offline support: registers sw.js and asks the browser to keep the saved data */
/* ---------- installable app support ---------- */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
// ask the browser to keep this app's saved data even when storage runs low
try {
  navigator.storage && navigator.storage.persist && navigator.storage.persist();
} catch (e) {}
