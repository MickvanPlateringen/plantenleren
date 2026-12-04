import { speciesSets } from '../data/species-sets.js';

const API_URL = 'https://commons.wikimedia.org/w/api.php';
const CATALOG_URL = 'data/approved-photos.json';
const DRAFT_KEY = 'soortenleren-photo-review-v1';
const VISION_MODEL = 'Xenova/clip-vit-base-patch32';
const VISION_MODEL_URL = 'https://esm.sh/@huggingface/transformers@3.7.2?bundle';
const MAX_VISION_CANDIDATES = 8;
const ANIMAL_IMAGE_LABELS = [
  'a photograph of a live animal',
  'a photograph of a dead animal carcass',
  'a photograph of an animal skull or skeleton',
  'a photograph of a taxidermy or stuffed animal'
];
const FORBIDDEN_ANIMAL_TERMS = [
  'skull', 'skeleton', 'carcass', 'corpse', 'dead', 'roadkill',
  'taxidermy', 'stuffed', 'trophy', 'bones', 'bone'
];
const allSpecies = speciesSets.flatMap(set => set.species.map(item => ({ ...item, setName: set.name })));
const tasks = allSpecies.map(item => ({ item }));

const taskSelect = document.getElementById('taskSelect');
const candidateList = document.getElementById('candidateList');
const searchStatus = document.getElementById('searchStatus');
const selectionStatus = document.getElementById('selectionStatus');
const folderStatus = document.getElementById('folderStatus');
const chooseFolderButton = document.getElementById('chooseFolder');
const searchButton = document.getElementById('searchCandidates');
const autoCurateButton = document.getElementById('autoCurate');
const stopCuratingButton = document.getElementById('stopCurating');
const approveButton = document.getElementById('approveSelection');
const automationStatus = document.getElementById('automationStatus');
const taskDrafts = new Map();
let activeTaskIndex = 0;
let candidates = [];
let projectDirectory = null;
let approvedCatalog = { version: 1, species: {} };
let catalogLoadError = '';
let visionClassifier = null;
let isAutoCurating = false;
let stopAutoCuration = false;
let lastCommonsRequestAt = 0;

function escapeHtml(value) {
  const element = document.createElement('span');
  element.textContent = value || '';
  return element.innerHTML;
}

function taskKey(task) {
  return task.item.id;
}

function getTaskDraft(task) {
  const key = taskKey(task);
  if (!taskDrafts.has(key)) {
    const previousDrafts = [...taskDrafts.entries()]
      .filter(([previousKey]) => previousKey.startsWith(`${key}:`))
      .map(([, draft]) => draft);
    taskDrafts.set(key, {
      selected: [...new Set(previousDrafts.flatMap(draft => draft.selected || []))],
      metadata: Object.assign({}, ...previousDrafts.map(draft => draft.metadata || {}))
    });
  }
  return taskDrafts.get(key);
}

function saveDraft() {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({
      activeTaskIndex,
      drafts: [...taskDrafts.entries()]
    }));
  } catch (error) {
    console.warn('Fotobeoordeling kon niet lokaal als concept worden opgeslagen.', error);
    selectionStatus.textContent = 'Concept niet opgeslagen in browseropslag.';
    selectionStatus.classList.add('error');
  }
}

function loadDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}');
    activeTaskIndex = Number.isInteger(saved.activeTaskIndex)
      ? Math.min(Math.max(saved.activeTaskIndex, 0), tasks.length - 1)
      : 0;
    if (Array.isArray(saved.drafts)) {
      saved.drafts.forEach(([key, draft]) => {
        if (typeof key === 'string' && Array.isArray(draft?.selected) && draft.metadata && typeof draft.metadata === 'object') {
          taskDrafts.set(key, draft);
        }
      });
    }
  } catch (error) {
    console.warn('Eerder fotobeoordelingsconcept kon niet worden gelezen.', error);
  }
}

function getTask() {
  return tasks[activeTaskIndex];
}

function fileTitleFromPhoto(photo) {
  if (photo.file) return photo.file;
  if (!photo.url) return null;
  try {
    const path = new URL(photo.url).pathname.split('/').filter(Boolean);
    const thumbIndex = path.indexOf('thumb');
    let filename = thumbIndex >= 0 ? path[thumbIndex + 3] : path[path.length - 1];
    filename = decodeURIComponent(filename || '').replace(/^\d+px-/, '');
    return filename || null;
  } catch {
    return null;
  }
}

