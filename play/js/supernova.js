"use strict";
/* CARTOUCHE ULTIME : rareté au-dessus de l'Or et du Platine Diamant — carte animée, période d'essai, cartouche gagnée */
const SN=(()=>{
const DAYS=7,GOAL=5000,DAY=864e5,o={GOAL,DAYS},ld=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}};
let d=ld("ur_en");const save=()=>{try{localStorage.setItem("ur_en",JSON.stringify(d))}catch(e){}};
/* essai de 7 jours, puis 7 jours de pause avant une nouvelle chance */
const Q=location.search;
/* ---- compte PoP : même session que la console, 7 jours et butin comptés par le serveur ---- */
let sb=null,srv=null,ready=false,busy=false;const PK="cc_pend",pend=v=>{try{localStorage.setItem(PK,String(Math.floor(v)))}catch(e){}},pv=()=>{try{const v=localStorage.getItem(PK);return v==null?null:+v}catch(e){return null}};
const play=async(a,l)=>{const r=await sb.rpc("nebula_ultime_play",{p_action:a,p_loot:l||0});if(r.error)throw new Error(r.error.message);srv=r.data;try{localStorage.setItem("ur_en_srv",JSON.stringify({...srv,at:Date.now()}))}catch(e){}return srv};
const flush=async()=>{const v=pv();if(v==null||busy||!sb)return;busy=true;for(let k=0;k<4;k++){try{const r=await play("finish",v);localStorage.removeItem(PK);busy=false;if(r.just_won)o.reveal();o.redraw();return}catch(e){await new Promise(q=>setTimeout(q,3000*(k+1)))}}busy=false};
o.redraw=()=>{const b=document.querySelector("#dlOv .snB");if(b&&b.offsetParent){const s=o.state(),k=document.getElementById("dK");if(!!s.lock===!!k)showMenu();else b.outerHTML=o.bar()}};
o.connect=async()=>{let has=false;try{has=!!localStorage.getItem("sb-xhlbeaqntiejtvecmpxc-auth-token")}catch(e){}if(!has){ready=true;o.redraw();return}
 try{if(!window.supabase)await new Promise((y,n)=>{const s=document.createElement("script");s.src="../assets/supabase.js";s.onload=y;s.onerror=n;document.head.appendChild(s)});const c=window.supabase.createClient("https://xhlbeaqntiejtvecmpxc.supabase.co","sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3",{auth:{persistSession:true,autoRefreshToken:true}});const q=await c.auth.getSession();if(q.data.session){sb=c;if(pv()!=null)await flush();else await play("state")}}catch(e){sb=null}ready=true;o.redraw()};
o.state=()=>{const n=Date.now();if(/[?&]own=1/.test(Q))return{won:true};if(srv){if(srv.own)return{won:true};if(srv.locked)return{lock:true,wait:srv.wait,sum:srv.loot};return{fresh:!srv.started,left:srv.left,sum:srv.loot}}if(d.won)return{won:true};if(!d.t0)return{fresh:true,left:DAYS,sum:0};let e=(n-d.t0)/DAY;if(e>=DAYS*2){d={};save();return{fresh:true,left:DAYS,sum:0}}
 if(e>=DAYS&&window.PN&&PN.consoleMode){d={};save();return{fresh:true,left:DAYS,sum:0}} /* dans PoP, qui a la cartouche garde toujours l'accès */
 if(e>=DAYS)return{lock:true,wait:Math.ceil(DAYS*2-e),sum:d.sum||0};return{left:Math.ceil(DAYS-e),sum:d.sum||0}};
