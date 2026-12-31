"use strict";
/* MODE CHAOS : coffre à voler, courses, pouvoirs, monde qui part en vrille */
const CH=(()=>{
/* force de l'ordi : 0 facile → 4 costaud. Monte quand on gagne, descend quand on finit dans les derniers. */
let LV=0;try{LV=Math.max(0,Math.min(4,+localStorage.getItem('cc_lv')||0))}catch(e){}
const lf=()=>(G.mode?1:LV)/4,mixv=(a,b)=>a+(b-a)*lf();
const R=Math.random,rnd=(a,b)=>a+R()*(b-a),sfx=n=>{try{PNM.sfx(n)}catch(e){}},angd=(a,b)=>{const d=a-b;return Math.atan2(Math.sin(d),Math.cos(d))};
const DUR=180,AR=8,o={y:0,vy:0,live:false,want:false,again:false,pw:{turbo:0,magnet:0,giant:0,freeze:0},bots:[],roll:0};
/* ---- objets 3D ---- */
let chest,cBeam,boxes=[],rain=[],ice=[],pIce;
const NM=[["Zigzag","#ff3f5a","c_kamaro"],["Turbine","#ffb23a","c_ghini"],["Mamba","#7dff6a","c_rally"],["Klaxon","#c08bff","c_jeep"]];
function build(){if(chest)return;
 const lam=c=>new T.MeshLambertMaterial({color:c}),bas=c=>new T.MeshBasicMaterial({color:c});
 chest=new T.Group();const bd=new T.Mesh(new T.BoxGeometry(4.6,2.4,3),lam("#a8621f"));bd.position.y=1.2;const lid=new T.Mesh(new T.CylinderGeometry(1.5,1.5,4.6,12,1,false,0,Math.PI),lam("#c47a2a"));lid.rotation.z=Math.PI/2;lid.position.y=2.4;chest.add(bd,lid);
 [-1.6,0,1.6].forEach(x=>{const b=new T.Mesh(new T.BoxGeometry(.5,2.6,3.2),bas("#ffd24d"));b.position.set(x,1.25,0);const a=new T.Mesh(new T.CylinderGeometry(1.62,1.62,.5,12,1,false,0,Math.PI),bas("#ffd24d"));a.rotation.z=Math.PI/2;a.position.set(x,2.4,0);chest.add(b,a)});
 const lk=new T.Mesh(new T.BoxGeometry(1,1.1,.4),bas("#fff3b0"));lk.position.set(0,2.2,1.7);chest.add(lk);scene.add(chest);
 const qc=document.createElement("canvas");qc.width=qc.height=64;const x=qc.getContext("2d");x.fillStyle="#7a2cff";x.fillRect(0,0,64,64);x.strokeStyle="#fff";x.lineWidth=6;x.strokeRect(4,4,56,56);x.fillStyle="#ffe14a";x.font="900 46px system-ui";x.textAlign="center";x.textBaseline="middle";x.fillText("?",32,35);
 const qm=new T.MeshBasicMaterial({map:new T.CanvasTexture(qc)}),qg=new T.BoxGeometry(4,4,4);for(let i=0;i<12;i++){const m=new T.Mesh(qg,qm);scene.add(m);boxes.push({m,t:0})}
 const im=new T.MeshBasicMaterial({color:"#9be8ff",transparent:true,opacity:.5}),ig=new T.BoxGeometry(6,5,10);
 NM.forEach((q,i)=>{const g=mkCar(q[1],"#222");scene.add(g);dress(g,q[2],8.6);const ic=new T.Mesh(ig,im);ic.position.y=2.4;ic.visible=false;g.add(ic);g.userData.ice=ic;
  const pl=new T.Mesh(new T.CylinderGeometry(4.6,4.6,.12,18),new T.MeshBasicMaterial({color:q[1],transparent:true,opacity:.45}));pl.position.y=.2;g.add(pl);g.userData.pl=pl;o.bots.push({i,n:q[0],col:q[1],g})});
 for(let i=0;i<9;i++){const g=mkCar(["#ff3f5a","#4a8cff","#ffe14a"][i%3],"#222");scene.add(g);dress(g,["c_van","taxi","c_mobil"][i%3],8.6);const s=new T.Mesh(new T.CylinderGeometry(6,6,.12,22),new T.MeshBasicMaterial({color:"#ff2020",transparent:true,opacity:.5,depthWrite:false}));s.position.y=.25;scene.add(s);rain.push({g,s,t:-1})}}
const okI=(a,b)=>!rbAt(a,b)&&![2,-3].includes(a)&&![2,-3].includes(b)&&!(a===NR||b===NR);
const PTS=[];for(const a of RL)for(const b of RL)if(Math.abs(a)<=AR&&Math.abs(b)<=AR&&okI(a,b))PTS.push({x:a*CELL,z:b*CELL});
const spot=(d0,d1)=>{const l=PTS.filter(p=>{const d=Math.hypot(p.x-car.x,p.z-car.z);return d>=d0&&d<=d1});if(l.length)return l[R()*l.length|0];return PTS.slice().sort((p,q)=>Math.abs(Math.hypot(p.x-car.x,p.z-car.z)-d0)-Math.abs(Math.hypot(q.x-car.x,q.z-car.z)-d0))[0]};
const lineNear=(v,r)=>{const l=RL.filter(k=>Math.abs(k)<=AR+1&&Math.abs(k*CELL-v)<r);return (l.length?l[R()*l.length|0]:RL.reduce((a,k)=>Math.abs(k*CELL-v)<Math.abs(a*CELL-v)?k:a,0))*CELL};
function putBox(b){const h=R()<.5,s=rnd(-230,230);b.m.position.set(h?car.x+s:lineNear(car.x,240)+rnd(-6,6),4,h?lineNear(car.z,240)+rnd(-6,6):car.z+s);b.t=0;b.m.visible=true}
/* ---- manche ---- */
const POW={turbo:["TURBO MAX","#ff7a3a"],jump:["SAUT GÉANT","#7dff6a"],magnet:["AIMANT","#ff3fd0"],giant:["VOITURE GÉANTE","#ffd24d"],freeze:["GEL","#9be8ff"]};
const EV={tilt:["LA VILLE BASCULE !","90° : tiens bon"],flip:["MONDE À L’ENVERS !","Droite et gauche sont échangées à l’écran"],moon:["GRAVITÉ DE LUNE !","Tout le monde rebondit"],rain:["PLUIE DE VOITURES !","Évite les ronds rouges"],keys:["TOUCHES FOLLES !","◀ et ▶ sont inversées"],quake:["LA ROUTE S’EFFONDRE !","Reste en l’air !"],fog:["BROUILLARD !","Suis la flèche"],tron:["NUIT NÉON !","Il ne reste que la lumière"]};
o.reset=()=>{o.ev=null;o.evOn=false;o.bp=0;o.back=false;o.bk=null;o.pos=0;o.roll=0;o.rollT=0;o.y=0;o.vy=0;o.pw={turbo:0,magnet:0,giant:0,freeze:0};o.scl=1;
 if(!G.chaos){o.hide();{const h=G.free&&MZ.home();if(h){car.x=h.sx;car.z=h.sz;car.a=h.a;camYaw=h.a;if(window.NBstream)NBstream(car.x,car.z,true);G.msg="Bienvenue chez toi !";G.msgT=2.4}}return}
 SN.begin();build();o.live=true;document.body.classList.add('chaos');if(PN.consoleMode)document.body.classList.add('con');o.t=0;o.item=null;o.stun=0;o.obj=null;o.objT=3.5;o.kind=0;o.ev=null;o.evT=3;o.deb=true;/* le monde se retourne dès la 5e seconde, 5 s seulement */o.wins=0;o.toast=null;o.flash=0;
 const mix=a=>a.map(v=>[R(),v]).sort((p,q)=>p[0]-q[0]).map(q=>q[1]);o.evs=["flip","tilt","quake","tron",...mix(["fog","rain","moon","keys"])];PG.reset();G.nitro=100;upWas=1;setVeh(0,true);
 if(G.mode==='guest'){car.x=5;car.z=0}else if(G.mode)car.x=-5;o.lead=null;o.bots.forEach((b,i)=>{b.nx=null;b.x=[-5,5,-5,5][i];b.z=[-14,-14,14,28][i];b.a=0;b.v=0;b.y=0;b.vy=0;b.sc=0;b.w=null;b.pv=null;b.stun=0;b.imm=0;b.tb=0;b.st=0;b.lx=b.x;b.lz=b.z;b.sk=[mixv(27,36),mixv(25,34),mixv(23,32),mixv(21,30)][i];b.g.visible=true});
 boxes.forEach(putBox);rain.forEach(r=>{r.t=-1;r.g.visible=r.s.visible=false});chest.visible=false;G.tx=car.x;G.tz=car.z;if(G.zen){o.evs=[];o.bots.forEach(b=>{b.x=b.z=99999;b.g.visible=false;if(b.or)b.or.visible=false;b.pac=null});say("BALADE LIBRE",2.4)}else say("CHAOS ! 3 MINUTES !",1.4)};
o.setVeh=i=>setVeh(i);o.toast2=0;o.lose=()=>{if(auth())drop("me");else net.send({t:"u",k:"drop"})};o.hitBot=b=>{b.stun=2.2;b.vy=16;b.y=Math.max(b.y,.1);if(auth())drop(b)};
o.hide=()=>{o.live=false;document.body.classList.remove('chaos');PG.hide();if(!chest)return;[heliG,planeG].forEach(g=>g.scale.setScalar(1));chest.visible=false;o.bots.forEach(b=>{b.g.visible=false;if(b.or)b.or.visible=false});boxes.forEach(b=>b.m.visible=false);rain.forEach(r=>r.g.visible=r.s.visible=false);carG.scale.setScalar(1);carG.position.y=0};
/* ▲ : véhicule suivant, en roulant. Un sur deux ou trois vole, donc le ciel n'est jamais loin. */
const GAR=[["COUPÉ",0,"c_coupe",42],["BERSERK",0,"c_lamb",47],["HÉLICO",5,"",40],["AVION",6,"",60],["4x4",0,"c_jeep",40],["POLICE",0,"c_police",45],...(VITE?[["BATEAU",4,"",46]]:[])];
o.GAR=GAR;let gi=0,upWas=0;const fly=()=>G.veh>=5;
function setVeh(i,quiet){gi=i%GAR.length;if(VITE){const eau=!onLand(car.x,car.z);for(let n=0;n<GAR.length&&(eau?GAR[gi][1]<4||(window.MONDE&&MONDE.ici&&GAR[gi][1]===4):GAR[gi][1]===4);n++)gi=(gi+1)%GAR.length}const v=GAR[gi],was=fly();G.veh=v[1];if(v[2])setCarModel(v[2],v[0]==="BERSERK");
 if(v[1]>=5){const y=Math.max(o.y,was?G.alt||0:0);G.alt=y;G.altT=Math.max(y,v[1]===6?46:26);o.vy=0;if(v[1]===6&&car.v<45){car.vx=Math.sin(car.a)*45;car.vz=Math.cos(car.a)*45;car.v=45}}
 else{if(was){o.y=G.alt||0;o.vy=0}G.alt=0;G.altT=0}
 if(!quiet){toast(v[0]+(v[1]>=5?" · "+(VITE?"joystick : monter et descendre":"A monter, ▼ descendre"):" !"),"#7ff4ff")}}/* le bruit du changement est dans sons.js */
/* en vol, on passe au-dessus des immeubles tout seul (sauf si on est en train d'atterrir) */
o.lookout=()=>{if((G.altT||0)<9)return;let h=0;for(const q of[6,20,36]){const x=car.x+Math.sin(car.a)*q,z=car.z+Math.cos(car.a)*q;for(const b of builds)if(b.h>h&&x>b.x0-3&&x<b.x1+3&&z>b.z0-3&&z<b.z1+3)h=b.h}if(h&&G.altT<h+7){G.altT=h+7;if(G.alt<h)G.alt+=Math.min(3,h+1-G.alt)}};
const K={up:0,down:0,left:0,right:0};
o.keys=()=>{const k=PN.keys,s=o.stun>0,inv=o.ev==="keys"&&o.evOn;K.down=k.down&&!s?1:0;K.up=!fly()&&!s&&!k.down&&(!G.zen||!FS.on||FS.pc||FS.tou)?1:0;K.left=(inv?k.right:k.left)?1:0;K.right=(inv?k.left:k.right)?1:0;return K};
o.top=b=>o.stun>0?6:o.pw.turbo>0?78:GAR[gi][3]+(b?15:0);
o.assist=(st,dt)=>{if(st)return;const q=Math.round(car.a/(Math.PI/2))*(Math.PI/2),d=q-car.a;if(Math.abs(d)<.3)car.a+=d*Math.min(1,dt*3.5)};
o.reach=()=>!G.chaos?5:o.y>7?0:o.pw.magnet>0?26:6;
o.traf=(t,d)=>{if(o.y>3||t.fly>0)return true;if(o.pw.giant>0){if(d<11&&t.hit<=0){t.hit=1;sfx("boom");shake=.3;G.score+=1;respawnTraffic(t)}return true}return false};
const gH=(x,z,y)=>{let h=0;for(const b of builds)if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&y>=b.h-1.5&&b.h>h)h=b.h;return h};
/* ---- à deux : l'hôte décide (coffre, ordis, délires), l'ami suit ---- */
const duo=()=>!!G.mode&&!!G.other,auth=()=>G.mode!=="guest"||G.lost,swp=w=>w==="me"?"fr":w==="fr"?"me":w&&w.g?w.i:w;
const nm=w=>w==="fr"?"TON AMI":w.n,cl=w=>w==="fr"?"#ff9a3d":w.col;
function emit(c,w,x){fx(c,w,x);if(G.mode==="host")net.send({t:"e",c,w:swp(w)==null?null:swp(w),x})}
o.net=m=>{const W=v=>typeof v==="number"?o.bots[v]:v;
 if(m.t==="bm"){PG.boom(m.x,m.z,false)}else if(m.t==="e"&&!auth())fx(m.c,W(m.w),m.x);
 else if(m.t==="u"&&auth()){if(m.k==="drop")drop("fr");else if(m.k==="fz")o.pw.freeze=4.5;else if(m.k==="bot"){const b=o.bots[m.i];if(b){b.stun=1.5;b.vy=14;b.y=.1}}}
 else if(m.t==="h"&&!auth()&&o.live){if(Math.abs(m.T-o.t)>.35)o.t=m.T;m.b.forEach((q,i)=>{const b=o.bots[i];b.nx=q[0];b.nz=q[1];b.na=q[2];b.ny=q[3];b.sc=q[4];b.stun=q[5]?.2:0});
  o.obj=m.O?{...m.O,own:W(m.O.own)}:null;if(m.ev!==o.ev||m.on!==o.evOn)sfx(m.on?"explode":m.ev?"beep":"gem");o.ev=m.ev;o.evOn=m.on;o.evT=m.eT;o.rollT=m.r;o.more=m.n;if(m.fz>0)o.pw.freeze=m.fz}};
function sendHost(dt){o.hT=(o.hT||0)+dt;if(o.hT<.09)return;o.hT=0;const O=o.obj,f=v=>+v.toFixed(1);net.send({t:"h",T:o.t,b:o.bots.map(b=>[f(b.x),f(b.z),+b.a.toFixed(2),f(b.y),Math.floor(b.sc),b.stun>0?1:0]),O:O?{k:O.k,x:f(O.x),z:f(O.z),y:O.y||0,t:O.t,hold:O.hold,own:O.own?swp(O.own):null}:null,ev:o.ev,on:o.evOn,eT:o.evT,r:o.rollT,n:o.evs.length,fz:o.pw.freeze})}
const toast=o.toastMsg=(t,c)=>{o.toast={t,c:c||"#fff",a:2}};
o.btn=b=>{if(b==="X"){if(window.MONDE&&MONDE.crs)return;setVeh(gi+1);return}if(b==="A"&&fly()&&window.MONDE&&MONDE.ici){if(G.nitro>=25&&G.boostT<=0){G.nitro-=25;G.boostT=2.2;sfx("turbo")}}else if(b==="A"&&fly()){G.altT=Math.min(window.MONDE&&MONDE.ici?640:260,(G.altT||0)+(window.MONDE&&MONDE.ici?45:28));sfx("jump")}else if(b==="A"||b==="Y"){if(G.nitro>=30&&G.boostT<=0&&o.stun<=0){G.nitro-=30;G.boostT=1.4;sfx("turbo")}}else if(fly()&&window.MONDE&&MONDE.ici)MONDE.tir();else if(fly())PG.drop();else{if(!o.item||o.stun>0)return;const p=o.item;o.item=null;say(POW[p][0]+" !",1.2);
  if(p==="jump"&&fly()){G.altT=(G.altT||0)+90;sfx("jump")}else if(p==="jump"){o.vy=o.ev==="moon"&&o.evOn||window.MONDE&&MONDE.lune?34:52;o.y+=.1;sfx("jump")}else if(p==="freeze"){o.pw.freeze=4.5;sfx("gem");if(!auth())net.send({t:"u",k:"fz"})}else{o.pw[p]=p==="turbo"?4:8;sfx(p==="turbo"?"turbo":"life")}}};
/* objectifs : coffre à garder / course / pluie de pièces */
function newObj(){const k=["chest","race","chest","gems"][o.kind++%4];
 const p=k==="chest"?spot(130,240):k==="race"?spot(230,380):spot(110,200);o.obj={k,x:p.x,z:p.z,t:k==="chest"?25:k==="race"?30:22,own:null,hold:18,imm:0};emit("new",null,{k,x:p.x,z:p.z})}
/* messages, sons et points : même code chez les deux joueurs */
function fx(c,w,x){const me=w==="me";
 if(c==="new"){if(x.k==="chest"){say("COFFRE D’OR ! Il disparaît dans 25 s",2.2);sfx("go")}else if(x.k==="race"){say("COURSE ! Premier arrivé : +30",2.2);sfx("go")}
  else{let n=0;orbs.forEach((q,i)=>{if(n<26&&i%3===0){const hz=n%2;q.userData.on=true;q.visible=true;q.position.set(x.x+(hz?rnd(-60,60):rnd(-7,7)),3,x.z+(hz?rnd(-7,7):rnd(-60,60)));n++}});say("PLUIE DE PIÈCES ! Fonce !",2);sfx("gem")}}
 else if(c==="give"){if(me){say("TU AS LE COFFRE ! GARDE-LE !",1.6);sfx("life")}else if(x==="me"){say(nm(w)+" T’A VOLÉ LE COFFRE !",1.5);sfx("hit");shake=.5}else toast(nm(w)+" a le coffre : percute-le !",cl(w))}
 else if(c==="gone"){say("Trop tard ! Le coffre a disparu",1.8);sfx("over")}
 else if(c==="jack"){if(me){G.score+=50;o.wins++;say("JACKPOT ! +50",2.2);sfx("life");o.flash=1}else{toast(nm(w)+" gagne le jackpot !",cl(w));sfx("over")}}
 else if(c==="race"){if(me){G.score+=30;o.wins++;say("PREMIER ! +30",2);sfx("life");o.flash=1}else{say(nm(w)+" gagne la course",1.8);sfx("over")}}
 else if(c==="late")say("Temps écoulé !",1.4);
 else if(c==="fall")toast("Le coffre est tombé !","#ffd24d")}
function endObj(wait){o.obj=null;o.objT=wait||4;chest.visible=false}
const pos=w=>w==="me"?{x:car.x,z:car.z,y:o.y}:w==="fr"?(G.other?{x:G.other.x,z:G.other.z,y:G.other.y||0}:{x:o.obj.x,z:o.obj.z,y:0}):{x:w.x,z:w.z,y:w.y};
function give(w){const O=o.obj,old=O.own;O.own=w;O.imm=w==='me'||w==='fr'?mixv(4.5,1.6):1.2;emit("give",w,old==="me"?"me":old==="fr"?"fr":0)}
const humans=()=>duo()?["me","fr"]:["me"],isG=w=>w==="me"?o.pw.giant>0:!!(G.other&&G.other.g),isM=w=>w==="me"?o.pw.magnet>0:!!(G.other&&G.other.m);
function updObj(dt){const O=o.obj;if(O)O.age=(O.age||0)+dt;if(!O){o.objT-=dt;if(o.objT<=0&&DUR-o.t>10)newObj();return}
 const free=b=>b.stun<=0&&o.pw.freeze<=0,near=(p,q,r)=>Math.hypot(p.x-q.x,p.z-q.z)<r;
 if(O.k==="chest"){
  if(O.own==="fr"&&!duo())O.own=null;
  if(!O.own){O.t-=dt;if(O.t<=0){emit("gone");endObj();return}
   const h=humans().find(w=>{const p=pos(w);return p.y<5&&near(p,O,isM(w)?22:mixv(11,7))});if(h)give(h);else{const b=o.bots.find(b=>free(b)&&near(b,O,8));if(b)give(b)}}
  else{const w=O.own,p=pos(w),hum=w==="me"||w==="fr";O.x=p.x;O.z=p.z;O.y=p.y;if(O.imm>0)O.imm-=dt;const roof=hum&&p.y>9&&!(o.ev==="moon"&&o.evOn);if(!roof)O.hold-=dt;if(!hum)w.sc+=mixv(.3,1)*dt;
   if(O.hold<=0){if(!hum)w.sc+=Math.round(mixv(14,50));emit("jack",w);endObj();return}
   if(O.imm<=0){
    if(!isGw(w)){const c=humans().find(h=>h!==w&&(h!=="me"||o.stun<=0)&&near(pos(h),p,isG(h)||isM(h)?17:mixv(12,8.5))&&Math.abs(pos(h).y-p.y)<6);
     if(c){if(!hum){w.stun=1.2}sfx("boom");give(c);return}
     const b=o.bots.find(q=>q!==w&&free(q)&&near(q,p,hum?7.5:6.5)&&Math.abs(q.y-p.y)<5);if(b&&(hum||R()<.03)){if(!hum)w.stun=.8;give(b)}}}}}
 else if(O.k==="race"){O.t-=dt;const h=humans().find(w=>near(pos(w),O,12))||o.bots.find(b=>near(b,O,12));if(h){if(h.g)h.sc+=Math.round(mixv(12,30));emit("race",h);endObj();return}if(O.t<=0){emit("late");endObj()}}
 else{O.t-=dt;o.bots.forEach(b=>{if(near(b,O,60))b.sc+=mixv(.4,1.8)*dt});if(O.t<=0)endObj(3)}}
const isGw=w=>(w==="me"||w==="fr")&&isG(w);
/* conducteurs ordinateur */
function goal(b){const O=o.obj;if(O){if(O.k==="chest"&&O.own){if(O.own===b){const p=duo()&&Math.hypot(G.other.x-b.x,G.other.z-b.z)<Math.hypot(car.x-b.x,car.z-b.z)?pos("fr"):car;return{x:p.x,z:p.z,flee:true}};const p=pos(O.own);return b.i<(typeof O.own==="string"?1+Math.round(mixv(0,3)):Math.round(mixv(1,3)))?p:null}if((O.k!=="chest"||b.i!==3)&&(O.age||0)>mixv(4.5,.6)+b.i*mixv(1.5,.3))return O}
 if(!b.fun||Math.hypot(b.fun.x-b.x,b.fun.z-b.z)<20){b.fun=spot(60,240);b.sc+=2}return b.fun}
const idx=v=>{let q=0,d=1e9;RL.forEach((k,i)=>{const e=Math.abs(k*CELL-v);if(e<d){d=e;q=i}});return q};
function pick(b,g){const i=idx(b.x),j=idx(b.z);let best=null,bs=1e9;[[1,0],[-1,0],[0,1],[0,-1]].forEach(d=>{const a=RL[i+d[0]],c=RL[j+d[1]];if(a==null||c==null||Math.abs(a)>AR+2||Math.abs(c)>AR+2)return;const x=a*CELL,z=c*CELL;let s=Math.abs(x-g.x)+Math.abs(z-g.z);if(g.flee){const q=Math.hypot(x-g.x,z-g.z);s=q>260?q:-q*1.2}s+=R()*30+(b.pv&&b.pv.x===x&&b.pv.z===z?90:0);if(s<bs){bs=s;best={x,z}}});b.pv={x:RL[i]*CELL,z:RL[j]*CELL};b.w=best||b.pv}
function updBots(dt){const fz=o.pw.freeze>0,moon=o.ev==="moon"&&o.evOn;
 o.bots.forEach(b=>{if(b.stun>0){b.stun-=dt;b.a+=dt*7;b.v*=Math.pow(.05,dt)}
  else if(fz)b.v=0;
  else{const g=goal(b)||{x:0,z:0},dg=Math.hypot(g.x-b.x,g.z-b.z);let t;
   const line=Math.abs(g.x-b.x)<13&&RS.has(Math.round(b.x/CELL))&&Math.abs(b.x-Math.round(b.x/CELL)*CELL)<12||Math.abs(g.z-b.z)<13&&RS.has(Math.round(b.z/CELL))&&Math.abs(b.z-Math.round(b.z/CELL)*CELL)<12;
   if(!g.flee&&(dg<26||line&&dg<170)){t=g;b.w=null}else{if(!b.w||Math.hypot(b.w.x-b.x,b.w.z-b.z)<15)pick(b,g);t={x:b.w.x+(b.i-1.5)*2.6,z:b.w.z+(b.i-1.5)*2.6}}
   const d=angd(Math.atan2(t.x-b.x,t.z-b.z),b.a);b.a+=Math.max(-3.4*dt,Math.min(3.4*dt,d));
   const far=Math.hypot(b.x-car.x,b.z-car.z),own=o.obj&&o.obj.own===b;let vt=(b.tb>o.t?13:0)+(own?mixv(21,28):b.sk+(far>220?7:0)-(b.sc>G.score+mixv(16,80)?mixv(7,2):0));if(Math.abs(d)>.7)vt*=.4;b.v+=(vt-b.v)*Math.min(1,dt*2.4);
   b.st+=dt;if(b.st>1.8){if(Math.hypot(b.x-b.lx,b.z-b.lz)<9&&!(dg<20)){const i=idx(b.x),j=idx(b.z);b.x=RL[i]*CELL+(b.i-1.5)*2.6;b.z=RL[j]*CELL+11;b.w=null;b.pv=null}b.st=0;b.lx=b.x;b.lz=b.z}
   if(far>430&&!own){const p=spot(190,300);if(p&&Math.hypot(p.x-car.x,p.z-car.z)<420){b.x=p.x;b.z=p.z;b.w=null;b.lx=b.x;b.lz=b.z;b.st=0}}}
  b.x+=Math.sin(b.a)*b.v*dt;b.z+=Math.cos(b.a)*b.v*dt;
  for(const q of builds){if(b.y>=q.h-.6||b.x<q.x0-2||b.x>q.x1+2||b.z<q.z0-2||b.z>q.z1+2)continue;const m=[b.x-q.x0+2,q.x1+2-b.x,b.z-q.z0+2,q.z1+2-b.z],k=m.indexOf(Math.min(...m));if(k===0)b.x=q.x0-2;else if(k===1)b.x=q.x1+2;else if(k===2)b.z=q.z0-2;else b.z=q.z1+2}
  for(const q of islands){const dx=b.x-q.x,dz=b.z-q.z,d=Math.hypot(dx,dz)||1,r=q.r+1.8;if(d<r){b.x=q.x+dx/d*r;b.z=q.z+dz/d*r}}
  if(moon&&b.y<=0&&!fz)b.vy=11+b.i;if(b.air){b.y+=(18+b.i*2-b.y)*Math.min(1,dt*3);b.vy=0}else if(b.y>0||b.vy>0){b.vy-=(moon?10:38)*dt;b.y+=b.vy*dt;if(b.y<=0){b.y=0;b.vy=0}}
  });
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const a=o.bots[i],b=o.bots[j],dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz)||1;if(d<5){const p=(5-d)/2;a.x+=dx/d*p;a.z+=dz/d*p;b.x-=dx/d*p;b.z-=dz/d*p}}}
function touch(){o.bots.forEach(b=>{const dx=car.x-b.x,dz=car.z-b.z,d=Math.hypot(dx,dz);if(d<6&&d>0&&Math.abs(b.y-o.y)<4){const nx=dx/d,nz=dz/d;if(o.pw.giant>0){b.stun=1.5;b.vy=14;b.y=.1;b.x-=nx*4;b.z-=nz*4;G.score+=3;toast("BOUM ! +3","#ffd24d");if(o.choc)o.choc(b);sfx("boom");if(!auth())net.send({t:"u",k:"bot",i:b.i})}else{b.x-=nx*(6-d);b.z-=nz*(6-d);car.vx+=nx*5;car.vz+=nz*5;if((b.bt||0)<o.t){b.bt=o.t+.7;if(o.choc)o.choc(b);sfx("stomp");shake=.25}}}})}
function followBots(dt){const k=Math.min(1,dt*9);o.bots.forEach(b=>{if(b.nx==null)return;if(Math.hypot(b.nx-b.x,b.nz-b.z)>60){b.x=b.nx;b.z=b.nz}b.x+=(b.nx-b.x)*k;b.z+=(b.nz-b.z)*k;b.y+=(b.ny-b.y)*k;b.a+=angd(b.na,b.a)*k})}
/* événements */
function updEv(dt){if(!auth())o.evT=Math.max(0,o.evT-dt);else{o.evT-=dt;if(!o.ev){if(o.evT<=0&&o.evs.length){o.ev=o.evs.shift();o.evOn=false;o.evT=o.ev==="quake"?6:o.deb?2:3;sfx("beep")}}
 else if(!o.evOn){if(Math.ceil(o.evT)!==o.bp){o.bp=Math.ceil(o.evT);sfx("beep")}if(o.evT<=0){o.evOn=true;o.evT=o.deb?5:10;sfx("explode");if(o.deb&&o.ev==="flip")say("TOUT EST À L’ENVERS !",1.5);if(o.ev==="quake")o.bots.forEach(b=>{b.air=R()<.7;if(!b.air){b.stun=2.6;b.sc=Math.max(0,b.sc-8);drop(b)}});shake=.8;if(o.ev==="tilt")o.rollT=(R()<.5?1:-1)*Math.PI/2;if(o.ev==="flip")o.rollT=Math.PI}}
 else if(o.evT<=0){o.ev=null;o.evOn=false;o.deb=false;o.evT=9;o.rollT=0;o.bots.forEach(b=>b.air=false);sfx("gem");toast("Ouf… retour à la normale","#7ff4ff")}}
 o.roll+=(o.rollT-o.roll)*Math.min(1,dt*4.5);if(Math.abs(o.rollT-o.roll)<.002)o.roll=o.rollT;
 const on=o.ev==="rain"&&o.evOn;if(on){o.rn=(o.rn||0)-dt;if(o.rn<=0){const r=rain.find(r=>r.t<0);if(r){o.rn=.42;r.t=0;r.hit=false;const L=rnd(.4,1.7);r.x=car.x+car.vx*L+rnd(-13,13);r.z=car.z+car.vz*L+rnd(-13,13);r.sp=rnd(-3,3);r.g.rotation.set(rnd(0,6),rnd(0,6),0)}}}
 rain.forEach(r=>{if(r.t<0)return;r.t+=dt;const y=r.t<1.25?90*(1-r.t/1.25):0;r.s.visible=r.t<1.25;r.s.position.set(r.x,.25,r.z);{const q=.4+r.t*.5;r.s.scale.set(q,1,q)};r.g.visible=true;r.g.position.set(r.x,y+1,r.z);if(y>0){r.g.rotation.x+=dt*r.sp}else{r.g.rotation.x=r.g.rotation.z=0;r.g.position.y=0;if(!r.hit){r.hit=true;const d=Math.hypot(car.x-r.x,car.z-r.z);if(d<150){sfx("boom");shake=Math.max(shake,.35)}if(d<7.5&&o.y<5&&o.pw.giant<=0)knock();if(auth())o.bots.forEach(b=>{if(Math.hypot(b.x-r.x,b.z-r.z)<7){b.stun=1.3;drop(b)}})}}
  if(r.t>2.1){r.t=-1;r.g.visible=false}})}
