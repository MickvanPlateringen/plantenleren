export const LOCAL_KEY = 'soortenleren-v03-progress';
const PROGRESSION_KEY = 'soortenleren-gameplay-v1';

export function storageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function storageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function storageRemove(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Storage can be unavailable in private or restricted browsing contexts.
  }
}

export function loadJSON(key, fallback) {
  try {
    return JSON.parse(storageGet(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export let learning = loadJSON(LOCAL_KEY, {});
export let progression = loadJSON(PROGRESSION_KEY, { xp: 0 });

if (!Number.isSafeInteger(progression.xp) || progression.xp < 0) progression = { xp: 0 };

export function saveProgress() {
  storageSet(LOCAL_KEY, JSON.stringify(learning));
}

export function awardExperience(amount) {
  if (!Number.isSafeInteger(amount) || amount <= 0) return false;
  const updated = { ...progression, xp: progression.xp + amount };
  if (!storageSet(PROGRESSION_KEY, JSON.stringify(updated))) return false;
  progression = updated;
  return true;
}

export function difficulty(species) {
  const progress = learning[species.id];
  return progress ? (progress.incorrect + 1) / (progress.seen + 1) : 3;
}
