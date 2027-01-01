// A small Markdown reader for the notes: paragraphs, ## headings, lists, numbered lists, tables, > quotes,
// ``` code blocks, **bold**, `code` and [links](https://… or #note). <iframe>, <details> and <div> blocks pass through as HTML,
// so only use it on text I wrote.
export const escapeHtml = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

const inline = s => escapeHtml(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/\[([^\]]+)\]\(((?:https?:\/\/|#)[^\s)]+)\)/g, '<a href="$2">$1</a>');

// Blocks are separated by empty lines, except inside a ``` code block.
const blocks = text => text.split(/\n\s*\n/).reduce((done, part) => {
  const open = done.length && (done.at(-1).match(/^```/gm) || []).length % 2;
  if (open) done[done.length - 1] += '\n\n' + part; else done.push(part);
  return done;
}, []).map(b => b.trim()).filter(Boolean);

const MARK = /^(-|\d+\.) /;
const list = lines => {
  const items = [], tag = lines[0].startsWith('- ') ? 'ul' : 'ol';
  // a line without its own mark carries on the item above it
  lines.forEach(l => MARK.test(l) ? items.push(l.replace(MARK, '')) : items[items.length - 1] += ' ' + l.trim());
  return `<${tag}>${items.map(i => `<li>${inline(i)}</li>`).join('')}</${tag}>`;
};

const table = lines => {
  const [head, , ...rows] = lines.map(l => l.trim().slice(1, -1).split('|').map(c => inline(c.trim())));
  return `<div class="table"><table><thead><tr>${head.map(c => `<th>${c}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
};

// `widgets` maps a {{name}} line to the HTML that replaces it.
export const markdown = (text, widgets = {}) => blocks(text).map(block => {
  const lines = block.split('\n');
  const widget = block.match(/^\{\{([\w-]+)\}\}$/);
  if (widget) return widgets[widget[1]] || '';
  if (/^<(iframe|details|div)\b/.test(block)) return block;
  if (block.startsWith('```')) return `<pre><code>${escapeHtml(lines.slice(1, -1).join('\n'))}</code></pre>`;
  if (block.startsWith('## ')) return `<h3>${inline(block.slice(3))}</h3>`;
  if (block.startsWith('> ')) return `<blockquote>${inline(lines.map(l => l.replace(/^> ?/, '')).join(' '))}</blockquote>`;
  if (MARK.test(block)) return list(lines);
  if (lines.length > 2 && lines.every(l => l.startsWith('|'))) return table(lines);
  return `<p>${inline(lines.join(' '))}</p>`;
}).join('');
