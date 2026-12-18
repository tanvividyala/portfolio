import { fetchJSON } from '../global.js';
import '../sheet.js';

const projects = await fetchJSON('../lib/projects.json');
const here = (path) => new URL(`../${path}`, import.meta.url).href;

// Each card gets a tile in a brand colour, with the project's icon on it.
const TILES = ['rose', 'sage', 'apricot', 'mint', 'poppy'];

function card(p, i, { dateInCaption = false } = {}) {
  const external = /^https?:/.test(p.url);
  const pill = (label) => `<span class="list-date">${label}</span>`;
  const text = p.description && p.description !== p.title ? `<b>${p.title}:</b> ${p.description}` : `<b>${p.title}</b>`;
  const caption = dateInCaption ? `<b>${p.title}</b> ${pill(`ACM FAccT ${p.year}`)}` : `${text} ${pill(p.year)}`;
  const li = document.createElement('li');
  li.innerHTML = `
    <a class="proj-card" href="${external ? p.url : here(p.url)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>
      <span class="proj-card__tile proj-card__tile--${(p.tile ?? TILES[i % TILES.length])}"><span class="proj-card__icon" style="--icon: url(${here(p.sketch ?? p.image)});${p.iconSize ? ` --icon-size: ${p.iconSize}` : ''}"></span></span>
      <span class="proj-card__caption">${caption}</span>
    </a>`;
  return li;
}

const row = document.querySelector('.projects-list');
projects.filter((p) => p.category === 'project').forEach((p, i) => row.append(card(p, i)));
projects.filter((p) => p.category === 'research').forEach((p) => {
  document.querySelector('.research-list').append(card({ ...p, title: 'Uncovering missed accessibility gaps in human-like AI systems' }, 0, { dateInCaption: true }));
});

// Wait for the icons so the cards fade in together, not piece by piece.
const icons = projects.map((p) => new Promise((done) => {
  const img = new Image();
  img.onload = img.onerror = done;
  img.src = here(p.sketch ?? p.image);
}));
await Promise.race([Promise.all(icons), new Promise((done) => setTimeout(done, 1500))]);
document.querySelectorAll('.proj-row').forEach((el) => el.classList.add('is-loaded'));

// Arrows page the row two cards at a time and hide when there is nowhere to go.
const prev = document.querySelector('.proj-arrow--prev');
const next = document.querySelector('.proj-arrow--next');
const sync = () => {
  prev.hidden = row.scrollLeft < 8;
  next.hidden = row.scrollLeft + row.clientWidth >= row.scrollWidth - 8;
};
const page = (dir) => row.scrollBy({ left: dir * row.clientWidth, behavior: 'smooth' });
prev.addEventListener('click', () => page(-1));
next.addEventListener('click', () => page(1));
row.addEventListener('scroll', sync, { passive: true });
addEventListener('resize', sync);
sync();
