import { learning, loadJSON, saveProgress, storageRemove, storageSet } from './progress.js';

const CONFIG_KEY = 'soortenleren-v03-supabase';
const SESSION_KEY = 'soortenleren-v03-session';

let config = loadJSON(CONFIG_KEY, {});
let authSession = loadJSON(SESSION_KEY, null);
let syncTimer = null;

const element = id => document.getElementById(id);
const hasConfig = () => !!(config.url && config.key);

async function blockedRequest() {
  throw Error('Supabase-verzoeken worden geblokkeerd in de sandbox-preview.');
}

async function authRequest(path, body) {
  if (!hasConfig()) throw Error('Sla eerst de Supabase-configuratie op.');
  const response = await blockedRequest();
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw Error(data.msg || data.message || data.error_description || 'Accountactie mislukt.');
  return data;
}

function message(text, type) {
  const accountMessage = element('accountMessage');
  accountMessage.textContent = text;
  accountMessage.className = 'message show ' + type;
}

export function updateAccountUI() {
  const signedIn = !!authSession?.user?.id;
  element('signedOut').style.display = signedIn ? 'none' : 'block';
  element('signedIn').style.display = signedIn ? 'block' : 'none';
  element('accountEmail').textContent = authSession?.user?.email || '';
  element('projectUrl').value = config.url || '';
  element('publishableKey').value = config.key || '';
  element('cloudIcon').textContent = signedIn ? '☁️' : '💾';
  element('cloudTitle').textContent = signedIn ? 'Cloud gekoppeld' : 'Lokaal opgeslagen';
  element('cloudSubtitle').textContent = signedIn
    ? (authSession.user.email || 'Ingelogd')
    : (hasConfig() ? 'Supabase klaar — log in' : 'Alleen op dit apparaat');
}

export function openAccount() {
  element('accountModal').classList.add('open');
  updateAccountUI();
}

export function closeAccount() {
  element('accountModal').classList.remove('open');
}

export function backdropClose(event) {
  if (event.target.id === 'accountModal') closeAccount();
}

export async function signUp() {
  try {
    const email = element('email').value.trim();
    const password = element('password').value;
    if (password.length < 8) throw Error('Gebruik minimaal 8 tekens.');
    const data = await authRequest('signup', { email, password });
    if (data.access_token) {
      setSession(data);
      await syncNow(true);
      message('Account aangemaakt en gekoppeld.', 'ok');
    } else {
      message('Account aangemaakt. Controleer je e-mail ter bevestiging.', 'ok');
    }
  } catch (error) {
    message(error.message, 'error');
  }
}

export async function signIn() {
  try {
    const email = element('email').value.trim();
    const password = element('password').value;
    setSession(await authRequest('token?grant_type=password', { email, password }));
    await pullMerge();
    message('Ingelogd en gesynchroniseerd.', 'ok');
  } catch (error) {
    message(error.message, 'error');
  }
}

function setSession(session) {
  authSession = session;
  storageSet(SESSION_KEY, JSON.stringify(session));
  updateAccountUI();
}

export async function signOut() {
  try {
    if (authSession?.access_token && hasConfig()) await blockedRequest();
  } finally {
    authSession = null;
    storageRemove(SESSION_KEY);
    updateAccountUI();
    message('Uitgelogd. Lokale voortgang blijft bewaard.', 'ok');
  }
}

export function scheduleSync() {
  if (!authSession?.user?.id || !hasConfig()) return;
  element('syncStatus').textContent = 'Wijzigingen wachten op synchronisatie…';
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => syncNow(true), 900);
}

export async function syncNow(silent = false) {
  if (!authSession?.user?.id || !hasConfig()) {
    if (!silent) message('Log eerst in om te synchroniseren.', 'error');
    return;
  }

  try {
    const userId = authSession.user.id;
    const rows = Object.entries(learning).map(([id, progress]) => ({
      user_id: userId,
      species_id: id,
      seen: progress.seen || 0,
      correct: progress.correct || 0,
      incorrect: progress.incorrect || 0,
      last_seen: progress.last_seen,
      updated_at: progress.updated_at || new Date().toISOString()
    }));
    if (rows.length) {
      const response = await blockedRequest();
      if (!response.ok) throw Error(await response.text());
    }
    element('syncStatus').textContent = 'Gesynchroniseerd om ' + new Date().toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
    if (!silent) message('Voortgang gesynchroniseerd.', 'ok');
  } catch (error) {
    element('syncStatus').textContent = 'Synchronisatie mislukt; lokaal is alles bewaard.';
    if (!silent) message(error.message, 'error');
  }
}

async function pullMerge() {
  const response = await blockedRequest();
  if (!response.ok) throw Error(await response.text());
  for (const row of await response.json()) {
    const progress = learning[row.species_id];
    const remoteTime = new Date(row.updated_at || 0).getTime();
    const localTime = new Date(progress?.updated_at || 0).getTime();
    if (!progress || remoteTime > localTime) {
      learning[row.species_id] = {
        seen: row.seen,
        correct: row.correct,
        incorrect: row.incorrect,
        last_seen: row.last_seen,
        updated_at: row.updated_at
      };
    }
  }
  saveProgress();
  await syncNow(true);
  window.dispatchEvent(new CustomEvent('progress-updated'));
}

export function saveConfig() {
  const url = element('projectUrl').value.trim();
  const key = element('publishableKey').value.trim();
  if (!url.startsWith('https://')) return message('Project URL moet beginnen met https://', 'error');
  if (!key) return message('Vul de publishable key in.', 'error');
  config = { url, key };
  storageSet(CONFIG_KEY, JSON.stringify(config));
  updateAccountUI();
  message('Supabase-configuratie opgeslagen.', 'ok');
}
