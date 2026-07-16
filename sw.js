const CACHE_NAME = 'g-studio-media-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/style.css',
  '/app.js',
  '/manifest.json',
  '/assets/logo.png',
  '/assets/icons/icon-192.png',
  '/assets/icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // Pour éviter les erreurs si un fichier manque au départ, on utilise cache.addAll
      // mais en production, il vaut mieux gérer les erreurs individuellement.
      return cache.addAll(ASSETS).catch(err => console.log('Cache fail', err));
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
