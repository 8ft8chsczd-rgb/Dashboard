// Service Worker: macht die App offline nutzbar.
// Strategie "Netz zuerst": Online gibt es immer die neuesten Inhalte, offline den Cache.
// Bei Änderungen an der App die Versionsnummer erhöhen.
const CACHE = 'lernen-v23';

const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/app.js',
  './js/ui.js',
  './js/store.js',
  './js/viewer.js',
  './js/chapters.js',
  './js/cardface.js',
  './js/cardsheet.js',
  './js/views/home.js',
  './js/views/subject.js',
  './js/views/flashcards.js',
  './js/views/quiz.js',
  './js/views/exam.js',
  './js/views/theory.js',
  './js/views/simulation.js',
  './icons/icon.svg',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './data/index.json',
];

const IMAGE = /\.(png|jpe?g|webp|gif|svg|avif)$/i;

// Alle Bildpfade aus einer Fach-Datei einsammeln (egal in welchem Feld sie stehen).
function collectImages(node, out) {
  if (typeof node === 'string') {
    if (IMAGE.test(node.trim())) out.add(node.trim());
  } else if (Array.isArray(node)) {
    node.forEach((n) => collectImages(n, out));
  } else if (node && typeof node === 'object') {
    Object.values(node).forEach((n) => collectImages(n, out));
  }
  return out;
}

const resolve = (p) => (/^(https?:|data:|\/|\.\/|data\/)/i.test(p) ? p : `data/${p}`);

async function precache() {
  const cache = await caches.open(CACHE);
  await cache.addAll(SHELL);
  // Alle Fach-Dateien und Skizzen gleich mit ablegen, damit sie auch offline da sind.
  try {
    const res = await fetch('./data/index.json', { cache: 'no-cache' });
    const index = await res.json();
    const files = Array.isArray(index) ? index : (index.subjects || index.faecher || []);
    const images = new Set();
    await Promise.allSettled(files.map(async (f) => {
      const r = await fetch(`./data/${f}`, { cache: 'no-cache' });
      if (!r.ok) return;
      await cache.put(`./data/${f}`, r.clone());
      collectImages(await r.json(), images);
    }));
    await Promise.allSettled([...images]
      .map(resolve)
      .filter((p) => !/^(https?:|data:)/i.test(p))
      .map((p) => cache.add(p.startsWith('./') || p.startsWith('/') ? p : `./${p}`)));
  } catch {
    /* nicht kritisch */
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

function timeout(ms) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), ms));
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      // Beim Server nachfragen, ob es eine neue Version gibt (sonst bis zu 10 Min. alter Browser-Cache)
      let res = await Promise.race([fetch(req.url, { cache: 'no-cache' }), timeout(5000)]);
      // Weitergeleitete Antworten dürfen nicht direkt als Seitenaufruf beantwortet werden
      if (req.mode === 'navigate' && res.redirected) {
        res = new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers });
      }
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === 'navigate') {
        const shell = await cache.match('./index.html');
        if (shell) return shell;
      }
      return Response.error();
    }
  })());
});
