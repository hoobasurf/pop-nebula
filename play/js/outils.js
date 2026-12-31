"use strict";
/* CITY RUSH — ville de nuit à conduire : livraisons, orbes, trafic. Tout est dessiné en code (aucune image). */
const T=window.THREE,mobile=/iPhone|iPad|Android/i.test(navigator.userAgent);
const CELL=80,ROAD=22,NR0=15,NR=window.VITE?26:15,LIM=NR*CELL+ROAD/2+4; /* routes aux multiples de 80 entre -320 et 320 */
const hs=i=>{const x=Math.sin(i*12.9898+4.1)*43758.5453;return x-Math.floor(x)};
let ren,scene,cam,cvs3,okInit=false,wrapEl;
const GTA=new URLSearchParams(location.search).get("style")!=="toon",TEXI={};let TEXOK=!GTA;
if(GTA){["asphalt","concrete","wall","windows","grass","roof"].forEach(n=>{const im=new Image();im.onload=()=>{TEXI[n]=im;if(Object.keys(TEXI).length===6)TEXOK=true};im.src="../games/common/city/urb/Textures/"+n+".png"})}
function bigT(n,k){const c=document.createElement("canvas");c.width=c.height=64*(k||2);const x=c.getContext("2d");x.imageSmoothingEnabled=false;x.drawImage(TEXI[n],0,0,c.width,c.height);return c}
function mkFacade(){const c=document.createElement("canvas");c.width=128;c.height=256;const x=c.getContext("2d");x.imageSmoothingEnabled=false;x.drawImage(TEXI.wall,0,0,128,128);x.drawImage(TEXI.wall,0,128,128,128);
 for(let r=0;r<6;r++)for(let q=0;q<3;q++){x.drawImage(TEXI.windows,36,2,24,28,10+q*40,10+r*41,22,28)}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.NearestFilter;return t}