function drop(w){const O=o.obj;if(O&&O.k==="chest"&&O.own===w){O.own=null;O.t=Math.max(O.t,10);O.x=pos(w).x;O.z=pos(w).z;O.y=0;O.imm=1;emit("fall")}}
o.knock=()=>knock();
function knock(){o.stun=1;car.vx*=.2;car.vz*=.2;shake=.7;sfx("hit");say("AÏE !",.9);if(auth())drop("me");else net.send({t:"u",k:"drop"})}
/* boucle */
o.update=dt=>{o.t+=dt;if(G.zen)G.t=999;else{G.t=Math.max(.01,DUR-o.t);if(o.t>=DUR){end();return true}}
 if(o.stun>0){o.stun-=dt;car.a+=dt*8}for(const p in o.pw)if(o.pw[p]>0)o.pw[p]-=dt;if(o.toast&&(o.toast.a-=dt)<=0)o.toast=null;if(o.flash>0)o.flash-=dt*1.6;
 PG.update(dt);const ku=PN.keys.up&&!PN.consoleMode?1:0;if(ku&&!upWas&&!(window.MONDE&&MONDE.crs)&&o.stun<=0&&PG.fall<=0)setVeh(gi+1);upWas=ku;
 const moon=o.ev==="moon"&&o.evOn,gh=gH(car.x,car.z,o.y);if(fly()){o.y=G.alt||0;o.vy=0}else if(o.y>gh+.05||o.vy>0){o.vy-=(moon?10:window.MONDE&&MONDE.lune?12:38)*dt;o.y+=o.vy*dt;if(o.y<=gh&&o.vy<=0){o.y=gh;if(o.vy<-18){shake=.3;sfx("stomp")}o.vy=0}}else{o.y=gh;o.vy=0;if(moon)o.vy=13}
 /* hors de la ville : demi-tour automatique, annoncé (pas de mur invisible) */
 if(!(VITE&&(G.zen||G.veh>=4))&&Math.max(Math.abs(car.x),Math.abs(car.z))>(AR+3)*CELL){const d=angd(Math.atan2(-car.x,-car.z),car.a);if(Math.abs(d)>.25)car.a+=Math.sign(d)*Math.min(Math.abs(d),3.4*dt);if(!o.back){o.back=true;toast("Demi-tour ! Le chaos est en ville","#ffd24d")}}else if(Math.max(Math.abs(car.x),Math.abs(car.z))<(AR+2)*CELL)o.back=false;
 if(!G.zen)updEv(dt);if(G.zen);else if(auth()){updBots(dt);updObj(dt);if(G.mode==='host')sendHost(dt)}else followBots(dt);if(!G.zen)touch();if(o.obj&&o.obj.own==='me')G.score+=dt;
 boxes.forEach(b=>{if(!b.m.visible){b.t-=dt;if(b.t<=0)putBox(b);return}const d=Math.hypot(b.m.position.x-car.x,b.m.position.z-car.z);if(d>330)putBox(b);else if(d<(o.pw.magnet>0?16:7)&&o.y<8){b.m.visible=false;b.t=5;if(!o.item){const k=Object.keys(POW);o.item=k[R()*k.length|0];toast(POW[o.item][0]+" : appuie sur B",POW[o.item][1])}else{G.nitro=Math.min(100,G.nitro+40);toast("+ NITRO","#7ff4ff")}sfx("gem")}});
 if(o.obj){G.tx=o.obj.x;G.tz=o.obj.z}
 return false};
