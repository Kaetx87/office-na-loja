// Modo offline do Office na loja.
// Ao mudar qualquer arquivo do app, aumente o número da versão abaixo.
const VERSAO = "office-na-loja-v2";
const ARQUIVOS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Abre na hora com o que está guardado e, se tiver internet,
// busca a versão nova por trás para a próxima vez que abrir.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSAO).then(async c => {
      const salvo = await c.match(e.request, { ignoreSearch: true });
      const rede = fetch(e.request).then(r => {
        if (r && r.ok) c.put(e.request, r.clone());
        return r;
      }).catch(() => null);
      if (salvo) { e.waitUntil(rede); return salvo; }
      const r = await rede;
      return r || (e.request.mode === "navigate" ? c.match("./index.html") : Response.error());
    })
  );
});
