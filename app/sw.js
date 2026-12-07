// Service worker for Matematik Cilik Set 1: keeps all 4 games playable offline.
// Bump VERSION whenever a game file changes, so installed apps pick up the new files.
const VERSION = 'v1';
const APP_CACHE = `cilik-app-${VERSION}`;
const EXT_CACHE = 'cilik-ext';
const APP_FILES = [
  './',
  './index.html',
  './pulau-nombor.html',
  './roket-angka.html',
  './arked-pintar.html',
  './cara-kira-laju.html',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
];
// three.js for the 3D backgrounds (Pulau Nombor uses r128, Cara Kira Laju uses 0.160).
const EXT_FILES = [
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
  'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js',
];
const EXT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    await (await caches.open(APP_CACHE)).addAll(APP_FILES);
    // Best effort: a CDN hiccup must not block installing the app; games run without 3D if missing.
    const ext = await caches.open(EXT_CACHE);
    await Promise.all(EXT_FILES.map(u => ext.match(u).then(hit => hit || ext.add(u)).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('cilik-app-') && k !== APP_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Fonts and three.js: serve the saved copy at once and refresh it in the background.
  if (EXT_HOSTS.includes(url.hostname)) {
    event.respondWith(caches.open(EXT_CACHE).then(async cache => {
      const cached = await cache.match(req.url);
      const fresh = fetch(req).then(res => { if (res.ok || res.type === 'opaque') cache.put(req.url, res.clone()); return res; }).catch(() => cached);
      return cached || fresh;
    }));
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Game files: saved copy first, network as fallback. Page loads fall back to the menu offline.
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => cached || fetch(req).catch(() =>
      req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
  );
});
