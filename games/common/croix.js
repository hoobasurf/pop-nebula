/* JOYSTICK OU CROIX — le même choix dans tous les jeux joués au doigt en plein écran.
   Le jeu fournit window.NB_DIR(x,y) (droite et haut positifs) ; le réglage est partagé entre les jeux et la console. */
(function(){"use strict";
if(parent!==window)return;/* dans la console PoP, c'est la console qui commande */
var K="cc_croix",on=false;try{on=localStorage.getItem(K)==="1"}catch(e){}
var garde=window.NB_CMD=function(c){try{localStorage.setItem(K,c?"1":"0");localStorage.setItem("pcStickMode",c?"0":"1")}catch(e){}};
if(document.currentScript.dataset.seul!==undefined)return;/* le jeu dessine lui-même ses commandes */
var st=document.createElement("style");st.textContent="#nbX,#nbXb{position:fixed;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;z-index:6}#nbX{left:calc(16px + env(safe-area-inset-left));bottom:calc(26px + env(safe-area-inset-bottom));width:156px;height:156px}#nbX svg{width:100%;height:100%;display:block;filter:drop-shadow(0 4px 6px #0008)}#nbX .f{fill:#fff}#nbX .a{fill:#ffc62e}#nbXb{left:calc(182px + env(safe-area-inset-left));bottom:calc(18px + env(safe-area-inset-bottom));width:44px;height:44px;border-radius:50%;border:2px solid #fff9;background:#160b2ed8;padding:9px;color:#fff}#nbXb svg{width:100%;height:100%;display:block}#nbX[hidden],#nbXb[hidden]{display:none!important}@media(hover:hover) and (pointer:fine){#nbX,#nbXb{display:none!important}}";document.head.appendChild(st);
var X=document.createElement("div");X.id="nbX";X.hidden=true;X.setAttribute("role","group");X.setAttribute("aria-label","Croix de direction");
X.innerHTML='<svg viewBox="0 0 156 156"><path d="M56 10Q56 4 62 4H94Q100 4 100 10V56H146Q152 56 152 62V94Q152 100 146 100H100V146Q100 152 94 152H62Q56 152 56 146V100H10Q4 100 4 94V62Q4 56 10 56H56Z" fill="#160b2ec8" stroke="#ffffff80" stroke-width="2.5"/><path class="f" d="M78 16L91 36H65Z"/><path class="f" d="M78 140L91 120H65Z"/><path class="f" d="M16 78L36 65V91Z"/><path class="f" d="M140 78L120 65V91Z"/></svg>';
var B=document.createElement("button");B.id="nbXb";B.type="button";B.hidden=true;document.body.append(X,B);var F=X.querySelectorAll(".f"),id=null;
var IS='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="12" cy="12" r="4.200" fill="currentColor"/></svg>',IC='<svg viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="currentColor"/></svg>';
function dir(x,y){[y>0,y<0,x<0,x>0].forEach(function(v,i){F[i].setAttribute("class",v?"f a":"f")});if(window.NB_DIR)NB_DIR(x,y)}
function lache(){if(id===null)return;id=null;dir(0,0)}
function vue(){window.NB_CROIX=on;document.documentElement.classList.toggle("nbcroix",on);B.innerHTML=on?IS:IC;B.setAttribute("aria-label",on?"Passer au joystick":"Passer à la croix");maj()}
function maj(){var j=window.NB_JEU?!!NB_JEU():true;if(X.hidden===(j&&on))X.hidden=!(j&&on);if(B.hidden===j)B.hidden=!j;if(!j)lache()}
function lit(e){var r=X.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=r.top+r.height/2-e.clientY,d=Math.hypot(x,y),a=0,b=0;if(d>r.width*.09){var k=Math.abs(x)/d,q=Math.abs(y)/d;if(k>.38)a=Math.sign(x);if(q>.38)b=Math.sign(y)}var n=a&&b?.7071:1;dir(a*n,b*n)}
X.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();id=e.pointerId;try{X.setPointerCapture(id)}catch(q){}lit(e)});
X.addEventListener("pointermove",function(e){if(e.pointerId===id){e.stopPropagation();lit(e)}});
["pointerup","pointercancel","lostpointercapture"].forEach(function(n){X.addEventListener(n,function(e){if(e.pointerId===id)lache()})});
/* plus aucun doigt sur l'écran : rien ne peut rester appuyé */
["touchend","touchcancel"].forEach(function(n){addEventListener(n,function(e){if(!e.touches.length)lache()},true)});addEventListener("blur",lache);
B.addEventListener("pointerdown",function(e){e.preventDefault();e.stopPropagation();lache();on=!on;garde(on);vue()});B.addEventListener("click",function(e){e.stopPropagation()});
vue();setInterval(maj,250)})();
