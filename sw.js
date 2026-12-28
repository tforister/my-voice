// Keeps the app and the voice maker on the phone so they work with no internet.
const CACHE = 'my-voice-v2';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const ENGINE = ['engine/index.js', 'engine/worker.js', 'engine/ort/ort.wasm.min.mjs', 'engine/ort/ort-wasm-simd-threaded.mjs', 'engine/ort/ort-wasm-simd-threaded.wasm'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(async c => {
  await c.addAll(CORE.map(u => new Request(u, {cache: 'reload'})));
  c.addAll(ENGINE).catch(() => {}); // bigger, so the app does not wait for it; missing pieces are fetched when needed
  return self.skipWaiting();
})));

self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('my-voice-') && k !== CACHE).map(k => caches.delete(k)))) // never touch the downloaded voice maker
  .then(() => self.clients.claim())));

// These two headers let the voice maker use more than one processor core.
function isolate(r) {
  const h = new Headers(r.headers);
  h.set('Cross-Origin-Opener-Policy', 'same-origin');
  h.set('Cross-Origin-Embedder-Policy', 'require-corp');
  h.set('Cross-Origin-Resource-Policy', 'same-origin');
  return new Response(r.body, {status: r.status, statusText: r.statusText, headers: h});
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // voice requests go straight out
  const key = e.request.mode === 'navigate' ? 'index.html' : e.request;
  e.respondWith(caches.open(CACHE).then(async c => {
    const saved = await c.match(key);
    if (saved && url.pathname.includes('/engine/')) return isolate(saved); // only changes with a new version of the app
    const fresh = fetch(e.request).then(r => { if (r.ok && !r.redirected) c.put(key, r.clone()); return r; });
    if (saved) { e.waitUntil(fresh.catch(() => {})); return isolate(saved); } // open instantly, update quietly for next time
    return fresh.then(r => r.type === 'opaqueredirect' || r.redirected ? r : isolate(r));
  }));
});
