"use strict";
/* LA NOUVELLE VERSION DANS LA CONSOLE PoP : même jeu (ville, espace, tuto), piloté par la croix et les boutons de la console.
   Croix = diriger · A = nitro / turbo · B = pouvoir / bombe / missile · X ou Y = changer de véhicule. Dans les menus : croix = choisir, A = valider, B = retour. */
(()=>{if(!window.DC)return;const H=document.documentElement,K=PN.keys;H.classList.add("dc");
const st=document.createElement("style");st.textContent=`
html.dc:not(.dcG) #fsC{display:none!important}html.dc #ret{display:none!important}html.dc body:has(#ret) #dlOv .snM h1{padding-left:14px!important}html.dc #nbp,html.dc #nbi{display:none!important}
.dcF{outline:5px solid #fff!important;outline-offset:-5px}#pgV .pz .dcF,#dlOv .mm.dcF,#dlOv .snM #dK.dcF,#dlOv .snM #dD.dcF,#dlOv .snM #dS.dcF{outline:none!important;filter:brightness(1.35) saturate(1.2)}#pgV .pz .dcF b,#dlOv .mm.dcF b,#dlOv .snM #dK.dcF,#dlOv .snM #dD.dcF,#dlOv .snM #dS.dcF{color:#ffcf3f!important}`;document.head.appendChild(st);
const vis=e=>{if(!e||e.disabled)return false;const r=e.getBoundingClientRect();if(r.width<4||r.height<4)return false;const s=getComputedStyle(e);return s.visibility!=="hidden"&&s.display!=="none"&&+s.opacity>.05};
const pile=()=>{for(const q of["#ecL","#pgV","#zC","#zP","#dlOv","#ov"]){const e=document.querySelector(q);if(e&&!e.classList.contains("hide")&&vis(e))return e}return null};
const choix=p=>[...p.querySelectorAll("button,a[href],input")].filter(vis);
let foc=null;const pose=e=>{if(foc)foc.classList.remove("dcF");foc=e;if(e){e.classList.add("dcF");if(e.scrollIntoView)e.scrollIntoView({block:"nearest"})}};
const bouge=(p,d)=>{const L=choix(p);if(!L.length){p.scrollBy&&p.scrollBy(0,d==="up"?-120:120);return}if(!foc||!L.includes(foc)){pose(L[0]);return}
 const c=e=>{const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]},[x,y]=c(foc);let m=null,s=1e9;L.forEach(e=>{if(e===foc)return;const[a,b]=c(e),dx=a-x,dy=b-y,v=d==="left"?-dx:d==="right"?dx:d==="up"?-dy:dy,t=d==="left"||d==="right"?Math.abs(dy):Math.abs(dx);if(v<6)return;const n=v+t*1.6;if(n<s){s=n;m=e}});
 if(m)pose(m);if(p.id==="ecL"&&(d==="up"||d==="down"))p.scrollBy(0,d==="up"?-130:130)};
const retour=p=>{const b=[...p.querySelectorAll("button")].filter(vis).find(e=>/RETOUR|REPRENDRE|FERMER|PLUS TARD|MENU/i.test(e.textContent))||[...document.querySelectorAll("#pgR")].find(vis);if(b)b.click()};
const D={up:0,down:0,left:0,right:0};const manche=()=>{const x=D.right-D.left,y=D.down-D.up,vol=G.veh>=5;FS.tou=x||y?1:0;FS.ax=x;FS.ay=y;K.left=x<0?1:0;K.right=x>0?1:0;K.down=y>0&&!vol?1:0;K.up=!G.chaos&&y<0?1:0;PN.an=1};
const lache=()=>{D.up=D.down=D.left=D.right=0;manche()};
/* rend vrai quand le message est traité ici */
window.DCM=m=>{try{if(window.PNM&&PNM.ensure&&m.t!=="visible")PNM.ensure()}catch(e){}
 if(m.t==="grand"){H.classList.toggle("dcG",!!m.v);lache();setTimeout(()=>FS.fit(),80);return true}
 if(m.t==="visible"){if(!m.v)lache();return false}
 if(m.t!=="dir"&&m.t!=="act"&&m.t!=="rel")return false;
 const p=!PN.running||G.menu||G.over?pile():null;
 if(p){lache();if(m.t==="dir"&&m.down)bouge(p,m.dir);else if(m.t==="act"){if(m.btn==="B")retour(p);else{const L=choix(p);if(!foc||!L.includes(foc))pose([...p.querySelectorAll("#dK,.mm")].find(vis)||L[0]);const f=foc;pose(null);if(f)f.click()}}return true}
 if(m.t==="rel")return true;
 if(m.t==="dir"){D[m.dir]=m.down?1:0;manche()}
 else if(m.t==="act"&&PN.running){if(m.btn==="A"||m.btn==="B")btn(m.btn);else if(m.btn==="Y"&&window.MONDE){const t=[...document.querySelectorAll("#zT")].find(vis);if(t)t.click();else btn("X")}else btn("X")}
 return true};
/* le premier choix est déjà allumé quand une page s'ouvre */
let der=null;setInterval(()=>{const p=!PN.running||G.menu||G.over?pile():null;if(p!==der||p&&foc&&!p.contains(foc)){der=p;pose(p?[...p.querySelectorAll("#dK,.mm")].find(vis)||p.querySelector(".pz button")||choix(p)[0]||null:null)}},200);
/* un lien vers PoP ouvre dans toute la page, pas dans le petit écran */
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[href]");if(a){e.preventDefault();try{window.top.location.href=a.href}catch(q){}}},true);
/* petit écran : image plus légère, sans ombres, pour ne pas étouffer le téléphone */
const k=setInterval(()=>{if(window.BEAU&&BEAU.leger){clearInterval(k);BEAU.leger()}},100)})();
