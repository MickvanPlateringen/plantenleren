import { mammalSets } from '../data/mammals.js';
import { herpetofaunaSet } from '../data/herpetofauna.js';
import { fishSet } from '../data/fish.js';
import { mushroomSet } from '../data/mushrooms.js';
import { additionalMushroomSets } from '../data/mushrooms-extra.js';
import { treeSet } from '../data/trees.js';
import { additionalTreeSets } from '../data/trees-extra.js';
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

const mammals3WithFish = {
  ...mammalSets[2],
  name: 'Zoogdieren 3 & vissen 1',
  species: [...mammalSets[2].species, ...fishSet.species]
};
const treeSets = [treeSet, ...additionalTreeSets];
const mushroomSets = [mushroomSet, ...additionalMushroomSets].map(set => ({
  ...set,
  species: set.species.map(item => ({ ...item, isMushroom: true }))
}));
const speciesSets = [...mammalSets.slice(0, 2), mammals3WithFish, herpetofaunaSet, ...mushroomSets, ...treeSets];
const practiceCategories = {
  mammals: { name: 'Zoogdieren', species: mammalSets.flatMap(set => set.species) },
  mushrooms: { name: 'Paddenstoelen', species: mushroomSets.flatMap(set => set.species) },
  trees: { name: 'Bomen', species: treeSets.flatMap(set => set.species) },
  other: { name: 'Overig', species: [...herpetofaunaSet.species, ...fishSet.species] }
};
const familyByGenus = {
  Cervus: 'Cervidae', Dama: 'Cervidae', Capreolus: 'Cervidae',
  Sus: 'Suidae',
  Canis: 'Canidae', Vulpes: 'Canidae', Nyctereutes: 'Canidae',
  Felis: 'Felidae', Lynx: 'Felidae',
  Myodes: 'Cricetidae', Cricetus: 'Cricetidae', Microtus: 'Cricetidae', Arvicola: 'Cricetidae', Ondatra: 'Cricetidae',
  Sorex: 'Soricidae', Crocidura: 'Soricidae',
  Apodemus: 'Muridae', Mus: 'Muridae', Micromys: 'Muridae', Rattus: 'Muridae',
  Erinaceus: 'Erinaceidae', Talpa: 'Talpidae',
  Lepus: 'Leporidae', Oryctolagus: 'Leporidae', Sciurus: 'Sciuridae',
  Plecotus: 'Vespertilionidae', Pipistrellus: 'Vespertilionidae', Myotis: 'Vespertilionidae',
  Nyctalus: 'Vespertilionidae', Eptesicus: 'Vespertilionidae',
  Meles: 'Mustelidae', Neogale: 'Mustelidae', Mustela: 'Mustelidae', Martes: 'Mustelidae', Lutra: 'Mustelidae',
  Procyon: 'Procyonidae', Castor: 'Castoridae', Myocastor: 'Echimyidae',
  Phocoena: 'Phocoenidae', Halichoerus: 'Phocidae', Phoca: 'Phocidae',
  Balaenoptera: 'Balaenopteridae', Megaptera: 'Balaenopteridae',
  Lagenorhynchus: 'Delphinidae', Tursiops: 'Delphinidae',
  Cyprinus: 'Cyprinidae', Rutilus: 'Cyprinidae', Abramis: 'Cyprinidae',
  Tinca: 'Tincidae', Esox: 'Esocidae', Perca: 'Percidae',
  Anguilla: 'Anguillidae', Gasterosteus: 'Gasterosteidae',
  Vipera: 'Viperidae', Natrix: 'Colubridae', Lacerta: 'Lacertidae', Zootoca: 'Lacertidae',
  Anguis: 'Anguidae', Trachemys: 'Emydidae', Pelobates: 'Pelobatidae',
  Bufo: 'Bufonidae', Epidalea: 'Bufonidae', Rana: 'Ranidae', Pelophylax: 'Ranidae',
  Triturus: 'Salamandridae', Salamandra: 'Salamandridae',
  Ichthyosaura: 'Salamandridae', Lissotriton: 'Salamandridae',
  Psathyrella: 'Psathyrellaceae', Coprinellus: 'Psathyrellaceae', Lacrymaria: 'Psathyrellaceae',
  Coprinopsis: 'Psathyrellaceae',
  Coprinus: 'Agaricaceae', Macrolepiota: 'Agaricaceae', Marasmius: 'Marasmiaceae',
  Mycena: 'Mycenaceae', Lactarius: 'Russulaceae', Paxillus: 'Paxillaceae',
  Lepista: 'Tricholomataceae', Hebeloma: 'Hymenogastraceae', Gymnopilus: 'Hymenogastraceae',
  Flammulina: 'Physalacriaceae', Laccaria: 'Hydnangiaceae', Amanita: 'Amanitaceae',
  Clitocybe: 'Clitocybaceae', Volvopluteus: 'Pluteaceae', Pluteus: 'Pluteaceae',
  Rhodocollybia: 'Marasmiaceae', Polyporus: 'Polyporaceae', Cerioporus: 'Polyporaceae',
  Boletus: 'Boletaceae', Imleria: 'Boletaceae', Xylaria: 'Xylariaceae',
  Trametes: 'Polyporaceae', Stereum: 'Stereaceae', Fomitopsis: 'Fomitopsidaceae',
  Daedaleopsis: 'Polyporaceae', Fomes: 'Fomitopsidaceae', Ganoderma: 'Ganodermataceae',
  Bjerkandera: 'Meruliaceae', Laetiporus: 'Laetiporaceae',
  Schizophyllum: 'Schizophyllaceae', Auricularia: 'Auriculariaceae',
  Pleurotus: 'Pleurotaceae', Lycoperdon: 'Agaricaceae', Calvatia: 'Agaricaceae',
  Meripilus: 'Meripilaceae', Geastrum: 'Geastraceae', Scleroderma: 'Sclerodermataceae',
  Calocera: 'Dacrymycetaceae', Helvella: 'Helvellaceae', Aleuria: 'Pyronemataceae',
  Phallus: 'Phallaceae'
};
const visualGroupByGenus = {
  Cervus: 'hoofed mammals', Dama: 'hoofed mammals', Capreolus: 'hoofed mammals', Sus: 'hoofed mammals'
};
const bodyGroupByGenus = {
  Cervus: 'large land mammals', Dama: 'large land mammals', Capreolus: 'large land mammals',
  Sus: 'large land mammals', Canis: 'large land mammals', Vulpes: 'large land mammals',
  Nyctereutes: 'large land mammals', Felis: 'large land mammals', Lynx: 'large land mammals'
};
let mode = 'all';
let gameMode = 'flashcards';
let deck = [];
let cardIndex = 0;
let photoIndex = 0;
let photos = [];
let photoRequest = 0;
const photoPools = new Map();
let round = {};
let streak = 0;
let bestStreak = 0;
let speciesSetId = speciesSets[0].id;
let species = speciesSets[0].species;
let practiceCategoryId = 'mammals';
let optionCount = 4;
let practiceDeck = [];
let practiceCardIndex = 0;
let practiceAnsweredCount = 0;
let practiceRound = 1;
let practiceWrong = [];
let practiceChoices = [];
let practiceRoundCorrect = 0;