const rank=()=>[{n:"TOI",me:1,sc:G.score,col:"#00f0ff"},...(G.mode?[{n:"AMI",sc:G.otherSc||0,col:"#ff9a3d"}]:[]),...o.bots.map(b=>({n:b.n,sc:b.sc,col:b.col}))].sort((a,b)=>b.sc-a.sc);
function end(){G.over=true;document.body.classList.remove('chaos');if(G.mode)net.send({t:"d",s:Math.floor(G.score)});const r=rank(),p=r.findIndex(q=>q.me);if(!G.mode){if(p===0)LV=Math.min(4,LV+1);else if(p>=3)LV=Math.max(0,LV-1);try{localStorage.setItem('cc_lv',LV)}catch(e){}}const _x=0,me=Math.floor(G.score);const bank=MZ.gain(me),won=SN.gain(me);try{if(window.DC)throw 0;/* dans la console, le score part directement à PoP */const k="nbScore25";localStorage.setItem(k,String(Math.max(me,+localStorage.getItem(k)||0)))}catch(e){}PN.score=me;PN.over(p===0?"VICTOIRE !":p===1?"2e ! Si près…":(p+1)+"e place");
 const $=i=>document.getElementById(i);$("ovP").innerHTML=r.map((q,i)=>'<span style="color:'+q.col+';font-weight:900">'+(i+1)+". "+q.n+" · "+Math.floor(q.sc)+"</span>").join("<br>")+"<br><b>+"+me+" €</b> pour tes maisons (total "+bank+" €)";$("ovB").textContent=G.mode?"MENU":"REVANCHE";o.again=!G.mode;if(won)SN.reveal();
 let m=$("ovM");if(!m){m=document.createElement("button");m.id="ovM";m.style.marginLeft="8px";$("ovB").after(m)}m.textContent="MENU";m.style.display=G.mode?"none":"";m.onclick=()=>{o.again=false;$("ov").classList.add("hide");showMenu()};ARV.end()}
