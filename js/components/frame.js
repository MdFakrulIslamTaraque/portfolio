// The parts every page shares: top menu, contact section and visit counter.
import { profile } from '../data/profile.js';
import { countVisit } from '../lib/analytics.js';

const menu = [['index.html#work', 'Work', 'work'], ['notes.html', 'Notes', 'notes'], ['cv.html', 'CV', 'cv'], ['#contact', 'Contact', 'contact']];

const header = page => `<div class="in">
  <a class="me" href="index.html"><img src="photo.jpg" width="38" height="38" alt="Home"><span>Fakrul Taraque</span></a>
  ${menu.map(([href, label, id]) => `<a href="${href}"${id === page ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</div>`;

const contact = () => `<div class="in">
  <h2>Have a data platform that's slow, stale or expensive?</h2>
  <a class="mail" href="mailto:${profile.email}">${profile.email}</a>
  <div class="row"><button id="copy">Copy email</button>${Object.entries(profile.links).map(([name, url]) => `<a class="btn" href="${url}">${name}</a>`).join('')}</div>
  <p>${profile.city}. ${profile.languages}.</p></div>`;

export const mountFrame = page => {
  document.getElementById('menu').innerHTML = header(page);
  document.getElementById('contact').innerHTML = contact();
  const copy = document.getElementById('copy');
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText(profile.email); copy.textContent = 'Copied'; }
    catch { copy.textContent = 'Select the address above'; }
  };
  countVisit();
};