const BL=[],PR=[],peds=[],parked=[];let pedP=null;let VEH=[{n:"CAR",top:40,acc:26,turn:2.5,col:"#00f0ff"},{n:"TAXI",top:37,acc:24,turn:2.5,col:"#ffd21a"},{n:"SCOOTER",top:26,acc:24,turn:2.6,col:"#7cff6a"},{n:"ON FOOT",top:16,acc:90,turn:2.6,col:"#ffd9b0"},{n:"BOAT",top:46,acc:26,turn:.95,col:"#6ad0ff"},{n:"HELICOPTER",top:34,acc:28,turn:1.5,col:"#ffffff"},{n:"PLANE",top:105,acc:30,turn:.8,col:"#ffffff"}],scG,taxiSign,otherG=null,car,carG,wheels=[],glow,nitroFx,builds=[],orbs=[],traffic=[],beam,ring,beamM,camYaw=0,shake=0;
const COLS=["#00f0ff","#ff3fd0","#ffe14a","#7dff6a","#a06bff","#ff7a3a"];
const G={t:90,score:0,deliv:0,phase:0,tx:0,tz:0,nitro:60,boostT:0,driftT:0,msg:"",msgT:0,crash:0,over:false,combo:0,comboT:0,lv:1};
/* ---- modèles Kenney (CC0) chargés en arrière-plan ---- */
const VITE=!!window.VITE,CITY=VITE?"../games/common/cityx/":"../games/common/city/",MC={};let FLIP=0;
function getM(url,cb){if(MC[url]){if(MC[url].o)cb(MC[url].o);else MC[url].q.push(cb);return}MC[url]={o:null,q:[cb]};try{new T.GLTFLoader().load(url,gl=>{MC[url].o=gl.scene;gl.scene.traverse(n=>{if(n.material){const ms=Array.isArray(n.material)?n.material:[n.material];ms.forEach(m=>{if(m.metalness!==undefined)m.metalness=0;if(m.map&&m.map.image&&!m.map.image.__cap){const im=m.map.image,W=im.width||0,H=im.height||0,CAPT=mobile?256:512,mx=Math.max(W,H);if(mx>CAPT&&W>0){try{const f=CAPT/mx,cv=document.createElement("canvas");cv.width=Math.max(1,Math.round(W*f));cv.height=Math.max(1,Math.round(H*f));cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);cv.__cap=1;m.map.image=cv;m.map.needsUpdate=true;if(im.close)im.close()}catch(e){}}}const NC={leafsGreen:"#4caf50",leafsDark:"#2f8a45",leafsFall:"#e3873a",woodBark:"#8a5a3a",woodBarkDark:"#6b4630",woodBirch:"#ece5d4",grass:"#5ab552",dirt:"#9a7650",colorRed:"#e0454f",colorYellow:"#ffc94a",colorPurple:"#9a7cf0"};if(NC[m.name]&&m.color)m.color.set(NC[m.name]);if(m.map&&/Leaves|Leaf|Grass|Flowers/.test(m.name)){m.alphaTest=.45;m.transparent=false;m.side=T.DoubleSide;m.needsUpdate=true}if(m.roughness!==undefined)m.roughness=1})}});MC[url].q.forEach(f=>{try{f(gl.scene)}catch(e){console.error("CB "+e.message)}});MC[url].q=[]},undefined,()=>{})}catch(e){}}
function bbox(o){o.updateMatrixWorld(true);const mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];o.traverse(m=>{if(!m.geometry||!m.geometry.attributes||!m.geometry.attributes.position)return;const e=m.matrixWorld.elements,p=m.geometry.attributes.position,n=p.count;for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const X=e[0]*x+e[4]*y+e[8]*z+e[12],Y=e[1]*x+e[5]*y+e[9]*z+e[13],Z=e[2]*x+e[6]*y+e[10]*z+e[14];if(X<mn[0])mn[0]=X;if(X>mx[0])mx[0]=X;if(Y<mn[1])mn[1]=Y;if(Y>mx[1])mx[1]=Y;if(Z<mn[2])mn[2]=Z;if(Z>mx[2])mx[2]=Z}});return{mn,mx}}
function fitTo(o,size,axis){const c=o.clone(true),b=bbox(c),sx=b.mx[0]-b.mn[0],sy=b.mx[1]-b.mn[1],sz=b.mx[2]-b.mn[2];const k=size/(axis==="z"?sz:axis==="y"?sy:Math.max(sx,sz));const w=new T.Group();c.position.set(-(b.mn[0]+b.mx[0])/2,-b.mn[1],-(b.mn[2]+b.mx[2])/2);w.add(c);w.scale.set(k,k,k);const o2=new T.Group();o2.add(w);o2.userData.h=sy*k;return o2}
function dress(g,name,len,keep){/* jamais de voiture en cubes à l'écran : cachée tant que le vrai modèle n'est pas là (sauf s'il n'arrive jamais) */
 const K=g.children.filter(ch=>!keep||keep.indexOf(ch)<0);if(typeof VITE!=="undefined"&&VITE){K.forEach(ch=>ch.visible=false);setTimeout(()=>{if(!g.userData.model)K.forEach(ch=>ch.visible=true)},45000)}
 getM(name.indexOf("/")>0?CITY+name:CITY+"cars/"+name+".glb",o=>{const m=fitTo(o,len,"z");if(FLIP)m.rotation.y=Math.PI;K.forEach(ch=>ch.visible=false);g.add(m);g.userData.model=m})}
