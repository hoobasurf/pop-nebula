"use strict";
function roadPos(a,r,s,dir){const lane=dir>0?5.5:-5.5;return a===0?{x:r*CELL+lane*(dir>0?-1:1)*-1,z:s}:{x:s,z:r*CELL+lane}}
function placeTraffic(t){const lane=t.dir>0?5:-5;if(t.axis===0){t.x=t.r*CELL-lane;t.z=t.s}else{t.x=t.s;t.z=t.r*CELL+lane}
 t.g.position.set(t.x,0,t.z);t.g.rotation.y=t.axis===0?(t.dir>0?0:Math.PI):(t.dir>0?Math.PI/2:-Math.PI/2)}
function respawnTraffic(t){const ax=Math.random()<.5?0:1,c=ax===0?car.x:car.z,o=ax===0?car.z:car.x,l=nearLines(c,260);if(!l.length)return;t.axis=ax;t.r=l[Math.floor(Math.random()*l.length)];t.s=Math.max(-NR*CELL,Math.min(NR*CELL,o+(Math.random()<.5?-1:1)*(130+Math.random()*170)));t.dir=Math.random()<.5?1:-1}
function respawnPed(p){const ax=Math.random()<.5?0:1,c=ax===0?car.x:car.z,o=ax===0?car.z:car.x,l=nearLines(c,200);if(!l.length)return;p.axis=ax;p.r=l[Math.floor(Math.random()*l.length)];p.s=Math.max(-NR*CELL,Math.min(NR*CELL,o+(Math.random()-.5)*300))}
function roadPoint(){const a=nearLine(car.x,560,hs(G.seed*.37+G.tIdx*3.1)),b=nearLine(car.z,560,hs(G.seed*.91+G.tIdx*5.3+1.7));G.tIdx++;return{x:a*CELL,z:b*CELL}}
function newTarget(){let p,tries=0;do{p=roadPoint();tries++}while(tries<6&&Math.hypot(p.x-car.x,p.z-car.z)<110);G.tx=p.x;G.tz=p.z;const pick=G.phase===0;beamM.color.set(pick?"#00f0ff":"#ff3fd0")}
function spawnOrbs(){G.oR=(G.oR||0)+1;orbs.forEach((o,i)=>{const q=G.seed*.53+G.oR*17+i*3.7,horiz=hs(q)<.5,r=nearLine(horiz?car.z:car.x,380,hs(q+1.1)),s=(horiz?car.x:car.z)+(hs(q+2.3)-.5)*2*380;o.userData.on=true;o.visible=true;o.position.set(horiz?s:r*CELL+(hs(q+3.9)-.5)*10,3,horiz?r*CELL+(hs(q+4.7)-.5)*10:s)})}
function resetGame(){G.tIdx=0;G.oR=0;G.other=null;G.otherSc=0;G.otherT=performance.now();if(!G.seed)G.seed=1+Math.random()*900|0;car={x:0,z:0,a:0,vx:0,vz:0,v:0,steer:0};G.t=(G.mode||G.ai)?120:9999;G.free=!(G.mode||G.ai);G.chaos=!!CH.want;CH.want=false;if(G.chaos)G.free=false;G.aiSc=0;rivals.forEach((r,i)=>{r.x=(i?1:-1)*CELL*2;r.z=(i?-3:3)*CELL;r.axis=1;r.sc=0;r.hasT=false;r.hit=0;r.g.visible=false});G.veh=0;G.z=0;G.vy=0;G.spin=0;G.score=0;G.deliv=0;G.phase=0;G.nitro=60;G.boostT=0;G.driftT=0;G.msg="";G.msgT=0;G.crash=0;G.over=false;G.combo=0;G.comboT=0;camYaw=0;
 traffic.forEach(placeTraffic);spawnOrbs();newTarget();G.msg="Récupère le colis !";G.msgT=2.4;G.ms=null;if(G.free){G.mi=0;misStart()}CH.reset()}
