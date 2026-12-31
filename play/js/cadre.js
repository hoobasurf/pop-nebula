"use strict";
/* JEU DANS LA PETITE FENÊTRE D'UN SITE, sur téléphone : boutons plus petits + vrai plein écran.
   iPhone n'autorise pas le plein écran dans une fenêtre : on ouvre alors le jeu dans un onglet, où il prend tout l'écran. */
(()=>{let c=false;try{c=self!==top}catch(e){c=true}if(!c||window.DC||!matchMedia("(pointer:coarse)").matches)return;const H=document.documentElement;
const st=document.createElement("style");st.textContent=`
#cdF{position:fixed;z-index:96;display:none;align-items:center;justify-content:center;box-sizing:border-box;border:0;background:#ffcf3f;color:#201000;font:400 14px/1 PopTitre,Impact,sans-serif;text-decoration:none;white-space:nowrap;transform:skewX(-10deg);box-shadow:3px 3px 0 #ff2f7a;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#cdF.m{display:flex;right:46px;top:104px;padding:9px 11px}.pt #pgV .pz b{font-size:26px}.pt #pgV .pz em{font-size:12px;margin-top:4px}.pt #pgV .pz span{bottom:20px}.pt #dlOv .snM #dK,.pt #dlOv .snM #dD,.pt #dlOv .snM #dS{font-size:29px;padding-bottom:20px}.pt #dlOv .snM #dK:after,.pt #dlOv .snM #dD:after,.pt #dlOv .snM #dS:after{font-size:12px;margin-top:4px;padding:3px 8px}#cdF.j{display:flex;left:50%;margin-left:-49px;width:98px;bottom:8px;height:30px}
.pt #jy{transform:scale(.72);transform-origin:0 100%;left:10px;bottom:12px}.pt #jt{left:116px;bottom:44px;width:28px;height:28px;font-size:12px}
.pt #tuH{top:160px;font-size:12px;padding:6px 12px;border-width:2px}.pt body:not(.ec) #zT{top:184px;font-size:13px;padding:8px 12px}.pt body.ec.voy #ecB{top:178px;font-size:13px;padding:8px 10px}
.pt .fb{font-size:18px;border-width:2px}.pt .fb small{font-size:8px}
.pt #fA{width:62px;height:62px;right:10px;bottom:16px}.pt #fB{width:52px;height:52px;right:78px;bottom:46px}.pt #fV{width:50px;height:50px;right:18px;bottom:86px}
.pt #pnmBtn,.pt #rdB,.pt #zM,.pt #ecQ,.pt #ecP,.pt #zV,.pt #pou,.pt #amb,.pt #lvP{zoom:.72}`;document.head.appendChild(st);
const b=document.createElement("a");b.id="cdF";b.textContent="FULL SCREEN";b.href=location.href;b.target="_blank";b.rel="noopener";document.body.appendChild(b);
const full=H.requestFullscreen;b.addEventListener("click",e=>{if(!full||b.dataset.non)return;e.preventDefault();if(document.fullscreenElement){document.exitFullscreen();return}const non=()=>{b.dataset.non=1;try{open(location.href,"_blank")}catch(q){}};try{const p=H.requestFullscreen();if(p&&p.catch)p.catch(non)}catch(q){non()}});
const vis=i=>{const e=document.getElementById(i);return!!e&&getComputedStyle(e).display!=="none"};
setInterval(()=>{const ferme=document.fullscreenElement||["pgV","zP","ecL","att","lvC","snW","zC"].some(vis)||document.getElementById("itC");b.className=ferme?"":document.body.classList.contains("menu")?"m":!vis("fsC")||!H.classList.contains("pt")?"":"j"},300)})();
