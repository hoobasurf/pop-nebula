/* PoP Nebula : musiques originales (synthé WebAudio) — compositeur procédural : styles, sections qui changent, tonalités qui changent */
(function(){
const _=null;
function rng(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const SC={maj:[0,2,4,5,7,9,11],min:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],lyd:[0,2,4,6,7,9,11],mix:[0,2,4,5,7,9,10],hmin:[0,2,3,5,7,8,11]};
function mf(m){return 440*Math.pow(2,(m-69)/12)}
function deg(sc,root,d,o){const n=SC[sc],oct=Math.floor(d/7),i=((d%7)+7)%7;return mf(root+n[i]+12*(oct+(o||0)))}
const PAT={
 rock:{k:"x.....x...x.....",s:"....x.......x...",h:"x.x.x.x.x.x.x.x."},
 four:{k:"x...x...x...x...",s:"....x.......x...",h:"..x...x...x...x."},
 half:{k:"x.......x.......",s:"........x.......",h:"x...x...x...x..."},
 funk:{k:"x..x..x...x..x..",s:"....x..x....x...",h:"x.xxx.xxx.xxx.xx"},
 march:{k:"x...x...x...x...",s:"x.x.x.x.x.x.x.x.",h:"................"},
 waltz:{k:"x...........",s:"....x...x...",h:"x.x.x.x.x.x."},
 none:{k:"................",s:"................",h:"................"}};
const ST={
 plaine:{bpm:132,sc:"maj",root:60,lead:"pluck",arp:"pluck",pad:1,bass:"tri",drums:"rock",dens:.62,lo:7,hi:15,prog:[[0,4,5,3],[3,4,2,5],[0,5,3,4]]},
 foret:{bpm:96,sc:"dor",root:57,lead:"flute",arp:"harp",pad:1,bass:"sine",drums:"half",dens:.5,lo:7,hi:14,prog:[[0,3,6,4],[5,3,0,4],[0,6,3,4]]},
 aventure:{bpm:152,sc:"mix",root:62,lead:"chip",arp:"pluck",pad:0,bass:"tri",drums:"funk",dens:.7,lo:7,hi:16,prog:[[0,6,3,4],[5,6,0,0],[3,4,0,5]]},
 mystere:{bpm:84,sc:"min",root:57,lead:"bell",arp:"harp",pad:1,bass:"sine",drums:"none",dens:.42,lo:7,hi:15,prog:[[0,5,3,6],[0,3,6,4],[5,6,0,0]]},
 neon:{bpm:126,sc:"hmin",root:55,lead:"saw",arp:"chip",pad:1,bass:"saw",drums:"four",dens:.66,lo:7,hi:15,prog:[[0,5,6,0],[3,4,5,0],[0,6,5,4]]},
 ocean:{bpm:92,sc:"lyd",root:62,lead:"harp",arp:"harp",pad:1,bass:"sine",drums:"waltz",dens:.55,lo:7,hi:15,prog:[[0,1,4,0],[3,1,0,4],[0,5,1,4]],steps:12},
 chasse:{bpm:164,sc:"hmin",root:57,lead:"chip",arp:"chip",pad:0,bass:"tri",drums:"march",dens:.74,lo:7,hi:15,prog:[[0,0,5,6],[0,3,4,0],[5,6,0,0]]},
 rockcity:{bpm:124,sc:"min",root:52,lead:"saw",arp:"pluck",pad:0,bass:"saw",drums:"rock",dens:.5,lo:5,hi:13,prog:[[0,6,5,6],[0,3,6,4],[0,5,3,6]]},
 ciel:{bpm:110,sc:"lyd",root:65,lead:"bell",arp:"pluck",pad:1,bass:"sine",drums:"half",dens:.55,lo:8,hi:16,prog:[[0,1,4,5],[3,4,0,1],[0,4,5,1]]}
};
const ALIAS={jour:"plaine",couchant:"foret",nuit:"mystere"};
const FORM=["A","A","B","A2","C","B","A2","D"];
function noiseBuf(ctx){const b=ctx.createBuffer(1,ctx.sampleRate*.3,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
function env(ctx,out,t,a,d,v,type,f,flt){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);let n=o;if(flt){const q=ctx.createBiquadFilter();q.type="lowpass";q.frequency.value=flt;o.connect(q);q.connect(g)}else o.connect(g);g.connect(out);o.start(t);o.stop(t+a+d+.05);return o}
const INS={
 pluck(c,out,f,t,d,v){env(c,out,t,.004,Math.min(d,.45),v,"triangle",f,3200);env(c,out,t,.004,.18,v*.35,"sine",f*2)},
 harp(c,out,f,t,d,v){env(c,out,t,.003,Math.min(d*1.6,.9),v,"sine",f);env(c,out,t,.003,.25,v*.3,"triangle",f*2,2500)},
 bell(c,out,f,t,d,v){env(c,out,t,.003,Math.max(d,1.1),v,"sine",f);env(c,out,t,.003,.7,v*.35,"sine",f*2.76);env(c,out,t,.003,.35,v*.15,"sine",f*5.4)},
 chip(c,out,f,t,d,v){env(c,out,t,.006,Math.min(d,.3),v*.8,"square",f,2200)},
 saw(c,out,f,t,d,v){env(c,out,t,.01,Math.min(d,.4),v*.8,"sawtooth",f,1800)},
 flute(c,out,f,t,d,v){const o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();o.type="sine";o.frequency.value=f;l.frequency.value=5.2;lg.gain.value=f*.007;l.connect(lg);lg.connect(o.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*1.1,t+.07);g.gain.setValueAtTime(v*1.1,t+Math.max(.08,d*.7));g.gain.linearRampToValueAtTime(0,t+d+.1);o.connect(g);g.connect(out);o.start(t);l.start(t);o.stop(t+d+.15);l.stop(t+d+.15);env(c,out,t,.07,d*.8,v*.25,"triangle",f*2)},
 tri(c,out,f,t,d,v){env(c,out,t,.01,d,v,"triangle",f)},
 sine(c,out,f,t,d,v){env(c,out,t,.012,d,v,"sine",f)}
};
function padNote(c,out,f,t,d,v){[-7,7].forEach(dt=>{const o=c.createOscillator(),g=c.createGain(),q=c.createBiquadFilter();o.type="sawtooth";o.frequency.value=f;o.detune.value=dt;q.type="lowpass";q.frequency.value=650;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.5,d*.4));g.gain.linearRampToValueAtTime(0,t+d);o.connect(q);q.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)})}
function drum(c,out,nb,t,kind,v){v=v||1;if(kind==="k"){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(42,t+.11);g.gain.setValueAtTime(.42*v,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g);g.connect(out);o.start(t);o.stop(t+.17);return}
 const s=c.createBufferSource();s.buffer=nb;const g=c.createGain(),f=c.createBiquadFilter();f.type=kind==="s"?"bandpass":"highpass";f.frequency.value=kind==="s"?1500:7500;g.gain.setValueAtTime((kind==="s"?.15:.035)*v,t);g.gain.exponentialRampToValueAtTime(.001,t+(kind==="s"?.14:.035));s.connect(f);f.connect(g);g.connect(out);s.start(t);s.stop(t+.16)}
