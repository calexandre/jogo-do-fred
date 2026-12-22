// Faz o jogo abrir sem internet. O index.html enche esta mesma cache com os sons,
// ícones e fonte (ver gameFiles); aqui só é preciso garantir a própria página.
const CACHE = "jogo-do-fred";
const NETWORK_TIMEOUT_MS = 3000;

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.add("./")));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

async function fetchAndCache(request) {
  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}

// Página: rede primeiro, para uma versão nova aparecer logo. Se a rede falhar
// ou demorar, abre a última versão guardada.
async function page(request, network) {
  const timeout = new Promise((resolve) => setTimeout(resolve, NETWORK_TIMEOUT_MS));
  const fresh = await Promise.race([network.catch(() => undefined), timeout]);
  return fresh || (await caches.match(request)) || (await caches.match("./")) || network;
}

// Resto: cache primeiro, e atualiza em segundo plano para a próxima vez.
async function asset(request, network) {
  return (await caches.match(request)) || network;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
  // O <audio> do Safari pede pedaços (Range) e a cache só sabe responder com o ficheiro inteiro.
  if (request.headers.has("range")) return;
  const network = fetchAndCache(request);
  event.waitUntil(network.catch(() => {}));
  event.respondWith(request.mode === "navigate" ? page(request, network) : asset(request, network));
});
