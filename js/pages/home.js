import { proof, journey, certificates } from '../data/work.js';
import { posts } from '../data/posts.js';
import { sketch } from '../lib/sketches.js';
import { mountFrame } from '../components/frame.js';
import { mountIdCard } from '../components/id-card.js';
import { mountStory } from '../components/pipeline-story.js';
import { mountProjects } from '../components/projects.js';
import { queryCostHtml, playQueryCost } from '../components/query-cost.js';

const at = id => document.getElementById(id);

mountFrame('home');
mountIdCard(at('card'));
mountStory(at('story-box'));
mountProjects(at('tools'), at('jobs'));

at('proof').innerHTML = proof.map(x => `<p><span class="big">${x.big}</span>${x.text}</p>`).join('');
at('journey').innerHTML = journey.map(x =>
  `<li>${sketch(x.sketch)}<div><span class="when">${x.when}</span><h3>${x.title}</h3><p>${x.text}</p></div></li>`).join('');
at('certs').innerHTML = 'Certificates: ' + certificates.map(c => `<a href="${c.url}">${c.name}</a>`).join(' and ');

at('game').innerHTML = queryCostHtml;
playQueryCost(at('game'));
at('more-posts').innerHTML = posts.slice(1, 5).map(p =>
  `<li><a href="notes.html#${p.id}">${sketch(p.sketch)}<b>${p.title}</b></a></li>`).join('');

// Sections are drawn by the code above, so jump to the one named in the address once they exist.
if (location.hash.length > 1) at(location.hash.slice(1))?.scrollIntoView();
