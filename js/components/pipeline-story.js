// The pipeline story fills the screen and stays there until its steps are read. The step changes when the reader
//   scrolls or swipes  one step per movement; before the first step or after the last one, the page moves on
//   waits              after WAIT, unless the cursor rests on the step or a finger has touched it
//   presses            a step name, the next button, or the arrow, page and space keys
import { story } from '../data/story.js';

const WAIT = 12000;  // milliseconds a step stays before the next one opens
const READ = 800;    // milliseconds a step stays before a scroll or swipe can leave it
const TICK = 200;
const PAUSE = 160;   // a wheel that has been quiet this long is starting a new movement
const AGAIN = 1200;  // a wheel that never goes quiet may move one more step after this long
const SWIPE = 40;    // pixels a finger travels before it counts as a swipe
const SHAKE = 10;    // pixels a resting finger may drift and still count as holding
const LONG = 400;    // milliseconds after which a touch is a hold, not a tap
const RECENT = 300;  // milliseconds after a wheel or finger movement in which the page may still be moving because of it
const NEAR = 80;     // pixels short of a full screen at which the story takes over, so the menu never covers it
const LAST = story.length - 1;

const runners = {
  racks: '<g class="b" style="stroke:var(--red)"><path d="M312 34h40v76h-40zM360 34h40v76h-40zM408 34h40v76h-40z"/><path d="M320 50h24M320 66h24M320 82h24M368 50h24M368 66h24M368 82h24M416 50h24M416 66h24M416 82h24"/></g>',
  box: '<g class="r"><path d="M330 36h100v74H330z"/><path class="s" d="M344 50h34v13h-34zM344 74h52v13h-52z"/><path class="n" d="M404 48l14 9-14 9z"/></g>',
};
const route = 'M146 74H380V200H164';
const tank = 'M334 164c0-16 92-16 92 0v62c0 16-92 16-92 0z';

const picture = `<svg viewBox="0 0 480 272" role="img" aria-label="Data moves from sources, through the job runner, into the warehouse and on to dashboards">
  <defs><clipPath id="tank"><path d="${tank}"/></clipPath></defs>
  <path class="b n" d="M146 74H296M380 114V148M326 200H164M172 192l-9 8 9 8M289 66l9 8-9 8M372 140l8 9 8-9"/>
  <g class="b"><path d="M44 38h92v72H44z"/><path class="s" d="M54 48h72v12H54zM54 68h72v12H54zM54 88h48v12H54z"/></g>
  <g class="runner"></g>
  <path class="b" d="${tank}"/>
  <g clip-path="url(#tank)"><rect class="level" x="330" y="150" width="100" height="90"/></g>
  <path class="b n" d="${tank}M334 164c0 16 92 16 92 0M334 185c0 16 92 16 92 0M334 206c0 16 92 16 92 0"/>
  <g class="b"><path d="M28 158h126v80H28z"/><path class="s" d="M46 208h16v18H46zM72 194h16v32H72zM98 182h16v44H98zM124 170h16v56h-16z"/></g>
  <g class="dots"></g>
  <text x="90" y="134">Ads, job feeds, SQL</text><text class="runner-label" x="380" y="20"></text><text x="380" y="262">BigQuery</text><text x="91" y="262">Dashboards</text></svg>`;

const chapter = c => `<div class="chapter"><h3>${c.title}</h3><p>${c.text}</p>
  <p class="figure"><span class="big">${c.big}</span> ${c.label}</p><p class="question">${c.question}</p></div>`;

