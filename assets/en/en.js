"use strict";
/* PoP EN ANGLAIS : le jeu reste écrit en français, ce fichier traduit ce qui s'affiche. Chargé seulement si la langue n'est pas le français. */
(()=>{const D=window.NB_EN||{},K=Object.keys(D),P=K.filter(k=>k.endsWith("*")).map(k=>[k.slice(0,-1),D[k]]),X=s=>s.replace(/[.*+?^${}()|[\]\\\/]/g,"\\$&"),L="A-Za-zÀ-ÖØ-öø-ÿ’";
document.documentElement.lang="en";window.NBL="en";
/* morceaux de phrases : les plus longs d'abord, jamais au milieu d'un mot */
const F=K.filter(k=>k.length>2&&!k.endsWith("*")&&D[k]!==k).sort((a,b)=>b.length-a.length);let R=null;const re=()=>R||(R=new RegExp("(?<!["+L+"])(?:"+F.map(X).join("|")+")(?!["+L+"])","g"));
const M=new Map();const T=window.nbT=s=>{if(typeof s!=="string"||s.length<2||!/[A-Za-zÀ-ÿ]{2}/.test(s))return s;let r=M.get(s);if(r!==undefined)return r;const c=s.replace(/[\u00a0\u202f\s]+/g," "),t=c.trim(),a=/^\s/.test(s)?" ":"",z=/\s$/.test(s)?" ":"";
 if(D[t]!==undefined)r=a+D[t]+z;else{const p=t.length>30&&P.find(q=>t.startsWith(q[0]));if(p)r=a+p[1]+z;else{const u=t.replace(re(),m=>D[m]);r=u===t?s:a+u+z}}
 r=r.replace(/(\d+)er\b/g,"$1st").replace(/(\d) ?h\b(?!ours)/g,"$1 h");if(M.size>4000)M.clear();M.set(s,r);return r};
const V=new WeakMap(),A=["placeholder","aria-label","title","alt"];
const tx=n=>{const v=n.data;if(!v||V.get(n)===v)return;const p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)||p.closest&&p.closest("[data-nt]"))return;const r=T(v);V.set(n,r);if(r!==v)n.data=r};
/* dessins qui contiennent des mots */
const IM=/assets\/(?:boxes\/)?(boite_pop_fermee|boite_pop_ouverte|console-open|console-or)\.svg/;
const at=e=>{if(e.nodeName==="IMG"){const v=e.getAttribute("src")||"";if(IM.test(v))e.setAttribute("src",v.replace(IM,"assets/en/img/$1.svg"))}for(const a of A){const v=e.getAttribute(a);if(v){const r=T(v);if(r!==v)e.setAttribute(a,r)}}};
const tour=n=>{if(n.nodeType===3){tx(n);return}if(n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)return;if(n.nodeType===1)at(n);const w=document.createTreeWalker(n,5);let q;while(q=w.nextNode())q.nodeType===3?tx(q):at(q)};
new MutationObserver(l=>{for(const m of l){if(m.type==="characterData")tx(m.target);else if(m.type==="attributes")at(m.target);else m.addedNodes.forEach(tour)}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:[...A,"src"]});tour(document.documentElement);
/* textes dessinés dans l'image, et questions du navigateur */
for(const k of["fillText","strokeText","measureText"]){const f=CanvasRenderingContext2D.prototype[k];CanvasRenderingContext2D.prototype[k]=function(t,...r){return f.call(this,typeof t==="string"?T(t):t,...r)}}
for(const k of["alert","confirm","prompt"]){const f=window[k];window[k]=(t,...r)=>f.call(window,T(String(t)),...r)}
const c=document.createElement("style");c.textContent=window.NB_ENCSS||"";document.head.appendChild(c)})();