/* affichage 3D */
o.place=dt=>{const gi=o.pw.giant>0?2.5:1;o.scl+=(gi-o.scl)*Math.min(1,dt*7);[carG,heliG,planeG].forEach(g=>g.scale.setScalar(o.scl));carG.position.y=o.y;if(o.stun>0)carG.rotation.z=Math.sin(o.t*30)*.2;if(o.pw.turbo>0){nitroFx.visible=true;nitroFx.scale.set(1.6,1.4+R()*.6,1.6)}
 o.bots.forEach(b=>{b.g.position.set(b.x,b.y,b.z);b.g.rotation.y=b.a;b.g.visible=Math.hypot(b.x-car.x,b.z-car.z)<330;if(b.or){b.or.position.set(b.x,b.y,b.z);b.or.visible=!!b.pac&&b.g.visible}b.g.userData.ice.visible=o.pw.freeze>0});
 if(o.ov)[5,6].forEach(k=>o.ov[k].visible=false);
 if(otherG&&otherG.visible&&G.other&&G.other.k>=5){if(!o.ov){o.ov={};[[5,"heli.glb",13],[6,"plane.glb",15]].forEach(q=>{const w=new T.Group();scene.add(w);o.ov[q[0]]=w;getM(CITY+"veh/"+q[1],m=>w.add(fitTo(m,q[2],"z")))})}const w=o.ov[G.other.k];w.visible=true;w.position.set(otherG.position.x,G.other.y||0,otherG.position.z);w.rotation.y=otherG.rotation.y;otherG.visible=false}
 if(otherG&&otherG.visible&&G.other){otherG.position.y+=((G.other.y||0)-otherG.position.y)*Math.min(1,dt*10);otherG.scale.setScalar(G.other.g?2.5:1);if(!otherG.userData.dr){otherG.userData.dr=1;dress(otherG,"c_lamb",8.6)}}
 boxes.forEach((b,i)=>{b.m.rotation.y+=dt*2;b.m.position.y=4+Math.sin(o.t*3+i)*.6});
 const O=o.obj,mine=O&&O.own==="me";beam.visible=ring.visible=!!O&&!mine;if(O)beamM.color.set(O.k==="race"?"#5dff7a":O.k==="gems"?"#ff3fd0":"#ffd24d");
 chest.visible=!!O&&O.k==="chest";if(chest.visible){chest.position.set(O.x,(O.own?(O.y||0)+3.6*(mine?o.scl:1):Math.abs(Math.sin(o.t*4))*2),O.z);chest.rotation.y+=dt*2;chest.scale.setScalar(O.own?1:1.7);chest.visible=O.own||O.t>5||Math.sin(o.t*22)>0}
 PG.place(dt);
 const up=o.y*.9+(o.scl-1)*5,full=17+Math.min(6,car.v*.06)+(o.scl-1)*9+(fly()?7:0);
 /* la caméra se rapproche au lieu d'entrer dans un immeuble */
 let bk=full;for(let q=5;q<=full;q+=2){const x=car.x-Math.sin(camYaw)*q,z=car.z-Math.cos(camYaw)*q,y=8.5+up;if(builds.some(b=>b.h>y-1&&x>b.x0-1&&x<b.x1+1&&z>b.z0-1&&z<b.z1+1)){bk=Math.max(5,q-2);break}}
 o.bk=o.bk==null||bk<o.bk?bk:o.bk+(bk-o.bk)*Math.min(1,dt*4);const j=shake>0?(R()-.5)*shake*3:0;cam.position.set(car.x-Math.sin(camYaw)*o.bk+j,8.5+up+Math.abs(j)*.4+(full-o.bk)*.35,car.z-Math.cos(camYaw)*o.bk);cam.lookAt(car.x+Math.sin(camYaw)*12,3.5+o.y,car.z+Math.cos(camYaw)*12);cam.rotateZ(o.roll)};
