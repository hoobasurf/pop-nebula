
(function(){
function hc(){return document.getElementById("nbHomeCon")}
function close(){var w=document.getElementById("nbDecoW");if(!w)return;var d=document.getElementById("hcDone");if(d&&window.NB&&NB.deco)d.click();var h=hc();if(h&&w._home){if(w._next&&w._next.parentNode===w._home)w._home.insertBefore(h,w._next);else w._home.appendChild(h)}w.classList.remove("open");document.body.classList.remove("nb-lock","nb-deco")}
window.nbDeco=function(){var w=document.getElementById("nbDecoW");
if(!w){w=document.createElement("div");w.id="nbDecoW";w.innerHTML='<div class="dw-head"><b>Mes stickers</b><small>Colle tes stickers sur la face et au dos</small></div><button type="button" class="dw-ok">Terminé</button><button type="button" class="dw-x" aria-label="Fermer">✕</button><div class="dw-body"><p class="dw-help">1) Touche « 🎨 Décorer ». 2) Choisis un sticker. 3) Touche la console pour le coller (face ou dos). 4) « Terminé ». Tu n’as pas de sticker ? Ouvre une boîte stickers.</p></div>';document.body.appendChild(w);w.querySelector(".dw-x").onclick=close;w.querySelector(".dw-ok").onclick=function(){var d=document.getElementById("hcDone");if(d)d.click();w.scrollTop=0}}
var h=hc();if(!h)return;var b=w.querySelector(".dw-body");if(h.parentNode!==b){w._home=h.parentNode;w._next=h.nextSibling;b.appendChild(h)}
w.classList.add("open");document.body.classList.add("nb-lock","nb-deco");w.scrollTop=0;
setTimeout(function(){var e=document.getElementById("hcEdit");if(e&&!(window.NB&&NB.deco))e.click();w.scrollTop=0;[150,500,1000].forEach(function(t){setTimeout(function(){w.scrollTop=0},t)})},250)};
var p=document.getElementById("nbPlusDeco");if(p)p.onclick=function(){var pl=document.getElementById("nbPlus");if(pl)pl.classList.remove("open");document.body.classList.remove("nb-plus");nbDeco()};
var cw=document.querySelector("#hrPlay .cons");if(cw&&window.ResizeObserver)new ResizeObserver(function(){cw.style.setProperty("--cwid",cw.clientWidth+"px")}).observe(cw);
/* bouton Décorer dans la révélation de sticker */
setInterval(function(){var r=document.getElementById("nbReveal"),ok=document.getElementById("nbRok");if(!r||!ok||!r.classList.contains("open"))return;if(!document.getElementById("nbRdeco")){var d=document.createElement("button");d.id="nbRdeco";d.type="button";d.className="nb-rdeco";d.textContent="🎨 Décorer ma console";d.onclick=function(){ok.click();setTimeout(nbDeco,250)};ok.parentNode.insertBefore(d,ok.nextSibling)}var d2=document.getElementById("nbRdeco");d2.style.display=ok.style.display==="none"?"none":(r.querySelector(".nb-rcards .st,.nb-rcards [data-st]")||/sticker|autocollant/i.test(r.textContent))?"block":"none"},400);
})();