export const mountStory = track => {
  track.innerHTML = `<div class="hold-still"><div class="in telling">
    <h2>It started with one refresh a day</h2>
    <div class="tabs">${story.map((c, i) => `<button class="tab" aria-label="Step ${i + 1}: ${c.title}"><i></i>${i + 1}<span>.&nbsp;${c.title}</span></button>`).join('')}</div>
    <div class="step"><div class="chapters">${story.map(chapter).join('')}</div><div class="stage">${picture}</div></div>
    <div class="row turns"><button class="next main"></button><span class="status"></span></div>
    <p class="heard" aria-live="polite"></p></div></div>`;

  const q = s => track.querySelector(s), all = s => [...track.querySelectorAll(s)];
  const box = q('.hold-still'), step = q('.step'), tabs = all('.tab'), bars = all('.tab i'), chapters = all('.chapter');
  const hasCursor = matchMedia('(hover:hover) and (pointer:fine)').matches; // some phones claim hover alone
  const noMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let at = -1, waited = 0, shown = 0, held = false;
  let pinned = false, stride = 0, before = 0;
  let byHand = false, leaving = 0, stopping = false, touch = null;
  let lastWheel = 0, lastMove = 0, lastHand = 0, lastScroll = 0;

  const show = i => {
    if (i === at) return;
    at = i;
    waited = shown = 0;
    held = false;
    const c = story[i];
    chapters.forEach((x, k) => x.classList.toggle('on', k === i));
    tabs.forEach((x, k) => k === i ? x.setAttribute('aria-current', 'step') : x.removeAttribute('aria-current'));
    q('.runner').innerHTML = runners[c.runner];
    q('.runner-label').textContent = c.runnerLabel;
    q('.level').style.transform = `scaleY(${c.read})`;
    q('.dots').innerHTML = Array.from({ length: c.dots }, (_, k) =>
      `<circle r="5"><animateMotion dur="${c.seconds}s" begin="${-(k * c.seconds / c.dots)}s" repeatCount="indefinite" path="${route}"/></circle>`).join('');
    q('.next').textContent = c.next;
    paint();
  };

  // --- where the page is ---
  const scrolled = () => -track.getBoundingClientRect().top;  // 0 when the story starts to fill the screen
  const filling = (s = scrolled()) => pinned && s >= -2 && s <= LAST * stride + 2;
  const settle = () => scrollBy({ top: at * stride - scrolled(), behavior: 'instant' });
  const go = i => { show(i); if (pinned) settle(); };
  const onScroll = () => {
    if (!pinned) return;
    const now = performance.now();
    let s = scrolled();
    if (now - lastScroll > PAUSE) stopping = false;
    lastScroll = now;
    // A wheel or finger that runs into the story from above stops at the step on show, however fast it came, and the
    // step then resists the rest of that movement. It never pulls back a page that is leaving the story, or one moved
    // by something this code can't see, such as the scrollbar or a wheel turned over the scrollbar.
    const arriving = before < -2 && s > before && s >= -NEAR;
    const out = at === 0 && s < 0 || at === LAST && s > LAST * stride;
    const drifting = filling(before) && !out && Math.abs(s - at * stride) > 2 && (stopping || now - lastHand < RECENT);
    if (byHand && !leaving && (arriving || drifting)) {
      settle();
      s = scrolled();
      if (arriving) {
        stopping = true;
        lastMove = lastWheel = now;
        if (touch) touch.own = touch.used = true;
      }
    }
    if (!filling(s)) leaving = 0;
    before = s;
    document.documentElement.classList.toggle('focused', filling(s)); // hides the top menu
    show(Math.min(LAST, Math.max(0, Math.round(s / stride))));
  };
  const fit = () => {
    const reading = filling(); // a phone's address bar can resize the page mid-story: stay on the same step
    track.classList.add('pinned');
    pinned = q('.telling').offsetHeight + 16 <= box.clientHeight;
    track.classList.toggle('pinned', pinned);
    stride = Math.round(box.clientHeight * .6);
    track.style.height = pinned ? `${box.clientHeight + LAST * stride}px` : '';
    if (reading && pinned) settle();
    before = scrolled();
    document.documentElement.classList.toggle('focused', filling(before));
  };

  // --- scrolling and swiping: one movement, one step ---
  const ends = way => at + way < 0 || at + way > LAST;
  const tooSoon = way => way > 0 && shown < READ;
  const onWheel = e => {
    byHand = true;
    const now = performance.now(), fresh = now - lastWheel > PAUSE || now - lastMove > AGAIN, way = Math.sign(e.deltaY);
    lastWheel = lastHand = now;
    if (!filling() || !way || e.ctrlKey || leaving === way) return;
    leaving = 0;
    if (fresh && !tooSoon(way)) {
      if (ends(way)) { leaving = way; return; }
      lastMove = now;
      go(at + way);
    }
    if (e.cancelable) e.preventDefault();
  };
  const onTouchMove = e => {
    byHand = true;
    lastHand = performance.now();
    if (!touch) return;
    const across = touch.x - e.touches[0].clientX, down = touch.y - e.touches[0].clientY, way = Math.sign(down);
    if (Math.hypot(across, down) > SHAKE) touch.moved = true;
    if (!filling() || e.touches.length > 1) return;
    if (touch.own === undefined) {
      touch.own = Math.abs(down) >= Math.abs(across) && (!ends(way) || tooSoon(way));
      leaving = touch.own ? 0 : way;
    }
    if (!touch.own) return;
    if (e.cancelable) e.preventDefault();
    if (touch.used || Math.abs(down) < SWIPE || ends(way) || tooSoon(way)) return;
    touch.used = true;
    go(at + way);
  };
  const keys = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 };
  const onKey = e => {
    byHand = false;
    const way = e.key === ' ' && e.shiftKey ? -1 : keys[e.key];
    if (!way || !filling() || ends(way) || e.key === ' ' && e.target.closest('a,button')) return;
    e.preventDefault();
    press(at + way);
  };

  // --- waiting ---
  const onScreen = () => {
    if (pinned) return filling();
    const r = step.getBoundingClientRect(), middle = (r.top + r.bottom) / 2;
    return middle > 0 && middle < innerHeight;
  };
  const resting = () => held || hasCursor && step.matches(':hover') || !!track.querySelector(':focus-visible');
  const paint = () => {
    track.classList.toggle('held', held);
    bars.forEach((b, k) => b.style.transform = `scaleX(${k < at || at === LAST ? 1 : k > at ? 0 : noMotion ? 1 : waited / WAIT})`);
    const move = hasCursor ? 'Scroll' : 'Swipe up';
    q('.status').textContent = at === LAST ? `${move} to carry on.`
      : resting() ? `Held. ${move} for the next step.`
      : hasCursor || noMotion ? `${move} for the next step.` : 'Touch to hold, swipe up for the next step.';
  };
  setInterval(() => {
    if (document.hidden || !onScreen()) return;
    shown += TICK;
    if (!noMotion && at < LAST && !resting()) waited += TICK;
    if (waited >= WAIT) go(at + 1); else paint();
  }, TICK);

  // --- pressing ---
  const press = i => { go(i); q('.heard').textContent = `Step ${i + 1} of ${story.length}: ${story[i].title}`; };
  tabs.forEach((t, i) => t.onclick = () => press(i));
  q('.next').onclick = () => at < LAST ? press(at + 1) : track.closest('section').nextElementSibling.scrollIntoView();

  // --- holding with a finger: it holds on touch, and stays held after the finger lifts. A second tap lets go ---
  const onTouchStart = e => {
    const { clientX: x, clientY: y } = e.touches[0];
    touch = { x, y, time: performance.now(), step: at, wasHeld: held, holds: box.contains(e.target) && !e.target.closest('a,button') };
    if (touch.holds) { held = true; paint(); }
  };
  const onTouchEnd = () => {
    if (!touch?.holds || touch.step !== at) return; // a swipe to another step already let go
    const tapped = !touch.moved && performance.now() - touch.time < LONG;
    if (touch.moved) held = touch.wasHeld;
    else if (tapped && touch.wasHeld) held = false;
    touch.holds = false;
    paint();
  };

  // passive:false lets the story use a movement itself instead of scrolling the page
  addEventListener('wheel', onWheel, { passive: false });
  addEventListener('touchstart', onTouchStart, { passive: true });
  addEventListener('touchmove', onTouchMove, { passive: false });
  addEventListener('touchend', onTouchEnd);
  addEventListener('touchcancel', onTouchEnd);
  addEventListener('pointerdown', () => byHand = false, true);
  addEventListener('keydown', onKey);
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', fit);
  show(0);
  fit();
  document.fonts?.ready.then(fit);
};
