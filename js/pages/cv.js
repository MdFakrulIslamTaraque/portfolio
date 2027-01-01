import { profile } from '../data/profile.js';
import { projects, journey, skills, certificates } from '../data/work.js';
import { mountFrame } from '../components/frame.js';

mountFrame('cv');

const list = items => `<ul>${items.map(x => `<li>${x}</li>`).join('')}</ul>`;
const [study, , software, data] = journey;

document.getElementById('cv').innerHTML = `
  <header><div><h1>${profile.name}</h1><p>${profile.role}, ${profile.city}</p>
   <p><a href="mailto:${profile.email}">${profile.email}</a>, ${Object.entries(profile.links).map(([n, u]) => `<a href="${u}">${n}</a>`).join(', ')}</p></div>
   <button id="print" class="main">Print or save as PDF</button></header>
  <p class="lead">${profile.summary}</p>
  <h2>Experience</h2>
  <section><h3>Data Engineer, ${profile.company}</h3><p class="when">${data.when}</p>
   ${projects.map(p => `<h4>${p.title}</h4><p class="mut">${p.client}</p>${list(p.points)}`).join('')}</section>
  <section><h3>Software Engineer, ${profile.company}</h3><p class="when">${software.when} to Mar 2024, intern from Nov 2022</p>
   ${list([software.text + '.', 'Merged redundant microservices and set up the API gateway.'])}</section>
  <h2>Skills</h2><dl>${skills.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
  <h2>Education</h2><p><b>B.Sc. in Computer Science and Engineering</b><br>Rajshahi University of Engineering and Technology (RUET), ${study.when}</p>
  <h2>Certificates</h2><p>${certificates.map(c => `<a href="${c.url}">${c.name}</a>`).join(', ')}</p>`;

document.getElementById('print').onclick = () => print();