function metadataText(value) {
  if (!value) return '';
  const element = document.createElement('div');
  element.innerHTML = value;
  return element.textContent.trim();
}

function makeCandidate(page, fallback = {}) {
  const info = page.imageinfo?.[0];
  if (!info?.thumburl || !info?.mime?.startsWith('image/')) return null;
  const metadata = info.extmetadata || {};
  const file = page.title.replace(/^File:/i, '');
  const source = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`;
  const creator = metadataText(metadata.Artist?.value) || fallback.creator || '';
  const license = metadataText(metadata.LicenseShortName?.value || metadata.UsageTerms?.value) || fallback.license || '';
  const licenseUrl = metadata.LicenseUrl?.value || fallback.licenseUrl || '';
  const description = metadataText(metadata.ImageDescription?.value);
  return {
    id: file.toLowerCase(),
    file,
    thumburl: info.thumburl,
    originalUrl: info.url,
    source,
    creator,
    license,
    licenseUrl,
    description,
    categories: (metadata.Categories?.value || '').split('|').filter(Boolean)
  };
}

async function commonsRequest(parameters) {
  const wait = Math.max(0, 200 - (Date.now() - lastCommonsRequestAt));
  if (wait) await new Promise(resolve => setTimeout(resolve, wait));
  lastCommonsRequestAt = Date.now();
  const url = new URL(API_URL);
  Object.entries({ ...parameters, format: 'json', formatversion: 2, origin: '*' })
    .forEach(([key, value]) => url.searchParams.set(key, value));
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Wikimedia Commons antwoordde met HTTP ${response.status}.`);
  const data = await response.json();
  if (data.error) throw new Error(data.error.info || 'Wikimedia Commons kon het verzoek niet verwerken.');
  return data;
}