const CBUF={};function loadChar(idx,cb){const url=CITY+"hum/c"+(idx%6)+".glb";(CBUF[url]=CBUF[url]||fetch(url).then(r=>r.arrayBuffer())).then(buf=>{try{new T.GLTFLoader().parse(buf.slice(0),CITY+"hum/",gl=>{gl.scene.traverse(n=>{if(n.name&&/Staff|Sword|Dagger|Bow|Axe|Shield/.test(n.name))n.visible=false});cb(gl)},()=>{})}catch(e){}}).catch(()=>{})}
function fitChar(o){const b=bbox(o),k=3.7/Math.max(.1,b.mx[1]-b.mn[1]);const w=new T.Group();o.position.set(-(b.mn[0]+b.mx[0])/2,-b.mn[1],-(b.mn[2]+b.mx[2])/2);w.add(o);w.scale.set(k,k,k);const o2=new T.Group();o2.add(w);return o2}
function setupAnim(p,gl){try{p.mix=new T.AnimationMixer(gl.scene);p.acts={};gl.animations.forEach(c=>{const ac=p.mix.clipAction(c);p.acts[c.name]=ac;const sn=c.name.split("|").pop().toLowerCase();if(c.name.indexOf("|")>=0){p.acts[sn]=ac;if(sn==="run")p.acts.sprint=ac}});p.cur=null;playA(p,"walk")}catch(e){}}
function playA(p,n){if(!p.acts||p.cur===n||!p.acts[n])return;if(p.cur&&p.acts[p.cur])p.acts[p.cur].fadeOut(.2);p.acts[n].reset().fadeIn(.2).play();p.cur=n}
function addParked(kind,name,x,z,a){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=a;scene.add(g);const p={kind,name,x,z,a,g};if(kind==="sc"){const c=scG.clone(true);c.visible=true;c.position.set(0,0,0);c.rotation.set(0,0,0);g.add(c)}else getM(name.indexOf("/")>0?CITY+name:CITY+"cars/"+name+".glb",o=>{g.add(fitTo(o,/truck/.test(name)?10.6:8.6,"z"))});parked.push(p);return p}
function placePed(p){const o=p.side*(ROAD/2+2);if(p.axis===0){p.x=p.r*CELL+o;p.z=p.s}else{p.x=p.s;p.z=p.r*CELL+o}p.g.position.set(p.x,p.hop>0?Math.sin(p.hop*6)*1.5:0,p.z);p.g.rotation.y=p.axis===0?(p.dir>0?0:Math.PI):(p.dir>0?Math.PI/2:-Math.PI/2)}
function exitVeh(){if(car.v>22){say("Slow down to get out!");return}const kind=G.veh===2?"sc":G.veh===1?"taxi":"car";addParked(kind,G.veh===1?"taxi":(G.carName||"sedan-sports"),car.x,car.z,car.a);G.veh=3;car.x+=Math.cos(car.a)*7;car.z-=Math.sin(car.a)*7;car.vx=car.vz=0;car.v=0;G.z=0;G.vy=0;say("On foot! Press B next to a vehicle to get in",2.2);try{PNM.sfx("coin")}catch(e){}}
const IE={x0:LIM+260,x1:LIM+560,z0:-150,z1:150},BNZ=LIM+220,IN={x0:-110,x1:110,z0:-(BNZ+220),z1:-BNZ},IS={x0:-150,x1:150,z0:LIM+260,z1:LIM+520},IW={x0:-(LIM+860),x1:-(LIM+260),z0:-300,z1:300};
function onLand(x,z){if(Math.abs(x)<=LIM&&Math.abs(z)<=LIM)return true;if(x>LIM-2&&x<LIM+262&&Math.abs(z)<11)return true;if(x>=IE.x0&&x<=IE.x1&&z>=IE.z0&&z<=IE.z1)return true;if(z<-LIM+2&&z>-BNZ-2&&Math.abs(x)<11)return true;if(x>=IN.x0&&x<=IN.x1&&z>=IN.z0&&z<=IN.z1)return true;if(z>LIM-2&&z<LIM+262&&Math.abs(x)<11)return true;if(x<-LIM+2&&x>-LIM-262&&Math.abs(z)<11)return true;if(x>=IW.x0&&x<=IW.x1&&z>=IW.z0&&z<=IW.z1)return true;if(x>=IS.x0&&x<=IS.x1&&z>=IS.z0&&z<=IS.z1)return true;return false}
let boatG,heliG,planeG;let rivals=[],air=[],clouds=[],skyDome=null,skyT=0;
let E=null;
function engInit(){if(E||!PNM.ctx)return;const c=PNM.ctx,out=c.createGain();out.gain.value=0;out.connect(PNM.master);
 const N=26,re=new Float32Array(N),im=new Float32Array(N);for(let n=1;n<N;n++)im[n]=(1/Math.pow(n,1.1))*(n%2?1:.75);const pw=c.createPeriodicWave(re,im);
 const sh=c.createWaveShaper(),cv=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;cv[i]=Math.tanh(x*2.4)}sh.curve=cv;
 const lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.value=700;lp.Q.value=2.2;sh.connect(lp);lp.connect(out);
 const mk=(det,gv)=>{const o=c.createOscillator();o.setPeriodicWave(pw);o.frequency.value=40;o.detune.value=det;const g=c.createGain();g.gain.value=gv;o.connect(g);g.connect(sh);o.start();return o};
 const o1=mk(0,.55),o2=mk(9,.45);
 const nb=c.createBufferSource();nb.buffer=PNM.nb;nb.loop=true;const ng=c.createGain();ng.gain.value=0;const nf=c.createBiquadFilter();nf.type="bandpass";nf.frequency.value=800;nf.Q.value=.7;nb.connect(nf);nf.connect(ng);ng.connect(out);nb.start();
 const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=14;lg.gain.value=0;lfo.connect(lg);lg.connect(ng.gain);lfo.start();
 E={c,out,o1,o2,lp,ng,nf,lfo,lg,rpm:1000,gear:0}}
