import { mammalSets } from '../data/mammals.js';
import { difficulty, learning, saveProgress } from './progress.js';
import {
  backdropClose,
  closeAccount,
  openAccount,
  saveConfig,
  scheduleSync,
  signIn,
  signOut,
  signUp,
  syncNow,
  updateAccountUI
} from './supabase.js';

let mode = 'all';
let deck = [];
let cardIndex = 0;
let photoIndex = 0;
let round = {};
let streak = 0;
let bestStreak = 0;
let speciesSetId = 'zoogdieren-1';
let species = mammalSets.find(set => set.id === speciesSetId).species;

const game = document.getElementById('game');
const speciesGrid = document.getElementById('speciesGrid');
const progressBar = document.getElementById('progressBar');
const seen = document.getElementById('seen');
const correct = document.getElementById('correct');
const incorrect = document.getElementById('incorrect');
const best = document.getElementById('best');
const allTab = document.getElementById('allTab');
const hardTab = document.getElementById('hardTab');
const mammals1Tab = document.getElementById('mammals1Tab');
const mammals2Tab = document.getElementById('mammals2Tab');
const mammals3Tab = document.getElementById('mammals3Tab');
const activeSetName = document.getElementById('activeSetName');

const esc = value => {
  const div = document.createElement('div');
  div.textContent = value || '';
  return div.innerHTML;
};

const imageURL = file => 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + encodeURIComponent(file) + '?width=1400';
const sourceURL = file => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file);
const shuffle = items => [...items].sort(() => Math.random() - 0.5);

function answerMarkup(item) {
  const features = item.features.map(feature => `<li>${esc(feature)}</li>`).join('');
  const facts = item.facts.map(fact => `<li>${esc(fact)}</li>`).join('');

  return `<div class="name">${esc(item.name)}</div>
    <div class="latin">${esc(item.latin)}</div>
    <div class="actions" id="ratingActions" style="display:none"><button class="btn wrong-button" onclick="rate(false)">✕ Nog oefenen</button><button class="btn good" onclick="rate(true)">✓ Wist ik</button></div>
    <div class="learning-notes">
      <section class="learning-section">
        <h3>Herkenningskenmerken</h3>
        <ul>${features}</ul>
      </section>
      <section class="learning-section facts-section">
        <h3>Natuurinformatie</h3>
        <dl class="species-facts">
          <div><dt>Grootte</dt><dd>${esc(item.size)}</dd></div>
          <div><dt>Hoeveel komen ze voor</dt><dd>${esc(item.abundance)}</dd></div>
          <div><dt>Zeldzaamheid</dt><dd>${esc(item.rarity)}</dd></div>
          <div><dt>Wanneer zie je ze</dt><dd>${esc(item.viewing)}</dd></div>
          <div><dt>Rol in het ecosysteem</dt><dd>${esc(item.ecosystemRole)}</dd></div>
          ${facts ? `<div><dt>Interessante feiten</dt><dd><ul>${facts}</ul></dd></div>` : ''}
          <div><dt>Bijzonder verhaal</dt><dd>${esc(item.story)}</dd></div>
        </dl>
      </section>
    </div>`;
}

function buildDeck() {
  let selected = species;
  if (mode === 'hard') {
    const practiced = species.filter(item => learning[item.id]);
    if (practiced.length) {
      selected = [...practiced].sort((a, b) => difficulty(b) - difficulty(a)).slice(0, 8);
    }
  }
  return shuffle(selected);
}

function renderCard() {
  if (cardIndex >= deck.length) {
    finish();
    return;
  }

  const item = deck[cardIndex];
  photoIndex = 0;
  game.innerHTML = `<div class="photo"><img id="animalImage" alt="Foto van een zoogdier"><div class="loader" id="loader"><div class="spinner"></div>Foto laden…</div></div><div class="photo-controls"><button class="photo-arrow" id="previousPhoto" type="button" aria-label="Vorige foto" onclick="changePhoto(-1)">‹</button><span id="photoCounter" aria-live="polite"></span><button class="photo-arrow" id="nextPhoto" type="button" aria-label="Volgende foto" onclick="changePhoto(1)">›</button></div><div class="credit"><span id="photoAttribution"></span><a id="photoSource" target="_blank" rel="noopener">Bron</a></div><div class="content"><div class="eyebrow">Kaart ${cardIndex + 1} van ${deck.length}</div><div class="question" id="question">Welk zoogdier is dit?</div><div class="answer" id="answer">${answerMarkup(item)}</div><div class="actions" id="revealActions"><button class="btn primary" onclick="reveal()">Toon antwoord</button></div></div>`;

  const image = document.getElementById('animalImage');
  let swipeStart = null;
  image.addEventListener('touchstart', event => {
    swipeStart = event.changedTouches[0].clientX;
  }, { passive: true });
  image.addEventListener('touchend', event => {
    if (swipeStart === null) return;
    const distance = event.changedTouches[0].clientX - swipeStart;
    swipeStart = null;
    if (Math.abs(distance) > 45) changePhoto(distance < 0 ? 1 : -1);
  }, { passive: true });
  showPhoto(item);
  updateUI();
}