const game = document.getElementById('game');
const speciesGrid = document.getElementById('speciesGrid');
const progressBar = document.getElementById('progressBar');
const seen = document.getElementById('seen');
const correct = document.getElementById('correct');
const incorrect = document.getElementById('incorrect');
const best = document.getElementById('best');
const allTab = document.getElementById('allTab');
const hardTab = document.getElementById('hardTab');
const setTabs = [...document.querySelectorAll('.set-tab')];
const activeSetName = document.getElementById('activeSetName');
const flashcardsTab = document.getElementById('flashcardsTab');
const practiceTab = document.getElementById('practiceTab');
const flashcardSettings = document.getElementById('flashcardSettings');
const practiceSettings = document.getElementById('practiceSettings');

const esc = value => {
  const div = document.createElement('div');
  div.textContent = value || '';
  return div.innerHTML;
};

const imageURL = file => 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + encodeURIComponent(file) + '?width=1400';
const sourceURL = file => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file);
const photoTraitLabels = {
  male: 'mannetje',
  female: 'vrouwtje',
  juvenile: 'jong exemplaar',
  adult: 'volwassen',
  side: 'zijaanzicht',
  front: 'vooraanzicht',
  rear: 'achteraanzicht',
  closeup: 'detailopname',
  above: 'bovenaanzicht',
  below: 'onderaanzicht'
};
const shuffle = items => {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
};

