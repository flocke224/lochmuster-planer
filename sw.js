/* Lochmuster-Planer: offline nutzbar.
   - Die Seite selbst kommt zuerst aus dem Netz (damit Updates sofort ankommen), sonst aus dem Speicher.
   - Bibliotheken vom CDN (three.js, Manifold, fflate) werden bei der Installation gespeichert,
     der CAD-Kern OpenCascade (rund 23 MB) beim ersten STEP-Import.
   Nach Änderungen an index.html die Versionsnummer unten hochzählen (z. B. lochmuster-v2 → lochmuster-v3). */
const C = 'lochmuster-v2';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'icon-maskable.png', 'favicon-32.png'];
const CDN = 'https://cdn.jsdelivr.net/npm/';
const LIBS = [
  'three@0.180.0/build/three.module.js',
  'three@0.180.0/build/three.core.js',
  'three@0.180.0/examples/jsm/controls/OrbitControls.js',
  'three@0.180.0/examples/jsm/utils/BufferGeometryUtils.js',
  'three@0.180.0/examples/jsm/lines/LineSegments2.js',
  'three@0.180.0/examples/jsm/lines/LineSegmentsGeometry.js',
  'three@0.180.0/examples/jsm/lines/LineMaterial.js',
  'fflate@0.8.2/esm/browser.js',
  'manifold-3d@3.5.5/manifold.js',
  'manifold-3d@3.5.5/manifold.wasm'
].map(p => CDN + p);

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(C);
    await c.addAll(CORE);
    // Bibliotheken einzeln und ohne Abbruch: fehlt eine, lädt sie die Seite später nach
    await Promise.all(LIBS.map(u => fetch(u, { mode: 'cors' }).then(r => r.ok && c.put(u, r)).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n !== C).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);

  // Seite: Netz zuerst, damit neue Versionen sofort da sind
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => {
      const cp = res.clone();
      caches.open(C).then(c => c.put('index.html', cp));
      return res;
    }).catch(() => caches.match('index.html')));
    return;
  }

  // Eigene Dateien, CDN-Bibliotheken und Schriften: Speicher zuerst, im Hintergrund auffrischen
  const cacheable = url.origin === location.origin || r.url.startsWith(CDN) ||
    url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!cacheable) return;

  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(r);
    const net = fetch(r).then(res => {
      if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone());
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
