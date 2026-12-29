// Shows the loading screen (loader.css) while moving to another page of the site.
const root = document.documentElement;
if (window.frameElement) root.classList.add('no-loader');

window.addEventListener('click', (event) => {
  const link = event.target.closest?.('a[href]');
  if (!link || event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if ((link.target && link.target !== '_self') || link.hasAttribute('download')) return;
  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin) return;
  if (url.pathname === location.pathname && url.search === location.search) return;
  event.preventDefault();
  root.classList.add('is-leaving');
  setTimeout(() => location.assign(url.href), 180);
});

// Coming back with the browser's Back button restores the page as it was left.
window.addEventListener('pageshow', (event) => {
  if (event.persisted) root.classList.remove('is-leaving');
});
