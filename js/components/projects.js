// Project cards, with a row of tools to filter them.
import { projects } from '../data/work.js';
import { sketch } from '../lib/sketches.js';

const tools = ['All', ...new Set(projects.flatMap(p => p.tools))];

export const mountProjects = (filterEl, listEl) => {
  let picked = 'All';
  const draw = () => {
    filterEl.innerHTML = tools.map(t => `<button data-tool="${t}" aria-pressed="${t === picked}">${t}</button>`).join('');
    listEl.innerHTML = projects.filter(p => picked === 'All' || p.tools.includes(picked)).map(p => `<article class="job">
      ${sketch(p.sketch)}
      <h3>${p.title}</h3><p class="mut">${p.client}</p>
      <p class="big">${p.result}</p><p>${p.line}</p>
      <details><summary>How I did it</summary><ul>${p.points.map(x => `<li>${x}</li>`).join('')}</ul></details>
      <p class="tools">${p.tools.map(t => t === picked ? `<mark>${t}</mark>` : t).join(', ')}</p></article>`).join('');
  };
  filterEl.onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    picked = b.dataset.tool;
    draw();
    filterEl.querySelector('[aria-pressed=true]').focus();
  };
  draw();
};
