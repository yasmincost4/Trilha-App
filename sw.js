/* Trilhaativa — service worker
   Guarda os arquivos do app pra ele abrir mesmo sem internet. */

const CACHE = 'trilhaativa-v2';
const ARQUIVOS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];

// Instala: guarda os arquivos essenciais
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())
  );
});

// Ativa: limpa versões antigas do cache
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((chaves) =>
      Promise.all(chaves.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Busca: responde do cache primeiro; se não achar, vai na rede e guarda
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((achado) => {
      if (achado) return achado;
      return fetch(e.request).then((resp) => {
        // guarda fontes e demais recursos pra ficarem offline depois
        const copia = resp.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copia)).catch(() => {});
        return resp;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