function photoIdentity(photo) {
  if (photo.file) return photo.file.replace(/_/g, ' ').toLowerCase();
  if (!photo.url) return '';

  const path = new URL(photo.url).pathname.split('/');
  const thumbnailIndex = path.indexOf('thumb');
  const file = thumbnailIndex >= 0 ? path[thumbnailIndex + 3] : path[path.length - 1];
  return decodeURIComponent(file).replace(/_/g, ' ').toLowerCase();
}

function getPhotoTraits(photo) {
  const text = `${photo.file || ''} ${photo.description || ''} ${(photo.categories || []).join(' ')}`
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2');
  const traits = new Set(photo.traits || []);
  const rules = [
    ['male', /\b(males?|mâles?|machos?|männlich|männchen|mannetjes?|stag|bucks?|bulls?|boars?|rams?|bock)\b|♂/i],
    ['female', /\b(females?|femelles?|hembras?|weiblich|weibchen|vrouwtjes?|does?|cows?|sows?|ewes?|vixens?)\b|♀/i],
    ['juvenile', /\b(juveniles?|young|calves?|pups?|cubs?|kittens?|kits?|fawns?|lambs?|foals?|piglets?|babies|infants?|chicks?|juvenil|joven|cría|cria|cachorro|jungtier|jung|jeune|jong|kalf|welp|big|veulen)\b/i],
    ['adult', /\b(adults?|mature|full-grown|fully grown|adulto|adulte|erwachsen|volwassen)\b/i],
    ['side', /\b(side view|side views|side profile|lateral aspect|lateral view|lateral profile|seitenansicht|zijaanzicht|profil|perfil)\b/i],
    ['front', /\b(front view|front-facing|frontal view|frontal aspect|viewed from the front|facing camera|head-on|frontal|vooraanzicht)\b/i],
    ['rear', /\b(rear view|back view|from behind|dorsal aspect|dorsal view|seen from behind|achteraanzicht)\b/i],
    ['closeup', /\b(portrait|headshot|close-up|closeup)\b/i],
    ['above', /\b(overhead|from above|viewed from above|top view|above view)\b/i],
    ['below', /\b(from below|viewed from below|underside|ventral aspect|ventral view)\b/i]
  ];
  rules.forEach(([trait, pattern]) => {
    if (pattern.test(text)) traits.add(trait);
  });
  if (/\b(growth stages|stages of growth|etapas de crecimiento|entwicklungsstadien)\b/i.test(text)) {
    traits.add('juvenile');
    traits.add('adult');
  }
  return [...traits];
}

function metadataText(value = '') {
  return new DOMParser().parseFromString(value, 'text/html').body.textContent.trim();
}

async function fetchCommonsPhotos(item, fromCategory = false, searchTerm = item.latin) {
  const params = new URLSearchParams({
    action: 'query',
    generator: fromCategory ? 'categorymembers' : 'search',
    prop: 'imageinfo',
    iiprop: 'url|mime|extmetadata',
    iiurlwidth: '1400',
    format: 'json',
    origin: '*'
  });
  if (fromCategory) {
    params.set('gcmtitle', `Category:${searchTerm}`);
    params.set('gcmnamespace', '6');
    params.set('gcmlimit', '50');
  } else {
    params.set('gsrsearch', `intitle:"${searchTerm}"`);
    params.set('gsrnamespace', '6');
    params.set('gsrlimit', '50');
  }
  const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
  if (!response.ok) throw new Error(`Wikimedia Commons gaf HTTP ${response.status}.`);

  const result = await response.json();
  if (result.error) throw new Error(result.error.info || 'Wikimedia Commons gaf een fout.');

  return Object.values(result.query?.pages || {}).flatMap(page => {
    const info = page.imageinfo && page.imageinfo[0];
    if (!info) return [];
    const isImage = info.mime?.startsWith('image/') && info.mime !== 'image/svg+xml';
    const metadata = info.extmetadata || {};
    const description = metadataText(metadata.ImageDescription?.value);
    const categories = (metadata.Categories?.value || '').split('|').filter(Boolean);
    const details = `${page.title} ${description} ${categories.join(' ')}`;
    const isMushroom = item.isMushroom;
    const isAnatomicalDrawing = isMushroom && /\b(anatomy|anatomical|cross[- ]section|longitudinal section|structure)\b/i.test(details);
    const isUnwantedImage = /\b(skeleton|skull|stamp|engraving|painting|fossil|taxidermy|skin|pelt|specimen|mounted|mount)\b/i.test(details)
      || (!isMushroom && /\bdead\b/i.test(details))
      || (/\b(illustration|drawing|diagram)\b/i.test(details) && !isAnatomicalDrawing)
      || (isMushroom && /\b(spore|spores|spore print|microscop(?:e|ic|ical|y)|micrograph|scanning electron|SEM)\b/i.test(details));
    if (!isImage || isUnwantedImage || !(info.thumburl || info.url)) return [];

    return [{
      file: page.title.replace(/^File:/, ''),
      url: info.thumburl || info.url,
      source: info.descriptionurl,
      creator: metadataText(metadata.Artist?.value) || 'Wikimedia Commons',
      license: metadataText(metadata.LicenseShortName?.value) || 'Licentie op bronpagina',
      description,
      categories
    }];
  });
}

