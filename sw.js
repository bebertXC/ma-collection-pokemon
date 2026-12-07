// Ancienne adresse : remplace l'ancien service worker de l'appli installée,
// vide son cache et renvoie vers la nouvelle adresse.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) {
      const p = new URL(c.url).pathname.replace(/^\/ma-collection-pokemon\/?/, '');
      c.navigate('https://bebertxc.github.io/knb-collection/' + p + new URL(c.url).hash);
    }
  })());
});
