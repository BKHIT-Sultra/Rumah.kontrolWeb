// Service Worker Ruang Kontrol
// Naikkan VERSI setiap kali Anda menambah/menghapus file di daftar SHELL.
const PREFIX = 'ruang-kontrol-';
const VERSI = PREFIX + 'v2';
const SHELL = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './pwa.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png'
];
const SHELL_URLS = SHELL.map(p => new URL(p, self.location).href);

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSI)
      .then(c => c.addAll(SHELL.map(p => new Request(p, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // Hanya hapus cache lama milik dashboard ini, bukan milik aplikasi lain
  // yang berada di domain github.io yang sama.
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith(PREFIX) && k !== VERSI).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// Network-first: selalu ambil versi terbaru, pakai cache hanya jika gagal.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  url.search = '';
  url.hash = '';
  if (!SHELL_URLS.includes(url.href)) return;

  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok) {
          const salinan = res.clone();
          e.waitUntil(caches.open(VERSI).then(c => c.put(url.href, salinan)));
        }
        return res;
      })
      .catch(() => caches.match(url.href, { cacheName: VERSI })
        .then(hit => hit || Response.error()))
  );
});
