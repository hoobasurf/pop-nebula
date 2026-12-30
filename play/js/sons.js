"use strict";
/* VRAIS BRUITAGES : un moteur par voiture, hélico (près du sol / en vol), avion. Tant qu'ils ne sont pas chargés, le moteur de synthèse prend le relais */
const SONS=(()=>{const o={ok:{}},B={},V={},synth=engUpdate;let ask=false,out=null;
o.buf=(u,cb,ko)=>{const c=PNM.ctx;fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>c.decodeAudioData(a,cb,()=>ko&&ko())).catch(()=>ko&&ko())};
const load=()=>{if(ask||!PNM.ctx)return;ask=true;const c=PNM.ctx;out=c.createGain();out.gain.value=0;out.connect(PNM.master);
 ["moteur0","moteur1","moteur2","moteur3","moteur4","moteur5","helico","helico-loin","avion"].concat(window.VITE?["vaisseau","vaisseau-turbo"]:[]).forEach(n=>o.buf("../games/g28-city-chaos/son/"+n+".wav",b=>{B[n]=b;o.ok[n]=true}))};
const voice=n=>{if(V[n])return V[n];if(!B[n])return null;const c=PNM.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=B[n];s.loop=true;f.type="lowpass";f.frequency.value=1200;g.gain.value=0;s.connect(f);f.connect(g);g.connect(out);s.start();return V[n]={s,f,g}};
/* grosse voiture = moteur grave, sportive = moteur aigu */
const CAR={c_van:0,c_jeep:1,c_police:2,c_kamaro:1,c_coupe:2,c_rally:3,c_fenyr:4,c_italia:5,c_lamb:4,c_ghini:5};
const carS=()=>"moteur"+(G.veh===1?0:CAR[G.carName]!=null?CAR[G.carName]:2);
/* bruitages réels à la place des bips. [fichier, volume, vitesse, écart minimum en s] */
const FX={coin:["fx-piece",.34,1,.11],gem:["fx-pieces",.8,1.1,.3],life:["fx-pieces",1,1,.3],go:["fx-corne",.55,1,1],over:["fx-fin",.5,1,1],beep:["fx-toum",.7,1,.2],lock:["fx-verrou",.55,1,.25],turbo:["fx-nitro",.75,1,.2],fire:["fx-nitro",.75,1,.2],jump:["fx-monter",.75,1,.12],missile:["fx-chute",.6,1,.1],explode:["fx-bombe",.95,1,.12],boom:["fx-choc",.85,1,.12],hit:["fx-choc",1,.85,.2],stomp:["fx-tape",.75,1,.15],accel:["fx-accel",.62,1,.15],vol:["fx-monter",.9,.8,.15],bord:["fx-bord",.34,1,.7],pousse:["fx-pousse",.42,1,.8],touche:["fx-touche",.6,1,.5],laser:["fx-laser",.4,1,.1],explo:["fx-explo",.7,1,.12]},FB={},last={};let bus=null,ask2=false,duck=0;
const loadFx=()=>{if(ask2||!PNM.ctx)return;ask2=true;const c=PNM.ctx;bus=c.createGain();bus.gain.value=.85;bus.connect(c.destination);new Set(Object.values(FX).map(q=>q[0])).forEach(n=>o.buf("../games/g28-city-chaos/son/"+n+".wav",b=>{FB[n]=b}))};
let acc=null;
o.fx=n=>{if(window.MONDE&&MONDE.ici)n=n==="missile"?"laser":n==="boom"?"explo":n;const q=FX[n],c=PNM.ctx;if(!q||!c||PNM.muted)return;loadFx();const b=FB[q[0]],t=c.currentTime;if(!b||c.state!=="running"||t-(last[n]||-9)<q[3])return;last[n]=t;(o.log=o.log||[]).push(n);if(o.log.length>40)o.log.shift();
 const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=q[2]*(n==="coin"||n==="boom"||n==="explo"||n==="explode"?.93+Math.random()*.14:1);g.gain.value=q[1];s.connect(g);g.connect(bus);s.start();
 if(n==="accel"){if(acc)try{acc.gain.setTargetAtTime(0,t,.04)}catch(e){}acc=g;duck=t+1.5}else if(n==="vol"&&acc){acc.gain.setTargetAtTime(0,t,.08);duck=0}};
PNM.sfx=o.fx;PN.ownSfx=true;/* plus de bip à chaque point gagné */
let was=null;const change=()=>{const k=G.veh+"|"+(G.veh<2?G.carName:"");if(was!==null&&k!==was&&PN.running&&!G.menu&&!G.over&&PN.t>.6)o.fx(G.veh<3?"accel":G.veh>=5?"vol":"stomp");was=k};
engUpdate=function(){load();loadFx();change();const V0=G.veh,mix={};let real=false;if(out&&car&&(V0<2||V0>=5)){const v=Math.abs(car.v||0),boost=G.boostT>0||(G.chaos&&CH.pw.turbo>0);
  if(V0>=5&&B.vaisseau&&window.MONDE&&(MONDE.ici||MONDE.vol)){/* dans l espace : un ronronnement grave et doux, jamais aigu */real=true;const r=Math.min(1,v/600);mix.vaisseau=[.2+.05*r,(V0===5?1.12:.92)+r*.22,700+r*500];if(boost&&B["vaisseau-turbo"])mix["vaisseau-turbo"]=[.17,1,1300]}
  else if(V0<2){const n=carS();if(B[n]){real=true;let g=1;while(g<5&&v>GM[g])g++;const fr=Math.max(0,Math.min(1,(v-GM[g-1])/(GM[g]-GM[g-1])));mix[n]=[.2+.06*fr+(boost?.06:0),.78+fr*.62+g*.07+(boost?.22:0),650+fr*1500+g*160+(boost?1200:0)]}}
  else if(V0===5){if(B.helico&&B["helico-loin"]){real=true;const h=Math.max(0,Math.min(1,(G.alt||0)/90)),r=.96+Math.min(.14,v/300);mix.helico=[.34*(1-h*.65),r,2600];mix["helico-loin"]=[.12+.3*h,r,4000]}}
  else if(B.avion){real=true;const r=Math.min(1,v/105);mix.avion=window.VITE?[.2+.06*r,.95+r*.3,700+r*900]:[.3+.1*r,1.05+r*.75,900+r*2600]}}
 if(!real){if(out)out.gain.setTargetAtTime(0,PNM.ctx.currentTime,.05);return synth()}
 const t=PNM.ctx.currentTime;if(E)E.out.gain.setTargetAtTime(0,t,.05);out.gain.setTargetAtTime(G.over||G.menu||!PN.running?0:1,t,.06);
 if(V0<2&&t<duck)for(const n in mix)mix[n][0]*=.3;for(const n in mix)voice(n);for(const n in V){const m=mix[n],q=V[n];q.g.gain.setTargetAtTime(m?m[0]:0,t,.09);if(m){q.s.playbackRate.setTargetAtTime(m[1],t,.07);q.f.frequency.setTargetAtTime(m[2],t,.08)}}};
/* fin de partie, menu, pause : silence */
setInterval(()=>{if(out&&(!PN.running||G.over||G.menu))out.gain.setTargetAtTime(0,PNM.ctx.currentTime,.06)},200);
o.V=V;o.carS=carS;o.out=()=>out;return o})();
