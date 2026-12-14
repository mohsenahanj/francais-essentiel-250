// Bump VERSION on every release so installed apps update.
const VERSION = 'fr250-v13';
const FILES = [
  './',
  'index.html',
  'app.css',
  'data.js',
  'audio.js',
  'app.js',
  'extras.js',
  'desktop.css',
  'desktop.js',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'asset/font-1.woff2',
  'asset/font-2.woff2',
  'asset/font-3.woff2',
  'asset/app-hero.jpg',
  'asset/app-author.jpg',
  'asset/app-developer.jpg',
];
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches
      .open(VERSION)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))),
  );
});
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((k) => Promise.all(k.filter((x) => x !== VERSION).map((x) => caches.delete(x))))
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
