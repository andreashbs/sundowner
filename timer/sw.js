// Speichert die App beim ersten Öffnen auf dem Handy, damit sie danach ohne Internet läuft.
const CACHE = 'turniertimer-v1.8.0';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'pfiff.mp3', 'piep.mp3', 'piep-hoch.mp3'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Erst aus dem Speicher, im Hintergrund nach einer neuen Version schauen.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Spielplan-Abgleich mit dem Manager (andere Adresse) nie aus dem Speicher
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || c.match('index.html');
  }));
});
