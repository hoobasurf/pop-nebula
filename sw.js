"use strict";
/* Ne met pas le jeu en cache : montre seulement une page propre quand il n'y a pas d'internet */
const C="pop-hors-ligne-1",P=["hors-ligne.html","assets/icons/icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(P)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&n.startsWith("pop-hors-ligne")).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.mode!=="navigate")return;e.respondWith(fetch(e.request).catch(()=>caches.match("hors-ligne.html",{cacheName:C})))});