function showPhoto(item = deck[cardIndex]) {
  if (!item.photos.length) {
    const image = document.getElementById('animalImage');
    const loader = document.getElementById('loader');
    image.classList.remove('ready');
    image.removeAttribute('src');
    loader.style.display = '';
    loader.textContent = 'Geen foto beschikbaar.';
    document.getElementById('photoCounter').textContent = '0 / 0';
    document.getElementById('photoAttribution').textContent = 'Foto nog niet toegevoegd';
    document.getElementById('photoSource').removeAttribute('href');
    document.getElementById('previousPhoto').disabled = true;
    document.getElementById('nextPhoto').disabled = true;
    return;
  }
  const photo = item.photos[photoIndex];
  const image = document.getElementById('animalImage');
  const loader = document.getElementById('loader');
  const previousButton = document.getElementById('previousPhoto');
  const nextButton = document.getElementById('nextPhoto');

  image.classList.remove('ready');
  loader.style.display = '';
  loader.innerHTML = '<div class="spinner"></div>Foto laden…';
  image.onload = () => {
    image.classList.add('ready');
    loader.style.display = 'none';
  };
  image.onerror = () => {
    loader.textContent = 'Foto kon niet worden geladen.';
  };
  image.src = photo.url || imageURL(photo.file);

  document.getElementById('photoCounter').textContent = `${photoIndex + 1} / ${item.photos.length}`;
  document.getElementById('photoAttribution').textContent = `${photo.creator} · ${photo.license}`;
  document.getElementById('photoSource').href = photo.source || sourceURL(photo.file);
  previousButton.disabled = item.photos.length < 2;
  nextButton.disabled = item.photos.length < 2;
}

function changePhoto(direction) {
  const item = deck[cardIndex];
  if (!item || item.photos.length < 2) return;
  photoIndex = (photoIndex + direction + item.photos.length) % item.photos.length;
  showPhoto(item);
}

function reveal() {
  document.getElementById('question').style.display = 'none';
  document.getElementById('answer').classList.add('visible');
  document.getElementById('revealActions').style.display = 'none';
  document.getElementById('ratingActions').style.display = 'flex';
}

function rate(isCorrect) {
  const item = deck[cardIndex];
  learning[item.id] ??= { seen: 0, correct: 0, incorrect: 0, last_seen: null, updated_at: null };
  const progress = learning[item.id];
  progress.seen++;
  progress.last_seen = progress.updated_at = new Date().toISOString();
  if (isCorrect) {
    progress.correct++;
    streak++;
    bestStreak = Math.max(bestStreak, streak);
  } else {
    progress.incorrect++;
    streak = 0;
  }
  round[item.id] = isCorrect;
  saveProgress();
  scheduleSync();
  cardIndex++;
  renderGrid();
  renderCard();
}

function renderGrid() {
  speciesGrid.innerHTML = '';
  species.forEach((item, index) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (round[item.id] === true ? ' correct' : round[item.id] === false ? ' incorrect' : '');
    dot.textContent = index + 1;
    speciesGrid.appendChild(dot);
  });
}

function updateUI() {
  const results = Object.values(round);
  const correctCount = results.filter(Boolean).length;
  seen.textContent = `${results.length} / ${deck.length}`;
  correct.textContent = correctCount;
  incorrect.textContent = results.length - correctCount;
  best.textContent = bestStreak;
  document.getElementById('streak').textContent = streak;
  progressBar.style.width = (deck.length ? cardIndex / deck.length * 100 : 0) + '%';
}

function finish() {
  const results = Object.values(round);
  const correctCount = results.filter(Boolean).length;
  game.innerHTML = `<div class="finish"><div class="emoji">${correctCount === deck.length ? '🏆' : '🌿'}</div><div class="eyebrow">Ronde voltooid</div><h1>${correctCount} van ${deck.length} goed</h1><p>De vaak fout beantwoorde soorten krijgen meer prioriteit in de moeilijke stand.</p><div class="actions"><button class="btn secondary" onclick="setMode('hard')">Moeilijke soorten</button><button class="btn primary" onclick="restart()">Nieuwe ronde</button></div></div>`;
  updateUI();
  syncNow(true);
}

function setMode(nextMode) {
  mode = nextMode;
  allTab.classList.toggle('active', nextMode === 'all');
  hardTab.classList.toggle('active', nextMode === 'hard');
  restart();
}

function setSpeciesSet(nextSetId) {
  const nextSet = mammalSets.find(set => set.id === nextSetId);
  if (!nextSet) return;
  speciesSetId = nextSetId;
  species = nextSet.species;
  mammals1Tab.classList.toggle('active', nextSetId === 'zoogdieren-1');
  mammals2Tab.classList.toggle('active', nextSetId === 'zoogdieren-2');
  mammals3Tab.classList.toggle('active', nextSetId === 'zoogdieren-3');
  activeSetName.textContent = nextSet.name;
  mode = 'all';
  allTab.classList.add('active');
  hardTab.classList.remove('active');
  restart();
}

function restart() {
  deck = buildDeck();
  cardIndex = 0;
  round = {};
  streak = 0;
  bestStreak = 0;
  renderGrid();
  renderCard();
}

window.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeAccount();
  if (!['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    if (event.key === 'ArrowLeft') changePhoto(-1);
    if (event.key === 'ArrowRight') changePhoto(1);
  }
  if (event.code === 'Space' && !['INPUT', 'BUTTON'].includes(document.activeElement.tagName)) {
    const answer = document.getElementById('answer');
    if (answer && !answer.classList.contains('visible')) {
      event.preventDefault();
      reveal();
    }
  }
  const ratingActions = document.getElementById('ratingActions');
  if (ratingActions && ratingActions.style.display === 'flex') {
    if (event.key === '1') rate(false);
    if (event.key === '2') rate(true);
  }
});

window.addEventListener('progress-updated', restart);

Object.assign(window, {
  backdropClose,
  closeAccount,
  changePhoto,
  openAccount,
  rate,
  reveal,
  restart,
  saveConfig,
  setMode,
  setSpeciesSet,
  signIn,
  signOut,
  signUp,
  syncNow
});

updateAccountUI();
renderGrid();
restart();