async function getPhotoPool(item) {
  if (photoPools.has(item.id)) return photoPools.get(item.id);

  if (item.photoGroups) {
    const groups = await Promise.all(item.photoGroups.map(async group => {
      for (const searchTerm of group.searchTerms) {
        const found = await fetchCommonsPhotos(item, false, searchTerm);
        const matching = found.filter(photo => group.matchPattern.test(
          `${photo.file} ${photo.description} ${(photo.categories || []).join(' ')}`
        ));
        if (matching.length) return matching.map(photo => ({ ...photo, groupLabel: group.label }));
      }
      const relatedNames = [...new Set([item.latin, ...(item.photoSearchTerms || [])])];
      for (const relatedName of relatedNames) {
        const related = await fetchCommonsPhotos(item, false, relatedName);
        const matching = related.filter(photo => group.matchPattern.test(
          `${photo.file} ${photo.description} ${(photo.categories || []).join(' ')}`
        ));
        if (matching.length) return matching.map(photo => ({ ...photo, groupLabel: group.label }));
      }
      throw new Error(`Geen bruikbare foto gevonden voor ${item.name}: ${group.label}.`);
    }));
    const seen = new Set();
    const selected = groups.map(group => {
      const photo = group.find(candidate => !seen.has(photoIdentity(candidate)));
      if (!photo) throw new Error(`De fotogroepen voor ${item.name} bevatten geen drie verschillende foto's.`);
      seen.add(photoIdentity(photo));
      return photo;
    });
    photoPools.set(item.id, selected);
    return selected;
  }

  let pool = item.photos.map(photo => ({ ...photo, traits: getPhotoTraits(photo) }));
  const existing = new Set(pool.map(photoIdentity));
  const addUniquePhotos = additional => {
    pool = pool.concat(additional.filter(photo => {
      const identity = photoIdentity(photo);
      if (!identity || existing.has(identity)) return false;
      existing.add(identity);
      return true;
    }));
  };
  if (pool.length < 2) addUniquePhotos(await fetchCommonsPhotos(item));
  if (pool.length < 2) addUniquePhotos(await fetchCommonsPhotos(item, true));
  const alternativeNames = [...(item.photoSearchTerms || []), item.name];
  for (const searchTerm of alternativeNames) {
    if (pool.length >= 2) break;
    addUniquePhotos(await fetchCommonsPhotos(item, false, searchTerm));
  }
  if (pool.length < 2) {
    throw new Error(`Er zijn minder dan twee bruikbare foto's gevonden voor ${item.name}, ook niet via alternatieve namen.`);
  }

  photoPools.set(item.id, pool);
  return pool;
}

async function selectPhotos(item) {
  if (item.photoGroups) return getPhotoPool(item);

  const pool = await getPhotoPool(item);
  const maxCount = Math.min(5, pool.length);
  const count = 2 + Math.floor(Math.random() * (maxCount - 1));
  const remaining = shuffle(pool);
  const selected = [];
  const coveredTraits = new Set();

  while (selected.length < count) {
    const scored = remaining.map(photo => ({
      photo,
      score: getPhotoTraits(photo).filter(trait => !coveredTraits.has(trait)).length
    }));
    const bestScore = Math.max(...scored.map(candidate => candidate.score));
    const bestCandidates = scored.filter(candidate => candidate.score === bestScore);
    const choice = bestCandidates[Math.floor(Math.random() * bestCandidates.length)].photo;
    selected.push(choice);
    getPhotoTraits(choice).forEach(trait => coveredTraits.add(trait));
    remaining.splice(remaining.indexOf(choice), 1);
  }
  return selected;
}

