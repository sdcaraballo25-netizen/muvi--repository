self.addEventListener('install', (e) => {
  console.log('MUVI+ Service Worker Instalado');
});

self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request));
});