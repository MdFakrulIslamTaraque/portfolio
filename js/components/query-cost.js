// The query cost game: 30 days x 10 columns, one square per GiB. Used on the home page and inside a blog post.
export const queryCostHtml = `<div class="lab">
  <label><span>Days you need: <b class="days"></b></span><input type="range" min="1" max="30" value="7"></label>
  <div class="row"><button class="part" aria-pressed="false">Partition by day</button><button class="cols" aria-pressed="false">Pick 2 columns</button></div>
  <p aria-live="polite"><span class="big scan"></span><br><span class="why"></span></p>
  <div class="grid" aria-hidden="true">${'<i></i>'.repeat(300)}</div><pre></pre></div>`;

const why = (part, cols) =>
  !part && !cols ? 'Asking for fewer days changes nothing yet: the whole table is read.'
  : !part ? 'Only two columns are read, but still for all 30 days.'
  : !cols ? 'Only the days you asked for are read, in every column.'
  : 'Only the days and columns you need.';

export const playQueryCost = root => root.querySelectorAll('.lab').forEach(lab => {
  const q = s => lab.querySelector(s), on = s => q(s).getAttribute('aria-pressed') === 'true';
  const cells = [...q('.grid').children];
  const draw = () => {
    const days = +q('input').value, part = on('.part'), cols = on('.cols');
    const readDays = part ? days : 30, readCols = cols ? 2 : 10;
    cells.forEach((c, i) => c.classList.toggle('on', i % 30 >= 30 - readDays && Math.floor(i / 30) < readCols));
    q('.days').textContent = days;
    q('.scan').textContent = `${readDays * readCols} GiB read`;
    q('.why').textContent = why(part, cols);
    q('pre').textContent = `SELECT ${cols ? 'campaign_id, clicks' : '*'}\nFROM ad_stats${part ? '  -- partitioned by day' : ''}\nWHERE day > DATE_SUB(CURRENT_DATE(), INTERVAL ${days} DAY)`;
  };
  for (const s of ['.part', '.cols']) q(s).onclick = () => { q(s).setAttribute('aria-pressed', !on(s)); draw(); };
  q('input').oninput = draw;
  draw();
});