function normalizedText(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function containsExactName(text, name) {
  const normalized = normalizedText(text);
  const sought = normalizedText(name);
  return Boolean(sought) && ` ${normalized} `.includes(` ${sought} `);
}

function addSpeciesMatch(candidate, item) {
  const names = [item.latin, ...(item.photoSearchTerms || [])].filter(Boolean);
  const matches = [];
  names.forEach((name, index) => {
    const isPrimaryName = index === 0;
    if (candidate.categories.some(category => containsExactName(category, name))) {
      matches.push({ score: isPrimaryName ? 100 : 80, reason: `Exacte naam in Commons-categorie (${name})`, level: 'Sterke match' });
    }
    if (containsExactName(candidate.description, name)) {
      matches.push({ score: isPrimaryName ? 90 : 70, reason: `Exacte naam in beschrijving (${name})`, level: 'Sterke match' });
    }
    if (containsExactName(candidate.file, name)) {
      matches.push({ score: isPrimaryName ? 60 : 40, reason: `Exacte naam in bestandsnaam (${name})`, level: 'Controleer match' });
    }
  });
  const bestMatch = matches.sort((a, b) => b.score - a.score)[0];
  return bestMatch ? { ...candidate, ...bestMatch } : null;
}

async function getFileInformation(titles, item) {
  const uniqueTitles = [...new Set(titles.filter(Boolean))].slice(0, 50);
  if (!uniqueTitles.length) return [];
  const data = await commonsRequest({
    action: 'query',
    titles: uniqueTitles.map(title => `File:${title}`).join('|'),
    prop: 'imageinfo',
    iiprop: 'url|mime|extmetadata',
    iiurlwidth: '1000'
  });
  return (data.query?.pages || [])
    .map(page => makeCandidate(page))
    .filter(Boolean)
    .map(candidate => addSpeciesMatch(candidate, item))
    .filter(Boolean);
}

function searchTermsForTask(task) {
  return [task.item.latin, ...(task.item.photoSearchTerms || []), task.item.commonsName].filter(Boolean);
}

function preselectCandidates(task) {
  const draft = getTaskDraft(task);
  const selected = new Set(draft.selected);
  if (selected.size >= 3) return 0;

  const recommendations = candidates
    .filter(candidate => candidate.level === 'Sterke match'
      && candidate.creator?.trim()
      && candidate.license?.trim()
      && !selected.has(candidate.id))
    .sort((a, b) => b.score - a.score);
  let added = 0;
  for (const candidate of recommendations) {
    if (selected.size >= 3) break;
    selected.add(candidate.id);
    added++;
  }
  if (added) {
    draft.selected = [...selected];
    saveDraft();
  }
  return added;
}

async function searchCommons(task) {
  const terms = [...new Set(searchTermsForTask(task))].slice(0, 5);
  const results = [];
  const seen = new Set();
  for (const term of terms) {
    const data = await commonsRequest({
      action: 'query',
      generator: 'search',
      gsrnamespace: '6',
      gsrsearch: `filetype:bitmap "${term}"`,
      gsrlimit: '30',
      prop: 'imageinfo',
      iiprop: 'url|mime|extmetadata',
      iiurlwidth: '1000'
    });
    for (const page of data.query?.pages || []) {
      const photoCandidate = makeCandidate(page);
      if (!photoCandidate) continue;
      const candidate = addSpeciesMatch(photoCandidate, task.item);
      if (candidate && !seen.has(candidate.id)) {
        seen.add(candidate.id);
        results.push(candidate);
      }
    }
  }
  return results.sort((a, b) => b.score - a.score).slice(0, 40);
}

function hasForbiddenAnimalText(candidate) {
  const text = normalizedText([candidate.file, candidate.description, ...candidate.categories].join(' '));
  return FORBIDDEN_ANIMAL_TERMS.some(term => containsExactName(text, term));
}

async function loadVisionClassifier() {
  if (visionClassifier) return visionClassifier;
  setAutomationStatus('Beeldmodel laden; de eerste download kan even duren…');
  const { pipeline } = await import(VISION_MODEL_URL);
  visionClassifier = await pipeline('zero-shot-image-classification', VISION_MODEL);
  return visionClassifier;
}

async function classifyAnimalImage(classifier, candidate) {
  const results = await classifier(candidate.thumburl, ANIMAL_IMAGE_LABELS);
  const liveResult = results.find(result => result.label === ANIMAL_IMAGE_LABELS[0]);
  const strongestRejectedScore = Math.max(...results
    .filter(result => result.label !== ANIMAL_IMAGE_LABELS[0])
    .map(result => result.score));
  const liveScore = liveResult?.score || 0;
  return {
    candidate,
    liveScore,
    accepted: liveScore >= 0.55 && liveScore - strongestRejectedScore >= 0.2
  };
}

async function getAutomaticCandidates(task) {
  const titles = (task.item.photos || []).map(fileTitleFromPhoto).filter(Boolean);
  const existing = await getFileInformation(titles, task.item);
  const searched = await searchCommons(task);
  const known = new Set();
  return [...existing, ...searched]
    .filter(candidate => {
      if (known.has(candidate.id)) return false;
      known.add(candidate.id);
      return candidate.level === 'Sterke match'
        && candidate.creator?.trim()
        && candidate.license?.trim()
        && (!isAnimal(task.item) || !hasForbiddenAnimalText(candidate));
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_VISION_CANDIDATES);
}

function isAnimal(item) {
  return !item.isMushroom && !item.isTree && !item.isPlant;
}

async function selectAutomaticPhotos(task, classifier) {
  const available = await getAutomaticCandidates(task);
  if (available.length < 3) {
    return { photos: [], reason: `slechts ${available.length} sterke kandidaten met maker en licentie` };
  }

  if (!isAnimal(task.item)) return { photos: available.slice(0, 3) };

  const results = [];
  const imageErrors = [];
  for (const candidate of available) {
    try {
      results.push(await classifyAnimalImage(classifier, candidate));
    } catch (error) {
      imageErrors.push(`${candidate.file}: ${error.message}`);
    }
  }
  const safePhotos = results
    .filter(result => result.accepted)
    .sort((a, b) => b.liveScore - a.liveScore || b.candidate.score - a.candidate.score)
    .slice(0, 3)
    .map(result => ({ ...result.candidate, liveScore: result.liveScore }));
  if (safePhotos.length < 3) {
    const errorNote = imageErrors.length
      ? `; beeldcontrolefouten: ${imageErrors.slice(0, 2).join(', ')}${imageErrors.length > 2 ? ` en ${imageErrors.length - 2} meer` : ''}`
      : '';
    return { photos: [], reason: `slechts ${safePhotos.length} dierenfoto’s voldeden aan de lokale levende-diercontrole${errorNote}` };
  }
  return { photos: safePhotos };
}

function renderCandidates() {
  const task = getTask();
  const draft = getTaskDraft(task);
  if (!candidates.length) {
    candidateList.innerHTML = '<div class="empty">Nog geen kandidaten. Zoek op Commons om afbeeldingen te bekijken.</div>';
    updateSelectionStatus();
    return;
  }
  candidateList.innerHTML = candidates.map((candidate, index) => {
    const metadata = draft.metadata[candidate.id] || {};
    const creator = metadata.creator ?? candidate.creator;
    const license = metadata.license ?? candidate.license;
    const licenseUrl = metadata.licenseUrl ?? candidate.licenseUrl;
    const checked = draft.selected.includes(candidate.id);
    return `<article class="candidate${checked ? ' selected' : ''}" data-candidate-index="${index}">
      <img class="candidate-image" src="${escapeHtml(candidate.thumburl)}" alt="Kandidaat ${escapeHtml(candidate.file)}" loading="lazy">
      <div class="candidate-body">
        <p class="candidate-title">${escapeHtml(candidate.file)}</p>
        <p class="match-badge${candidate.level === 'Sterke match' ? ' strong' : ''}">${escapeHtml(candidate.level)} · ${escapeHtml(candidate.reason)}</p>
        <label class="candidate-check"><input type="checkbox" data-select="${index}"${checked ? ' checked' : ''}> Selecteren voor goedkeuring</label>
        <div class="metadata-fields">
          <label>Maker<input class="metadata-input" data-meta="creator" value="${escapeHtml(creator)}" autocomplete="off"></label>
          <label>Licentie<input class="metadata-input" data-meta="license" value="${escapeHtml(license)}" autocomplete="off"></label>
          <label>Licentielink<input class="metadata-input" data-meta="licenseUrl" value="${escapeHtml(licenseUrl)}" autocomplete="off"></label>
        </div>
        <a class="candidate-source" href="${escapeHtml(candidate.source)}" target="_blank" rel="noopener">Bekijk bronbestand ↗</a>
      </div>
    </article>`;
  }).join('');
  updateSelectionStatus();
}

function updateSelectionStatus() {
  const task = getTask();
  const selected = getTaskDraft(task).selected;
  const availableSelected = candidates.filter(candidate => selected.includes(candidate.id)).length;
  const requirement = '3 tot en met 5';
  selectionStatus.textContent = `${availableSelected} geselecteerd · vereist: ${requirement}.`;
  if (availableSelected !== selected.length) {
    selectionStatus.textContent += ` ${selected.length - availableSelected} conceptselectie(s) opnieuw ophalen met Commons-zoeken.`;
  }
  selectionStatus.classList.remove('error');
  approveButton.disabled = !catalogReady() || !projectDirectory || availableSelected !== selected.length
    || availableSelected < 3 || availableSelected > 5;
}

function updateAutomationControls(running = isAutoCurating) {
  isAutoCurating = running;
  taskSelect.disabled = running;
  document.getElementById('previousTask').disabled = running || activeTaskIndex === 0;
  document.getElementById('nextTask').disabled = running || activeTaskIndex === tasks.length - 1;
  chooseFolderButton.disabled = running;
  searchButton.disabled = running || !catalogReady();
  approveButton.disabled = running || approveButton.disabled;
  autoCurateButton.disabled = running || !catalogReady() || !projectDirectory;
  stopCuratingButton.disabled = !running;
}

function catalogReady() {
  return !catalogLoadError;
}

function isTaskComplete(task) {
  const record = approvedCatalog.species[task.item.id];
  const photos = record?.photos || [];
  return photos.length >= 3 && photos.length <= 5 && photos.every(photo => photo.creator && photo.license && photo.source && photo.path);
}

function updateProgress() {
  const completeSpecies = allSpecies.filter(item => isTaskComplete({ item })).length;
  document.getElementById('progressCount').textContent = `${completeSpecies} / ${allSpecies.length}`;
}

function renderTask() {
  const task = getTask();
  const draft = getTaskDraft(task);
  taskSelect.value = String(activeTaskIndex);
  document.getElementById('setName').textContent = task.item.setName;
  document.getElementById('speciesName').textContent = task.item.name;
  document.getElementById('latinName').textContent = task.item.latin;
  document.getElementById('reviewGuidance').textContent = 'Controleer de afbeelding, maker en licentie van de voorgeselecteerde sterke matches. Niets wordt opgeslagen totdat je op Goedkeuren en opslaan klikt.';
  document.getElementById('previousTask').disabled = activeTaskIndex === 0;
  document.getElementById('nextTask').disabled = activeTaskIndex === tasks.length - 1;
  candidates = [];
  const titles = (task.item.photos || []).map(fileTitleFromPhoto).filter(Boolean);
  searchStatus.textContent = catalogLoadError || (titles.length ? 'Bestaande foto’s laden…' : 'Kies een projectmap en zoek kandidaten op Commons.');
  searchStatus.classList.toggle('error', Boolean(catalogLoadError));
  renderCandidates();
  saveDraft();
  if (titles.length) {
    getFileInformation(titles, task.item).then(existingCandidates => {
      if (task !== getTask()) return;
      candidates = existingCandidates;
      if (!catalogLoadError) searchStatus.textContent = `${candidates.length} bestaande kandidaat(ten) gevonden. Je kunt extra foto’s zoeken op Commons.`;
      renderCandidates();
    }).catch(error => {
      if (task !== getTask()) return;
      if (!catalogLoadError) {
        searchStatus.textContent = `Bestaande foto’s konden niet worden opgehaald: ${error.message}`;
        searchStatus.classList.add('error');
      }
    });
  }
}

function populateTaskSelector() {
  taskSelect.innerHTML = tasks.map((task, index) => {
    const label = `${task.item.setName} · ${task.item.name}`;
    return `<option value="${index}">${escapeHtml(label)}</option>`;
  }).join('');
}

async function chooseProjectDirectory() {
  if (!window.showDirectoryPicker) {
    folderStatus.textContent = 'Gebruik Chrome of Edge via localhost/HTTPS om een projectmap te kiezen.';
    return;
  }
  try {
    const directory = await window.showDirectoryPicker({ mode: 'readwrite' });
    await directory.getFileHandle('index.html');
    projectDirectory = directory;
    folderStatus.textContent = `Projectmap gekozen: ${directory.name}`;
    folderStatus.classList.remove('error');
    updateSelectionStatus();
    updateAutomationControls();
  } catch (error) {
    if (error.name === 'AbortError') return;
    folderStatus.textContent = `Projectmap niet beschikbaar: ${error.message}`;
    folderStatus.classList.add('error');
  }
}

async function writeFile(directory, name, contents) {
  const fileHandle = await directory.getFileHandle(name, { create: true });
  const writable = await fileHandle.createWritable();
  await writable.write(contents);
  await writable.close();
}

async function writeCatalog() {
  const dataDirectory = await projectDirectory.getDirectoryHandle('data');
  await writeFile(dataDirectory, 'approved-photos.json', JSON.stringify(approvedCatalog, null, 2) + '\n');
}

async function convertToWebp(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Afbeelding downloaden gaf HTTP ${response.status}.`);
  const blob = await response.blob();
  if (!blob.type.startsWith('image/')) throw new Error('De opgehaalde inhoud is geen afbeelding.');
  const bitmap = await createImageBitmap(blob);
  const scale = Math.min(1, 1800 / bitmap.width, 1800 / bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const webp = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', 0.88));
  if (!webp) throw new Error('De afbeelding kon niet naar WebP worden omgezet.');
  return webp;
}

async function writeApprovedPhoto(candidate, task, index, metadata) {
  const photoBlob = await convertToWebp(candidate.thumburl);
  const speciesDirectory = await projectDirectory
    .getDirectoryHandle('assets', { create: true })
    .then(directory => directory.getDirectoryHandle('approved-photos', { create: true }))
    .then(directory => directory.getDirectoryHandle(task.item.id, { create: true }));
  const filename = `${String(index + 1).padStart(2, '0')}.webp`;
  const path = `assets/approved-photos/${task.item.id}/${filename}`;
  await writeFile(speciesDirectory, filename, photoBlob);
  return {
    path,
    source: candidate.source,
    originalFile: candidate.file,
    creator: metadata.creator.trim(),
    license: metadata.license.trim(),
    licenseUrl: metadata.licenseUrl.trim(),
    description: candidate.description,
    screening: Number.isFinite(candidate.liveScore)
      ? { model: VISION_MODEL, liveAnimalScore: Number(candidate.liveScore.toFixed(4)) }
      : undefined
  };
}

async function approveSelection() {
  const task = getTask();
  const draft = getTaskDraft(task);
  const selected = candidates.filter(candidate => draft.selected.includes(candidate.id));
  if (!projectDirectory || selected.length < 3 || selected.length > 5) return;
  if (selected.some(candidate => {
    const metadata = draft.metadata[candidate.id] || candidate;
    return !metadata.creator?.trim() || !metadata.license?.trim();
  })) {
    selectionStatus.textContent = 'Vul voor elke geselecteerde foto de maker en licentie in.';
    selectionStatus.classList.add('error');
    return;
  }
  approveButton.disabled = true;
  selectionStatus.textContent = 'Foto’s optimaliseren en lokaal opslaan…';
  selectionStatus.classList.remove('error');
  try {
    const savedPhotos = [];
    for (let index = 0; index < selected.length; index++) {
      const candidate = selected[index];
      const metadata = draft.metadata[candidate.id] || candidate;
      savedPhotos.push(await writeApprovedPhoto(candidate, task, index, metadata));
    }
    approvedCatalog.species[task.item.id] = { photos: savedPhotos };
    await writeCatalog();
    draft.selected = [];
    saveDraft();
    updateProgress();
    searchStatus.textContent = `${savedPhotos.length} foto(’s) goedgekeurd en lokaal opgeslagen voor ${task.item.name}. Catalogus bijgewerkt.`;
    renderCandidates();
  } catch (error) {
    console.error('Goedgekeurde foto’s opslaan is mislukt.', error);
    selectionStatus.textContent = `Opslaan mislukt: ${error.message}`;
    selectionStatus.classList.add('error');
  } finally {
    updateSelectionStatus();
  }
}

function setAutomationStatus(message, error = false) {
  automationStatus.textContent = message;
  automationStatus.classList.toggle('error', error);
}

async function runAutomaticCuration() {
  if (!projectDirectory || !catalogReady() || isAutoCurating) return;
  stopAutoCuration = false;
  updateAutomationControls(true);
  let savedCount = 0;
  let skippedCount = 0;
  let failedCount = 0;
  const skipped = [];
  const failed = [];
  try {
    const needsAnimalModel = tasks.some(task => isAnimal(task.item) && !isTaskComplete(task));
    const classifier = needsAnimalModel ? await loadVisionClassifier() : null;
    for (let index = 0; index < tasks.length; index++) {
      if (stopAutoCuration) break;
      const task = tasks[index];
      if (isTaskComplete(task)) continue;
      setAutomationStatus(`Soort ${index + 1}/${tasks.length}: kandidaten zoeken voor ${task.item.name}…`);
      try {
        const { photos, reason } = await selectAutomaticPhotos(task, classifier);
        if (photos.length !== 3) {
          skippedCount++;
          skipped.push(`${task.item.name} (${reason})`);
          continue;
        }
        const savedPhotos = [];
        for (let photoIndex = 0; photoIndex < photos.length; photoIndex++) {
          const candidate = photos[photoIndex];
          savedPhotos.push(await writeApprovedPhoto(candidate, task, photoIndex, candidate));
        }
        approvedCatalog.species[task.item.id] = { photos: savedPhotos };
        await writeCatalog();
        savedCount++;
        updateProgress();
        setAutomationStatus(`Opgeslagen: ${task.item.name} (${savedCount} soorten klaar).`);
      } catch (error) {
        failedCount++;
        failed.push(`${task.item.name} (${error.message})`);
        console.error(`Automatisch verzamelen voor ${task.item.name} is mislukt.`, error);
      }
    }
    const stopped = stopAutoCuration ? ' Gestopt op verzoek.' : '';
    const details = [
      skipped.length ? `Overgeslagen: ${skipped.slice(0, 8).join('; ')}${skipped.length > 8 ? `; en ${skipped.length - 8} meer` : ''}.` : '',
      failed.length ? `Mislukt: ${failed.slice(0, 5).join('; ')}${failed.length > 5 ? `; en ${failed.length - 5} meer` : ''}.` : ''
    ].filter(Boolean).join(' ');
    setAutomationStatus(`Klaar: ${savedCount} soorten opgeslagen, ${skippedCount} overgeslagen, ${failedCount} mislukt.${stopped} ${details}`);
  } catch (error) {
    console.error('Automatisch fotobeheer is gestopt.', error);
    setAutomationStatus(`Automatisering mislukt: ${error.message}`, true);
  } finally {
    updateAutomationControls(false);
    updateSelectionStatus();
  }
}

function changeTask(index) {
  activeTaskIndex = Math.min(Math.max(index, 0), tasks.length - 1);
  renderTask();
}

async function initialize() {
  populateTaskSelector();
  loadDraft();
  try {
    const response = await fetch(CATALOG_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Fotocatalogus gaf HTTP ${response.status}.`);
    const catalog = await response.json();
    if (catalog.version !== 1 || !catalog.species || typeof catalog.species !== 'object') {
      throw new Error('Fotocatalogus heeft een ongeldig formaat.');
    }
    approvedCatalog = catalog;
    catalogLoadError = '';
  } catch (error) {
    catalogLoadError = `Fotocatalogus laden mislukt: ${error.message}`;
  }
  updateAutomationControls();
  updateProgress();
  renderTask();
}