const MIS=[
 {n:"BIENVENUE",st:[{x:()=>240,z:()=>0,t:"Suis la flèche et roule jusqu'au point doré (150 m)",d:"Premier trajet : reste sur la route !",r:14}]},
 {n:"TOUR EIFFEL",st:[{x:()=>0,z:()=>LIM+390,t:"Prends le pont SUD jusqu'à la Tour Eiffel",d:"Sors de la ville par le sud : le pont mène à l'île.",r:22}]},
 {n:"STATUE & PONT ROUGE",st:[{x:()=>0,z:()=>-(LIM+220+110)+34,t:"Traverse le pont rouge NORD, rejoins la Statue",d:"Le pont rouge est au nord de la ville.",r:16}]},
 {n:"HÉLICO",st:[{x:()=>car.x,z:()=>car.z,t:"Appuie sur B jusqu'à l'HÉLICO, puis monte (A) au-dessus de 150 m",d:"A : monter · Y : descendre.",r:9999,need:()=>G.veh===5&&(G.alt||0)>150}]},
 {n:"MÉTRO",st:[{x:()=>window.STN&&STN[0]?STN[0].gp.x:80,z:()=>window.STN&&STN[0]?STN[0].gp.z:0,t:"Va au rond bleu de la station de métro, à pied (B)",d:"Puis monte dans le train aérien avec B.",r:9}]},
 {n:"LAS VEGAS",st:[{x:()=>-(LIM+560),z:()=>0,t:"Prends le pont OUEST jusqu'au Strip de Las Vegas",d:"La nuit tombe sur l'île du désert.",r:20}]},
 {n:"LIVRAISON EXPRESS",st:[{x:()=>G.m1x,z:()=>G.m1z,t:"Récupère le colis (point doré)",d:"Sois rapide pour un bonus.",r:11,init:1},{x:()=>G.m2x,z:()=>G.m2z,t:"Livre-le à l'adresse (point doré)",d:"Encore un peu !",r:11,init:2}]},
 {n:"AÉROPORT",st:[{x:()=>LIM+410,z:()=>0,t:"Pont EST : rejoins l'aéroport sur l'île",d:"Mission finale !",r:30}]}];
function misSet(){const q=G.ms.st[G.st];if(q.init){const a=roadPoint();if(q.init===1){G.m1x=a.x;G.m1z=a.z;const b=roadPoint();G.m2x=b.x;G.m2z=b.z}}G.tx=q.x();G.tz=q.z();beamM.color.set("#ffd24d");G.mt=(G.mt||0)}
function misStart(){G.ms=MIS[G.mi]||null;G.st=0;if(!G.ms){say("Toutes les missions sont finies ! Bravo",3);newTarget();return}misSet();say("MISSION "+(G.mi+1)+"/"+MIS.length+" · "+G.ms.n,2.6)}
function misUpd(){if(!G.ms)return;const q=G.ms.st[G.st];if(q.r>=9999){if(q.need()){misNext()}return}const d=Math.hypot(G.tx-car.x,G.tz-car.z);if(d<q.r&&(!q.need||q.need()))misNext()}
function misNext(){G.st++;try{PNM.sfx("coin")}catch(e){}if(G.st>=G.ms.st.length){G.score+=500;G.nitro=Math.min(100,G.nitro+40);say("MISSION RÉUSSIE ! +500",2.6);G.mi++;misStart()}else{misSet();say("Étape suivante !",1.6)}}
function say(m,t){G.msg=m;G.msgT=t||1.6}
function groundH(x,z){let h=0;for(const b of builds){if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&b.h>h)h=b.h}
 if(window.STN)STN.forEach(S=>{const L=S.L,al=L.ax===0,a=al?x:z,r=al?z-L.r*CELL:x-L.r*CELL;if(Math.abs(r)<3.7&&Math.abs(a)<LIM-5&&L.y+.7>h)h=L.y+.7;if(Math.abs(r)<5.5&&Math.abs(a-L.st)<17&&S.ph>h)h=S.ph});return h}
