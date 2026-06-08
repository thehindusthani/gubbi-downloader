const CACHE_NAME = 'gubbi-downloader-v1';
const ASSETS = [
  './',
  './index.html',
  './features.html',
  './screenshots.html',
  './privacy-policy.html',
  './terms.html',
  './faq.html',
  './contact.html',
  './support.html',
  './style.css',
  './script.js',
  './manifest.json',
  './favicon.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  let request = e.request;
  
  // If requesting a clean URL, match the corresponding .html file in cache
  const path = url.pathname;
  if (!path.endsWith('/') && !path.includes('.')) {
    request = new Request(e.request.url + '.html', {
      method: e.request.method,
      headers: e.request.headers,
      mode: e.request.mode,
      credentials: e.request.credentials,
      redirect: e.request.redirect
    });
  }

  e.respondWith(
    caches.match(request).then((cachedResponse) => {
      return cachedResponse || fetch(e.request);
    })
  );
});
