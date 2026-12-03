/* Offline support for Piedmont Pulse.
   The page sends {type:'SAVE_OFFLINE'} with a MessagePort when the guest taps
   "Save offline map"; we cache the app and reply {ok:true} or {ok:false}.
   Pages are served network-first so updates show up when there is signal,
   falling back to the saved copy when there isn't. */
const CACHE = 'piedmont-pulse-v1';
const FILES = ['./', './index.html', './offline-sw.js'];

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('piedmont-pulse-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (!event.data || event.data.type !== 'SAVE_OFFLINE') return;
  const port = event.ports && event.ports[0];
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CACHE);
      await cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
      port && port.postMessage({ ok: true });
    } catch (err) {
      port && port.postMessage({ ok: false });
    }
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const fresh = await fetch(req);
      if (fresh.ok && (await cache.match(req, { ignoreSearch: true }))) cache.put(req, fresh.clone());
      return fresh;
    } catch (err) {
      const saved = await cache.match(req, { ignoreSearch: true }) ||
        (req.mode === 'navigate' ? await cache.match('./index.html') : undefined);
      return saved || Response.error();
    }
  })());
});