function collideB(){for(const b of builds){if(G.veh>=5&&(G.alt||0)>=b.h-.1)continue;if(G.veh===3&&(G.z||0)>=b.h-.6)continue;if(G.chaos&&CH.y>=b.h-.6)continue;if(car.x>b.x0-2&&car.x<b.x1+2&&car.z>b.z0-2&&car.z<b.z1+2){
  const dx0=car.x-(b.x0-2),dx1=(b.x1+2)-car.x,dz0=car.z-(b.z0-2),dz1=(b.z1+2)-car.z,m=Math.min(dx0,dx1,dz0,dz1);
  if(m===dx0){car.x=b.x0-2;car.vx=-Math.abs(car.vx)*.3}else if(m===dx1){car.x=b.x1+2;car.vx=Math.abs(car.vx)*.3}else if(m===dz0){car.z=b.z0-2;car.vz=-Math.abs(car.vz)*.3}else{car.z=b.z1+2;car.vz=Math.abs(car.vz)*.3}
  const sp=Math.hypot(car.vx,car.vz);if(sp>14&&G.veh!==3&&G.crash<=0){G.crash=.5;shake=.45;G.t=Math.max(0,G.t-1);try{PNM.sfx("stomp")}catch(e){}}car.vx*=.7;car.vz*=.7;G.combo=0}}
  for(const q of islands){const dx=car.x-q.x,dz=car.z-q.z,d=Math.hypot(dx,dz),R=q.r+1.8;if(d<R&&d>0){const nx=dx/d,nz=dz/d;car.x=q.x+nx*R;car.z=q.z+nz*R;const vn=car.vx*nx+car.vz*nz;if(vn<0){car.vx-=vn*nx*1.3;car.vz-=vn*nz*1.3}car.vx*=.9;car.vz*=.9}}
  const l=VITE?1e5:2300;if(Math.abs(car.x)>l){car.x=Math.sign(car.x)*l;car.vx*=-.3}if(Math.abs(car.z)>l){car.z=Math.sign(car.z)*l;car.vz*=-.3}}
/* coincé contre un mur : la voiture se tourne toute seule vers la rue la plus proche */
function degage(k,st,dt){if(G.veh>1||st||!k.up||CH.stun>0){G.blk=0;G.deg=null;return}G.blkT=Math.hypot(car.vx,car.vz)<7?(G.blkT||0)+dt:0;if(G.blkT>2.6){G.blkT=0;G.deg=null;if(window.MONDE&&MONDE.ici){MONDE.route();return}if(car.x<IW.x1&&car.x>IW.x0){const cx=(IW.x0+IW.x1)/2;if(Math.abs(car.x-cx)<Math.abs(car.z)){car.x=cx;car.a=car.z>0?Math.PI:0}else{car.z=0;car.a=car.x<cx?Math.PI/2:-Math.PI/2}return}const p=v=>RL.reduce((a,r)=>Math.abs(r*CELL-v)<Math.abs(a-v)?r*CELL:a,1e9),x=p(car.x),z=p(car.z);if(Math.abs(x-car.x)<Math.abs(z-car.z)){car.x=x;car.a=Math.cos(car.a)>=0?0:Math.PI}else{car.z=z;car.a=Math.sin(car.a)>=0?Math.PI/2:-Math.PI/2}return}
 if(G.deg==null){G.blk=Math.hypot(car.vx,car.vz)<8?(G.blk||0)+dt:0;if(G.blk<.28)return;G.blk=0;
  const libre=a=>[5,10,17,26].every(q=>{const x=car.x+Math.sin(a)*q,z=car.z+Math.cos(a)*q;return onLand(x,z)&&!builds.some(b=>b.h>CH.y+.6&&x>b.x0-2&&x<b.x1+2&&z>b.z0-2&&z<b.z1+2)}),d=a=>Math.abs(Math.atan2(Math.sin(a-car.a),Math.cos(a-car.a)));
  const L=[];for(let i=0;i<16;i++){const a=i*Math.PI/8;if(libre(a))L.push(a)}L.sort((a,b)=>d(a)-d(b)+((a%(Math.PI/2)>.01)-(b%(Math.PI/2)>.01))*.25);G.deg=L.length?L[0]:car.a+Math.PI}
 const e=Math.atan2(Math.sin(G.deg-car.a),Math.cos(G.deg-car.a));car.a+=Math.sign(e)*Math.min(Math.abs(e),6*dt);if(Math.abs(e)<.06)G.deg=null}
