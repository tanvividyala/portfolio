// Project writeups open as a sheet of paper over the Projects page instead of as a
// new page. The writeup is its own document inside a frame, so its styles and
// charts stay separate, and the address bar still shows its real URL (reloading
// or sharing it loads the standalone page).

const nav = document.querySelector('nav');
const homeTitle = document.title;
const isWriteup = (url) => url.origin === location.origin && /\/projects\/[^/]+\/(index\.html)?$/.test(url.pathname);
const homeHref = new URL('.', location.href).href;
let sheet = null;
let returnFocus = null;

// The address bar changes while a sheet is up, so pin the home page's relative
// links to where they point now.
for (const link of document.querySelectorAll('a[href]')) link.href = link.href;

// Everything under the nav is out of reach while a sheet is up.
function setHomeHidden(hidden) {
  for (const el of document.body.children) {
    if (el !== nav && !el.classList.contains('sheet')) el.inert = hidden;
  }
  document.documentElement.classList.toggle('has-sheet', hidden);
}

function open(href) {
  sheet?.remove();
  const el = document.createElement('div');
  el.className = 'sheet';
  el.style.top = `${nav.getBoundingClientRect().height}px`;
  const frame = document.createElement('iframe');
  frame.className = 'sheet__frame';
  frame.title = 'Project writeup';
  // Set before insertion so the frame adds no history entry of its own.
  frame.src = href;
  el.append(frame);
  document.body.append(el);
  sheet = el;
  setHomeHidden(true);
  // Normally the writeup says when it is laid out; don't wait forever.
  setTimeout(() => show(el), 1500);
}

function show(el) {
  if (el !== sheet || el.classList.contains('sheet--open')) return;
  el.classList.add('sheet--open');
  const frame = el.firstChild;
  document.title = frame.contentDocument?.title || homeTitle;
  frame.focus({ preventScroll: true });
}

function close() {
  const el = sheet;
  if (!el) return;
  sheet = null;
  setHomeHidden(false);
  document.title = homeTitle;
  el.classList.remove('sheet--open');
  const done = () => el.remove();
  el.addEventListener('transitionend', done, { once: true });
  setTimeout(done, 600);
  returnFocus?.focus({ preventScroll: true });
}

// Leave the writeup the way the browser's back button would.
function goHome() {
  if (history.state?.sheet) history.back();
}

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href]');
  if (!link || link.target === '_blank') return;
  const url = new URL(link.href);

  if (sheet && url.href === homeHref) {
    event.preventDefault();
    nav.querySelector('.open')?.classList.remove('open');
    nav.querySelector('.nav-hamburger')?.classList.remove('open');
    goHome();
  } else if (!sheet && isWriteup(url)) {
    event.preventDefault();
    returnFocus = link;
    history.pushState({ sheet: url.href }, '', url.href);
    open(url.href);
  }
});

addEventListener('popstate', (event) => {
  if (event.state?.sheet) open(event.state.sheet);
  else close();
});

addEventListener('message', (event) => {
  if (!sheet || event.source !== sheet.firstChild.contentWindow) return;
  if (event.data === 'sheet:ready') show(sheet);
  if (event.data === 'sheet:close') goHome();
});

addEventListener('resize', () => {
  if (sheet) sheet.style.top = `${nav.getBoundingClientRect().height}px`;
});
