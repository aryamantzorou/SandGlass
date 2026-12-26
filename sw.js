// Sandglass service worker.
// Bump CACHE_VERSION whenever you change index.html, so installed copies update.
const CACHE_VERSION = 'v9';
const APP_CACHE = 'sandglass-app-' + CACHE_VERSION;
const FONT_CACHE = 'sandglass-fonts';

const APP_SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'docx.umd.js',
  'jszip.min.js',
  'ebg-latin-regular.woff2',
  'ebg-latin-italic.woff2',
  'ebg-greek-regular.woff2',
  'ebg-greek-italic.woff2',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(APP_CACHE).then((c) => c.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('sandglass-app-') && k !== APP_CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: cache after first load, so fonts work offline
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONT_CACHE).then(async (cache) => {
        const hit = await cache.match(req);
        const fetching = fetch(req).then((res) => { cache.put(req, res.clone()); return res; }).catch(() => hit);
        return hit || fetching;
      })
    );
    return;
  }

  if (url.origin !== location.origin) return;

  // Pages: network first (so updates arrive), cached copy when offline
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(APP_CACHE).then((c) => c.put('index.html', copy)); return res; })
        .catch(() => caches.match('index.html'))
    );
    return;
  }

  // Everything else of ours: cache first
  event.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