function update(dt){
 if(G.over||G.menu)return;const k=G.chaos?CH.keys():PN.keys;if(G.chaos){if(CH.update(dt))return}else if(!G.free)G.t-=dt;else G.t=9999;if(G.msgT>0)G.msgT-=dt;if(G.crash>0)G.crash-=dt;if(G.phase)G.fareT=(G.fareT||0)+dt;if(G.comboT>0){G.comboT-=dt;if(G.comboT<=0)G.combo=0}
 if(G.t<=0){G.t=0;G.over=true;PN.score=Math.floor(G.score);if(G.mode){net.send({t:"d",s:Math.floor(G.score)});const me=Math.floor(G.score),ot=G.otherSc;PN.score=0;PN.over((me>ot?"VICTOIRE !":me<ot?"DÉFAITE…":"ÉGALITÉ")+" Toi "+me+" – Ami "+ot)}else if(G.ai){const me=Math.floor(G.score),ot=Math.floor(G.aiSc||0);PN.over((me>ot?"VICTOIRE !":me<ot?"DÉFAITE…":"ÉGALITÉ")+" Toi "+me+" – Ordinateur "+ot)}else PN.over("Temps écoulé ! Livraisons : "+G.deliv);return}
 const fx=Math.sin(car.a),fz=Math.cos(car.a);let fv=car.vx*fx+car.vz*fz,lv=car.vx*fz-car.vz*fx;
 const V=VEH[G.veh],sc=G.veh===2,boost=G.boostT>0;if(boost)G.boostT-=dt;const top=G.chaos?CH.top(boost):boost?(sc?36:G.veh===3?28:58):V.top;
 const airC=G.veh>=5,gas=airC?(G.zen&&G.veh===5&&FS.on&&!FS.pc&&!FS.tou?0:1):(k.up?1:0),brk=airC?0:(k.down?1:0);if(airC&&(k.up||k.down))G.altT=Math.max(0,Math.min(560,(G.altT||0)+(k.up?1:-1)*50*dt));if(G.chaos&&airC)CH.lookout();
 if(gas){fv+=(boost?70:V.acc)*dt}else if(brk){fv-=(fv>0?80:30)*dt}else fv*=Math.pow(G.veh===3?.002:.55,dt);
 if(G.veh===6&&(G.alt||0)>3&&!brk)fv=Math.max(fv,40);fv=Math.max(G.veh===6?0:-18,Math.min(top,fv));if(fv>top-4&&!boost)fv-=20*dt;
 if(G.veh===3&&G.chute&&!brk)fv=Math.max(fv,13);
 const st=((k.right?1:0)-(k.left?1:0))*(PN.an||1);car.steer+=(st-car.steer)*Math.min(1,dt*(VITE?16:G.chaos?7:10));if(G.chaos)CH.assist(st,dt);
 const sp=Math.abs(fv);car.a-=car.steer*((G.chaos?2.15:V.turn)*Math.min(1,(G.veh===3||G.veh===5)?1:sp/16)*(G.veh===3?1:Math.max(.85,1-sp/320)))*((fv>=0||G.veh>=5)?1:-1)*dt*(G.driftT>0?1.35:1);
 if(G.driftT>0)G.driftT-=dt;
 const grip=G.driftT>0?1.6:9;lv*=Math.exp(-grip*dt);
 const nfx=Math.sin(car.a),nfz=Math.cos(car.a);car.vx=nfx*fv+nfz*lv;car.vz=nfz*fv-nfx*lv;
 if(sc){if(G.z>0||G.vy>0){G.vy-=38*dt;G.z+=G.vy*dt;G.spin+=st*9*dt;if(G.z<=0){G.z=0;if(Math.abs(G.spin)>5.5){const n=Math.round(Math.abs(G.spin)/6.28)||1,g=40*n;G.score+=g;PN.score=Math.floor(G.score);G.nitro=Math.min(100,G.nitro+15);say("TRICK ! +"+g,1.6);try{PNM.sfx("life")}catch(e){}}G.spin=0;G.vy=0}}}else if(G.veh!==3){G.z=0;G.spin=0}
 const px0=car.x,pz0=car.z;car.x+=car.vx*dt;car.z+=car.vz*dt;car.v=Math.hypot(car.vx,car.vz);collideB();if(VITE&&G.chaos)degage(k,st,dt);
 if(G.veh===3){
  if(G.lift){const l=G.lift;l.t+=dt/1.5;const e=Math.min(1,l.t),k=e*e*(3-2*e);car.x=l.x0+(l.x1-l.x0)*k;car.z=l.z0+(l.z1-l.z0)*k;G.z=l.h0+(l.h1-l.h0)*k;G.vy=0;car.vx=car.vz=0;car.v=0;if(e>=1){G.lift=null;G.liftLock=true}}
  else{const gh=groundH(car.x,car.z);
   if(G.z>gh+.05||G.vy>0){G.vy-=38*dt;if(G.vy<-10)G.chute=true;if(G.chute)G.vy=Math.max(G.vy,k.down?-4:k.up?-13:-8);G.z+=G.vy*dt;if(G.z<=gh){if(G.chute||G.fall>8)say("Atterri !",1.2);G.z=gh;G.vy=0;G.chute=false;G.fall=0}else G.fall=Math.max(G.fall||0,G.z-gh)}
   else{G.z=gh;G.vy=0;G.chute=false;G.fall=0}
   if(window.STN){let near=false;if(G.liftLock&&STN.every(S=>Math.hypot(car.x-S.gp.x,car.z-S.gp.z)>7&&Math.hypot(car.x-S.pp.x,car.z-S.pp.z)>7))G.liftLock=false;STN.forEach(S=>{const dg=Math.hypot(car.x-S.gp.x,car.z-S.gp.z),dp=Math.hypot(car.x-S.pp.x,car.z-S.pp.z);if(dg<15)near=true;if(G.liftLock){return}
    if(dg<3.6&&G.z<2){G.lift={t:0,x0:car.x,z0:car.z,h0:G.z,x1:S.pp.x,z1:S.pp.z,h1:S.ph};say("Métro ! Monte dans le train quand il est en gare",2.4)}
    else if(dp<3.6&&Math.abs(G.z-S.ph)<1){G.lift={t:0,x0:car.x,z0:car.z,h0:G.z,x1:S.gp.x,z1:S.gp.z,h1:0};say("Retour dans la rue",1.4)}});
    if(near&&G.z<2&&(G.hintT||0)<=0&&!G.lift){G.hintT=14;say("Rond bleu = entrée du métro",2.2)}if(G.hintT>0)G.hintT-=dt}
  }}
 {const air=G.veh>=5,w=G.veh===4;if(!air){const ok=w?(x,z)=>!onLand(x,z):onLand;if(!ok(car.x,car.z)){if(ok(px0,car.z)){car.x=px0;car.vx*=-.3}else if(ok(car.x,pz0)){car.z=pz0;car.vz*=-.3}else{car.x=px0;car.z=pz0;car.vx*=-.3;car.vz*=-.3}}}
 G.alt=G.alt||0;G.altT=G.altT||0;if(!air){G.alt=0;G.altT=0}else{if(G.veh===6&&G.alt>2&&fv<32)G.altT=0;if(G.veh===6&&G.alt<2&&G.altT<2&&car.v<1)car.v=0;G.alt+=(G.altT-G.alt)*Math.min(1,dt*2.2);if(G.alt<.05)G.alt=0;if(G.veh===5){const gh=groundH(car.x,car.z);if(G.alt<gh){G.alt=gh;if(G.altT<gh)G.altT=gh}}}}
 if(!boost&&G.nitro<100)G.nitro=Math.min(100,G.nitro+dt*3.5);
 /* mission */
 const dm=Math.hypot(G.tx-car.x,G.tz-car.z);if(G.free)misUpd();
 if(!G.chaos&&!G.ms&&dm<11){if(G.phase===0){G.phase=1;G.fareT=0;G.d0=Math.hypot(G.tx-car.x,G.tz-car.z);say(G.veh===1?"Client à bord ! Dépose-le":"Colis récupéré ! Livre-le",1.8);try{PNM.sfx("coin")}catch(e){}newTarget()}
  else{G.deliv++;G.combo=Math.min(5,G.combo+1);G.comboT=14;const gain=G.veh===1?Math.round(30+G.d0*.3+Math.max(0,40-G.fareT)*2+G.combo*10):100+G.combo*20;G.score+=gain;if(!G.free)G.t+=20+G.combo*2;G.nitro=Math.min(100,G.nitro+25);say((G.veh===1?"COURSE ! +":"LIVRÉ ! +")+gain+(G.veh===1?" €":""),2);try{PNM.sfx("life")}catch(e){}G.phase=0;PN.score=Math.floor(G.score);newTarget()}}
 /* orbes */
 orbs.forEach(o=>{if(!o.userData.on)return;o.rotation.y+=dt*3;if(Math.abs(o.position.x-car.x)<CH.reach()&&Math.abs(o.position.z-car.z)<CH.reach()){o.userData.on=false;o.visible=false;G.score+=G.chaos?2:10;G.nitro=Math.min(100,G.nitro+6);if(!G.chaos)PN.score=Math.floor(G.score);try{PNM.sfx("coin")}catch(e){}}});
 if(orbs.every(o=>!o.userData.on))spawnOrbs();
 /* trafic */
 traffic.forEach((t,ti)=>{if(G.chaos&&ti>(G.zen?29:15)){t.x=t.z=9999;return}t.s+=t.dir*t.v*dt;const lim=NR*CELL+30;if(Math.abs(t.s)>lim)t.dir*=-1;
  const prev=t.s-t.dir*t.v*dt;if(Math.floor((t.s+CELL/2)/CELL)!==Math.floor((prev+CELL/2)/CELL)&&Math.random()<.4&&RS.has(Math.round(t.s/CELL))){const nr=Math.round(t.s/CELL),old=t.r;t.r=Math.max(-NR,Math.min(NR,nr));t.s=old*CELL;t.axis^=1}
  if(Math.hypot(t.x-car.x,t.z-car.z)>(mobile?280:350))respawnTraffic(t);placeTraffic(t);{const ia=Math.round(t.x/CELL),ib=Math.round(t.z/CELL);if(rbAt(ia,ib)){const ax=ia*CELL,az=ib*CELL;let dx=t.x-ax,dz=t.z-az,d=Math.hypot(dx,dz);if(d<13){if(d<.1){dx=1;d=1}t.x=ax+dx/d*13;t.z=az+dz/d*13;t.g.position.set(t.x,0,t.z)}}}if(t.hit>0)t.hit-=dt;
  const dx=car.x-t.x,dz=car.z-t.z,d=Math.hypot(dx,dz);const RR=G.veh===3?3.4:6.2;if(G.chaos&&CH.traf(t,d))return;if((G.veh<3||(G.veh===3&&(G.z||0)<3))&&d<RR&&d>0){const nx=dx/d,nz=dz/d;car.x=t.x+nx*RR;car.z=t.z+nz*RR;car.vx=car.vx*.55+nx*10;car.vz=car.vz*.55+nz*10;if(t.hit<=0){t.hit=.8;shake=.3;G.t=Math.max(0,G.t-.7);G.combo=0;try{PNM.sfx("stomp")}catch(e){}}}});
 if(G.ai)updRivals(dt);
 if(window.TRAINS)TRAINS.forEach(t=>{if(t.w>0){t.w-=dt}else{const sp=t.L.sp;t.p+=t.d*sp*dt;if(Math.abs(t.p)>t.lim)t.d*=-1;if(!t.done&&Math.abs(t.p-t.L.st)<sp*dt+.3){t.w=3.5;t.done=true}else if(Math.abs(t.p-t.L.st)>8)t.done=false}const dp=t.p-(t.pp==null?t.p:t.pp);t.pp=t.p;t.g.position.set(t.al?t.p:t.L.r*CELL,t.L.y+.7,t.al?t.L.r*CELL:t.p);t.g.rotation.y=t.al?Math.PI/2:0;
  if(G.veh===3&&!G.lift){const al=t.al,across=al?car.z-t.L.r*CELL:car.x-t.L.r*CELL,a0=al?car.x:car.z;const onDeck=Math.abs(G.z-(t.L.y+.7))<.9||Math.abs(G.z-(t.L.y+1.15))<.9;
   if(onDeck&&Math.abs(across)<2.7&&Math.abs(a0-(t.p-dp))<24.5){if(dp){if(al)car.x+=dp;else car.z+=dp}if(t.w<=0){const q=(al?car.x:car.z)-t.p;const cq=Math.max(-23.5,Math.min(23.5,q));if(al)car.x=t.p+cq;else car.z=t.p+cq;const ca=Math.max(-2.5,Math.min(2.5,across));if(al)car.z=t.L.r*CELL+ca;else car.x=t.L.r*CELL+ca}if(G.ride!==t){G.ride=t;say("Dans le métro ! B : sauter",2)}}
   else if(G.ride===t)G.ride=null}});
 /* passants */
 peds.forEach((p,pi)=>{if(G.chaos&&pi>(G.zen?13:7)){p.near=false;return}if(p.hop>0){p.hop-=dt}else{p.s+=p.dir*p.v*dt;const lim=NR*CELL+30;if(Math.abs(p.s)>lim)p.dir*=-1;const prev=p.s-p.dir*p.v*dt;if(Math.floor((p.s+CELL/2)/CELL)!==Math.floor((prev+CELL/2)/CELL)&&Math.random()<.3&&RS.has(Math.round(p.s/CELL))){const nr=Math.round(p.s/CELL),old=p.r;p.r=Math.max(-NR,Math.min(NR,nr));p.s=old*CELL;p.axis^=1}}
  if(Math.hypot(p.x-car.x,p.z-car.z)>260)respawnPed(p);placePed(p);const dd=Math.hypot(car.x-p.x,car.z-p.z);p.near=dd<150;if(p.near&&p.mix)p.mix.update(dt);
  if(!G.chaos&&G.veh<3&&car.v>7&&dd<4.2&&p.hop<=0){p.hop=.6;p.dir*=-1;G.combo=0;G.score=Math.max(0,G.score-15);PN.score=Math.floor(G.score);say("Attention aux piétons ! -15",1.6);shake=.25;try{PNM.sfx("stomp")}catch(e){}}});
 G.nearP=G.veh===3&&nearParked()>=0;
 if(G.veh===3&&pedP&&pedP.userData.o){const o=pedP.userData.o;playA(o,car.v>17?"sprint":car.v>1.5?"walk":"idle");if(o.mix)o.mix.update(dt*(car.v>17?1.4:car.v>1.5?1.5:1))}
 if(shake>0)shake-=dt;
 if(G.mode){G.nT=(G.nT||0)+dt;if(G.nT>.08){G.nT=0;net.send({t:"p",x:+car.x.toFixed(1),z:+car.z.toFixed(1),a:+car.a.toFixed(2),s:Math.floor(G.score),dl:G.deliv,y:+CH.y.toFixed(1),g:CH.pw.giant>0?1:0,m:CH.pw.magnet>0?1:0,k:G.veh})}if(performance.now()-G.otherT>9000&&!G.lost){G.lost=true;say("Ton ami est parti",3);G.other=null}}
}
function updRivals(dt){
 let best=0;
 rivals.forEach((r,i)=>{
  let tx,tz,shared=false;
  if(i===0&&G.phase===0){tx=G.tx;tz=G.tz;shared=true}
  else{if(!r.hasT){r.n++;const a=nearLine(r.x,520,hs(G.seed*.7+i*5.1+r.n*3.3)),b=nearLine(r.z,520,hs(G.seed*.3+i*7.7+r.n*9.1+1));r.tx=a*CELL;r.tz=b*CELL;r.hasT=true}tx=r.tx;tz=r.tz}
  const step=r.v*dt;
  const arrive=()=>{if(shared){r.sc+=50;G.msg="Un rival a pris le colis !";G.msgT=1.8;newTarget()}else{r.sc+=40;r.hasT=false}};
  if(r.axis===1){const d=tx-r.x;if(Math.abs(d)<=step){r.x=tx;if(Math.abs(tz-r.z)<1)arrive();else r.axis=0}else{r.dir=d>0?1:-1;r.x+=r.dir*step}}
  else{const d=tz-r.z;if(Math.abs(d)<=step){r.z=tz;if(Math.abs(tx-r.x)<1)arrive();else r.axis=1}else{r.dir=d>0?1:-1;r.z+=r.dir*step}}
  const lane=r.dir>0?5:-5;let X,Z,A;
  if(r.axis===1){X=r.x;Z=r.z+lane;A=r.dir>0?Math.PI/2:-Math.PI/2}else{X=r.x-lane;Z=r.z;A=r.dir>0?0:Math.PI}
  {const ia=Math.round(X/CELL),ib=Math.round(Z/CELL);if(rbAt(ia,ib)){const ax=ia*CELL,az=ib*CELL;let dx=X-ax,dz=Z-az,d=Math.hypot(dx,dz);if(d<13){if(d<.1){dx=1;d=1}X=ax+dx/d*13;Z=az+dz/d*13}}}
  r.g.position.set(X,0,Z);r.g.rotation.y=A;r.g.visible=Math.hypot(X-car.x,Z-car.z)<320;
  if(r.hit>0)r.hit-=dt;
  const dx=car.x-X,dz=car.z-Z,d=Math.hypot(dx,dz),RR=G.veh===3?3.4:6.2;
  if((G.veh<3||(G.veh===3&&(G.z||0)<3))&&d<RR&&d>0){const nx=dx/d,nz=dz/d;car.x=X+nx*RR;car.z=Z+nz*RR;car.vx=car.vx*.55+nx*10;car.vz=car.vz*.55+nz*10;if(r.hit<=0){r.hit=.8;shake=.3;G.t=Math.max(0,G.t-.7);G.combo=0;try{PNM.sfx("stomp")}catch(e){}}}
  if(r.sc>best)best=r.sc});
 G.aiSc=best}
