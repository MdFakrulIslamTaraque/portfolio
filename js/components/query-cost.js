// The query cost game: 30 days x 10 columns, one square per GiB. Used on the home page and inside a blog post.
// Until the table is partitioned, fewer days save nothing. Moving the slider then shows why: the days the reader
// tried to drop fade and spring back, and a hint points at the button that fixes it.
export const queryCostHtml = `<div class="lab">
  <label><span>Days you need: <b class="days"></b></span><input type="range" min="1" max="30" value="7"></label>
  <div class="row"><button class="part" aria-pressed="false">Partition by day</button><button class="cols" aria-pressed="false">Pick 2 columns</button></div>
  <div class="hint" role="status"><div><p></p></div></div>
  <p aria-live="polite"><span class="big scan"></span><br><span class="why"></span></p>
  <div class="grid" aria-hidden="true">${'<i></i>'.repeat(300)}</div><pre></pre></div>`;

const QUIET = 180; // milliseconds without a slider move before the squares answer

const why = (part, cols) =>
  !part && !cols ? 'The whole table is read.'
  : !part ? 'Only two columns are read, but still for all 30 days.'
  : !cols ? 'Only the days you asked for are read, in every column.'
  : 'Only the days and columns you need.';

export const playQueryCost = root => root.querySelectorAll('.lab').forEach(lab => {
  const q = s => lab.querySelector(s), on = s => q(s).getAttribute('aria-pressed') === 'true';
  const cells = [...q('.grid').children];
  let timer;
  const draw = () => {
    const days = +q('input').value, part = on('.part'), cols = on('.cols');
    const readDays = part ? days : 30, readCols = cols ? 2 : 10;
    cells.forEach((c, i) => c.classList.toggle('on', i % 30 >= 30 - readDays && Math.floor(i / 30) < readCols));
    q('.days').textContent = days;
    q('.scan').textContent = `${readDays * readCols} GiB read`;
    q('.why').textContent = why(part, cols);
    q('pre').textContent = `SELECT ${cols ? 'campaign_id, clicks' : '*'}\nFROM ad_stats${part ? '  -- partitioned by day' : ''}\nWHERE day > DATE_SUB(CURRENT_DATE(), INTERVAL ${days} DAY)`;
  };
  const stuck = () => !on('.part') && +q('input').value < 30;
  const hint = open => {
    lab.classList.toggle('stuck', open);
    const text = `Still ${on('.cols') ? 60 : 300} GiB. Without partitions, BigQuery reads all 30 days. Partition the table first.`;
    if (open && q('.hint p').textContent !== text) q('.hint p').textContent = text;
  };
  const springBack = () => {
    const days = +q('input').value;
    cells.forEach((c, i) => c.classList.toggle('tried', stuck() && i % 30 < 30 - days && c.classList.contains('on')));
  };
  q('.grid').addEventListener('animationend', e => e.target.classList.remove('tried'));
  for (const s of ['.part', '.cols']) q(s).onclick = () => {
    q(s).setAttribute('aria-pressed', !on(s));
    draw();
    hint(lab.classList.contains('stuck') && stuck());
  };
  q('input').oninput = () => {
    draw();
    hint(stuck());
    cells.forEach(c => c.classList.remove('tried'));
    clearTimeout(timer);
    timer = setTimeout(springBack, QUIET);
  };
  draw();
});