/* composition d'un morceau : mélodies fixes par (style, graine) */
function compose(name,seed){const S=ST[ALIAS[name]||name]||ST.plaine,R=rng(seed*7919+name.length*131),steps=S.steps||16;const lead={};
 const mkPhrase=(prog,dens,shift)=>{const bars=[];let prev=10+shift;const rh=[];for(let b=0;b<2;b++){const r=[];for(let s=0;s<steps;s++){const strong=s%4===0,half=s%2===0;r.push(R()<(strong?.85:half?dens*.75:dens*.3)?1:0)}if(!r.some(x=>x))r[0]=1;rh.push(r)}
  for(let b=0;b<4;b++){const ch=prog[b],tones=[ch,ch+2,ch+4,ch+7],r=rh[b%2],ns=[];for(let s=0;s<steps;s++){if(!r[s]){ns.push(_);continue}let n;if(s%4===0){n=tones.map(x=>x+7*Math.round((prev-x)/7)).sort((a,c)=>Math.abs(a-prev)-Math.abs(c-prev))[0]}else{n=prev+[-2,-1,-1,1,1,2][Math.floor(R()*6)]}n=Math.max(S.lo,Math.min(S.hi,n));ns.push(n);prev=n}bars.push(ns)}return bars};
 const pa=S.prog[0],pb=S.prog[1],pc=S.prog[2];
 lead.A=mkPhrase(pa,S.dens,0);lead.B=mkPhrase(pb,S.dens*1.1,2);lead.D=mkPhrase(pc,S.dens*.9,-1);
 return {S,lead,prog:{A:pa,A2:pa,B:pb,C:pc,D:pc},steps}}