function updSky(dt){
 if(!skyDome)return;skyT+=dt;skyDome.position.copy(cam.position);if(window.NB_ND)NB_ND.position.copy(cam.position);
 {const t=Math.max(0,Math.min(1,(-(LIM+262)-car.x)/50)),nf=t*t*(3-2*t);if(Math.abs(nf-(window.NB_NF||0))>.01){window.NB_NF=nf;const L=(a,b)=>{const h=v=>[parseInt(v.slice(1,3),16),parseInt(v.slice(3,5),16),parseInt(v.slice(5,7),16)],A=h(a),B=h(b);return "#"+A.map((q,i)=>Math.round(q+(B[i]-q)*nf).toString(16).padStart(2,"0")).join("")};if(!window.NB_ND){const n=document.createElement("canvas");n.width=4;n.height=256;const x=n.getContext("2d"),gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,"#03031a");gr.addColorStop(.5,"#140f3d");gr.addColorStop(.8,"#4a2a6a");gr.addColorStop(1,"#8a3a7a");x.fillStyle=gr;x.fillRect(0,0,4,256);const nd=new T.Mesh(new T.SphereGeometry(1500,16,12),new T.MeshBasicMaterial({map:new T.CanvasTexture(n),side:T.BackSide,fog:false,depthWrite:false}));nd.renderOrder=-10;scene.add(nd);skyDome.remove(NB_STARS);nd.add(NB_STARS);window.NB_ND=nd}NB_ND.visible=nf>.5;skyDome.visible=nf<=.5;if(!window.NB_DBG)window.NB_DBG="#"+scene.background.getHexString();scene.background=new T.Color(L(NB_DBG,"#080824"));scene.fog.color=new T.Color(L(GTA?"#c4e2f6":"#d6bcc0","#140c30"));scene.fog.near=(GTA?160:130)*(1-nf)+60*nf;scene.fog.far=(GTA?760:(mobile?340:420))*(1-nf)+520*nf;NB_HEMI.intensity=2.4*(1-nf)+1.7*nf;NB_SUN.intensity=1.0*(1-nf)+.5*nf;NB_SUNM.forEach(m=>m.visible=nf<.5);NB_STARS.visible=nf>.5;clouds.forEach(c=>c.visible=nf<.5)}}
 clouds.forEach(c=>{c.position.x+=dt*5;if(c.position.x>1500)c.position.x=-1500});
 air.forEach(a=>{const g=a.g;
  if(a.k==="h"){const an=a.ph+a.w*skyT,x=a.cx+Math.cos(an)*a.r,z=a.cz+Math.sin(an)*a.r;g.position.set(x,a.y,z);const vx=-Math.sin(an)*a.r*a.w,vz=Math.cos(an)*a.r*a.w;g.rotation.y=Math.atan2(vx,vz);g.rotation.z=-.12*Math.sign(a.w);
   if(!g.userData.r){let r=null;(function w(o){if(o.name==="rotor")r=o;(o.children||[]).forEach(w)})(g);g.userData.r=r}if(g.userData.r)g.userData.r.rotation.y+=dt*30}
  else{a.s+=a.dir*a.v*dt;if(Math.abs(a.s)>1600)a.s=-Math.sign(a.s)*1600;const x=a.ax?a.s:a.off,z=a.ax?a.off:a.s;g.position.set(x,a.y,z);g.rotation.y=a.ax?(a.dir>0?Math.PI/2:-Math.PI/2):(a.dir>0?0:Math.PI)}})}
