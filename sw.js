const CACHE_NAME = 'centro-comando-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './estilos.css',
  './app.js',
  './manifest.json'
];

// Evento de instalación: guarda los archivos clave en caché
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('PWA: Guardando archivos base en caché.');
        return cache.addAll(ASSETS_TO_CACHE);
      })
  );
});

// Evento de activación: limpia cachés antiguas si las hay
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('PWA: Borrando caché antigua.');
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

// Evento fetch: intercepta peticiones para cargar desde la caché si no hay internet
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        // Devuelve la copia guardada, o si no está, va a la red normal
        return cachedResponse || fetch(event.request);
      })
  );
});