function answerMarkup(item) {
  const features = item.features.map(feature => `<li>${esc(feature)}</li>`).join('');
  const facts = item.facts.map(fact => `<li>${esc(fact)}</li>`).join('');
  const mushroomFields = item.edibility ? [
    ['Kenmerkend voor herkenning', item.recognition],
    ['Historie', item.history],
    ['Eetbaarheid en giftigheid', item.edibility],
    ['Leefgebied en groeisubstraat', item.habitat],
    ['Verschijningsperiode', item.season],
    ['Sporenprint', item.sporePrint],
    ['Mogelijke verwisselingen', item.lookalikes]
  ].map(([label, value]) => `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`).join('') : '';
  const treeFields = item.treeDetails ? [
    ['Hoogte', item.treeDetails.height],
    ['Breedte', item.treeDetails.width],
    ['Schors', item.treeDetails.bark],
    ['Bloeitijd', item.treeDetails.flowering],
    ['Verspreiding', item.treeDetails.distribution],
    ['Lijkt op', item.treeDetails.lookalikes],
    ['Eetbaarheid en bereiding', item.treeDetails.edibility],
    ['Historische betekenis', item.treeDetails.history],
    ['Zo identificeer je de boom', item.treeDetails.identification],
    ['Mogelijke leeftijd', item.treeDetails.lifespan]
  ].map(([label, value]) => `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`).join('') : '';
  const safetyNotice = item.edibility
    ? '<p class="safety-notice">Alleen bedoeld om soorten te leren herkennen. Eet nooit een wilde paddenstoel op basis van deze kaart of een foto; laat determinatie door een deskundige controleren.</p>'
    : '';

  return `<div class="name">${esc(item.name)}</div>
    <div class="latin">${esc(item.latin)}</div>
    <div class="actions" id="ratingActions" style="display:none"><button class="btn wrong-button" onclick="rate(false)">✕ Nog oefenen</button><button class="btn good" onclick="rate(true)">✓ Wist ik</button></div>
    <div class="learning-notes">
      <section class="learning-section">
        <h3>${item.isTree ? 'Herkenning en determinatie' : 'Herkenningskenmerken'}</h3>
        <ul>${features}</ul>
      </section>
      <section class="learning-section facts-section">
        <h3>Natuurinformatie</h3>
        ${safetyNotice}
        <dl class="species-facts">
          ${item.treeDetails ? treeFields : `<div><dt>Grootte</dt><dd>${esc(item.size)}</dd></div>
          <div><dt>Hoeveel komen ze voor</dt><dd>${esc(item.abundance)}</dd></div>`}
          <div><dt>Zeldzaamheid</dt><dd>${esc(item.rarity)}</dd></div>
          <div><dt>Wanneer zie je ze</dt><dd>${esc(item.viewing)}</dd></div>
          ${item.isTree ? '' : `<div><dt>Rol in het ecosysteem</dt><dd>${esc(item.ecosystemRole)}</dd></div>`}
          ${facts ? `<div><dt>Interessante feiten</dt><dd><ul>${facts}</ul></dd></div>` : ''}
          ${mushroomFields}
          ${item.isTree ? '' : `<div><dt>Bijzonder verhaal</dt><dd>${esc(item.story)}</dd></div>`}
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

function buildPracticeDeck(items) {
  const questions = [];
  while (questions.length < 25) questions.push(...shuffle(items));
  return questions.slice(0, 25);
}

function buildPracticeChoices(item) {
  const items = practiceCategories[practiceCategoryId].species;
  const genus = item.latin.split(' ')[0];
  const family = item.family || familyByGenus[genus];
  const visualGroup = item.visualGroup || visualGroupByGenus[genus];
  const bodyGroup = item.bodyGroup || bodyGroupByGenus[genus];
  const sameGenus = items.filter(candidate => candidate.id !== item.id && candidate.latin.split(' ')[0] === genus);
  const sameFamily = family
    ? items.filter(candidate => candidate.id !== item.id
      && candidate.latin.split(' ')[0] !== genus
      && (candidate.family || familyByGenus[candidate.latin.split(' ')[0]]) === family)
    : [];
  const relatedIds = new Set([...sameGenus, ...sameFamily].map(candidate => candidate.id));
  const sameVisualGroup = visualGroup
    ? items.filter(candidate => candidate.id !== item.id
      && !relatedIds.has(candidate.id)
      && (candidate.visualGroup || visualGroupByGenus[candidate.latin.split(' ')[0]]) === visualGroup)
    : [];
  const similarIds = new Set([...relatedIds, ...sameVisualGroup.map(candidate => candidate.id)]);
  const sameBodyGroup = bodyGroup
    ? items.filter(candidate => candidate.id !== item.id
      && !similarIds.has(candidate.id)
      && (candidate.bodyGroup || bodyGroupByGenus[candidate.latin.split(' ')[0]]) === bodyGroup)
    : [];
  const allSimilarIds = new Set([...similarIds, ...sameBodyGroup.map(candidate => candidate.id)]);
  const remaining = shuffle(items.filter(candidate => candidate.id !== item.id && !allSimilarIds.has(candidate.id)));
  const distractors = [...shuffle(sameGenus), ...shuffle(sameFamily), ...shuffle(sameVisualGroup), ...shuffle(sameBodyGroup), ...remaining].slice(0, optionCount - 1);
  return shuffle([item, ...distractors]);
}

function startPractice() {
  practiceDeck = buildPracticeDeck(practiceCategories[practiceCategoryId].species);
  practiceRound = 1;
  streak = 0;
  bestStreak = 0;
  startPracticeRound();
}

function startPracticeRound() {
  practiceCardIndex = 0;
  practiceAnsweredCount = 0;
  practiceWrong = [];
  practiceRoundCorrect = 0;
  renderPracticeCard();
}

function renderPracticeCard() {
  if (practiceCardIndex >= practiceDeck.length) {
    finishPracticeRound();
    return;
  }

  const item = practiceDeck[practiceCardIndex];
  practiceChoices = buildPracticeChoices(item);
  const request = ++photoRequest;
  photoIndex = 0;
  photos = [];
  game.innerHTML = `<div class="photo"><img id="animalImage" alt="Foto van een soort"><div class="loader" id="loader"><div class="spinner"></div>Foto laden…</div></div><div class="photo-controls"><button class="photo-arrow" id="previousPhoto" type="button" aria-label="Vorige foto" onclick="changePhoto(-1)">‹</button><span id="photoCounter" aria-live="polite"></span><button class="photo-arrow" id="nextPhoto" type="button" aria-label="Volgende foto" onclick="changePhoto(1)">›</button></div><div class="credit"><span id="photoAttribution"></span><a id="photoSource" target="_blank" rel="noopener">Bron</a></div><div class="content"><div class="eyebrow">Ronde ${practiceRound} · vraag ${practiceCardIndex + 1} van ${practiceDeck.length}</div><div class="question">Welke soort is dit?</div><div class="practice-options">${practiceChoices.map((choice, index) => `<button class="practice-option" data-choice-id="${esc(choice.id)}" onclick="answerPractice(${index})">${esc(choice.name)}</button>`).join('')}</div><div id="practiceResponse" aria-live="polite"></div></div>`;

  selectPhotos(item).then(selectedPhotos => {
    if (request !== photoRequest || item !== practiceDeck[practiceCardIndex]) return;
    photos = selectedPhotos;
    showPhoto(item);
  }).catch(error => {
    if (request !== photoRequest || item !== practiceDeck[practiceCardIndex]) return;
    console.error(`Foto's laden mislukt voor ${item.name}.`, error);
    showPhotoError(error, item);
  });
  updateUI();
}

