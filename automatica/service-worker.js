const CACHE_NAME = 'aviator-pro-automatica-202610310404';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS).catch(() => {});
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith('http')) return;
  const url = event.request.url;
  if (
    url.includes('/api/proxy') ||
    url.includes('firebase') ||
    url.includes('googleapis') ||
    url.includes('gstatic') ||
    url.includes('cdn.') ||
    url.includes('jsdelivr') ||
    url.includes('cloudflare') ||
    url.includes('postimg')
  ) {
    return;
  }
  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request).then((c) => c || caches.match('./index.html'))
    )
  );
});

// PUSH — sempre tenta mostrar algo (mesmo payload inválido)
self.addEventListener('push', (event) => {
  event.waitUntil((async () => {
    let title = 'Aviator Pro';
    let body = 'Nova atualização do gráfico';
    let tag = 'am-push';

    try {
      if (event.data) {
        let parsed = null;
        try {
          parsed = event.data.json();
        } catch (_) {
          try {
            const t = event.data.text();
            try { parsed = JSON.parse(t); }
            catch (_) { body = t || body; }
          } catch (_) {}
        }
        if (parsed && typeof parsed === 'object') {
          title = parsed.title || title;
          body = parsed.body || parsed.message || body;
          tag = parsed.tag || tag;
        }
      }
    } catch (e) {
      console.warn('[SW] push parse', e);
    }

    try {
      await self.registration.showNotification(title, {
        body: body,
        icon: './icon-192.png',
        badge: './icon-192.png',
        vibrate: [200, 100, 200],
        renotify: true,
        requireInteraction: false,
        tag: tag,
        data: { url: './', ts: Date.now() }
      });
    } catch (e) {
      console.error('[SW] showNotification', e);
      // fallback mínimo
      await self.registration.showNotification('Aviator Pro', { body: 'Alerta', tag: 'am-fallback' });
    }
  })());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if (c.url && 'focus' in c) return c.focus();
      }
      if (clients.openWindow) return clients.openWindow('./');
    })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
