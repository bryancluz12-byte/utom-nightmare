var CACHE = "utom-nightmare-v10";
var ARCHIVOS = [
  "./",
  "./index.html",
  "./css/estilos.css",
  "./js/app.js",
  "./manifest.webmanifest",
  "./img/logo.png",
  "./img/ing.png",
  "./img/bio.png",
  "./img/chef.png",
  "./img/sombra.png",
  "./img/ente.png",
  "./img/qr-computadora.png",
  "./img/qr-telefono.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/favicon.png"
];

self.addEventListener("install", function (evento) {
  evento.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ARCHIVOS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (evento) {
  evento.waitUntil(
    caches.keys().then(function (claves) {
      return Promise.all(
        claves.filter(function (clave) { return clave !== CACHE; })
          .map(function (clave) { return caches.delete(clave); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (evento) {
  evento.respondWith(
    fetch(evento.request).then(function (respuesta) {
      var copia = respuesta.clone();
      caches.open(CACHE).then(function (cache) {
        cache.put(evento.request, copia);
      });
      return respuesta;
    }).catch(function () {
      return caches.match(evento.request);
    })
  );
});