function answerPractice(choiceIndex) {
  const item = practiceDeck[practiceCardIndex];
  const selected = practiceChoices[choiceIndex];
  if (!item || !selected || document.querySelector('.practice-option:disabled')) return;

  const isCorrect = selected.id === item.id;
  document.querySelectorAll('.practice-option').forEach(button => {
    button.disabled = true;
    if (button.dataset.choiceId === item.id) button.classList.add('correct');
    else if (button.dataset.choiceId === selected.id && !isCorrect) button.classList.add('incorrect');
  });
  if (isCorrect) {
    practiceRoundCorrect++;
  } else {
    practiceWrong.push(item);
  }
  practiceAnsweredCount++;
  recordLearningAnswer(item, isCorrect);

  const response = document.getElementById('practiceResponse');
  response.innerHTML = `<p class="practice-feedback">${isCorrect ? 'Goed gedaan!' : `Het juiste antwoord is ${esc(item.name)}.`}</p><button class="btn primary practice-next" onclick="nextPracticeQuestion()">${practiceCardIndex + 1 === practiceDeck.length ? 'Bekijk ronde' : 'Volgende vraag'}</button>`;
  updateUI();
}

function nextPracticeQuestion() {
  practiceCardIndex++;
  renderPracticeCard();
}

function finishPracticeRound() {
  updateUI();
  if (practiceWrong.length) {
    game.innerHTML = `<div class="finish"><div class="emoji">🌱</div><div class="eyebrow">Ronde ${practiceRound} voltooid</div><h1>${practiceRoundCorrect} van ${practiceDeck.length} goed</h1><p>${practiceWrong.length} ${practiceWrong.length === 1 ? 'vraag komt' : 'vragen komen'} terug in de volgende ronde.</p><div class="actions"><button class="btn primary" onclick="retryPracticeWrong()">Start ronde ${practiceRound + 1} · ${practiceWrong.length} vragen</button></div></div>`;
  } else {
    game.innerHTML = `<div class="finish"><div class="emoji">🏆</div><div class="eyebrow">Alles goed beantwoord</div><h1>Goed gedaan!</h1><p>Je hebt alle vragen uit de laatste ronde goed beantwoord. Dat kostte ${practiceRound} ${practiceRound === 1 ? 'ronde' : 'rondes'}.</p><div class="actions"><button class="btn primary" onclick="startPractice()">Nieuwe oefenronde</button></div></div>`;
    syncNow(true);
  }
}

