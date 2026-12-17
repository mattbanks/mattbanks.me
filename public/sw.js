// The old Gatsby site registered a service worker at /sw.js.
// This replacement clears its caches and unregisters itself so
// returning visitors get the current site.
self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const legacyKeys = keys.filter((key) => key.startsWith('gatsby-plugin-offline-'));
    await Promise.all(legacyKeys.map((key) => caches.delete(key)));

    const clients = await self.clients.matchAll({ type: 'window' });
    await self.registration.unregister();
    await Promise.allSettled(clients.map((client) => client.navigate(client.url)));
  })());
});
