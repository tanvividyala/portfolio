const grid = document.querySelector('.garden-grid');
const typeBar = document.querySelector('.garden-filter--type');
const tagBar = document.querySelector('.garden-filter--tag');
const status = document.querySelector('.garden-status');
const detail = document.querySelector('.garden-detail');

// Filter labels, in the order they appear. Only types that have items are shown.
const TYPES = { photo: 'photos', video: 'videos', song: 'songs', link: 'websites', quote: 'quotes', note: 'notes' };

let items = [];
let type = 'photo';
let tag = '';

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

// Image paths in the data are relative to the site root; this page is one level down.
const src = (path) => (/^https?:/.test(path) ? path : `../${path}`);
const host = (url) => new URL(url).hostname.replace(/^www\./, '');

// Cards span as many 4px grid rows as they are tall.
const sizer = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    target.parentElement.style.gridRowEnd = `span ${Math.ceil(target.offsetHeight / 4)}`;
  }
});

function picture(path, alt) {
  const img = el('img');
  img.src = src(path);
  img.alt = alt;
  img.loading = 'lazy';
  img.referrerPolicy = 'no-referrer';
  return img;
}

// The tag that appears on hover, e.g. "YouTube video" or "Spotify song".
const SITES = { 'youtube.com': 'YouTube', 'youtu.be': 'YouTube', 'open.spotify.com': 'Spotify',
  'music.apple.com': 'Apple Music', 'soundcloud.com': 'SoundCloud', 'music.youtube.com': 'YouTube Music' };

function kindName(item) {
  const name = item.type === 'link' ? 'website' : item.type;
  const site = (item.type === 'video' || item.type === 'song') && item.url ? SITES[host(item.url)] : '';
  return site ? `${site} ${name}` : name;
}

function card(item) {
  const button = el('button', `garden-card garden-card--${item.type}`);
  button.type = 'button';
  const face = el('span', 'garden-card__face');
  let caption = item.title;
  // With a source, pressing the label goes straight there; the rest of the card opens the detail.
  const label = el('span', `garden-card__label${item.url ? ' is-link' : ''}`);
  if (item.url) label.append(el('span', 'garden-card__out', '↗'));
  label.append(el('span', '', kindName(item)));

  const textFace = () => {
    if (item.url) {
      caption = '';
      face.append(el('span', 'garden-card__link-title', item.title || host(item.url)));
      face.append(el('span', 'garden-card__meta', `${item.by || host(item.url)} ↗`));
    } else {
      face.append(el('span', 'garden-card__text', item.text || item.title));
      if (item.by) face.append(el('span', 'garden-card__meta', `— ${item.by}`));
      if (!item.text) caption = '';
    }
  };

  if (item.image) {
    const img = picture(item.image, item.title);
    // Remote previews go stale; fall back to a text card.
    img.addEventListener('error', () => {
      face.replaceChildren();
      caption = item.title;
      textFace();
      face.append(label);
      button.querySelector('.garden-card__caption')?.remove();
      if (caption) button.append(el('span', 'garden-card__caption', caption));
    }, { once: true });
    face.append(img);
    if (item.type === 'video') face.append(el('span', 'garden-card__play'));
  } else {
    textFace();
  }
  face.append(label);

  button.append(face);
  if (caption) button.append(el('span', 'garden-card__caption', caption));
  if (!caption) button.setAttribute('aria-label', item.title || item.text.slice(0, 80));
  button.addEventListener('click', (event) => {
    if (item.url && event.target.closest('.garden-card__label')) window.open(item.url, '_blank', 'noopener');
    else open(item);
  });
  return button;
}

const dateText = (value) => {
  const date = value ? new Date(value.length === 10 ? `${value}T00:00` : value) : null;
  return date && !Number.isNaN(date.getTime())
    ? date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
    : '';
};

const outLink = (url, text) => {
  const link = el('a', '', text);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
};

// Notes and websites read as a list of previews: title, thumbnail and the first
// sentence. Pressing one opens the full entry.
const BLOG_TYPES = ['note', 'link'];