const GM=[0,17,31,47,66,100];
function engUpdate(){if(!E||!car)return;const t=E.c.currentTime,v=car.v||0,k=PN.keys,V=G.veh,gas=k.up?1:0;let vol=0,f=40,cut=500,nz=0,nfq=800,lf=14,lgn=0;
 if(V<2){let g=1;while(g<5&&v>GM[g])g++;const lo=GM[g-1],hi=GM[g],fr=Math.max(0,Math.min(1,(v-lo)/(hi-lo)));const rpm=950+fr*3900+gas*350+(g===1?fr*700:0);E.rpm+=(rpm-E.rpm)*.35;
  f=E.rpm/60*2.2;vol=.17+.1*gas+.05*Math.min(1,v/60);cut=450+E.rpm*.55+gas*350;nz=.012+Math.min(.04,v/1800);nfq=600+v*14}
 else if(V===2){vol=.06+Math.min(.07,v/400);f=70+v*3.2;cut=900+v*20;nz=.015}
 else if(V===3){vol=0}
 else if(V===4){const r=Math.min(1,v/46);vol=.13+.1*gas;f=30+r*45;cut=380+r*700;nz=.07+r*.12;nfq=400+r*500}
 else if(V===5){vol=.15;f=44+(G.alt>1?8:0);cut=420;nz=.18;nfq=260;lgn=.14;lf=13+Math.min(4,v/12)}
 else{const r=Math.min(1,v/105);vol=.15+.08*r;f=50+r*110;cut=650+r*1700;nz=.05+r*.12;nfq=900+r*1500}
 if(G.over||G.menu||!PN.running)vol=0;
 E.out.gain.setTargetAtTime(vol*.8,t,.06);E.o1.frequency.setTargetAtTime(f,t,.04);E.o2.frequency.setTargetAtTime(f,t,.04);E.lp.frequency.setTargetAtTime(cut,t,.06);E.ng.gain.setTargetAtTime(nz,t,.1);E.nf.frequency.setTargetAtTime(nfq,t,.1);E.lfo.frequency.setTargetAtTime(lf,t,.1);E.lg.gain.setTargetAtTime(lgn,t,.1)}
const SEQ=[[0,"c_coupe"],[0,"c_fenyr"],[0,"c_italia"],[1,"taxi"],[0,"c_kamaro"],[2],[0,"c_lamb"],[4],[0,"c_jeep"],[5],[0,"c_police"],[0,"c_rally"],[6],[0,"c_van"],[0,"c_ghini"],[3]];let seqI=0;
function cycleVeh(){const land=onLand(car.x,car.z),al=G.veh===3?(G.z||0):(G.alt||0);G.chute=false;G.ride=null;G.lift=null;
 for(let n=0;n<SEQ.length;n++){seqI=(seqI+1)%SEQ.length;const q=SEQ[seqI],ve=q[0];if(ve===4&&land)continue;if(ve<4&&!land)continue;if(ve<4&&al>1.5)continue;
  G.veh=ve;if(q[1])setCarModel(q[1]);if(ve===3||ve===4){car.vx=car.vz=0;car.v=0}car.steer=0;G.z=0;G.vy=0;
  if(ve>=5&&G.veh===3){G.z=0;G.vy=0}if(ve===6){G.alt=Math.max(al,45);G.altT=G.alt;car.v=70;car.vx=Math.sin(car.a)*70;car.vz=Math.cos(car.a)*70}else if(ve===5){G.altT=G.alt=al}else{G.alt=0;G.altT=0;try{collideB()}catch(e){}}
  say(VEH[G.veh].n,1.2);return}}
