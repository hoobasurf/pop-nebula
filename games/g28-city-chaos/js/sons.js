"use strict";
/* VRAIS BRUITAGES : un moteur par voiture, hélico (près du sol / en vol), avion. Tant qu'ils ne sont pas chargés, le moteur de synthèse prend le relais */
const SONS=(()=>{const o={ok:{}},B={},V={},synth=engUpdate;let ask=false,out=null;
o.buf=(u,cb,ko)=>{const c=PNM.ctx;fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>c.decodeAudioData(a,cb,()=>ko&&ko())).catch(()=>ko&&ko())};
const load=()=>{if(ask||!PNM.ctx)return;ask=true;const c=PNM.ctx;out=c.createGain();out.gain.value=0;out.connect(PNM.master);
 ["moteur0","moteur1","moteur2","moteur3","moteur4","moteur5","helico","helico-loin","avion"].forEach(n=>o.buf("son/"+n+".wav",b=>{B[n]=b;o.ok[n]=true}))};
const voice=n=>{if(V[n])return V[n];if(!B[n])return null;const c=PNM.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=B[n];s.loop=true;f.type="lowpass";f.frequency.value=1200;g.gain.value=0;s.connect(f);f.connect(g);g.connect(out);s.start();return V[n]={s,f,g}};
/* grosse voiture = moteur grave, sportive = moteur aigu */
const CAR={c_van:0,c_jeep:1,c_police:2,c_kamaro:1,c_coupe:2,c_rally:3,c_fenyr:4,c_italia:5,c_lamb:4,c_ghini:5};
const carS=()=>"moteur"+(G.veh===1?0:CAR[G.carName]!=null?CAR[G.carName]:2);
engUpdate=function(){load();const V0=G.veh,mix={};let real=false;if(out&&car&&(V0<2||V0>=5)){const v=Math.abs(car.v||0),boost=G.boostT>0||(G.chaos&&CH.pw.turbo>0);
  if(V0<2){const n=carS();if(B[n]){real=true;let g=1;while(g<5&&v>GM[g])g++;const fr=Math.max(0,Math.min(1,(v-GM[g-1])/(GM[g]-GM[g-1])));mix[n]=[.2+.06*fr+(boost?.06:0),.78+fr*.62+g*.07+(boost?.22:0),650+fr*1500+g*160+(boost?1200:0)]}}
  else if(V0===5){if(B.helico&&B["helico-loin"]){real=true;const h=Math.max(0,Math.min(1,(G.alt||0)/90)),r=.96+Math.min(.14,v/300);mix.helico=[.34*(1-h*.65),r,2600];mix["helico-loin"]=[.12+.3*h,r,4000]}}
  else if(B.avion){real=true;const r=Math.min(1,v/105);mix.avion=[.3+.1*r,1.05+r*.75,900+r*2600]}}
 if(!real){if(out)out.gain.setTargetAtTime(0,PNM.ctx.currentTime,.05);return synth()}
 const t=PNM.ctx.currentTime;if(E)E.out.gain.setTargetAtTime(0,t,.05);out.gain.setTargetAtTime(G.over||G.menu||!PN.running?0:1,t,.06);
 for(const n in mix)voice(n);for(const n in V){const m=mix[n],q=V[n];q.g.gain.setTargetAtTime(m?m[0]:0,t,.09);if(m){q.s.playbackRate.setTargetAtTime(m[1],t,.07);q.f.frequency.setTargetAtTime(m[2],t,.08)}}};
/* fin de partie, menu, pause : silence */
setInterval(()=>{if(out&&(!PN.running||G.over||G.menu))out.gain.setTargetAtTime(0,PNM.ctx.currentTime,.06)},200);
o.V=V;o.carS=carS;o.out=()=>out;return o})();