/* affichage texte */
let V3=null;
o.hud=c=>{if(G.over)return;if(window.MONDE&&MONDE.texte(c))return;const F=fly(),Z=FS.on?FS.pos(F):{W:720,H:460,CX:3*120,rx:0,ry:0,hy:0,bx:0,by:0,ey:0,cy:0,mx:704-(F?168:104),my:F?262:322},CX=Z.CX;c.save();c.lineJoin="round";const tx=(t,x,y,s,col,al)=>{c.font="900 "+s+"px 'Trebuchet MS',system-ui";c.textAlign=al||"left";c.lineWidth=Math.max(4,s/5);c.strokeStyle="#12082a";const mw=al==="center"?Z.W-20:Z.W;c.strokeText(t,x,y,mw);c.fillStyle=col||"#fff";c.fillText(t,x,y,mw)};
 if(o.ev&&o.evOn){const col={tilt:"255,63,208",flip:"160,107,255",moon:"127,244,255",rain:"255,60,60",keys:"255,160,40",quake:"255,90,20",fog:"200,210,218",tron:"0,220,255"}[o.ev];[0,1].forEach(q=>{const g=q?c.createLinearGradient(0,0,Z.W,0):c.createLinearGradient(0,0,0,Z.H);g.addColorStop(0,"rgba("+col+",.5)");g.addColorStop(.12,"rgba("+col+",0)");g.addColorStop(.88,"rgba("+col+",0)");g.addColorStop(1,"rgba("+col+",.5)");c.fillStyle=g;c.fillRect(0,0,Z.W,Z.H)})}
 if(o.flash>0){c.fillStyle="rgba(255,225,90,"+o.flash*.35+")";c.fillRect(0,0,Z.W,Z.H)}
 V3=V3||cam.position.clone();o.bots.forEach(b=>{if(!b.g.visible)return;if(b.pac){V3.set(b.x,b.y+9,b.z).project(cam);if(V3.z<1&&Math.abs(V3.x)<.92){tx((b.pac.s?"🛡 ":"💰 ")+b.n,(V3.x+1)*CX,Math.max(Z.H*.2,Math.min(Z.H*.62,(1-V3.y)*Z.H/2)),21,"#ffd24d","center")}else{const g=angd(Math.atan2(b.x-car.x,b.z-car.z),camYaw)>0;tx(g?"◀ 💰":"💰 ▶",g?18+Z.rx:Z.W-18-Z.rx,Z.H*.5,26,"#ffd24d",g?"left":"right")}return}V3.set(b.x,b.y+7,b.z).project(cam);if(V3.z<1&&Math.abs(V3.x)<.95&&Math.abs(V3.y)<.8&&Math.hypot(b.x-car.x,b.z-car.z)<130)tx(b.n,(V3.x+1)*CX,(1-V3.y)*Z.H/2,15,b.col,"center")});
 const L=Math.ceil(G.t);if(!G.zen)tx((L/60|0)+":"+String(L%60).padStart(2,"0"),CX,34+Z.ry,30,L<=15?"#ff6a6a":"#fff","center");
 if(G.zen){tx(window.MONDE&&MONDE.crs?"COURSE DE L’ESPACE":"BALADE LIBRE",16+Z.rx,30+Z.ry,17,"#7dff6a");tx(Math.round((car.v||0)*3.6)+" km/h",16+Z.rx,56+Z.ry,21,"#fff")}else rank().forEach((q,i)=>tx((i+1)+". "+q.n+"  "+Math.floor(q.sc),16+Z.rx,28+Z.ry+i*(21),q.me?20:16,q.col));
 const O=G.zen?window.MONDE&&MONDE.ici?MONDE.cible():(Math.max(Math.abs(car.x),Math.abs(car.z))>(VITE?LIM+60:1000)?{x:0,z:0,k:"ville"}:null):o.obj;let head="",hc="#ffd24d";if(O&&O.k==="ville"){head=window.MONDE&&MONDE.ici?"LA BASE EST PAR LÀ":"LA VILLE EST PAR LÀ";hc="#7ff4ff"}else if(O){const s=Math.ceil(O.own?O.hold:O.t);if(O.k==="chest"){if(!O.own)head="COFFRE · disparaît dans "+s+" s";else if(O.own==="me"){head=o.y>9&&!(o.ev==="moon"&&o.evOn)?"Redescends ! En l’air, le coffre ne compte pas":"GARDE LE COFFRE · jackpot dans "+s+" s";hc="#7dff6a"}else{head=nm(O.own)+" a le coffre · vole-le ! "+s+" s";hc="#ff8a6a"}}else if(O.k==="race"){head="COURSE · "+s+" s";hc="#5dff7a"}else{head="PIÈCES · "+s+" s";hc="#ff8fe0"}}
 const hy=Z.hy+(O&&O.k==="ville"&&G.zen&&Z.hy>60&&Z.W<Z.H?56:0);if(head)tx(head,CX,62+hy,18,hc,"center");
 if(O&&O.own!=="me"){const a=angd(Math.atan2(O.x-car.x,O.z-car.z),camYaw),d=Math.hypot(O.x-car.x,O.z-car.z);c.save();c.translate(CX,96+hy);c.rotate(-a+o.roll);c.fillStyle=hc;c.strokeStyle="#12082a";c.lineWidth=5;c.beginPath();c.moveTo(0,-22);c.lineTo(17,14);c.lineTo(0,5);c.lineTo(-17,14);c.closePath();c.stroke();c.fill();c.restore();tx(Math.round(d)+" m",CX,134+hy,15,"#fff","center")}
 if(o.ev){const e=EV[o.ev];if(!o.evOn){const z=1+.08*Math.sin(o.t*18);c.save();c.translate(CX,232+Z.cy);c.scale(z,z);tx("⚠ "+e[0],0,0,FS.on&&FS.P?29:36,"#ff5a5a","center");c.restore();if(o.ev==="quake"){const s=o.y>4;tx(Math.ceil(o.evT)+"",CX,300+Z.cy,64,s?"#7dff6a":"#ffd24d","center");tx(s?"Bien ! Reste en l’air":"DÉPÊCHE-TOI ! "+(PN.consoleMode?"X":"VÉHICULE")+" jusqu’à l’hélico ou l’avion",CX,332+Z.cy,18,s?"#7dff6a":"#fff","center")}else tx("dans "+Math.ceil(o.evT)+"…",CX,266+Z.cy,24,"#fff","center")}else{tx(e[0]+" "+Math.ceil(o.evT)+" s",CX,412+Z.ey,20,"#fff","center");tx(e[1],CX,434+Z.ey,15,"#ffe9a0","center")}}
 else if((auth()?o.evs.length:o.more)&&o.evT<12)tx("Prochain délire dans "+Math.ceil(o.evT)+" s",CX,434+Z.ey,14,"#ffffffcc","center");
 if(o.toast)tx(o.toast.t,CX,300+Z.cy,20,o.toast.c,"center");
 /* nitro + pouvoir */
 c.save();c.translate(Z.bx,Z.by);
 c.fillStyle="rgba(10,5,30,.75)";c.fillRect(16,408,130,14);c.fillStyle=G.nitro>=30?"#00f0ff":"#5a6a80";c.fillRect(18,410,126*G.nitro/100,10);tx(window.MONDE&&MONDE.crs?"TURBO":fly()?VITE&&FS.on&&!FS.pc?(window.DC?"CROIX":"JOYSTICK")+" : MONTER · DESCENDRE":"A · MONTER   ▼ DESCENDRE":"A · NITRO",16,402,14,"#bfefff");const nv=GAR[(gi+1)%GAR.length];if(FS.on)FS.lab(fly()?window.MONDE&&MONDE.ici?"TURBO":"MONTER":"NITRO",fly()?window.MONDE&&MONDE.ici?"MISSILE":"BOMBE":"POUVOIR",nv[0]);else tx("X · "+nv[0],16,334,15,nv[1]?"#ffd24d":"#7ff4ff");if(fly()&&!(window.MONDE&&MONDE.crs))tx(Math.round(G.alt)+" m",196,420,16,"#fff");
 const act=Object.keys(o.pw).find(p=>o.pw[p]>0);const esp=fly()&&window.MONDE&&MONDE.ici;if(!esp){c.fillStyle="rgba(10,5,30,.8)";c.strokeStyle=o.item?POW[o.item][1]:"#5a5080";c.lineWidth=3;c.beginPath();c.rect(16,344,170,36);c.fill();c.stroke();tx(fly()?"B · BOMBE "+"●".repeat(PG.ammo)+"○".repeat(3-PG.ammo):act?POW[act][0]+" "+Math.ceil(o.pw[act]):o.item?"B · "+POW[o.item][0]:"B · boîte ?",26,368,15,fly()?"#ff8a4a":act?POW[act][1]:o.item?POW[o.item][1]:"#9a90c0")}c.restore();
 /* mini-carte */
 const M=F?168:104,mx=Z.mx,my=Z.my,S=esp?9500:F?420:640,mp=(x,z)=>{const dx=-(x-car.x)*Math.cos(camYaw)+(z-car.z)*Math.sin(camYaw),dz=(x-car.x)*Math.sin(camYaw)+(z-car.z)*Math.cos(camYaw),q=v=>Math.max(3,Math.min(M-3,(v/S+.5)*M));return[mx+q(dx),my+q(-dz)]},dot=(x,z,r,col)=>{const p=mp(x,z);c.fillStyle=col;c.beginPath();c.arc(p[0],p[1],r,0,6.3);c.fill()};
 c.fillStyle="rgba(10,5,30,.7)";c.fillRect(mx,my,M,M);if(esp)MONDE.PLA.forEach(q=>dot(20000+q.x,q.z,q.k==="iss"?2:Math.max(2.5,Math.min(9,q.r/60)),MONDE.teinte(q.k)));else boxes.forEach(b=>b.m.visible&&dot(b.m.position.x,b.m.position.z,2,"#a66bff"));if(!G.zen)o.bots.forEach(b=>dot(b.x,b.z,b.pac?6:3.5,b.pac?"#ffd24d":b.col));if(duo())dot(G.other.x,G.other.z,4.5,'#ff9a3d');if(O)dot(O.x,O.z,5.5,hc);if(F){const g=G.zen?null:PG.tgt,gc=g?['#ff3b3b','#ffa02a','#4dff6a'][g.lv]:'#8890a0';c.strokeStyle='#ffffff30';c.lineWidth=1;[28,56,80].forEach(q=>{c.beginPath();c.arc(mx+M/2,my+M/2,q,0,6.3);c.stroke()});if(!G.zen)o.bots.forEach(b=>{const p=mp(b.x,b.z);c.strokeStyle=g&&g.n===b.n?gc:'#ffffff70';c.lineWidth=g&&g.n===b.n?3:1.5;c.beginPath();c.arc(p[0],p[1],8,0,6.3);c.moveTo(p[0]-12,p[1]);c.lineTo(p[0]-4,p[1]);c.moveTo(p[0]+4,p[1]);c.lineTo(p[0]+12,p[1]);c.stroke()});c.strokeStyle=gc;c.lineWidth=4;c.strokeRect(mx,my,M,M);if(g){tx('CIBLE '+g.n+' · '+Math.round(g.d)+' m',mx+M,Z.low?my+M+20:my-10,16,gc,'right');if(g.lv===2)tx('LÂCHE !',CX,346+Z.cy,34,'#4dff6a','center')}}c.fillStyle="#fff";c.beginPath();c.moveTo(mx+M/2,my+M/2-7);c.lineTo(mx+M/2+5,my+M/2+5);c.lineTo(mx+M/2-5,my+M/2+5);c.fill();
 if(G.msgT>0&&G.msg&&!(o.ev&&!o.evOn)){c.globalAlpha=Math.min(1,G.msgT*2);tx(G.msg,CX,196+Z.cy,32,"#ffe14a","center");c.globalAlpha=1}
 c.restore()};
o.level=v=>{if(v!=null)LV=v;return LV};
return o})();
