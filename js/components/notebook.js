// Shows the notes of my internals-notebook repo inside this site, in this site's look.
// notebook/ is an exact copy of that repo's sections/ and drawings/ folders. Never edit it here: edit the repo, then copy again.
const frame = (src, title) => `<div class="drawing"><iframe src="notebook/${src}" title="${title}"></iframe></div>`;

export const loadNote = async folder => {
  const reply = await fetch(`notebook/sections/${folder}/README.md`);
  if (!reply.ok) throw new Error(`${folder}: ${reply.status}`);
  return (await reply.text())
    .replace(/^# .*\n/, '') // the page shows the title itself
    .replace(/\[Back to the notebook\]\(\.\.\/\.\.\/\)( · )?/, '')
    .replace(/\]\(\.\.\/([\w-]+)\/\)/g, '](#$1)')
    .replace(/<iframe src="\.\.\/\.\.\/([^"]+)" title="([^"]*)"[^>]*><\/iframe>/g, (_, src, title) => frame(src, title))
    .replace(/!\[([^\]]*)\]\(\.\/([^)]+)\)/g, (_, title, src) => frame(`sections/${folder}/${src}`, title));
};

// A drawing is a page of its own, so hand it this site's colours, font and css/drawing.css.
// If the browser won't let us in, it simply keeps its own look.
const COLOURS = ['--bg', '--soft', '--rule', '--ink', '--mut', '--blue', '--sans'];
const dress = f => {
  const ready = () => f.classList.add('ready');
  let page;
  try { page = f.contentDocument; } catch { /* not allowed in */ }
  if (!page) return ready();
  const root = page.documentElement, site = getComputedStyle(document.documentElement);
  COLOURS.forEach(c => root.style.setProperty(c, site.getPropertyValue(c)));
  root.style.colorScheme = site.colorScheme;
  const link = href => {
    const l = page.createElementNS('http://www.w3.org/1999/xhtml', 'link');
    l.rel = 'stylesheet';
    l.href = href;
    root.append(l);
    return l;
  };
  link(document.querySelector('link[href*="fonts.googleapis.com/css2"]').href);
  const look = link(new URL('css/drawing.css', document.baseURI).href);
  look.onload = look.onerror = ready;
  const size = root.viewBox?.baseVal; // a plain picture can't set its own height
  if (size?.width) f.style.aspectRatio = `${size.width}/${size.height}`;
};

export const dressDrawings = root =>
  root.querySelectorAll('.drawing iframe').forEach(f => f.addEventListener('load', () => dress(f)));
