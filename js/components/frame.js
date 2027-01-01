// The parts every page shares: top menu, contact section with the footer, and visit counter.
import { profile } from '../data/profile.js';
import { countVisit } from '../lib/analytics.js';

const pages = [['index.html#work', 'Work', 'work'], ['notes.html', 'Notes', 'notes'], [profile.cv, 'CV', 'cv']];
const links = (list, page) => list.map(([href, label, id]) =>
  `<a href="${href}"${id === 'cv' ? ' target="_blank"' : id === page ? ' aria-current="page"' : ''}>${label}</a>`).join('');
const icon = (name, path) => `<svg class="icon ${name}" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;

const header = page => `<div class="in">
  <a class="me" href="index.html"><img src="photo.jpg" width="38" height="38" alt="Home"><span>Fakrul Taraque</span></a>
  ${links([...pages, ['#contact', 'Contact', 'contact']], page)}</div>`;

const contact = page => `<div class="in">
  <h2>Have a data platform that's slow, stale or expensive?</h2>
  <div class="address"><a class="mail" href="mailto:${profile.email}">${profile.email}</a>
   <button id="copy" aria-label="Copy email address" title="Copy email address">${icon('sheets', 'M9 9h11v11H9zM5 15H4V4h11v1')}${icon('tick', 'M5 12.5l5 5L19 7')}<span class="said" role="status"></span></button></div>
  <div class="row">${Object.entries(profile.links).map(([name, url]) => `<a class="btn" href="${url}">${name}</a>`).join('')}</div>
  <div class="foot"><p>© ${new Date().getFullYear()} ${profile.name}</p>
   <nav aria-label="Footer">${links([['index.html', 'Home', 'home'], ...pages], page)}</nav>
   <a class="up" href="#top">Back to top ${icon('', 'M12 19V6M6 11l6-6 6 6')}</a></div></div>`;

const copyEmail = button => {
  const said = button.querySelector('.said');
  let timer;
  button.onclick = async () => {
    let copied = true;
    try { await navigator.clipboard.writeText(profile.email); }
    catch { copied = false; getSelection().selectAllChildren(document.querySelector('.mail')); } // not allowed to copy: select it instead
    said.textContent = copied ? 'Copied' : 'Selected';
    button.classList.toggle('done', copied);
    clearTimeout(timer);
    timer = setTimeout(() => { said.textContent = ''; button.classList.remove('done'); }, 2000);
  };
};

export const mountFrame = page => {
  document.getElementById('menu').innerHTML = header(page);
  document.getElementById('contact').innerHTML = contact(page);
  copyEmail(document.getElementById('copy'));
  countVisit();
};
