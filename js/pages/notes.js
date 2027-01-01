import { posts, notebook } from '../data/posts.js';
import { aiLoop } from '../data/ai.js';
import { markdown } from '../lib/markdown.js';
import { sketch } from '../lib/sketches.js';
import { mountFrame } from '../components/frame.js';
import { loadNote, dressDrawings } from '../components/notebook.js';
import { queryCostHtml, playQueryCost } from '../components/query-cost.js';

const at = id => document.getElementById(id);
const minutes = p => p.minutes || Math.max(1, Math.round(p.body.split(/\s+/).length / 200));
const named = () => posts.find(p => p.id === location.hash.slice(1));

const widgets = {
  'query-cost': queryCostHtml,
  'ai-steps': `<ol class="ai-steps">${aiLoop.map(x => `<li>${sketch(x.sketch)}<h3>${x.title}</h3><p>${x.text}</p></li>`).join('')}</ol>`,
};
const source = `<p class="mut">This note is also in my <a href="${notebook.home}">open notebook</a>, which has <a href="${notebook.drawings}">all the drawings on one page</a>.</p>`;

mountFrame('notes');

// Each post has its own address, such as notes.html#forgotten-job. With none, the first post opens.
let current;
const show = async () => {
  const post = current = named() || posts[0];
  at('post-list').innerHTML = posts.map(p =>
    `<li><a href="#${p.id}"${p === post ? ' aria-current="true"' : ''}>${sketch(p.sketch)}<span><b>${p.title}</b>${p.topic}, ${minutes(p)} min read</span></a></li>`).join('');
  let text = post.body;
  if (!text) {
    at('reader').innerHTML = `<h2>${post.title}</h2><p class="mut">Opening the note…</p>`;
    try { text = await loadNote(post.id); }
    catch { text = `This note didn't open here. [Read it in the notebook](${notebook.home}sections/${post.id}/).`; }
    if (post !== current) return; // another note was picked while this one was loading
  }
  at('reader').innerHTML = `<h2>${post.title}</h2>${markdown(text, widgets)}${post.body ? '' : source}`;
  playQueryCost(at('reader'));
  dressDrawings(at('reader'));
};
// Scroll only once the note is in, or the page is still too short to reach its title.
const open = async () => {
  await show();
  if (named()) at('reader').scrollIntoView();
};
addEventListener('hashchange', () => named() && open());
open();
