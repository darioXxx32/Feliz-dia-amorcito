'use strict';

const get = id => document.getElementById(id);
const music = get('music');
const paper = get('scroll');
const ink = get('ink');
const lines = [...ink.children].map(element => ({element, text: element.textContent}));
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
try {
  if (localStorage.getItem('amorcito-calm-v1') === 'true') document.body.classList.add('calm');
} catch { /* La carta también se puede leer sin almacenamiento local. */ }
const quiet = () => reducedMotion.matches || document.body.classList.contains('calm');

// Adaptación de las estrellas de cuberoy/starfall (MIT, starfall-LICENSE.txt).
// Un conjunto fijo de luces evita crear nodos en cada fotograma.
if (!quiet()) {
  for (let i = 0; i < 42; i++) {
    const dot = document.createElement('i');
    dot.style.left = Math.random() * 100 + '%';
    dot.style.top = Math.random() * 100 + '%';
    dot.style.setProperty('--size', 1.4 + Math.random() * 2.5 + 'px');
    dot.style.setProperty('--drift', (Math.random() - .5) * 65 + 'px');
    dot.style.setProperty('--time', 3 + Math.random() * 5 + 's');
    dot.style.setProperty('--delay', -Math.random() * 9 + 's');
    get('lights').append(dot);
  }
}

let timer, noticeTimer, rollTimer;
let follow = true;
let finished = false;
let silent = false;
let paragraph = 0;
let position = 0;

function updateSound() {
  const playing = !music.paused && !music.ended;
  get('sound-label').textContent = playing ? 'Pausar música' : 'Poner música';
  get('sound').classList.toggle('playing', playing);
}
function playSong() {
  get('notice').hidden = true;
  music.play().catch(error => {
    if (error.name === 'AbortError') return;
    updateSound();
    get('notice').textContent = 'La música no empezó. Toca «Poner música» para intentarlo de nuevo.';
    get('notice').hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => get('notice').hidden = true, 5000);
  });
}

function finish() {
  clearTimeout(timer);
  finished = true;
  for (const {element, text} of lines) {
    element.classList.remove('writing');
    element.textContent = text;
    element.hidden = false;
  }
  get('ending').hidden = false;
  get('complete').hidden = true;
  get('restart').hidden = false;
  ink.removeAttribute('aria-busy');
}

function write() {
  if (finished) return;
  if (quiet()) return finish();
  const {element, text} = lines[paragraph];
  if (position === 0) {
    element.hidden = false;
    element.classList.add('writing');
  }
  const character = text[position++];
  element.textContent = text.slice(0, position);
  // Se sigue la línea recién escrita solo mientras la lectora no se haya desplazado.
  if (follow && (position % 4 === 1 || position === text.length)) {
    const bottom = element.getBoundingClientRect().bottom;
    const edge = window.innerHeight * .78;
    if (bottom > edge) window.scrollBy(0, bottom - edge);
  }
  let delay = /[.!?]/.test(character) ? 320 : /[,¿]/.test(character) ? 135 : 43;
  if (position === text.length) {
    element.classList.remove('writing');
    if (++paragraph === lines.length) return finish();
    delay = 730;
    position = 0;
  }
  timer = setTimeout(write, delay);
}

function openLetter(withMusic) {
  silent = !withMusic;
  music.volume = .52;
  if (withMusic) playSong();
  get('cover').hidden = true;
  get('letter').hidden = false;
  get('controls').hidden = false;
  get('complete').hidden = false;
  get('restart').hidden = true;
  get('ending').hidden = true;
  document.body.classList.add('reading');
  window.scrollTo(0, 0);
  get('greeting').focus({preventScroll:true});
  finished = false;
  follow = true;
  paragraph = position = 0;
  if (quiet()) return finish();
  for (const {element} of lines) {
    element.hidden = true;
    element.textContent = '';
  }
  ink.setAttribute('aria-busy', 'true');
  paper.classList.add('unrolling');
  rollTimer = setTimeout(() => paper.classList.remove('unrolling'), 900);
  timer = setTimeout(write, 860);
}

function replay() {
  clearTimeout(timer);
  clearTimeout(rollTimer);
  paper.classList.remove('unrolling');
  music.currentTime = 0;
  openLetter(!silent);
}

get('open').addEventListener('click', () => openLetter(true));
get('silent').addEventListener('click', () => openLetter(false));
get('sound').addEventListener('click', () => {
  silent = !music.paused;
  if (silent) music.pause();
  else playSong();
});
for (const event of ['playing', 'pause', 'ended']) music.addEventListener(event, updateSound);
get('complete').addEventListener('click', () => {
  finish();
  get('restart').focus({preventScroll:true});
});
get('again').addEventListener('click', replay);
get('restart').addEventListener('click', replay);
for (const event of ['wheel', 'touchmove']) {
  window.addEventListener(event, () => follow = false, {passive:true});
}
window.addEventListener('keydown', event => {
  if (['PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown', ' '].includes(event.key)) follow = false;
});
reducedMotion.addEventListener('change', () => {
  if (quiet() && !get('letter').hidden) finish();
});
window.addEventListener('pagehide', () => music.pause());