const KEYS=[0,2,5,-2,3];
function playBar(c,out,nb,P,i,t0){const S=P.S,steps=P.steps,e=60/S.bpm/4,sec=Math.floor(i/4)%FORM.length,cyc=Math.floor(i/(4*FORM.length)),bi=i%4,sn=FORM[sec],last=bi===3,ke=KEYS[cyc%KEYS.length],root=S.root+ke;
 const prog=P.prog[sn],ch=prog[bi],mel=(sn==="A2"?P.lead.A:sn==="C"?P.lead.D:P.lead[sn]||P.lead.A)[bi],pat=PAT[S.drums]||PAT.none;
 const volL=sn==="C"?.55:1,oct=sn==="A2"?1:0,L=INS[S.lead]||INS.pluck,A=INS[S.arp]||INS.pluck,B=INS[S.bass]||INS.sine;
 const dur=steps*e;
 /* nappe */
 if(S.pad){[0,2,4].forEach(k=>padNote(c,out,deg(S.sc,root,ch+k,-1),t0,dur,.028))}
 for(let s=0;s<steps;s++){const t=t0+s*e;
  /* basse */
  if(s===0||(steps===16&&(s===8||(s===10&&bi%2)))||(steps===12&&s===6)){B(c,out,deg(S.sc,root,ch,-2),t,e*(s===0?5:3),.32)}
  /* arpège */
  if(sn!=="C"||s%2===0){if((s%2===0)&&(sn==="A2"||sn==="B"||sn==="D"||S.arp==="harp"||s%4===2)){const ar=[0,2,4,2];A(c,out,deg(S.sc,root,ch+ar[(s>>1)%4]+7,0),t,e*1.6,sn==="C"?.04:.045)}}
  /* mélodie */
  const n=mel[s];if(n!==_&&!(sn==="C"&&s%4)){let nx=s+1,d=e;while(nx<steps&&mel[nx]===_&&nx<s+4){d+=e;nx++}L(c,out,deg(S.sc,root,n+7*oct,0),t,d*.92,.11*volL)}
  /* batterie */
  if(S.drums!=="none"&&sn!=="C"){const fill=last&&(sec%2===1)&&s>=steps-4;if(fill){if(s>=steps-4&&s%1===0)drum(c,out,nb,t,"s",.5+.15*(s-steps+4))}else{if(pat.k[s]==="x")drum(c,out,nb,t,"k");if(pat.s[s]==="x")drum(c,out,nb,t,"s");if(pat.h[s]==="x")drum(c,out,nb,t,"h",s%4===2?1.1:.8)}}
  else if(sn==="C"&&s===0&&bi===0)drum(c,out,nb,t,"k",.6)}
 return dur}
