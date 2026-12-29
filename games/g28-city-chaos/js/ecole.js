"use strict";
/* LE TUTO : on apprend en jouant. Une petite boîte noire en haut à gauche, une seule phrase, le bon bouton qui s'allume. */
const ECOLE=(()=>{const o={};if(!window.VITE||PN.consoleMode)return o;const PC=FS.pc,M=()=>window.MONDE||{},sfx=n=>{try{PNM.sfx(n)}catch(e){}};
const st=document.createElement("style");st.textContent=`
#ecB{position:fixed;z-index:72;left:calc(8px + env(safe-area-inset-left));top:calc(72px + env(safe-area-inset-top));width:min(236px,56vw);box-sizing:border-box;display:none;background:#000d;color:#fff;font:700 17px/1.32 system-ui;padding:12px 13px 13px;pointer-events:none}
#ecB.n{animation:ecN .3s cubic-bezier(.2,.9,.25,1)}@keyframes ecN{from{transform:translateX(-110%)}}#ecB.ok{background:#0c7a3a}
#ecB b{color:#ffcf3f}#ecB k{display:inline-block;min-width:25px;box-sizing:border-box;height:25px;line-height:25px;border-radius:13px;text-align:center;font:900 15px/25px system-ui;padding:0 7px;color:#fff;background:#0a90c8;vertical-align:1px}#ecB k.b{background:#d8182a}#ecB k.v{background:#d88a0a}
#ecB i{position:absolute;left:0;bottom:0;height:4px;background:#ffcf3f;transition:width .3s}
#ecP{position:fixed;z-index:73;right:calc(10px + env(safe-area-inset-right));top:calc(214px + env(safe-area-inset-top));display:none;border:0;background:#fff;color:#201000;font:400 16px/1 PopTitre,Impact,sans-serif;padding:11px 14px;transform:skewX(-10deg);box-shadow:3px 3px 0 #ff2f7a;touch-action:manipulation}
@media(orientation:landscape){#ecB{width:min(270px,34vw);font-size:16px}#ecP{top:auto;bottom:calc(16px + env(safe-area-inset-bottom));right:calc(226px + env(safe-area-inset-right))}}
body.ec #rdB,body.ec #amb,body.ec #ambI,body.ec #zV,body.ec #zM,body.ec #pnmBtn,body.ec #jt,body.ec #pcF{display:none!important}
body.ec.eR #rdB{display:block!important;top:calc(190px + env(safe-area-inset-top))!important}body.ec.eS #amb{display:flex!important;top:calc(262px + env(safe-area-inset-top))!important}body.ec.eV:not(.menu) #zV{display:block!important}body.ec.eV #zV{top:calc(190px + env(safe-area-inset-top))!important}
@media(orientation:landscape){body.ec.eR #rdB{top:calc(176px + env(safe-area-inset-top))!important}body.ec.eS #amb{flex-direction:row;top:calc(12px + env(safe-area-inset-top))!important;right:calc(190px + env(safe-area-inset-right))!important}body.ec.eV #zV{top:calc(176px + env(safe-area-inset-top))!important}}
.ecH{animation:ecH .75s ease-in-out infinite alternate!important}@keyframes ecH{from{box-shadow:0 0 0 3px #ffcf3f}to{box-shadow:0 0 0 13px #ffcf3f88,0 0 34px 12px #ffcf3f}}
#ecF{position:fixed;inset:0;z-index:74;display:none;align-items:center;justify-content:center;pointer-events:none}#ecF div{width:100%;text-align:center;padding:20px 0 22px;background:linear-gradient(90deg,#0000,#000d 22%,#000d 78%,#0000);animation:ecZ .5s cubic-bezier(.2,.9,.25,1)}#ecF b{display:block;font:400 clamp(42px,13vw,84px)/1 PopTitre,Impact,sans-serif;color:#ffcf3f;text-shadow:3px 3px 0 #000}#ecF span{font:900 19px system-ui;color:#fff}@keyframes ecZ{from{transform:scale(1.7);opacity:0}}
#ecL{position:fixed;inset:0;z-index:94;display:none;background:#07020f;color:#fff;overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:calc(12px + env(safe-area-inset-top)) calc(14px + env(safe-area-inset-right)) calc(84px + env(safe-area-inset-bottom)) calc(14px + env(safe-area-inset-left));box-sizing:border-box}
body.ec.voy #ecB{left:50%;top:auto;bottom:calc(240px + env(safe-area-inset-bottom));width:max-content;transform:translateX(-50%);animation:none}@media(orientation:landscape){body.ec.voy #ecB{bottom:calc(20px + env(safe-area-inset-bottom))}}
#ecL h1{text-align:left;margin:0 0 12px;font:400 clamp(32px,10.5vw,54px)/1 PopTitre,Impact,sans-serif;transform:skewX(-7deg);transform-origin:0 100%;text-shadow:3px 3px 0 #ff2f7a}#ecL .g{display:grid;gap:14px}@media(min-width:700px){#ecL .g{grid-template-columns:1fr 1fr}}
#ecL section{background:#150a2b}#ecL header{all:unset;position:relative;display:flex!important;align-items:flex-end;justify-content:space-between;height:96px;box-sizing:border-box;padding:0 12px 10px 14px;background:center/cover}#ecL h2{margin:0;font:400 28px/1 PopTitre,Impact,sans-serif;transform:skewX(-7deg);text-shadow:0 0 6px #000,3px 3px 0 #000}
#ecL button{border:0;border-radius:0;background:#ffcf3f;color:#201000;font:400 18px/1 PopTitre,Impact,sans-serif;padding:11px 14px;transform:skewX(-10deg);box-shadow:3px 3px 0 #ff2f7a;touch-action:manipulation}
#ecL p{margin:0;padding:9px 14px;font:700 15px/1.3 system-ui;color:#fff;border-top:1px solid #ffffff1c}#ecL p b{color:#ffcf3f}#ecL .z{position:fixed;left:0;right:0;bottom:0;height:calc(68px + env(safe-area-inset-bottom));background:linear-gradient(#07020f00,#07020f 30%)}#ecL .r{position:fixed;left:calc(18px + env(safe-area-inset-left));bottom:calc(16px + env(safe-area-inset-bottom));background:#fff}
@media(prefers-reduced-motion:reduce){#ecB,#ecF div{animation:none!important}}`;document.head.appendChild(st);
const mk=(t,i,h)=>{const e=document.createElement(t);e.id=i;e.innerHTML=h||"";document.body.appendChild(e);return e},B=mk("div","ecB"),P=mk("button","ecP","PASSER ›"),F=mk("div","ecF"),L=mk("div","ecL");P.type="button";
/* ce que le joueur vient de toucher */
const N={A:0,B:0,g:0};const b0=CH.btn;CH.btn=b=>{if(N[b]!=null)N[b]++;return b0(b)};let gx=null;document.addEventListener("pointerdown",e=>{gx=e.target.closest&&e.target.closest("button,#fsC>*")?null:e.clientX},{passive:true});document.addEventListener("pointermove",e=>{if(gx!==null&&e.buttons){N.g+=Math.abs(e.clientX-gx);gx=e.clientX}},{passive:true});
const kA=PC?"<k>ESPACE</k>":"<k>A</k>",kB=PC?'<k class="b">F</k>':'<k class="b">B</k>',kV=PC?'<k class="v">C</k>':'<k class="v">⟳</k>';
/* t phrase, h bouton qui s'allume, d fait quand…, c classes en plus, i au début, x durée maximum (s) */
const ET=[
 {t:PC?"<b>← →</b> pour tourner.":"Bouge le <b>rond</b> pour rouler.",h:"#jy",i:()=>{o.k=0;o.p=[car.x,car.z]},d:()=>{o.k+=Math.min(60,Math.hypot(car.x-o.p[0],car.z-o.p[1]));o.p=[car.x,car.z];return o.k>110}},
 {t:kA+" Nitro !",h:"#fA",i:()=>{G.nitro=100},d:()=>N.A>0},
 {t:"Boîte violette = <b>pouvoir</b>.<br>"+kB+" Utilise-le !",h:"#fB",i:()=>{CH.item="jump"},d:()=>N.B>0},
 {t:kV+" Change de véhicule.<br>Prends l’<b>hélico</b>.",h:"#fV",d:()=>G.veh>=5},
 {t:PC?"<b>↑</b> pour monter.":"<b>Rond</b> vers le haut : tu montes.",h:"#jy",i:()=>{o.k=Math.max(G.altT||0,26)},d:()=>(G.alt||0)>o.k+28},
 {t:kB+" Lâche une <b>bombe</b>.",h:"#fB",d:()=>N.B>0},
 {t:"Glisse ton doigt sur l’écran : tu <b>regardes autour</b>.",d:()=>N.g>70,x:12},
 {t:"La <b>radio</b> : touche pour changer.",c:"eR",h:"#rdB",i:()=>{o.k=RAD.i},d:()=>RAD.i!==o.k,x:12},
 {t:"Jour, coucher de soleil, <b>nuit</b>.",c:"eS",h:"#amb",i:()=>{o.k=0;document.querySelectorAll("#amb button").forEach(b=>b.addEventListener("click",()=>o.k=1,{once:true}))},d:()=>o.k,x:12},
 {t:"Touche <b>VOYAGER</b>, puis <b>L’ESPACE</b>.",c:"eV",h:"#zV",d:()=>M().vol||M().ici==="espace"},
 {t:"Passe dans les <b>anneaux</b> : +3 ✦",d:()=>!M().vol&&M().ici==="espace"},
 {t:kV+" Prends le <b>vaisseau</b>.",h:"#fV",d:()=>G.veh===6},
 {t:kB+" <b>Missile</b> !<br>Astéroïde touché : +2 ✦",h:"#fB",d:()=>N.B>2},
 {t:kA+" <b>Turbo</b> !",h:"#fA",i:()=>{G.nitro=100},d:()=>N.A>0},
 {t:"<b>VOYAGER</b>, puis choisis une <b>planète</b>.",c:"eV",h:"#zV",d:()=>M().auto||M().pres||M().orb},
 {t:"Tout près, touche <b>FAIRE LE TOUR</b>.<br>+10 ✦",c:"eV",h:"#zT",d:()=>M().orb}];
let n=-1,t0=0,ok=0,ti=0,hl=null;const allume=q=>{if(hl){hl.classList.remove("ecH");hl=null}const e=q&&document.querySelector(q);if(e){hl=e;e.classList.add("ecH")}};
const classe=c=>{["eR","eS","eV"].forEach(k=>document.body.classList.toggle(k,k===c))};
const pas=()=>{n++;if(n>=ET.length){gagne();return}const e=ET[n];N.A=N.B=N.g=0;ok=0;t0=performance.now();classe(e.c);if(e.i)e.i();allume(e.h);B.innerHTML=e.t+'<i style="width:'+n/ET.length*100+'%"></i>';B.className="";void B.offsetWidth;B.className="n"};
const fin=()=>{clearInterval(ti);ti=0;n=-1;allume();classe();document.body.classList.remove("ec");B.style.display=P.style.display="none"};
const suite=()=>PAGE.ouvre({t:"À TOI DE JOUER",s:"Le tuto est fini. Tu fais quoi ?",c:[{i:"ville",t:"COFFRE D’OR",s:"Garde-le 18 secondes : +50 points",f:o.ville},{i:"course",t:"LA COURSE",s:"Route de verre et loopings",e:"1er : 60 ✦",f:()=>COURSE.choix()},{i:"espace",t:"CONTINUER",s:"Balade libre dans l’espace",f:()=>{}}]});
const gagne=()=>{fin();let p=0;try{p=!localStorage.getItem("ur_ecole");localStorage.setItem("ur_ecole","1");localStorage.setItem("ur_tuto","1")}catch(e){}if(p)MZ.gain(100);F.innerHTML="<div><b>TUTO RÉUSSI</b><span>"+(p?"+100 € pour ta première maison":"Tu sais tout faire !")+"</span></div>";F.style.display="flex";sfx("life");setTimeout(()=>{F.style.display="none";if(PN.running&&G.zen&&!G.menu&&!G.over&&!M().crs)suite()},3600)};
const tour=()=>{if(G.over||M().crs||PN.running&&!G.zen){fin();return}const vu=!G.menu&&PN.running&&VIT.jeu&&!VIT.att&&!(window.ATT&&ATT.on);
 if(n<0){if(vu&&car){document.body.classList.add("ec");pas()}else if(document.querySelector("#dlOv .snM")&&document.getElementById("dlOv").style.display==="flex")fin();return}
 const e=ET[n];B.style.display=vu?"block":"none";P.style.display=vu&&!M().vol?"block":"none";if(!vu)return;if(e.h&&!hl)allume(e.h);
 const T=(performance.now()-t0)/1000;if(ok){if(performance.now()-ok>650)pas();return}if(T>.9&&e.d()||e.x&&T>e.x){ok=performance.now();allume();B.className="ok";if(!(e.x&&T>e.x))sfx("gem")}};
P.onclick=()=>{sfx("beep");if(n===9){fin();return}ok=0;if(n>=0){if(n===3||n===11){CH.setVeh(n===3?2:3)}pas()}};
o.lance=()=>{fin();G.mode=null;G.ai=false;G.zen=true;if(window.MONDE)MONDE.av=1;hideMenu();CH.want=true;startRun();setTimeout(()=>{ti=setInterval(tour,110)},400)};
o.ville=()=>{try{localStorage.setItem("ur_tuto","1")}catch(e){}ARV.track("play");SN.begin();G.mode=null;G.ai=false;G.zen=false;hideMenu();CH.want=true;startRun()};
/* la liste de tout, une ligne chacun */
const LI=[["ville","EN VILLE",()=>o.ville(),["<b>Coffre d’or</b> : garde-le 18 s, +50 points","<b>On te l’a volé ?</b> Percute le voleur","<b>8 folies</b> : ville penchée, nuit néon, pluie de voitures…","<b>5 pouvoirs</b> : turbo, saut, aimant, géant, gel","<b>3 minutes</b> : le plus de points gagne"]],
["balade","EN BALADE",()=>{G.mode=null;G.ai=false;G.zen=true;hideMenu();CH.want=true;startRun()},["<b>Conduis tout</b> : voitures, hélico, avion, bateau","<b>Tour Eiffel</b>, ponts, mer : va où tu veux","<b>Jour ou nuit</b>, 8 radios"]],
["course","DANS L’ESPACE",()=>COURSE.choix(),["<b>La course</b> : loopings et missiles, 1er 60 ✦","<b>Planètes</b> : fais le tour, +10 ✦ chacune","<b>Chasse</b> : astéroïde +2 ✦, soucoupe +3 ✦","<b>Anneaux du voyage</b> : les 7, 51 ✦"]],
["duo","EN PLUS",null,["<b>À deux</b> : chacun sur son téléphone","<b>Pactole</b> : percute la voiture en or 3 fois","<b>Maisons</b> : achète-les avec ton butin","<b>Cartouche</b> : 5000 € de butin en 7 jours, elle est à toi","<b>Mode Twitch</b> : tes spectateurs jouent avec toi"]]];
o.liste=()=>{G.menu=true;L.innerHTML="<h1>TOUT LE JEU</h1><div class='g'>"+LI.map((s,i)=>'<section><header style="background-image:linear-gradient(90deg,#07020fb0,#07020f20),url(img/v-'+s[0]+'.webp?v=4)"><h2>'+s[1]+"</h2>"+(s[2]?'<button type="button" data-i="'+i+'">JOUER ›</button>':"")+"</header>"+s[3].map(q=>"<p>"+q+"</p>").join("")+"</section>").join("")+'</div><div class="z"></div><button type="button" class="r">‹ RETOUR</button>';L.style.display="block";L.scrollTop=0;L.querySelector(".r").onclick=()=>{L.style.display="none";o.page()};L.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{L.style.display="none";LI[+b.dataset.i][2]()})};
o.page=()=>PAGE.ouvre({t:"TUTO",s:"Apprends en jouant, ou regarde la liste",r:()=>showMenu(),c:[{i:"espace",t:"JE JOUE LE TUTO",s:"3 minutes : ville, ciel, espace",f:o.lance},{i:"ville",t:"TOUT LE JEU",s:"Tout ce qu’on peut faire, en une page",f:o.liste}]});
const pose=()=>{const q=document.querySelector("#dlOv .snM #tuQ");if(q){q.textContent="TUTO";q.onclick=o.page}};const m0=window.showMenu;window.showMenu=function(){fin();m0.apply(this,arguments);pose()};pose();
o.etat=()=>n;return o})();
