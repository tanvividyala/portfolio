import { fetchJSON, renderProjectList, fetchGitHubData } from './global.js';
import './tv.js';
import './sheet.js';

// On the home page the TV sits in the footer and the photo carousel takes
// its place next to the intro. global.js has already built the footer (and
// wired up the carousel) by the time this runs, so moving the nodes keeps
// every listener attached.
const tvButton = document.querySelector('.intro .site-icon');
const carousel = document.querySelector('.site-footer .footer-carousel');
if (tvButton && carousel) {
  const tvSpot = document.createComment('tv');
  tvButton.replaceWith(tvSpot);
  carousel.replaceWith(tvButton);
  tvSpot.replaceWith(carousel);

  // Stand one of the gutter blooms beside the TV, to its right.
  const bloom = document.querySelector('.flower[data-by-tv]');
  if (bloom) {
    const nook = document.createElement('div');
    nook.className = 'tv-nook';
    tvButton.replaceWith(nook);
    bloom.style.top = '';
    bloom.setAttribute('aria-hidden', 'true');
    nook.append(tvButton, bloom);
  }
}

const projects = await fetchJSON('./lib/projects.json');

renderProjectList(projects.filter(p => p.category === 'project'), document.querySelector('.projects-list'));

const githubData = await fetchGitHubData('tanvividyala');

const profileStats = document.querySelector('#profile-stats');
if (profileStats && githubData) {
  profileStats.innerHTML = `
    <dl>
      <dt>Public Repos:</dt><dd>${githubData.public_repos}</dd>
      <dt>Public Gists:</dt><dd>${githubData.public_gists}</dd>
      <dt>Followers:</dt><dd>${githubData.followers}</dd>
      <dt>Following:</dt><dd>${githubData.following}</dd>
    </dl>
  `;
}