function nearParked(){let bi=-1,bd=15;parked.forEach((p,i)=>{const d=Math.hypot(p.x-car.x,p.z-car.z);if(d<bd){bd=d;bi=i}});return bi}
function enterVeh(){const i=nearParked();if(i<0){say("Go near a vehicle, then press B",1.6);return}const p=parked.splice(i,1)[0];scene.remove(p.g);G.veh=p.kind==="sc"?2:p.kind==="taxi"?1:0;if(G.veh!==2)setCarModel(p.name);car.x=p.x;car.z=p.z;car.a=p.a;car.vx=car.vz=0;car.v=0;car.steer=0;G.z=0;G.vy=0;say(VEH[G.veh].n,1.4);}
function mkWinTex(){const c=document.createElement("canvas");c.width=64;c.height=128;const x=c.getContext("2d");x.fillStyle="#0c0a1c";x.fillRect(0,0,64,128);
 for(let j=0;j<16;j++)for(let i=0;i<8;i++){const r=hs(i*7+j*13);if(r>.45){x.fillStyle=r>.9?"#7ff4ff":r>.75?"#ff9ee8":"#ffe9a8";x.globalAlpha=.55+r*.4;x.fillRect(i*8+1,j*8+2,5,4)}}
 x.globalAlpha=1;const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.NearestFilter;return t}