function retryPracticeWrong() {
  practiceDeck = shuffle(practiceWrong);
  practiceRound++;
  startPracticeRound();
}

function recordLearningAnswer(item, isCorrect) {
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
  saveProgress();
  scheduleSync();
}

function renderCard() {
  if (cardIndex >= deck.length) {
    finish();
    return;
  }

  const item = deck[cardIndex];
  const request = ++photoRequest;
  photoIndex = 0;
  photos = [];
  game.innerHTML = `<div class="photo"><img id="animalImage" alt="Foto van een soort"><div class="loader" id="loader"><div class="spinner"></div>Foto laden…</div></div><div class="photo-controls"><button class="photo-arrow" id="previousPhoto" type="button" aria-label="Vorige foto" onclick="changePhoto(-1)">‹</button><span id="photoCounter" aria-live="polite"></span><button class="photo-arrow" id="nextPhoto" type="button" aria-label="Volgende foto" onclick="changePhoto(1)">›</button></div><div class="credit"><span id="photoAttribution"></span><a id="photoSource" target="_blank" rel="noopener">Bron</a></div><div class="content"><div class="eyebrow">Kaart ${cardIndex + 1} van ${deck.length}</div><div class="question" id="question">Welke soort is dit?</div><div class="answer" id="answer">${answerMarkup(item)}</div><div class="actions" id="revealActions"><button class="btn primary" onclick="reveal()">Toon antwoord</button></div></div>`;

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
  selectPhotos(item).then(selectedPhotos => {
    if (request !== photoRequest || item !== deck[cardIndex]) return;
    photos = selectedPhotos;
    showPhoto(item);
  }).catch(error => {
    if (request !== photoRequest || item !== deck[cardIndex]) return;
    console.error(`Foto's laden mislukt voor ${item.name}.`, error);
    showPhotoError(error, item);
  });
  updateUI();
}

function showPhotoError(error, item) {
  const image = document.getElementById('animalImage');
  const loader = document.getElementById('loader');
  const reason = error instanceof Error ? error.message : String(error);
  image.classList.remove('ready');
  image.removeAttribute('src');
  loader.style.display = '';
  const requirement = item?.photoGroups ? "Alle drie de benodigde foto's" : "Minimaal 2 foto's";
  loader.textContent = `${requirement} konden niet worden geladen: ${reason}`;
  document.getElementById('photoCounter').textContent = '0 / 0';
  document.getElementById('photoAttribution').textContent = 'Foto niet beschikbaar';
  document.getElementById('photoSource').removeAttribute('href');
  document.getElementById('previousPhoto').disabled = true;
  document.getElementById('nextPhoto').disabled = true;
}

