// Opened from the home page, the writeup sits in a sheet under the home nav.
const embedded = window.frameElement?.classList.contains('sheet__frame') ?? false;
document.documentElement.classList.toggle('embedded', embedded);

// Fills in the writeup sidebar: the contents list built from the section
// headings, and a marker on the section being read.
const content = document.querySelector('.main-content');
const toc = document.querySelector('.blog-toc');

const headings = [...content.querySelectorAll('h2')];
if (headings.length) {
  const list = toc.querySelector('ul');
  const links = headings.map((heading) => {
    heading.id ||= heading.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const link = document.createElement('a');
    link.href = `#${heading.id}`;
    link.textContent = heading.textContent.trim();
    const item = document.createElement('li');
    item.append(link);
    list.append(item);
    return link;
  });
  toc.hidden = false;

  const mark = () => {
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const passed = headings.filter((h) => h.getBoundingClientRect().top < 140).length;
    const current = atEnd ? headings.length - 1 : passed - 1;
    links.forEach((link, i) => link.setAttribute('aria-current', String(i === current)));
  };
  addEventListener('scroll', mark, { passive: true });
  mark();
}

// The charts are exported at a fixed size, so fit each one to its frame.
const fit = (frame) => {
  const view = frame.contentWindow;
  const chart = view?.document.querySelector('.plotly-graph-div');
  if (!chart || !view.Plotly) return;
  view.document.body.style.margin = '0';
  chart.style.width = chart.style.height = '';
  const layout = { width: frame.clientWidth, height: frame.clientHeight };
  // On phones a legend beside the plot leaves it no room.
  if (frame.clientWidth < 500) {
    Object.assign(layout, { 'legend.orientation': 'h', 'legend.x': 0, 'legend.y': -0.25, 'title.font.size': 12 });
  }
  view.Plotly.relayout(chart, layout);
};
const frames = [...document.querySelectorAll('iframe')];
frames.forEach((frame) => {
  frame.addEventListener('load', () => fit(frame));
  fit(frame);
});
addEventListener('resize', () => frames.forEach(fit));

const hamburger = document.querySelector('.nav-hamburger');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  document.querySelector('.nav-links').classList.toggle('open');
});

if (embedded) {
  const tell = (message) => window.parent.postMessage(message, location.origin);

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented) return;
    const url = new URL(link.href);
    if (url.origin === location.origin && url.pathname === new URL('../../', location.href).pathname) {
      event.preventDefault();
      tell('sheet:close');
    } else if (url.hash && url.pathname === location.pathname) {
      // Scroll without adding history, so Back still returns home.
      event.preventDefault();
      document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView();
    }
  });

  addEventListener('keydown', (event) => {
    if (event.key === 'Escape') tell('sheet:close');
  });

  tell('sheet:ready');
}


// The sun doesn't navigate: clicking it just makes it look surprised for a moment.
document.querySelector('.nav-logo')?.addEventListener('click', (event) => {
  event.preventDefault();
  const logo = event.currentTarget;
  logo.classList.add('is-surprised');
  clearTimeout(logo._surprisedTimer);
  logo._surprisedTimer = setTimeout(() => logo.classList.remove('is-surprised'), 700);
});