o.begin=()=>{if(sb){if(srv&&srv.own)return;const go=n=>play('start').catch(()=>{if(n)setTimeout(()=>go(n-1),2500)});flush().then(()=>go(2));return}if(!d.won&&!d.t0){d={t0:Date.now(),sum:0};save()}};
o.gain=v=>{if(o.state().lock)return false;if(sb){if(!/[?&]own=1/.test(Q)&&!(srv&&srv.own)){pend(v);flush()}return false}if(d.won)return false;if(!d.t0)return false;d.sum=(d.sum||0)+v;const w=d.sum>=GOAL;if(w)d.won=Date.now();save();return w};
o.guest=()=>!sb&&ready;
o.bar=()=>{const s=o.state();if(s.won)return '<div class="snB"><b class="w">★ ELLE EST À TOI ★</b></div>';if(s.lock)return '<div class="snB"><b>Essai terminé</b><span>'+Math.floor(s.sum)+' / '+GOAL+' € · nouvelle chance dans '+s.wait+' j</span></div>';
 return '<div class="snB"><b>'+(s.fresh?'7 JOURS POUR LA GAGNER':'ENCORE '+s.left+' JOUR'+(s.left>1?'S':'')+' POUR LA GAGNER')+'</b><i><u style="width:'+Math.min(100,s.sum/GOAL*100)+'%"></u></i><span>'+Math.floor(s.sum)+' / '+GOAL+' € de butin</span>'+(o.guest()?'<span style="color:#7ff4ff">Crée un compte dans PoP pour la garder pour toujours</span>':'')+'</div>'};
const SH="M12 2 H104 Q114 2 114 12 V128 Q114 138 104 138 H90 V112 H26 V138 H12 Q2 138 2 128 V12 Q2 2 12 2Z",
 MASK='url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 140"><path d="'+SH+'"/></svg>')+'")';
const scr=(x,y,r)=>'<g transform="translate('+x+' '+y+') rotate('+r+')"><circle r="5.6" fill="#000" opacity=".45"/><circle r="4.8" fill="url(#uG)" stroke="#2a0608" stroke-width=".8"/><path d="M0 -3.2 L.9 -.9 L3.2 0 L.9 .9 L0 3.2 L-.9 .9 L-3.2 0 L-.9 -.9Z" fill="#2a0608"/></g>';
/* dans la console PoP : une simple image, la vraie 3D est dans la collection */
o.lite=()=>window.VITE||window.PN&&PN.consoleMode||(typeof C3!=='undefined'&&C3.fail);
const card=()=>'<div class="sn"><div class="sn-rays"></div><div class="sn-halo"></div><div class="sn-3d"><div class="sn-face"><svg viewBox="0 0 116 140"><defs>'
 +'<linearGradient id="uG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset=".3" stop-color="#ffc83a"/><stop offset=".55" stop-color="#ff5a1f"/><stop offset=".8" stop-color="#ffd95a"/><stop offset="1" stop-color="#8a1a08"/></linearGradient>'
 +'<linearGradient id="uB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a1428"/><stop offset=".35" stop-color="#3a0814"/><stop offset=".62" stop-color="#1a040c"/><stop offset="1" stop-color="#5a0c18"/></linearGradient>'
 +'<linearGradient id="uP" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a2a06"/><stop offset=".35" stop-color="#fff2b0"/><stop offset=".7" stop-color="#ff9a2a"/><stop offset="1" stop-color="#6a1204"/></linearGradient><clipPath id="uW"><rect x="11" y="16" width="94" height="71" rx="4"/></clipPath></defs>'
 +'<rect x="27" y="108" width="62" height="29" fill="#14040a"/>'+[0,1,2,3,4,5,6].map(i=>'<rect x="'+(33+i*7.4)+'" y="118" width="5" height="19" rx="1" fill="url(#uP)"/>').join("")
 +'<path d="'+SH+'" fill="url(#uB)"/>'
 +[0,1,2,3,4,5,6,7,8].map(i=>'<path d="M'+(30+i*7)+' 5.5v6" stroke="#ff9a3a" stroke-width="1.6" opacity=".55"/>').join("")
 +[0,1,2,3,4,5].map(i=>'<path d="M3.5 '+(34+i*6)+'h4.5M108 '+(34+i*6)+'h4.5" stroke="#ff9a3a" stroke-width="1.5" opacity=".6"/>').join("")
 +'<path d="'+SH+'" fill="none" stroke="#1a0408" stroke-width="4.4"/><path d="'+SH+'" fill="none" stroke="url(#uG)" stroke-width="2.6"/>'
 +'<rect x="8.6" y="13.6" width="98.8" height="75.8" rx="6" fill="#0c0206" stroke="url(#uG)" stroke-width="1.8"/><g clip-path="url(#uW)"><image href="../games/g28-city-chaos/img/fond.webp" x="11" y="16" width="94" height="71.5" preserveAspectRatio="xMidYMid slice"/></g><rect x="11" y="16" width="94" height="71" rx="4" fill="none" stroke="#fff3c0" stroke-width=".6" opacity=".7"/>'
 +scr(12.500,8.600,20)+scr(103.500,8.600,-15)+scr(14,126,40)+scr(102,126,0)
 +'</svg><div class="sn-foil"></div><div class="sn-glare"></div></div>'
 +'<img class="sn-o sn-plane" src="../games/g28-city-chaos/img/avion.webp" alt=""><img class="sn-o sn-heli" src="../games/g28-city-chaos/img/helico.webp" alt=""><img class="sn-o sn-car" src="../games/g28-city-chaos/img/voiture.webp" alt=""><img class="sn-o sn-chest" src="../games/g28-city-chaos/img/coffre.webp" alt="">'
 +[[88,50,0,20],[78,46,.8,15],[97,56,1.5,14],[70,38,2.1,12]].map(p=>'<em class="sn-coin" style="left:'+p[0]+'%;top:'+p[1]+'%;width:'+p[3]*.36+'%;animation-delay:-'+p[2]+'s"></em>').join("")
 +'<b class="sn-fire" role="img" aria-label="Ultime"></b>'+[[12,14,0],[50,10,1.3],[95,48,2.2],[30,90,1.8]].map(p=>'<s class="sn-st" style="left:'+p[0]+'%;top:'+p[1]+'%;animation-delay:-'+p[2]+'s"></s>').join("")+'</div></div>';