const M={ctx:null,on:true,timer:null,th:null,next:0,i:0,master:null,nb:null,muted:false,P:null};
try{M.muted=localStorage.getItem("pnMute")==="1"}catch(e){}
function mkMaster(ctx){const g=ctx.createGain(),lp=ctx.createBiquadFilter(),cm=ctx.createDynamicsCompressor();lp.type="lowpass";lp.frequency.value=6500;cm.threshold.value=-18;cm.ratio.value=3;g.connect(lp);lp.connect(cm);cm.connect(ctx.destination);return g}
function seedOf(name){let h=0;for(let i=0;i<name.length;i++)h=(h*31+name.charCodeAt(i))>>>0;let p=0,n=(typeof location!=="undefined"?location.pathname:"");for(let i=0;i<n.length;i++)p=(p*33+n.charCodeAt(i))>>>0;return (h^p)>>>0}
M.init=function(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;if(!M.ctx){M.ctx=new AC();M.master=mkMaster(M.ctx);M.nb=noiseBuf(M.ctx);M.master.gain.value=M.muted?0:.7}return true};
M.start=function(th){M.want=th;if(!(ALIAS[th]||ST[th]))th="plaine";if(M.th===th&&M.timer)return;M.stop();M.th=th;
 if(!M.init())return;M.vol();if(M.ctx.state!=="running"){try{M.ctx.resume()}catch(e){}}
 M.P=compose(th,seedOf(th));M.i=0;M.next=M.ctx.currentTime+.08;
 const tick=()=>{while(M.next<M.ctx.currentTime+.5){M.next+=playBar(M.ctx,M.master,M.nb,M.P,M.i++,M.next)}};tick();M.timer=setInterval(tick,120)};
M.vol=function(){if(!M.master||!M.ctx)return;const g=M.master.gain,t=M.ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(M.muted?0:.7,t)};
M.duck=function(on){if(!M.master||!M.ctx)return;const g=M.master.gain,t=M.ctx.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(on||M.muted?0:.7,t,.08);if(!on&&M.ctx.state!=="running"){try{M.ctx.resume()}catch(e){}}};
M.stop=function(){if(M.timer){clearInterval(M.timer);M.timer=null}if(M.master&&M.ctx){const g=M.master.gain,t=M.ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+.25);}M.th=null};
M.mute=function(v){M.muted=v;if(!v)M.ensure();try{localStorage.setItem("pnMute",v?"1":"0")}catch(e){}M.vol()};
M.button=function(){if(document.getElementById("pnmBtn"))return;const b=document.createElement("button");b.id="pnmBtn";b.type="button";b.textContent=M.muted?"🔇":"🔊";b.style.cssText="position:fixed;right:8px;bottom:8px;z-index:9;width:38px;height:38px;border-radius:50%;border:2px solid rgba(255,255,255,.5);background:rgba(20,10,50,.6);color:#fff;font-size:18px;padding:0;touch-action:manipulation";b.onclick=e=>{e.stopPropagation();M.mute(!M.muted);b.textContent=M.muted?"🔇":"🔊"};document.body.appendChild(b)};
/* rendu hors ligne (écoute / export) */
M.render=async function(th,bars){const S=ST[ALIAS[th]||th]||ST.plaine,sr=22050,bl=(S.steps||16)*60/S.bpm/4,len=Math.ceil(sr*(bars*bl+2));const oc=new OfflineAudioContext(1,len,sr);const mg=mkMaster(oc);mg.gain.value=.5;const nb=noiseBuf(oc),P=compose(th,seedOf(th));let t=.05;for(let i=0;i<bars;i++)t+=playBar(oc,mg,nb,P,i,t);return oc.startRendering()};
M.ensure=function(){if(!M.init())return false;if(M.ctx.state!=="running"){try{M.ctx.resume()}catch(e){}}return true};
M.sfx=function(n){if(M.muted||!M.ensure())return;const c=M.ctx,t=c.currentTime;
 const tn=(ty,f1,f2,d,v,dl)=>{const o=c.createOscillator(),g=c.createGain();o.type=ty;const a=t+(dl||0);o.frequency.setValueAtTime(f1,a);if(f2)o.frequency.exponentialRampToValueAtTime(f2,a+d);g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d);o.connect(g);g.connect(c.destination);o.start(a);o.stop(a+d+.02)};
 const nz=(d,v,fr)=>{const s=c.createBufferSource();s.buffer=M.nb;const f=c.createBiquadFilter();f.type="lowpass";f.frequency.value=fr||2000;const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(c.destination);s.start(t);s.stop(t+d+.02)};
 if(n==="jump"){tn("square",260,620,.16,.16)}
 else if(n==="coin"){tn("square",988,0,.07,.13);tn("square",1319,0,.16,.13,.07)}
 else if(n==="gem"){tn("square",1319,0,.07,.13);tn("square",1760,0,.2,.13,.07)}
 else if(n==="stomp"){tn("square",320,90,.12,.2);nz(.08,.25,1500)}
 else if(n==="fire"){tn("sawtooth",1100,260,.18,.12);nz(.1,.1,3500)}
 else if(n==="boom"){nz(.2,.3,1200);tn("square",240,60,.18,.15)}
 else if(n==="hit"){tn("sawtooth",330,70,.35,.2);nz(.15,.2,800)}
 else if(n==="life"){[523,659,784,1047].forEach((f,i)=>tn("square",f,0,.12,.12,i*.07))}
 else if(n==="beep"){tn("square",660,0,.13,.16)}
 else if(n==="go"){tn("square",990,0,.45,.17);tn("square",1320,0,.45,.1)}
 else if(n==="turbo"){tn("sawtooth",160,1000,.5,.13);nz(.45,.3,3500)}
 else if(n==="missile"){tn("sawtooth",1000,160,.4,.12);nz(.3,.25,3200)}
 else if(n==="explode"){nz(.55,.55,900);tn("square",200,38,.45,.22);tn("sawtooth",110,30,.55,.16)}
 else if(n==="loop"){tn("sine",180,1300,.95,.15);tn("triangle",360,1700,.95,.08);nz(.6,.12,2500)}
 else if(n==="lap"){[784,1047,1319,1568].forEach((f,i)=>tn("triangle",f,0,.22,.16,i*.09))}
 else if(n==="pass"){tn("square",660,0,.07,.12);tn("square",880,0,.12,.12,.07)}
 else if(n==="pad"){tn("square",1175,0,.08,.13);tn("square",1568,0,.14,.13,.08)}
 else if(n==="bump"){tn("square",150,48,.15,.24);nz(.08,.25,700)} else if(n==="over"){[392,330,262,196].forEach((f,i)=>tn("triangle",f,0,.3,.2,i*.2))}};