const RING=320,islands=[];
const RL=(()=>{const f=new Set([-NR0,NR0,0,2,3,-3]),a=[];let last=-NR0-1;for(let k=-NR0;k<=NR0;k++){if(f.has(k)||hs(k*3.7+1)>.36||k-last>=3){a.push(k);last=k}}/* la grande ville : le centre ne change pas, on ajoute des quartiers autour */for(let k=NR0+1,l=NR0;k<=NR;k++)if(k===NR||hs(k*3.7+1)>.30||k-l>=2){a.push(k);l=k}for(let k=-NR0-1,l=-NR0;k>=-NR;k--)if(k===-NR||hs(k*3.7+1)>.30||l-k>=2){a.unshift(k);l=k}return a})(),RS=new Set(RL),
CBL=(()=>{const a=[-NR];for(const k of RL){if(k-a[a.length-1]>=3&&NR-k>=2)a.push(k)}a.push(NR);return a})(),
RP=h=>RL[Math.min(RL.length-1,Math.floor(h*RL.length))],
nearLines=(c,r)=>RL.filter(k=>Math.abs(k*CELL-c)<r),nearLine=(c,r,h)=>{const l=nearLines(c,r);return l.length?l[Math.min(l.length-1,Math.floor(h*l.length))]:RP(h)};
const segOf=i=>{let lo=-NR,hi=NR;for(const k of RL)if(k<=i)lo=k;for(let q=RL.length-1;q>=0;q--)if(RL[q]>i)hi=RL[q];return[lo,hi]};
function blk(i,j){const a=segOf(i),b=segOf(j);if(a[1]-a[0]===1&&b[1]-b[0]===1)return null;const h=hs(a[0]*13+b[0]*29+7);return{t:window.VITE?h<.17?1:h<.30?2:0:h<.42?1:h<.64?2:0,x0:a[0],x1:a[1],z0:b[0],z1:b[1]}}
/* distance au centre, qui décide du quartier : gratte-ciel, immeubles ou maisons. Au-delà du 10e rang, chaque quartier a son style. */
const usine=(i,j)=>i>=7&&j>=7&&(!window.VITE||(i<12&&j<12));
function rang(i,j){const d=Math.max(Math.abs(i+.5),Math.abs(j+.5));if(!window.VITE||d<10.4)return d;const h=hs(Math.floor(i/5)*17+Math.floor(j/5)*41+3);return h<.30?2.2:h<.72?5:8}
function rbAt(a,b){return false;return !(a===0&&b===0)&&Math.abs(a)<NR&&Math.abs(b)<NR&&RS.has(a)&&RS.has(b)&&((((a*7+b*13)%4)+4)%4===0)}
function parkAt(i,j){const cx=i*CELL+CELL/2,cz=j*CELL+CELL/2,d=Math.hypot(cx,cz);return false}
function mkChunkTex(i0,i1,j0,j1){const X0=i0*CELL,X1=i1*CELL,Z0=j0*CELL,Z1=j1*CELL,W=X1-X0,H=Z1-Z0,pu=mobile?1.5:2.4,cw=Math.ceil(W*pu),chh=Math.ceil(H*pu),c=document.createElement("canvas");c.width=cw;c.height=chh;const x=c.getContext("2d");
 const pt=n=>x.createPattern(bigT(n,2),"repeat");const CB=GTA?pt("concrete"):"#46426a",CS=GTA?pt("concrete"):"#8d89ad",CG=GTA?pt("grass"):"#5fae5a",CR=GTA?pt("asphalt"):"#2c2944";
 x.setTransform(cw/W,0,0,chh/H,-X0*cw/W,-Z0*chh/H);x.fillStyle=CB;x.fillRect(X0,Z0,W,H);
 x.fillStyle=CS;for(const k of RL){const p=k*CELL,w=ROAD+8;x.fillRect(p-w/2,Z0,w,H);x.fillRect(X0,p-w/2,W,w)}
 for(let i=i0;i<i1;i++)for(let j=j0;j<j1;j++){const B=blk(i,j);if(B&&B.t>0){if(i!==B.x0||j!==B.z0)continue;const bx=B.x0*CELL+ROAD/2+4,bz=B.z0*CELL+ROAD/2+4,bw=(B.x1-B.x0)*CELL-ROAD-8,bh=(B.z1-B.z0)*CELL-ROAD-8,mx=bx+bw/2,mz=bz+bh/2;
  if(B.t===1){x.fillStyle=CG;x.fillRect(bx,bz,bw,bh);x.fillStyle=CS;x.fillRect(bx,mz-3,bw,6);x.fillRect(mx-3,bz,6,bh);
   {const G2=9,D=3.2;x.fillStyle="#5b4a30";[[bx,bz,bw,D,0],[bx,bz+bh-D,bw,D,0],[bx,bz,D,bh,1],[bx+bw-D,bz,D,bh,1]].forEach(q=>{const L=q[4]?bh:bw,m=q[4]?mz-bz:mx-bx,a=[[0,m-G2],[m+G2,L]];a.forEach(r=>{if(r[1]>r[0]){if(q[4])x.fillRect(q[0],q[1]+r[0],q[2],r[1]-r[0]);else x.fillRect(q[0]+r[0],q[1],r[1]-r[0],q[3])}})});
   x.fillStyle="#4f9fd0";[[bx,bz+D*.3,bw,D*.4,0],[bx,bz+bh-D*.7,bw,D*.4,0],[bx+D*.3,bz,D*.4,bh,1],[bx+bw-D*.7,bz,D*.4,bh,1]].forEach(q=>{const L=q[4]?bh:bw,m=q[4]?mz-bz:mx-bx,a=[[0,m-G2],[m+G2,L]];a.forEach(r=>{if(r[1]>r[0]){if(q[4])x.fillRect(q[0],q[1]+r[0],q[2],r[1]-r[0]);else x.fillRect(q[0]+r[0],q[1],r[1]-r[0],q[3])}})})}x.fillStyle="#d8c58a";x.beginPath();x.ellipse(mx,mz,bw*.2+3,bh*.2+3,0,0,6.2832);x.fill();x.fillStyle="#4aa3df";x.beginPath();x.ellipse(mx,mz,bw*.2,bh*.2,0,0,6.2832);x.fill();x.fillStyle="#8fd0f2";x.beginPath();x.ellipse(mx-bw*.04,mz-bh*.04,bw*.09,bh*.07,0,0,6.2832);x.fill()}
  else{x.fillStyle=CS;x.fillRect(bx,bz,bw,bh);x.strokeStyle="rgba(0,0,0,.14)";x.lineWidth=.8;for(let g=0;g<=bw;g+=12){x.beginPath();x.moveTo(bx+g,bz);x.lineTo(bx+g,bz+bh);x.stroke()}for(let g=0;g<=bh;g+=12){x.beginPath();x.moveTo(bx,bz+g);x.lineTo(bx+bw,bz+g);x.stroke()}const R=Math.min(bw,bh)*.14;x.fillStyle="#b8b09a";x.beginPath();x.arc(mx,mz,R+3,0,6.2832);x.fill();x.fillStyle="#7fc4e8";x.beginPath();x.arc(mx,mz,R,0,6.2832);x.fill();x.fillStyle="#cdeafa";x.beginPath();x.arc(mx,mz,R*.35,0,6.2832);x.fill()}
  continue}
 if(parkAt(i,j)){x.fillStyle=CG;x.fillRect(i*CELL+ROAD/2+4,j*CELL+ROAD/2+4,CELL-ROAD-8,CELL-ROAD-8)}}
 x.fillStyle=CG;for(let i=i0;i<i1;i++)for(let j=j0;j<j1;j++){const B=blk(i,j),di=rang(i,j),ind=usine(i,j);if(B&&B.t>0)continue;if(!ind&&(di>6.4||(B&&B.t===0)))x.fillRect(i*CELL+ROAD/2+4,j*CELL+ROAD/2+4,CELL-ROAD-8,CELL-ROAD-8)}
 x.fillStyle=CR;for(const k of RL){const p=k*CELL;x.fillRect(p-ROAD/2,Z0,ROAD,H);x.fillRect(X0,p-ROAD/2,W,ROAD)}
 x.strokeStyle="#ffd24d";x.lineWidth=1.6;x.setLineDash([8,10]);for(const k of RL){const p=k*CELL;x.beginPath();x.moveTo(p,Z0);x.lineTo(p,Z1);x.stroke();x.beginPath();x.moveTo(X0,p);x.lineTo(X1,p);x.stroke()}
 x.setLineDash([]);x.strokeStyle="#00f0ff";x.lineWidth=1.6;x.globalAlpha=.55;for(const k of RL){const p=k*CELL;for(const d of[-1,1]){x.beginPath();x.moveTo(p+d*ROAD/2,Z0);x.lineTo(p+d*ROAD/2,Z1);x.stroke();x.beginPath();x.moveTo(X0,p+d*ROAD/2);x.lineTo(X1,p+d*ROAD/2);x.stroke()}}
 x.globalAlpha=1;x.fillStyle=CS;for(let a=i0;a<=i1;a++)for(let b=j0;b<=j1;b++)if(rbAt(a,b)){x.beginPath();x.arc(a*CELL,b*CELL,10,0,6.2832);x.fill();x.fillStyle=CG;x.beginPath();x.arc(a*CELL,b*CELL,8,0,6.2832);x.fill();x.fillStyle=CS}
 const t=new T.CanvasTexture(c);t.anisotropy=4;return t}
