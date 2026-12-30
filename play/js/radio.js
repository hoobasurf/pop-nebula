"use strict";
/* RADIO : petit transistor toujours affiché, un appui = station suivante. Une station = une musique du jeu (th) ou un MP3 (src:"../games/g28-city-chaos/son/nom.mp3") */
const RAD=(()=>{const ST=[
 {n:"FUNKY 70",f:87.9,g:"Funk",c:"#ff9a2a",src:"../games/g28-city-chaos/son/funk.mp3"},
 {n:"HOUSE PARTY",f:90.3,g:"House",c:"#ff3fd0",src:"../games/g28-city-chaos/son/house.mp3"},
 {n:"DISCO CAT",f:92.8,g:"Disco",c:"#ffd24d",src:"../games/g28-city-chaos/son/disco.mp3"},
 {n:"MIDNIGHT 80",f:95.2,g:"Synthwave",c:"#a06bff",src:"../games/g28-city-chaos/son/synthwave.mp3"},
 {n:"VOLTAGE",f:97.6,g:"Electro",c:"#7ff4ff",src:"../games/g28-city-chaos/son/electro.mp3"},
 {n:"ROCK CITY",f:100.1,g:"Rock",c:"#ff5a3a",src:"../games/g28-city-chaos/son/rock.mp3"},
 {n:"GARAGE 102",f:102.4,g:"Rock & jazz",c:"#8dff6a",src:"../games/g28-city-chaos/son/jazzrock.mp3"},
 {n:"GETAWAY",f:104.9,g:"Chase",c:"#ff8a2a",src:"../games/g28-city-chaos/son/course.mp3"},
 {n:"RADIO OFF",f:107.3,g:"Engine only",c:"#8a8296",off:1}];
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
const crackle=()=>{const c=PNM.ctx;if(!c||PNM.muted||c.state!=="running")return;const t=c.currentTime,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),w=c.createOscillator(),wg=c.createGain();s.buffer=PNM.nb;s.loop=true;f.type="bandpass";f.Q.value=1.4;f.frequency.setValueAtTime(900,t);f.frequency.linearRampToValueAtTime(3200,t+.3);g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.001,t+.36);s.connect(f);f.connect(g);g.connect(c.destination);w.frequency.setValueAtTime(400,t);w.frequency.exponentialRampToValueAtTime(2400,t+.28);wg.gain.setValueAtTime(.012,t);wg.gain.exponentialRampToValueAtTime(.001,t+.3);w.connect(wg);wg.connect(c.destination);s.start(t);s.stop(t+.4);w.start(t);w.stop(t+.32)};
const st=document.createElement("style");st.textContent=`
#rdB{position:fixed;z-index:22;left:calc(6px + env(safe-area-inset-left));top:calc(97px + env(safe-area-inset-top));width:152px;height:48px;padding:0;border-radius:11px;border:2px solid #e8c98a;background:linear-gradient(#fff2,#0000 30%,#0005),repeating-linear-gradient(92deg,#7a4420 0 5px,#8a5028 5px 9px,#6d3b1a 9px 15px);box-shadow:0 4px 0 #2a1408,0 7px 14px #0008;touch-action:manipulation;-webkit-tap-highlight-color:transparent;text-align:left;transition:transform .08s}
#rdB:active{transform:translateY(3px)}#rdB:before{content:"";position:absolute;right:13px;top:-24px;width:2.5px;height:24px;background:linear-gradient(90deg,#fff,#8a8a92);transform:rotate(24deg);transform-origin:50% 100%;border-radius:2px}
#rdB em{position:absolute;left:4px;top:3px;width:38px;height:38px;border-radius:50%;background:conic-gradient(#fff0 0 8%,#fff5 13%,#fff0 18% 58%,#fff4 63%,#fff0 68%),repeating-radial-gradient(circle,#17121f 0 1.5px,#2c2438 1.5px 3px);animation:rdS 2.4s linear infinite}
#rdB em:after{content:"";position:absolute;inset:11px;border-radius:50%;background:radial-gradient(circle,#0b0516 0 2px,#fff 2.5px 3px,var(--c) 3.5px)}@keyframes rdS{to{transform:rotate(360deg)}}#rdB.off em{animation-play-state:paused;filter:grayscale(1)}
#rdB div{position:absolute;left:46px;right:4px;top:4px;bottom:4px;border-radius:6px;background:linear-gradient(#fff3cf,#f2cf86);box-shadow:inset 0 2px 5px #5a300a99;overflow:hidden}
#rdB b{position:absolute;left:0;right:0;top:4px;text-align:center;font:900 12px/1 system-ui;color:#3a1c08;white-space:nowrap}#rdB small{position:absolute;left:0;right:0;top:17px;text-align:center;font:700 9px/1 system-ui;color:#7a4a1c;white-space:nowrap}
#rdB u{position:absolute;left:5px;right:5px;bottom:2px;height:6px;background:repeating-linear-gradient(90deg,#7a4a1c 0 1px,#0000 1px 6px)}#rdB s{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:#e0231c;box-shadow:0 0 4px #ff3b2a;transition:left .32s cubic-bezier(.3,1.5,.5,1)}
.menu #rdB{display:none}@media(max-height:460px){#rdB{top:calc(95px + env(safe-area-inset-top));height:42px}#rdB em{width:32px;height:32px}#rdB em:after{inset:9px}#rdB div{left:40px}#rdB b{top:5px}#rdB small{top:20px}#rdB u{display:none}#rdB:before{display:none}}`;document.head.appendChild(st);
const b=document.createElement("button");b.id="rdB";b.type="button";b.setAttribute("aria-label","Radio: next station");b.innerHTML="<em></em><div><b></b><small></small><u></u><s></s></div>";const X=f=>4+(f-87)/21*92;
const put=()=>{if(!b.isConnected)document.body.append(b)};setTimeout(put,0);addEventListener("load",put);
const look=()=>{const s=ST[i];b.style.setProperty("--c",s.c);b.classList.toggle("off",!!s.off);b.querySelector("b").textContent=s.n;b.querySelector("small").textContent=s.f.toFixed(1)+" · "+s.g;b.querySelector("s").style.left=X(s.f)+"%"};look();
o.go=d=>{i=(i+d+ST.length)%ST.length;try{localStorage.setItem("cc_radio2",i)}catch(e){}look();crackle();tune()};
/* un appui = station suivante, même en roulant */
b.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();PNM.ensure();o.go(1)});
addEventListener("keydown",e=>{if((e.key==="t"||e.key==="T")&&!e.repeat)o.go(1)});
return o})();