o.card=()=>window.VITE&&!(window.PN&&PN.consoleMode)?'<div class="sn sn-lite"><img src="../games/g28-city-chaos/img/cartouche-mini.webp?v=1" alt="Ultimate Race, cartouche Ultime" style="width:100%;display:block"></div>':o.lite()?'<div class="sn sn-lite"><img src="../assets/carts/cart-025.svg" alt="Ultime" style="width:100%;display:block"></div>':card();
const css=document.createElement("style");css.textContent=`
.snM{display:flex;flex-direction:column;align-items:center;gap:10px}.snL{width:min(62vw,250px)}.snR{display:flex;flex-direction:column;gap:9px;align-items:center}.snM h1{display:none}
@media(orientation:landscape){.snM{flex-direction:row;gap:7vw}.snL{width:min(30vw,58vh)}.snM h1{display:block}}
#dlOv{overflow:hidden;background:radial-gradient(circle at 50% 30%,#3a0716f5,#0c0210 75%)!important}#dlOv .k{background:linear-gradient(#ffe04a,#ff7a1a);border-color:#ffe9b0;color:#2a0406;font-size:19px}#dlOv .k2{background:linear-gradient(#ff7a1a,#d8182a);border-color:#ffc06a;color:#fff;font-size:17px}
.snB{display:flex;flex-direction:column;align-items:center;gap:5px;font:700 13px system-ui;color:#ffe9b0}.snB b{font-weight:900;font-size:14px;color:#fff}.snB b.w{color:#ffd24d;font-size:17px}.snB i{display:block;width:220px;height:10px;border-radius:6px;background:#2a0b18;border:1px solid #ff9a3a;overflow:hidden}.snB u{display:block;height:100%;background:linear-gradient(90deg,#e01212,#ffe04a)}
.sn{position:relative;aspect-ratio:116/140;perspective:900px;touch-action:none;--x:0;--y:0}
.sn-rays,.sn-halo,.sn-st{pointer-events:none}.snR{position:relative;z-index:3}#snW h2,#snW button{position:relative;z-index:3}
.sn-rays{position:absolute;inset:-55%;background:repeating-conic-gradient(#ff7a1a55 0 5deg,transparent 5deg 13deg,#ff1a4a44 13deg 17deg,transparent 17deg 30deg);-webkit-mask:radial-gradient(circle,#000 20%,transparent 62%);mask:radial-gradient(circle,#000 20%,transparent 62%);animation:snSpin 40s linear infinite}
.sn-halo{position:absolute;inset:-22%;background:radial-gradient(circle,#ffb03aaa,#ff2a3a55 45%,transparent 68%);animation:snPul 2.6s ease-in-out infinite}
.sn-3d{position:absolute;inset:0;transform-style:preserve-3d;transform:rotateY(calc(var(--x)*18deg)) rotateX(calc(var(--y)*-14deg))}
.sn-face{position:absolute;inset:0;isolation:isolate}.sn-face svg{position:absolute;inset:0;width:100%;height:100%}
.sn-foil,.sn-glare{position:absolute;inset:0;-webkit-mask:${MASK} center/100% 100% no-repeat;mask:${MASK} center/100% 100% no-repeat;pointer-events:none}
.sn-foil{mix-blend-mode:color-dodge;opacity:.5;background:repeating-linear-gradient(115deg,#ff2a5a 0 4%,#ffc03a 8%,#4aff9a 12%,#3ac8ff 16%,#a04aff 20%,#ff2a5a 24%);background-size:220% 220%;background-position:calc(50% + var(--x)*60%) calc(50% + var(--y)*60%);filter:brightness(.62)}
.sn-glare{background:linear-gradient(calc(115deg + var(--x)*20deg),transparent 38%,#ffffffb0 48%,#fff 50%,#ffffffb0 52%,transparent 62%);background-size:300% 100%;animation:snSweep 4.2s ease-in-out infinite;mix-blend-mode:soft-light}
.sn-fire{position:absolute;left:3%;width:94%;top:28.5%;aspect-ratio:520/330;background:url(../games/g28-city-chaos/img/feu.webp) 0 0/400% 300%;transform:translateZ(58px) translate(calc(var(--x)*10px),calc(var(--y)*7px));pointer-events:none;filter:drop-shadow(0 5px 7px #1a0208)}
.sn-cv{position:absolute;left:-37.5%;top:50%;width:175%;height:auto;aspect-ratio:1;transform:translateY(-50%);opacity:0;pointer-events:none;transition:opacity .4s}.on3d .sn-cv{opacity:1}.on3d .sn-3d{visibility:hidden}.on3d{cursor:grab}
.sn-o{position:absolute;pointer-events:none;filter:drop-shadow(0 7px 7px #1a0208cc)}
.sn-car{width:62%;left:-13%;top:26%;transform:translateZ(70px) translate(calc(var(--x)*14px),calc(var(--y)*9px))}
.sn-plane{width:52%;left:60%;top:-5%;transform:translateZ(60px) translate(calc(var(--x)*12px),calc(var(--y)*8px));animation:snFly 3.4s ease-in-out infinite}
.sn-heli{width:40%;left:-7%;top:-1%;transform:translateZ(30px) translate(calc(var(--x)*5px),calc(var(--y)*4px));animation:snFly 2.7s -1s ease-in-out infinite}
.sn-chest{width:24%;left:83%;top:31%;transform:translateZ(84px) translate(calc(var(--x)*18px),calc(var(--y)*12px));animation:snFly 2.4s ease-in-out infinite}
.sn-coin{position:absolute;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#ffb81a 45%,#fff0a0 48% 60%,#e08a10 63%);transform:translateZ(90px);animation:snCoin 1.9s linear infinite;box-shadow:0 3px 5px #1a020899;pointer-events:none}
.sn-st{position:absolute;width:20px;height:20px;margin:-10px;background:#fff;clip-path:polygon(50% 0,56% 44%,100% 50%,56% 56%,50% 100%,44% 56%,0 50%,44% 44%);animation:snTw 2.8s infinite}
@keyframes snSpin{to{transform:rotate(360deg)}}@keyframes snPul{50%{transform:scale(1.12);opacity:.75}}@keyframes snSweep{0%,35%{background-position:130% 0}75%,100%{background-position:-40% 0}}@keyframes snFly{50%{margin-top:-4.5%}}@keyframes snCoin{0%{scale:1 1}25%{scale:.1 1}50%{scale:1 1}75%{scale:.1 1}100%{scale:1 1}}@keyframes snTw{0%,60%,100%{scale:0}30%{scale:1.2}}
#snW{position:fixed;inset:0;z-index:90;background:radial-gradient(circle,#5a0a1a,#0c0210 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;overflow:hidden;font-family:system-ui;color:#fff;text-align:center}
#snW .sn{width:min(66vw,46vh);animation:snIn 1.6s cubic-bezier(.2,1.5,.4,1) both}#snW h2{margin:26px 0 0;font:900 italic 32px Impact,system-ui;color:#ffe04a;text-shadow:3px 3px 0 #c01212}#snW button{font:900 17px system-ui;padding:11px 30px;border-radius:12px;border:2px solid #ffe9b0;background:linear-gradient(#ffe04a,#ff7a1a);color:#2a0406}#snW:before{content:"";position:absolute;inset:0;background:#fff;animation:snFl 1.4s ease-out both;pointer-events:none;z-index:9}
@keyframes snIn{from{transform:scale(.05) rotate(-200deg);opacity:0}}@keyframes snFl{to{opacity:0}}
@media(prefers-reduced-motion:reduce){.sn-rays,.sn-halo,.sn-glare,.sn-o,.sn-coin,.sn-st,#snW .sn,#snW:before{animation:none!important}#snW:before{opacity:0}}
@media(max-height:460px){.snM{flex-direction:row;gap:9vw}.snL{flex:none;width:min(27vw,56vh);margin-left:3vw}.snR{gap:min(9px,1.6vh)}.snM h1{display:none}#dlOv .snR button{padding:min(9px,1.9vh) 14px;font-size:min(17px,5vh);min-width:min(190px,40vw);border-width:1.5px}.snB{gap:min(5px,1vh);font-size:min(13px,4vh)}.snB b{font-size:min(14px,4.4vh)}.snB i{width:min(220px,40vw);height:min(10px,2.6vh)}}
body.chaos #nbp,body.chaos #nbi,body.chaos.con #pnhB{display:none!important}`;document.head.appendChild(css);
/* la carte suit le doigt, et se balance toute seule sinon */
o.live=root=>{const c=root.querySelector(".sn");if(!c||c.classList.contains("sn-lite"))return;if(window.THREE&&typeof C3!=="undefined")C3.mount(c);const fire=c.querySelector(".sn-fire");let tx=null,ty=0,x=0,y=0;const mv=e=>{const r=c.getBoundingClientRect();tx=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2));ty=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2))};
 c.addEventListener("pointerdown",mv);c.addEventListener("pointermove",mv);["pointerup","pointerleave","pointercancel"].forEach(n=>c.addEventListener(n,()=>tx=null));
 const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,f=()=>{if(c.classList.contains('on3d'))return;if(!c.isConnected||!c.offsetParent&&root.id!=="snW")return;const t=performance.now()/1000,gx=tx==null?(calm?0:Math.sin(t*1.1)*.6):tx,gy=tx==null?(calm?0:Math.cos(t*.8)*.35):ty;x+=(gx-x)*.12;y+=(gy-y)*.12;c.style.setProperty("--x",x.toFixed(3));c.style.setProperty("--y",y.toFixed(3));if(!calm){const k=(t*13|0)%12;fire.style.backgroundPosition=(k%4)/3*100+'% '+(k>>2)/2*100+'%'}requestAnimationFrame(f)};requestAnimationFrame(f)};
o.reveal=()=>{const w=document.createElement("div");w.id="snW";w.innerHTML=o.card()+'<h2>ELLE EST À TOI !</h2><button>JE LA PRENDS</button>';w.querySelector("button").onclick=()=>w.remove();document.body.appendChild(w);o.live(w);try{PNM.sfx("life");setTimeout(()=>PNM.sfx("go"),400)}catch(e){}};
o.state=()=>({left:7,sum:0});o.gain=()=>false;o.guest=()=>false;o.connect=async()=>{};o.begin=()=>{if(!d.t0){d={t0:Date.now()};save()}};o.redraw=()=>{};o.bar=()=>'<div class="snB"><b>STEAL THE CHEST. SURVIVE THE CITY.</b><span>Free · no account · no ads</span></div>';
return o})();