function box(w,h,d,col,emi){return new T.Mesh(new T.BoxGeometry(w,h,d),emi?new T.MeshBasicMaterial({color:col}):new T.MeshLambertMaterial({color:col}))}
function mkCar(col,body){const g=new T.Group();
 const b=box(4.2,1.4,8.6,col);b.position.y=1.5;g.add(b);const cab=box(3.6,1.3,4,"#10142a");cab.position.set(0,2.8,-.6);g.add(cab);
 const sp=box(4.4,.3,.8,body||"#ff3fd0");sp.position.set(0,2.6,-4);g.add(sp);
 [[-1.4,1],[1.4,1]].forEach(p=>{const h=box(.9,.5,.2,"#fff8c0",1);h.position.set(p[0],1.6,4.35);g.add(h);const t=box(.9,.4,.2,"#ff2a4a",1);t.position.set(p[0],1.6,-4.35);g.add(t)});
 const ws=[];[[-2.2,2.6],[2.2,2.6],[-2.2,-2.6],[2.2,-2.6]].forEach(p=>{const w=new T.Mesh(new T.CylinderGeometry(.9,.9,.7,12),new T.MeshLambertMaterial({color:"#0a0a12"}));w.rotation.z=Math.PI/2;w.position.set(p[0],.9,p[1]);g.add(w);ws.push(w)});
 g.userData.wheels=ws;return g}
