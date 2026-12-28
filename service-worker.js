// Azevedo Vidros: fotos guardadas no celular depois da primeira vez; o resto vem da internet e, sem sinal, da copia guardada.
// Trocou uma foto mantendo o mesmo nome? Aumente o numero de FOTOS.
const APP = 'azevedo-app-v7', FOTOS = 'azevedo-fotos-v27', BASE = ['./', 'estilo.css?v=3', 'produtos.js?v=3', 'acesso.js?v=1', 'app.js?v=3', 'fotos/letra.woff2', 'fotos/emblema.webp', 'fotos/capa.webp'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(APP).then(c => c.addAll(BASE)).catch(() => { })); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== APP && x !== FOTOS).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (/\.(webp|jpe?g|png|woff2)$/i.test(u.pathname)) { e.respondWith(caches.match(r).then(a => a || fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(FOTOS).then(k => k.put(r, c)); } return x; }))); return; }
  e.respondWith(fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(APP).then(k => k.put(r, c)); } return x; }).catch(() => caches.match(r, { ignoreSearch: r.mode === 'navigate' }).then(a => a || (r.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
