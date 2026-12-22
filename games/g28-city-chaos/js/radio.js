"use strict";
/* RADIO : petit vinyle qui tourne, vieux transistor qui s'ouvre. Une station = une musique du jeu (th) ou un MP3 (src:"son/nom.mp3") */
const RAD=(()=>{const ST=[
 {n:"FUNKY 70",f:87.9,g:"Funk",c:"#ff9a2a",src:"son/funk.mp3"},
 {n:"HOUSE PARTY",f:90.3,g:"House",c:"#ff3fd0",src:"son/house.mp3"},
 {n:"DISCO CHAT",f:92.8,g:"Disco",c:"#ffd24d",src:"son/disco.mp3"},
 {n:"MIDNIGHT 80",f:95.2,g:"Synthwave",c:"#a06bff",src:"son/synthwave.mp3"},
 {n:"VOLTAGE",f:97.6,g:"Électro",c:"#7ff4ff",src:"son/electro.mp3"},
 {n:"ROCK CITY",f:100.1,g:"Rock",c:"#ff5a3a",src:"son/rock.mp3"},
 {n:"GARAGE 102",f:102.4,g:"Rock et jazz",c:"#8dff6a",src:"son/jazzrock.mp3"},
 {n:"CAVALE",f:104.9,g:"Course",c:"#ff8a2a",src:"son/course.mp3"},
 {n:"RADIO COUPÉE",f:107.3,g:"Moteur seul",c:"#8a8296",off:1}];
let i=0,tm=0;try{const v=+localStorage.getItem("cc_radio2");if(v>=0&&v<ST.length)i=v|0}catch(e){}
const o={ST,get i(){return i},get on(){return !!sn}};if(!window.PNM)return o;
const _start=PNM.start,_stop=PNM.stop;
const quiet=()=>{if(PNM.timer){clearInterval(PNM.timer);PNM.timer=null;PNM.th=null}if(PNM.init())PNM.vol()};
/* un seul morceau en mémoire à la fois (iPhone) ; il passe par le même volume que le reste */
let sn=null,bu=null,bk="";const cut=()=>{if(sn){try{sn.stop()}catch(e){}sn.disconnect();sn=null}};
const play=()=>{cut();const c=PNM.ctx,g=c.createGain();sn=c.createBufferSource();sn.buffer=bu;sn.loop=true;g.gain.value=.5;sn.connect(g);g.connect(PNM.master);sn.start()};
const tune=()=>{const s=ST[i];cut();if(s.src){quiet();if(bk===s.src&&bu)return play();bu=null;bk=s.src;SONS.buf(s.src,b=>{if(ST[i].src!==s.src||bk!==s.src)return;bu=b;if(on)play()},()=>{/* pas de réseau : musique du jeu */bk="";if(on&&ST[i].src===s.src)_start("rockcity")})}else{bu=null;bk="";if(s.off)quiet();else _start(s.th)}};
let on=false;/* le jeu demande « sa » musique : c'est la station choisie qui joue */
PNM.start=()=>{PNM.want=ST[i].th||"rockcity";on=true;tune()};PNM.stop=()=>{on=false;cut();_stop()};
/* grésillement entre deux stations */
const crackle=()=>{const c=PNM.ctx;if(!c||PNM.muted||c.state!=="running")return;const t=c.currentTime,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),w=c.createOscillator(),wg=c.createGain();s.buffer=PNM.nb;s.loop=true;f.type="bandpass";f.Q.value=1.4;f.frequency.setValueAtTime(900,t);f.frequency.linearRampToValueAtTime(3200,t+.3);g.gain.setValueAtTime(.22,t);g.gain.exponentialRampToValueAtTime(.001,t+.36);s.connect(f);f.connect(g);g.connect(c.destination);w.frequency.setValueAtTime(400,t);w.frequency.exponentialRampToValueAtTime(2400,t+.28);wg.gain.setValueAtTime(.035,t);wg.gain.exponentialRampToValueAtTime(.001,t+.3);w.connect(wg);wg.connect(c.destination);s.start(t);s.stop(t+.4);w.start(t);w.stop(t+.32)};
const st=document.createElement("style");st.textContent=`
#rdB{position:fixed;z-index:22;left:calc(6px + env(safe-area-inset-left));top:calc(96px + env(safe-area-inset-top));width:44px;height:44px;border-radius:50%;padding:0;border:2px solid #ffd978;background:repeating-radial-gradient(circle,#17121f 0 1.5px,#2c2438 1.5px 3px);box-shadow:0 3px 0 #0008;touch-action:manipulation;animation:rdS 2.4s linear infinite}
#rdB:before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(#fff0 0 8%,#fff5 13%,#fff0 18% 58%,#fff4 63%,#fff0 68%)}#rdB:after{content:"";position:absolute;inset:12px;border-radius:50%;background:radial-gradient(circle,#0b0516 0 2px,#fff 2.5px 3px,var(--c) 3.5px);box-shadow:inset 0 -3px 0 #0003}
@keyframes rdS{to{transform:rotate(360deg)}}#rdB.off{animation-play-state:paused;filter:grayscale(1);opacity:.75}.menu #rdB{display:none}
#rdP{position:fixed;z-index:23;left:calc(58px + env(safe-area-inset-left));top:calc(84px + env(safe-area-inset-top));width:264px;max-width:calc(100vw - 70px);box-sizing:border-box;padding:9px 10px 10px;border-radius:14px;background:linear-gradient(#0003,#0000 30%,#0004),repeating-linear-gradient(92deg,#7a4420 0 5px,#8a5028 5px 9px,#6d3b1a 9px 15px);border:3px solid #e8c98a;box-shadow:0 6px 0 #2a1408,0 10px 22px #000a;color:#2b1a0c;font-family:system-ui;opacity:0;transform:translateX(-14px) scale(.94);pointer-events:none;transition:.18s}
#rdP.on{opacity:1;transform:none;pointer-events:auto}#rdP:before{content:"";position:absolute;right:20px;top:-37px;width:3px;height:36px;background:linear-gradient(90deg,#fff,#8a8a92);transform:rotate(24deg);transform-origin:50% 100%;border-radius:2px}
.rdD{position:relative;height:64px;border-radius:8px;background:linear-gradient(#fff3cf,#f2cf86);box-shadow:inset 0 2px 7px #5a300a99;overflow:hidden}.rdD i{position:absolute;bottom:3px;transform:translateX(-50%);font:800 9px system-ui;color:#7a4a1c}.rdD u{position:absolute;left:7px;right:7px;bottom:16px;height:7px;background:repeating-linear-gradient(90deg,#7a4a1c 0 1px,#0000 1px 7px)}
.rdD b{position:absolute;left:0;right:0;top:4px;text-align:center;font:900 15px/1.2 system-ui;color:#3a1c08;letter-spacing:.5px;white-space:nowrap}.rdD b small{display:block;margin-top:1px;font:700 11px/1 system-ui;opacity:.75;letter-spacing:0}.rdD s{position:absolute;top:0;bottom:0;width:3px;margin-left:-1px;background:#e0231c;box-shadow:0 0 5px #ff3b2a;transition:left .32s cubic-bezier(.3,1.5,.5,1)}
.rdR{display:flex;align-items:center;gap:9px;margin-top:8px}.rdR span{flex:1;height:32px;border-radius:7px;background:radial-gradient(circle,#1c0f06 34%,#0000 38%) 0 0/7px 7px #b98a4a;box-shadow:inset 0 1px 4px #0007}.rdR button{width:46px;height:40px;border-radius:50%/46%;border:2px solid #fff3cf;background:radial-gradient(circle at 35% 28%,#fff6dc,#d2a65c 55%,#8a5a22);color:#3a1c08;font:900 17px/1 system-ui;padding:0;box-shadow:0 3px 0 #3a1c08;touch-action:manipulation}.rdR button:active{transform:translateY(2px);box-shadow:none}
@media(max-height:460px){#rdP{top:calc(8px + env(safe-area-inset-top))}#rdP:before{display:none}#rdB{width:40px;height:40px}#rdB:after{inset:11px}}`;document.head.appendChild(st);
const b=document.createElement("button");b.id="rdB";b.type="button";b.setAttribute("aria-label","Radio");const p=document.createElement("div");p.id="rdP";const X=f=>5+(f-87)/21*90;
p.innerHTML='<div class="rdD"><b></b><u></u>'+[88,92,96,100,104,108].map(f=>'<i style="left:'+Math.min(94,X(f))+'%">'+f+'</i>').join("")+'<s></s></div><div class="rdR"><button type="button" aria-label="Station précédente">◀</button><span></span><button type="button" aria-label="Station suivante">▶</button></div>';const put=()=>{if(!b.isConnected)document.body.append(b,p)};setTimeout(put,0);addEventListener("load",put);
const look=()=>{const s=ST[i];b.style.setProperty("--c",s.c);b.classList.toggle("off",!!s.off);p.querySelector("b").innerHTML=s.n+"<small>"+s.f.toFixed(1)+" · "+s.g+"</small>";p.querySelector("s").style.left=X(s.f)+"%"};look();
const show=()=>{p.classList.add("on");clearTimeout(tm);tm=setTimeout(()=>p.classList.remove("on"),3200)};
o.go=d=>{i=(i+d+ST.length)%ST.length;try{localStorage.setItem("cc_radio2",i)}catch(e){}look();show();crackle();tune()};
const tap=(e,f)=>e.addEventListener("pointerdown",q=>{q.preventDefault();q.stopPropagation();PNM.ensure();f()});
/* premier appui : on voit la radio ; ensuite chaque appui change de station */
tap(b,()=>{if(p.classList.contains("on"))o.go(1);else show()});const B=p.querySelectorAll("button");tap(B[0],()=>o.go(-1));tap(B[1],()=>o.go(1));
addEventListener("keydown",e=>{if((e.key==="t"||e.key==="T")&&!e.repeat)o.go(1)});
return o})();
