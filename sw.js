// Offline support for Happy Maze 快樂迷宮. Bump CACHE (and APP_VERSION in index.html) on every release.
// Pages: network first (revalidated), cache fallback. Audio clips and icons: cache first (they never change within a version).
var CACHE = 'happy-maze-v1';
var COLORS = ['red', 'yellow', 'blue', 'green', 'grey', 'black', 'white', 'brown'];
var CLIPS = COLORS.reduce(function (a, c) {
  return a.concat(['./audio/' + c + '.mp3', './audio/' + c + '-en.mp3', './audio/' + c + '-me.mp3', './audio/' + c + '-iam.mp3', './audio/help-' + c + '.mp3', './audio/help-' + c + '-en.mp3']);
}, []).concat(['./audio/yeah.mp3', './audio/well-done.mp3', './audio/byebye.mp3', './audio/intro-zh.mp3', './audio/intro-en.mp3']);
var FILES = ['./', './index.html', './manifest.json', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png'].concat(CLIPS);
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  var cacheFirst = /\/audio\/[\w-]+\.mp3$|\.png$|\.svg$/.test(url.pathname);
  if (cacheFirst) {
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (m) {
      return m || fetch(e.request).then(function (r) {
        if (r && r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
        return r;
      });
    }));
    return;
  }
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (r) {
    if (r && r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
    return r;
  }).catch(function () {
    return caches.match(e.request, { ignoreSearch: true }).then(function (m) { return m || caches.match('./index.html'); });
  }));
});
