// 매일 · service worker (cache do app + offline)
const CACHE = 'maeil-v6';
const SHELL = [
  'inicio_pastel.html',
  'hoje_pastel.html',
  'versiculos_pastel.html',
  'share_pastel.html',
  'plus_pastel.html',
  'splash_pastel.html',
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  'icon-512-maskable.png',
  'creditos_pastel.html',
  'privacidade_pastel.html'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

// cache-first: serve do cache, cai pra rede, e guarda o que baixar (fontes, imagens)
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('inicio_pastel.html'));
    })
  );
});