taskSelect.addEventListener('change', () => changeTask(Number(taskSelect.value)));
document.getElementById('previousTask').addEventListener('click', () => changeTask(activeTaskIndex - 1));
document.getElementById('nextTask').addEventListener('click', () => changeTask(activeTaskIndex + 1));
chooseFolderButton.addEventListener('click', chooseProjectDirectory);
autoCurateButton.addEventListener('click', runAutomaticCuration);
stopCuratingButton.addEventListener('click', () => {
  stopAutoCuration = true;
  setAutomationStatus('Stop aangevraagd; de huidige soort wordt eerst afgerond.');
});
searchButton.addEventListener('click', async () => {
  if (!catalogReady()) return;
  const task = getTask();
  searchButton.disabled = true;
  searchStatus.textContent = 'Kandidaten zoeken op Wikimedia Commons…';
  searchStatus.classList.remove('error');
  try {
    const found = await searchCommons(task);
    if (task !== getTask()) return;
    const known = new Set(candidates.map(candidate => candidate.id));
    candidates = [...candidates, ...found.filter(candidate => !known.has(candidate.id))];
    const strongMatches = found.filter(candidate => candidate.level === 'Sterke match').length;
    const added = preselectCandidates(task);
    searchStatus.textContent = `${found.length} soortmatch-kandidaten gevonden (${strongMatches} met naam in beschrijving of categorie). ${added ? `${added} sterke match(es) voorgeselecteerd` : 'Geen extra sterke matches voorgeselecteerd'}; controleer afbeeldingen, maker en licentie. Dit is nog geen goedkeuring.`;
    renderCandidates();
  } catch (error) {
    searchStatus.textContent = `Zoeken mislukt: ${error.message}`;
    searchStatus.classList.add('error');
  } finally {
    searchButton.disabled = false;
  }
});
candidateList.addEventListener('change', event => {
  const target = event.target;
  const card = target.closest('[data-candidate-index]');
  if (!card) return;
  const task = getTask();
  const candidate = candidates[Number(card.dataset.candidateIndex)];
  if (!candidate) return;
  const draft = getTaskDraft(task);
  if (target.matches('[data-select]')) {
    const selected = new Set(draft.selected);
    if (target.checked) selected.add(candidate.id);
    else selected.delete(candidate.id);
    draft.selected = [...selected];
    card.classList.toggle('selected', target.checked);
  } else if (target.matches('[data-meta]')) {
    draft.metadata[candidate.id] ||= {};
    draft.metadata[candidate.id][target.dataset.meta] = target.value;
  }
  saveDraft();
  updateSelectionStatus();
});
candidateList.addEventListener('input', event => {
  const target = event.target;
  if (!target.matches('[data-meta]')) return;
  const candidate = candidates[Number(target.closest('[data-candidate-index]').dataset.candidateIndex)];
  const draft = getTaskDraft(getTask());
  draft.metadata[candidate.id] ||= {};
  draft.metadata[candidate.id][target.dataset.meta] = target.value;
  saveDraft();
  updateSelectionStatus();
});
approveButton.addEventListener('click', approveSelection);

initialize();
