// Look for Mommy / happy-maze has been taken offline. Unregister and clear caches.
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.registration.unregister(); }).then(function () {
    return self.clients.matchAll({ type: 'window' }).then(function (clients) {
      clients.forEach(function (c) { try { c.navigate('https://julianzhumin.github.io/AstraGarten/'); } catch (err) {} });
    });
  }));
});
self.addEventListener('fetch', function (e) {
  e.respondWith(Response.redirect('https://julianzhumin.github.io/AstraGarten/', 302));
});