// The first sentence of the note, or all of it when it is short.
function firstSentence(text) {
  const flat = (text || '').replace(/\s+/g, ' ').trim();
  const end = flat.search(/(?<!\b(?:e\.g|i\.e|vs))[.!?](?:["')\u201d\u2019]*)(\s|$)/);
  const sentence = end === -1 ? flat : flat.slice(0, flat.indexOf(' ', end) === -1 ? flat.length : flat.indexOf(' ', end));
  return sentence.length > 220 ? `${sentence.slice(0, 217).trimEnd()}…` : sentence;
}

function post(item) {
  const article = el('article', 'garden-post');
  const button = el('button', 'garden-post__open');
  button.type = 'button';

  const thumbSrc = item.image || item.images?.[0];
  if (thumbSrc) {
    const thumb = el('span', 'garden-post__thumb');
    const img = picture(thumbSrc, '');
    img.addEventListener('error', () => thumb.remove(), { once: true });
    thumb.append(img);
    button.append(thumb);
  }

  const words = el('span', 'garden-post__words');
  words.append(el('span', 'garden-post__title', item.title || (item.url ? host(item.url) : 'Untitled')));
  const meta = [dateText(item.date), item.url ? host(item.url) : '', ...item.tags.map((name) => `#${name}`)];
  words.append(el('span', 'garden-post__meta', meta.filter(Boolean).join('  ·  ')));
  const lead = firstSentence(item.text);
  if (lead) words.append(el('span', 'garden-post__lead', lead));
  words.append(el('span', 'garden-post__more', 'Read more'));
  button.append(words);

  button.addEventListener('click', () => open(item));
  article.append(button);
  return article;
}

function open(item) {
  const close = el('button', 'garden-detail__close', 'Close');
  close.type = 'button';
  close.addEventListener('click', () => detail.close());
  detail.replaceChildren(close);

  const pictures = (item.images.length ? item.images : item.image ? [item.image] : [])
    .map((path) => picture(path, item.title));
  if (item.type !== 'note') detail.append(...pictures);
  if (item.title) detail.append(el('h2', '', item.title));

  // Built by scripts/build_garden.py, which escapes any HTML in the note.
  const body = el('div');
  body.innerHTML = item.html;
  detail.append(body);
  if (item.type === 'note') detail.append(...pictures);

  if (item.by) detail.append(el('p', '', `— ${item.by}`));
  if (item.url) {
    const link = el('a', '', `Visit ${host(item.url)} ↗`);
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener';
    const line = el('p');
    line.append(link);
    detail.append(line);
  }
  const meta = [dateText(item.date), ...item.tags.map((tag) => `#${tag}`)].filter(Boolean).join('  ·  ');
  if (meta) detail.append(el('p', 'garden-detail__meta', meta));

  detail.showModal();
  detail.scrollTop = 0;
}

function render() {
  const ofType = items.filter((item) => item.type === type);
  const shown = ofType.filter((item) => !tag || item.tags.includes(tag));

  // Only offer tags that exist in this view. Pressing the active tag again clears it.
  const tags = [...new Set(ofType.flatMap((item) => item.tags))].sort();
  tagBar.replaceChildren(...tags.map((name) => chip(name, `#${name}`, () => {
    tag = tag === name ? '' : name;
    render();
  })));

  sizer.disconnect();
  const blog = BLOG_TYPES.includes(type);
  grid.classList.toggle('is-blog', blog);
  grid.replaceChildren(...shown.map((item) => {
    const li = el('li');
    const node = blog ? post(item) : card(item);
    li.append(node);
    if (!blog) sizer.observe(node);
    return li;
  }));

  for (const chip of typeBar.children) chip.setAttribute('aria-pressed', chip.dataset.value === type);
  for (const chip of tagBar.children) chip.setAttribute('aria-pressed', chip.dataset.value === tag);

  if (!items.length) status.textContent = 'Nothing planted yet. Check back soon!';
  else status.textContent = '';
}

function chip(value, label, onClick) {
  const button = el('button', '', label);
  button.type = 'button';
  button.dataset.value = value;
  button.addEventListener('click', onClick);
  return button;
}

function buildFilters() {
  if (!items.length) return;
  const types = Object.keys(TYPES).filter((key) => items.some((item) => item.type === key));
  type = types[0]; // photos, whenever there are any
  typeBar.replaceChildren(...types.map((key) => chip(key, TYPES[key], () => {
    type = key;
    tag = '';
    render();
  })));
}

detail.addEventListener('click', (event) => {
  // A click on the backdrop lands on the dialog itself, outside its box.
  const box = detail.getBoundingClientRect();
  if (event.target === detail && (event.clientX < box.left || event.clientX > box.right
    || event.clientY < box.top || event.clientY > box.bottom)) detail.close();
});

const load = (file) => fetch(file, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : [])).catch(() => []);

items = await load('garden.json');
buildFilters();
render();