M.engine=function(v,on){const c=M.ctx;if(!c||M.muted||c.state!=="running"){if(M._en&&c)try{M._en.g.gain.setTargetAtTime(0,c.currentTime,.05)}catch(e){}return}
 if(!on){if(M._en)try{M._en.g.gain.setTargetAtTime(0,c.currentTime,.08)}catch(e){}return}
 if(!M._en){const o=c.createOscillator(),o2=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type="sawtooth";o2.type="square";f.type="lowpass";f.frequency.value=500;g.gain.value=0;o.connect(f);o2.connect(f);f.connect(g);g.connect(c.destination);o.start();o2.start();M._en={o:o,o2:o2,f:f,g:g}}
 const e=M._en,t=c.currentTime,x=Math.max(0,Math.min(1,v));e.o.frequency.setTargetAtTime(55+x*120,t,.08);e.o2.frequency.setTargetAtTime(27.5+x*60,t,.08);e.f.frequency.setTargetAtTime(300+x*1000,t,.1);e.g.gain.setTargetAtTime(.04+x*.06,t,.1)};
["pointerdown","touchstart","touchend","click","keydown"].forEach(e=>document.addEventListener(e,()=>{if(M.ctx&&M.ctx.state!=="running")M.ensure();else if(!M.ctx&&M.want)M.ensure()},true));
setInterval(()=>{const b=document.getElementById("pnmBtn");if(b&&!M.muted){const ok=M.ctx&&M.ctx.state==="running";b.textContent=ok?"🔊":"👆🔊"}},500);
window.PNM=M;})();
;try{setInterval(function(){var M=window.PNM;if(M&&M.ctx&&M.ctx.state!=="running"&&!document.hidden){try{M.ctx.resume()}catch(e){}}},600)}catch(e){}