function showPhoto(item = deck[cardIndex]) {
  if (!photos.length) {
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
  const photo = photos[photoIndex];
  const image = document.getElementById('animalImage');
  const loader = document.getElementById('loader');
  const previousButton = document.getElementById('previousPhoto');
  const nextButton = document.getElementById('nextPhoto');

  image.classList.remove('ready');
  image.alt = `Foto van ${item?.name || 'een soort'}${photo.groupLabel ? `: ${photo.groupLabel}` : ''}`;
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

  document.getElementById('photoCounter').textContent = `${photoIndex + 1} / ${photos.length}`;
  const traits = getPhotoTraits(photo).map(trait => photoTraitLabels[trait]).filter(Boolean);
  const variant = traits.length ? ` · ${traits.join(', ')}` : '';
  const groupLabel = photo.groupLabel ? `${photo.groupLabel} · ` : '';
  document.getElementById('photoAttribution').textContent = `${groupLabel}${photo.creator} · ${photo.license}${variant}`;
  document.getElementById('photoSource').href = photo.source || sourceURL(photo.file);
  previousButton.disabled = photos.length < 2;
  nextButton.disabled = photos.length < 2;
}

function changePhoto(direction) {
  const item = gameMode === 'practice' ? practiceDeck[practiceCardIndex] : deck[cardIndex];
  if (!item || photos.length < 2) return;
  photoIndex = (photoIndex + direction + photos.length) % photos.length;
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
  recordLearningAnswer(item, isCorrect);
  round[item.id] = isCorrect;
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
  if (gameMode === 'practice') {
    seen.textContent = `${practiceAnsweredCount} / ${practiceDeck.length}`;
    correct.textContent = practiceRoundCorrect;
    incorrect.textContent = practiceWrong.length;
    best.textContent = bestStreak;
    document.getElementById('streak').textContent = streak;
    progressBar.style.width = (practiceDeck.length ? practiceAnsweredCount / practiceDeck.length * 100 : 0) + '%';
    return;
  }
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

function setGameMode(nextMode) {
  gameMode = nextMode;
  const practice = nextMode === 'practice';
  flashcardsTab.classList.toggle('active', !practice);
  practiceTab.classList.toggle('active', practice);
  flashcardsTab.setAttribute('aria-pressed', String(!practice));
  practiceTab.setAttribute('aria-pressed', String(practice));
  flashcardSettings.hidden = practice;
  practiceSettings.hidden = !practice;
  document.getElementById('progressPanel').hidden = practice;
  activeSetName.textContent = practice ? practiceCategories[practiceCategoryId].name : speciesSets.find(set => set.id === speciesSetId).name;
  if (practice) startPractice();
  else restart();
}

function setPracticeCategory(categoryId) {
  if (!practiceCategories[categoryId]) return;
  practiceCategoryId = categoryId;
  document.querySelectorAll('.category-tab').forEach(button => {
    const active = button.dataset.categoryId === categoryId;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  activeSetName.textContent = practiceCategories[categoryId].name;
  if (gameMode === 'practice') startPractice();
}

function setOptionCount(count) {
  if (![4, 6].includes(count)) return;
  optionCount = count;
  document.querySelectorAll('[data-option-count]').forEach(button => {
    const active = Number(button.dataset.optionCount) === count;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  if (gameMode === 'practice') startPractice();
}

function setSpeciesSet(nextSetId) {
  const nextSet = speciesSets.find(set => set.id === nextSetId);
  if (!nextSet) return;
  speciesSetId = nextSetId;
  species = nextSet.species;
  setTabs.forEach(tab => {
    const active = tab.dataset.setId === nextSetId;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-pressed', String(active));
  });
  activeSetName.textContent = nextSet.name;
  mode = 'all';
  allTab.classList.add('active');
  hardTab.classList.remove('active');
  restart();
}

function restart() {
  if (gameMode === 'practice') {
    startPractice();
    return;
  }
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

window.addEventListener('progress-updated', () => {
  if (gameMode === 'flashcards') restart();
});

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
  setGameMode,
  setPracticeCategory,
  setOptionCount,
  answerPractice,
  nextPracticeQuestion,
  retryPracticeWrong,
  startPractice,
  setSpeciesSet,
  signIn,
  signOut,
  signUp,
  syncNow
});

updateAccountUI();
renderGrid();
restart();
