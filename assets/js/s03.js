
/* ===== v11c : installation sur l'écran d'accueil + anti-zoom ===== */
(()=>{
"use strict";
const $=id=>document.getElementById(id);
const standalone=()=>window.navigator.standalone===true||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches);
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const K="nbInstallSnooze";let deferred=null;
/* bloque le zoom par pincement / double toucher (iOS ignore parfois le meta) */
["gesturestart","gesturechange","gestureend"].forEach(e=>document.addEventListener(e,ev=>ev.preventDefault(),{passive:false}));{let _lt=0;document.addEventListener("touchend",ev=>{const n=Date.now();if(n-_lt<350&&!/INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)&&!(ev.target.closest&&ev.target.closest("button,a,label,[onclick]")))ev.preventDefault();_lt=n},{passive:false})}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;});
const snoozed=()=>{try{return Date.now()<(+localStorage.getItem(K)||0)}catch(e){return false}};
const snooze=h=>{try{localStorage.setItem(K,String(Date.now()+h*3600e3))}catch(e){}};
function build(){
 let o=$("nbInstall");if(o)return o;o=document.createElement("div");o.id="nbInstall";o.className="nb-install";o.setAttribute("role","dialog");o.setAttribute("aria-label","Installer PoP Nebula");
 const share='<svg class="ic" viewBox="0 0 24 24"><path d="M12 3v12M8 7l4-4 4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
 const plus='<svg class="ic" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>';
 const steps=ios?`<ol><li><i>1</i><span>Touche le bouton ${share} <b>« Partager »</b> du navigateur (en bas de l’écran).</span></li><li><i>2</i><span>Touche ${plus} <b>« Sur l’écran d’accueil »</b> (fais défiler, ou touche <b>« Plus… »</b> s’il n’apparaît pas).</span></li><li><i>3</i><span>Touche <b>« Ajouter »</b>.</span></li></ol><p class="note">Ouvre ensuite PoP Nebula depuis ton écran d’accueil et reconnecte-toi une fois.</p>`:`<p class="note">${deferred?"Touche « Installer » ci-dessous.":"Dans le menu du navigateur, choisis « Installer l’application » ou « Ajouter à l’écran d’accueil »."}</p>`;
 o.innerHTML=`<div class="nb-sheet" style="position:relative"><button class="x" type="button" aria-label="Fermer" data-x>✕</button><div class="grip"></div><div class="top"><img src="assets/icons/icon-192.png" alt=""><div><small>APPLICATION</small><h3>Installe PoP Nebula</h3></div></div><p>Ajoute PoP Nebula à ton écran d’accueil : ouverture en plein écran, sans barre du navigateur, et ta console toujours à portée de main.</p>${steps}<div class="acts">${!ios&&deferred?'<button class="go" type="button" data-ok>Installer</button>':""}<button type="button" data-x>Plus tard</button></div></div>`;
 document.body.appendChild(o);
 o.addEventListener("click",e=>{if(e.target===o||e.target.hasAttribute("data-x"))close(24)});
 const ok=o.querySelector("[data-ok]");if(ok)ok.onclick=async()=>{try{deferred.prompt();await deferred.userChoice}catch(e){}deferred=null;close(24*30)};
 return o;
}
function open(force){if(standalone())return;if(!force&&snoozed())return;const o=build();o.classList.add("open");document.body.classList.add("nb-lock")}
function close(h){const o=$("nbInstall");if(o){o.classList.remove("open");o.remove()}document.body.classList.remove("nb-lock");snooze(h||24)}
window.nbInstall=()=>{if(standalone())return toast("PoP Nebula est déjà installée.");const o=$("nbInstall");if(o)o.remove();open(true)};
/* au démarrage, puis juste après une connexion réussie */
setTimeout(()=>{if(!document.querySelector("#nbHow .how"))open(false)},1800);
let wasOnline=false;
setInterval(()=>{const on=!!(window.NB&&NB.online);if(on&&!wasOnline){wasOnline=true;setTimeout(()=>open(false),700)}if(!on)wasOnline=false},1500);
/* bouton dans « Mon QG » */
const mo=new MutationObserver(()=>{const a=$("nbAccount");if(a&&!a.querySelector("[data-inst]")&&!standalone()){const b=document.createElement("button");b.type="button";b.className="nb-chip";b.setAttribute("data-inst","1");b.style.marginTop="10px";b.textContent="Installer l’appli";b.onclick=()=>window.nbInstall();a.appendChild(b)}});
document.addEventListener("DOMContentLoaded",()=>{const a=$("nbAccount");if(a)mo.observe(a,{childList:true})});
if(document.readyState!=="loading"){const a=$("nbAccount");if(a)mo.observe(a,{childList:true})}
})();
