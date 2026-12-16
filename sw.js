/* Guarda la app en el teléfono para que abra sin internet. Si cambias index.html, sube el número de VERSION. */
var VERSION='gran-poder-v10';
var ARCHIVOS=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(ARCHIVOS)}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==VERSION}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  /* Con internet carga siempre la versión más nueva; sin internet usa la copia guardada. */
  e.respondWith(caches.open(VERSION).then(function(c){
    return fetch(e.request,{cache:'no-cache'}).then(function(r){if(r&&r.ok)c.put(e.request,r.clone());return r}).catch(function(){return c.match(e.request,{ignoreSearch:true}).then(function(hit){return hit||c.match('index.html')})});
  }));
});
