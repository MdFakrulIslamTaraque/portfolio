// The ID card: who I am on the front, what I do on the back. Turns on hover, on tap, or with the button below it.
import { profile, card } from '../data/profile.js';
import { sketch } from '../lib/sketches.js';

export const mountIdCard = el => {
  el.innerHTML = `<div class="strap"></div><div class="clip"></div>
   <div class="flip">
    <div class="face front"><div class="bar">Data platforms</div>
     <img src="photo.jpg" width="132" height="132" alt="${profile.name}">
     <b class="name">${profile.name}</b><span class="role">${profile.role}</span>
     <dl>${card.front.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
    <div class="face back"><div class="bar">What I do</div>
     <ul>${card.back.map(x => `<li>${sketch(x.icon)}<span><b>${x.title}</b>${x.text}</span></li>`).join('')}</ul></div>
   </div>
   <button class="turn">See what I do</button>`;

  const faces = el.querySelectorAll('.face'), button = el.querySelector('.turn'), flip = el.querySelector('.flip');
  let turned = false;
  const turn = to => {
    turned = to;
    el.classList.toggle('turned', to);
    faces[0].setAttribute('aria-hidden', to);
    faces[1].setAttribute('aria-hidden', !to);
    button.textContent = to ? 'See who I am' : 'See what I do';
  };
  turn(false);
  button.onclick = () => turn(!turned);
  // A mouse turns it by hovering; a finger turns it by tapping.
  flip.onpointerenter = e => e.pointerType === 'mouse' && turn(true);
  flip.onpointerleave = e => e.pointerType === 'mouse' && turn(false);
  flip.onpointerup = e => e.pointerType !== 'mouse' && turn(!turned);
};
