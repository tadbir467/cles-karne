// The demo works without internet (in a shop with no signal): everything is kept on the phone.
const CACHE = "karne-demo-mxw7tlw0";
const FILES = ["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","assets/caveat-latin-700-normal-D8_1Nw6V.woff2","assets/caveat-latin-700-normal-cPyBTTZN.woff","assets/ibm-plex-sans-arabic-arabic-400-normal-CyU-ddYS.woff2","assets/ibm-plex-sans-arabic-arabic-400-normal-EA1o-u_Q.woff","assets/ibm-plex-sans-arabic-arabic-600-normal-0pRdybE_.woff2","assets/ibm-plex-sans-arabic-arabic-600-normal-MJZ0liF5.woff","assets/ibm-plex-sans-arabic-arabic-700-normal-9rXc6cUL.woff","assets/ibm-plex-sans-arabic-arabic-700-normal-DrtBj6UE.woff2","assets/index-CJ446AvX.css","assets/index-DcY-WrmW.js","assets/sora-latin-600-normal-1_7fyUAY.woff","assets/sora-latin-600-normal-Cdg4DaK0.woff2","assets/sora-latin-700-normal-9waGdLWo.woff2","assets/sora-latin-700-normal-BKPfQAnC.woff","assets/web-CRsCM6UD.js","assets/web-CYdKxMvw.js","assets/web-Ck8gNsFu.js","assets/web-D9ExuQMU.js","assets/web-bjw3Q3bN.js"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k.startsWith("karne-demo-")).map((k) => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || !url.pathname.includes("/demo/")) return;
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("index.html"))));
});
