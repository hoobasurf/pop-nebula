"use strict";
/* Ne met pas le jeu en cache : montre seulement une page propre quand il n'y a pas d'internet */
const C="pop-hors-ligne-2",P=["ouverture/","assets/icons/apple-touch-icon.png","hors-ligne.html","assets/icons/icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(P)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&n.startsWith("pop-hors-ligne")).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url),ici=u.origin===location.origin;
/* la mini-page de la pièce : tout de suite depuis le téléphone, mise à jour derrière */
if(ici&&(u.pathname.endsWith("/ouverture/")||u.pathname.endsWith("/apple-touch-icon.png"))){const n=fetch(e.request.url).then(async r=>{if(r.ok&&!r.redirected)await(await caches.open(C)).put(e.request.url,r.clone());return r});e.waitUntil(n.catch(()=>{}));e.respondWith(caches.match(e.request.url,{cacheName:C}).then(r=>r||n));return}
if(e.request.mode!=="navigate")return;
/* iPhone, ouvert par l'icône : la pièce sans attendre internet */
if(ici&&/iPhone/.test(navigator.userAgent)&&!u.search&&!e.request.referrer&&/^\/(index\.html)?$/.test(u.pathname)&&navigator.onLine){e.respondWith(Response.redirect(new URL("ouverture/",self.registration.scope).href,302));return}
e.respondWith(fetch(e.request).catch(()=>caches.match("hors-ligne.html",{cacheName:C})))});
