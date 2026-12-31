"use strict";
/* PREMIÈRE PARTIE : le but en 3 images, puis une consigne à la fois pendant la première minute */
(()=>{
const EN=document.documentElement.lang==="en",PC=window.FS&&FS.pc,X=EN?
{h:"YOUR GOAL",a:["GRAB THE CHEST","Follow the arrow"],b:["KEEP IT 18 SECONDS","Jackpot: +50 points"],c:["SOMEONE STOLE IT?","Crash into them to take it back"],p:"Watch out: the city goes crazy! Most points after 3 minutes wins.",go:"▶ LET’S GO",q:"How to play?",
 t:"STEER · your car drives by itself",f:"FOLLOW THE ARROW TO THE CHEST",k:"KEEP IT! AVOID THE OTHER CARS",v:n=>"CRASH INTO "+n+" TO STEAL IT",r:"FOLLOW THE ARROW: FIRST ONE THERE WINS",g:"DRIVE OVER THE COINS"}:
{h:"TON BUT",a:["ATTRAPE LE COFFRE","Suis la flèche"],b:["GARDE-LE 18 SECONDES","Jackpot : +50 points"],c:["ON TE L’A VOLÉ ?","Percute le voleur pour le reprendre"],p:"Attention, la ville devient folle ! Le plus de points en 3 minutes gagne.",go:"▶ C’EST PARTI",q:"Comment jouer ?",
 t:"TOURNE · la voiture avance toute seule",f:"SUIS LA FLÈCHE JUSQU’AU COFFRE",k:"GARDE-LE ! ÉVITE LES AUTRES VOITURES",v:n=>"PERCUTE "+n+" POUR LE VOLER",r:"SUIS LA FLÈCHE : LE PREMIER ARRIVÉ GAGNE",g:"ROULE SUR LES PIÈCES"};
const st=document.createElement("style");st.textContent=`
#dlOv .tu{display:flex;flex-direction:column;align-items:center;gap:10px;width:min(400px,88vw)}#dlOv .tu h1{font:900 italic 34px Impact,"Arial Black",system-ui;color:#ffd24d;text-shadow:3px 3px 0 #c01212}
.tu ol{list-style:none;margin:0;padding:0;width:100%;display:flex;flex-direction:column;gap:8px}.tu li{display:flex;align-items:center;gap:12px;text-align:left;padding:8px 12px;border-radius:14px;background:#12082ad9;border:2px solid #ffb03a}
.tu li>*{flex:none}.tu li div{flex:1}.tu li img,.tu li svg{width:52px;height:46px;object-fit:contain}.tu li b{display:block;font:900 16px/1.15 system-ui;color:#ffe04a}.tu li span{font:700 14px/1.25 system-ui;color:#fff}
#dlOv .tu p{font:700 13px/1.3 system-ui;color:#ffe9b0;opacity:1}#dlOv .tu #dK{background:linear-gradient(#ffe04a,#ff7a1a);border-color:#ffe9b0;color:#2a0406;font-size:21px;min-width:240px}
#dlOv #tuQ{background:none;border:0;min-width:0;padding:6px 12px;color:#ffe9b0;font:700 13px system-ui;text-decoration:underline}
#tuH{position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 222px);/* au-dessus du véhicule, jamais dessus */z-index:19;display:none;pointer-events:none;box-sizing:border-box;width:max-content;max-width:92vw;padding:9px 16px;border-radius:14px;background:#fff;color:#2a0406;border:3px solid #ff7a1a;font:900 15px/1.2 system-ui;text-align:center;box-shadow:0 4px 14px #0009}
@media(orientation:landscape){#tuH{top:30vh;max-width:46vw}.pc #tuH{top:31vh;font-size:20px}}
@media(orientation:landscape) and (max-height:480px){#dlOv .tu{width:min(720px,92vw);gap:8px}#dlOv .tu h1{font-size:24px}.tu ol{flex-direction:row}.tu li{flex:1;flex-direction:column;text-align:center;gap:4px;padding:8px}.tu li div{flex:none}.tu li b{font-size:13px}.tu li span{font-size:12px}#dlOv .tu #dK{font-size:17px}#pcK{display:none!important}}`;document.head.appendChild(st);
const seen=()=>{try{return localStorage.getItem("ur_tuto")==="1"}catch(e){return false}},IM='<img src="../games/g28-city-chaos/img/coffre.webp" alt="">',
S2='<svg viewBox="0 0 52 46" aria-hidden="true"><circle cx="26" cy="25" r="18" fill="#2a0406" stroke="#ffd24d" stroke-width="4"/><rect x="21" y="1" width="10" height="5" rx="2" fill="#ffd24d"/><text x="26" y="32" text-anchor="middle" font-family="system-ui" font-weight="900" font-size="18" fill="#fff">18</text></svg>',
S3='<svg viewBox="0 0 52 46" aria-hidden="true"><path d="M26 2l5 11 11-6-4 12 12 4-12 5 4 12-11-6-5 11-5-11-11 6 4-12-12-5 12-4-4-12 11 6z" fill="#ff5a3c" stroke="#ffd24d" stroke-width="3" stroke-linejoin="round"/></svg>';
let guide=false;
const card=go=>{const li=(i,t)=>"<li>"+i+"<div><b>"+t[0]+"</b><span>"+t[1]+"</span></div></li>";
 const e=menuHTML('<div class="snR tu"><i id="dfM" hidden></i><h1>'+X.h+"</h1><ol>"+li(IM,X.a)+li(S2,X.b)+li(S3,X.c)+"</ol><p>"+X.p+'</p><button id="dK" class="k">'+X.go+"</button></div>");
 e.querySelector("#dK").onclick=()=>{try{localStorage.setItem("ur_tuto","1")}catch(q){}guide=true;go()}};
const hook=()=>{const k=document.querySelector("#dlOv #dK");if(!k||k.dataset.tu||k.closest(".tu"))return;k.dataset.tu=1;const f=k.onclick;k.onclick=e=>{if(seen())f.call(k,e);else card(()=>f.call(k,e))};
 const q=document.createElement("button");q.type="button";q.id="tuQ";q.textContent=X.q;q.onclick=()=>card(()=>f.call(k));k.parentNode.appendChild(q)};
const m0=window.showMenu;window.showMenu=function(){m0.apply(this,arguments);hook()};hook();
/* consignes pendant la première partie */
const h=document.createElement("div");h.id="tuH";document.body.appendChild(h);
setInterval(()=>{let t="";if(guide&&!G.zen&&PN.running&&!G.menu&&!G.over&&G.chaos&&!G.mode){const O=CH.obj;
  if(CH.t>75)guide=false;else if(CH.ev||CH.stun>0||G.msgT>.15&&G.msg)t="";else if(CH.t<7)t=(PC?"← → ":"◀ ▶ ")+X.t;
  else if(O)t=O.k==="race"?X.r:O.k==="gems"?X.g:!O.own?X.f:O.own==="me"?X.k:X.v((O.own.n||"").toUpperCase())}
 if(h.textContent!==t)h.textContent=t;h.style.display=t?"block":"none"},200);
})();
