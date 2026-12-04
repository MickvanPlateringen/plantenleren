const CACHE_NAME = 'soortenleren-pwa-v1';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './js/app.js',
  './js/progress.js',
  './js/supabase.js',
  './js/pwa.js',
  './data/approved-photos.json',
  './data/fish.js',
  './data/herpetofauna.js',
  './data/mammals.js',
  './data/mushrooms.js',
  './data/mushrooms-extra.js',
  './data/plants.js',
  './data/plants-2.js',
  './data/plants-3.js',
  './data/plants-4.js',
  './data/plants-5.js',
  './data/species-sets.js',
  './data/trees.js',
  './data/trees-details-extra.js',
  './data/trees-extra.js',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key.startsWith('soortenleren-pwa-') && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  const networkResponse = fetch(request);
  event.waitUntil(
    networkResponse
      .then(response => {
        if (!response.ok) return;
        return caches.open(CACHE_NAME)
          .then(cache => cache.put(request, response.clone()));
      })
      .catch(() => undefined)
  );

  event.respondWith(
    networkResponse
      .catch(async () => {
        const cachedResponse = await caches.match(request);
        if (cachedResponse) return cachedResponse;
        if (request.mode === 'navigate') {
          const appShell = await caches.match('./index.html');
          if (appShell) return appShell;
        }
        return Response.error();
      })
  );
});
