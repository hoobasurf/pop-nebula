/* MANOIR — rendu 3D : ciel en 3 couches de profondeur, îles flottantes, ballon avec pilote. Le plan z=0 = coordonnées du jeu (y vers le bas). */
(function(){const T=window.THREE;if(!T||!T.GLTFLoader||T.GLTFLoader.prototype.__q)return;const L0=T.GLTFLoader.prototype.load;let busy=0;const q=[];
function next(){while(busy<2&&q.length){const j=q.shift();busy++;let done=0;const fin=()=>{if(!done){done=1;busy--;next()}};
 try{L0.call(j.s,j.u,g=>{try{j.a&&j.a(g)}finally{fin()}},j.p,e=>{try{j.e&&j.e(e)}finally{fin()}})}catch(x){fin()}}}
T.GLTFLoader.prototype.load=function(u,a,p,e){q.push({s:this,u:u,a:a,p:p,e:e});next()};T.GLTFLoader.prototype.__q=1})();

(function(){
"use strict";
const T=window.THREE;if(!T){window.G3={ready:()=>false,frame:()=>false,rebuild(){}};return}
const N=window.G3={};
const MOB=/iPhone|iPad|Android/i.test(navigator.userAgent);
const FOV=40;const W=180,H=115;
let ren,scene,cam3,hemi,sun,cvs,canvas2d,wrap,okInit=false,pilotReady=false,pilot=null,lastT=0,tnow=0,builtLV=-2;
let hero=null,heroG,stat,dyn,layers=[],sparks=[],clouds=[],birds=[],tgM=[],gateM=[],platM=[],starM=[],appleM=[],apPool=[];
const hs=i=>{const x=Math.sin(i*12.9898+4.1)*43758.5453;return x-Math.floor(x)};
const lamb=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:c},o||{}));
const bas=(c,o)=>new T.MeshBasicMaterial(Object.assign({color:c},o||{}));
const BOW=1;
const TH=[
 {sky0:"#4aa8ff",sky1:"#d8f0ff",cloud:"255,255,255",far:"#9fc8f0",grass:"#5fd06a",rock:"#8a6a50",fog:"#bfe0ff",hemi:"#ffffff",ground:"#2f8a50"},
 {sky0:"#3a5a96",sky1:"#c9b8e8",cloud:"240,235,255",far:"#8a82c0",grass:"#7ac078",rock:"#6a5a68",fog:"#a7a0d0",hemi:"#e8e0ff",ground:"#3a6a60"},
 {sky0:"#2a1a4a",sky1:"#ff9a5a",cloud:"255,190,150",far:"#6a4a7a",grass:"#6aa860",rock:"#5a4658",fog:"#c07a6a",hemi:"#ffd0b0",ground:"#4a5a48"}];
const MD="m/",cache={};let assetsReady=false;
const NAMES_M=["cabinet_medium","cabinet_medium_decorated","cabinet_small","shelf_A_big","table_medium","armchair","couch","bed_single_A","pictureframe_large_A","pictureframe_medium","lamp_standing","rug_rectangle_A","p-chest","p-barrel","p-crate"];
function measure(o){o.updateMatrixWorld(true);let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];o.traverse(m=>{if(!m.isMesh)return;const gg=m.geometry;if(!gg.boundingBox)gg.computeBoundingBox();const bb=gg.boundingBox,e=m.matrixWorld.elements;for(let q=0;q<8;q++){const x=q&1?bb.max.x:bb.min.x,y=q&2?bb.max.y:bb.min.y,z=q&4?bb.max.z:bb.min.z;const v=[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]];for(let i=0;i<3;i++){if(v[i]<mn[i])mn[i]=v[i];if(v[i]>mx[i])mx[i]=v[i]}}});return{mn,mx}}
function loadAll(){return Promise.all(NAMES_M.map(n=>new Promise(r=>{try{new T.GLTFLoader().load(MD+n+(n.charAt(0)==="p"&&n.charAt(1)==="-"?".glb":".gltf"),g=>{const o=g.scene;o.traverse(m=>{if(m.isMesh){m.frustumCulled=false}});o.updateMatrixWorld(true);let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
  o.traverse(m=>{if(!m.isMesh)return;const gg=m.geometry;if(!gg.boundingBox)gg.computeBoundingBox();const bb=gg.boundingBox,e=m.matrixWorld.elements;for(let q=0;q<8;q++){const x=q&1?bb.max.x:bb.min.x,y=q&2?bb.max.y:bb.min.y,z=q&4?bb.max.z:bb.min.z;const v=[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]];for(let i=0;i<3;i++){if(v[i]<mn[i])mn[i]=v[i];if(v[i]>mx[i])mx[i]=v[i]}}});
  cache[n]={o,mn,mx};r()},undefined,()=>r())}catch(e){r()}}))).then(()=>{assetsReady=true})}
/* place un modèle : base au sol (x,y,z), hauteur voulue h (ou échelle sx,sy,sz) */
function put(parent,n,x,y,z,h,ry,sx,sy,sz){const c=cache[n];if(!c)return null;const g=new T.Group(),o=c.o.clone(true);
  const hh=c.mx[1]-c.mn[1]||1,k=h?h/hh:1;o.position.set(-(c.mn[0]+c.mx[0])/2,-c.mn[1],-(c.mn[2]+c.mx[2])/2);g.add(o);
  g.scale.set(sx?sx:k,sy?sy:k,sz?sz:k);if(ry)g.rotation.y=ry;g.position.set(x,y,z);parent.add(g);return g}
const sz3=n=>{const c=cache[n];return c?[c.mx[0]-c.mn[0],c.mx[1]-c.mn[1],c.mx[2]-c.mn[2]]:[1,1,1]};
function tex(c){const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.wrapT=T.RepeatWrapping;if(T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;return t}
function layerTex(kind,th,Wt,Ht){const c=document.createElement("canvas");c.width=Wt;c.height=Ht;const g=c.getContext("2d"),P=TH[th];const wrapX=fn=>{for(const ox of[-Wt,0,Wt])fn(ox)};
  const puff=(x,y,s,a)=>{for(let k=0;k<5;k++){const rx=x+(k-2)*s*.55,ry=y+Math.abs(k-2)*s*.12,rr=s*(.62-.1*Math.abs(k-2));g.beginPath();g.arc(rx,ry,rr,0,6.3);g.fillStyle="rgba("+P.cloud+","+a+")";g.fill()}};
  if(kind==="far"){const gr=g.createLinearGradient(0,0,0,Ht);gr.addColorStop(0,P.sky0);gr.addColorStop(1,P.sky1);g.fillStyle=gr;g.fillRect(0,0,Wt,Ht);
    const sg=g.createRadialGradient(Wt*.7,Ht*.55,4,Wt*.7,Ht*.55,Ht*.5);sg.addColorStop(0,th===2?"rgba(255,230,160,.95)":"rgba(255,255,230,.85)");sg.addColorStop(1,"rgba(255,255,230,0)");g.fillStyle=sg;g.fillRect(0,0,Wt,Ht);
    for(let i=0;i<5;i++)wrapX(ox=>puff(hs(i*3+1)*Wt+ox,Ht*(.35+hs(i)*.4),50+hs(i+5)*40,.45))}
  else if(kind==="mid"){g.clearRect(0,0,Wt,Ht);
    for(let i=0;i<4;i++){const x=hs(i*7+2)*Wt,y=Ht*(.55+hs(i+2)*.3),w=40+hs(i)*50;wrapX(ox=>{g.fillStyle=P.far;g.beginPath();g.moveTo(x+ox-w,y);g.lineTo(x+ox+w,y);g.lineTo(x+ox+w*.3,y+w*.55);g.lineTo(x+ox,y+w*1.1);g.lineTo(x+ox-w*.3,y+w*.55);g.fill();g.fillStyle="rgba(40,110,60,.55)";g.fillRect(x+ox-w,y-5,w*2,7)})}
    for(let i=0;i<6;i++)wrapX(ox=>puff(hs(i*5+3)*Wt+ox,Ht*(.15+hs(i+1)*.7),34+hs(i+7)*30,.7))}
  else{g.clearRect(0,0,Wt,Ht);for(let i=0;i<7;i++)wrapX(ox=>puff(hs(i*9+4)*Wt+ox,Ht*(.1+hs(i+2)*.85),26+hs(i)*28,.85))}
  return tex(c)}
function mkLayer(kind,th,z,hmul){const k=(D+Math.abs(z))/D,tw=512*k*.8,Hh=H*k*hmul,Wp=720*k*1.3;
  const g=new T.PlaneGeometry(Wp,Hh,1,1),m=new T.MeshBasicMaterial({map:layerTex(kind,th,512,256),transparent:kind!=="far",depthWrite:false,fog:false});
  const mesh=new T.Mesh(g,m);mesh.userData={tw,Wp,Hh,z};mesh.renderOrder=-10+(kind==="far"?0:kind==="mid"?1:2);scene.add(mesh);return mesh}

const box=(w,h,d,c)=>new T.Mesh(new T.BoxGeometry(w,h,d),lamb(c));
const WALL=["#9a7aaa","#7a9a6a","#a8745a"],FLOOR=["#8a5a38","#7a5a3a","#6a4a30"],TRIM=["#d8c8e8","#d8e8c8","#e8d0b8"];
function init(){
  scene=new T.Scene();scene.background=new T.Color("#120c1c");cam3=new T.PerspectiveCamera(FOV,720/460,2,600);
  hemi=new T.HemisphereLight("#ffe8d0","#4a3a58",1.15);scene.add(hemi);sun=new T.DirectionalLight("#fff0d0",1.25);sun.position.set(-30,80,50);scene.add(sun);scene.add(sun.target);
  stat=new T.Group();dyn=new T.Group();scene.add(stat);scene.add(dyn);
  Promise.all([KN.mclips(T),KN.mini(T,"female-b")]).then(a=>{
    const clips={};a[0]&&a[0].animations.forEach(c=>clips[c.name]=c);const ch=a[1];if(!ch)return;const o=ch.scene;o.traverse(m=>{if(m.isMesh)m.frustumCulled=false});const b=measure(o);
    const grp=new T.Group();grp.add(o);o.position.y=-b.mn[1];const sc=7/((b.mx[1]-b.mn[1])||2);grp.scale.setScalar(sc);heroG=new T.Group();heroG.add(grp);scene.add(heroG);
    hero={mix:new T.AnimationMixer(o),clips,cur:"",grp,once:0,ry:0};pilotReady=true});
  loadAll();okInit=true}
function playH(h,n){if(h.cur===n||!h.clips[n])return;const a=h.mix.clipAction(h.clips[n]);a.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(.12).play();if(h.cur&&h.clips[h.cur])h.mix.clipAction(h.clips[h.cur]).fadeOut(.12);h.cur=n}
function clear(g){while(g.children.length){const c=g.children[0];g.remove(c);c.traverse&&c.traverse(m=>{if(m.geometry)m.geometry.dispose()})}}
N.ready=()=>okInit&&pilotReady&&assetsReady;
N.searchAnim=f=>{if(hero){hero.once=.6;hero.cur="";playH(hero,"Throw");hero.ry=Math.atan2(f.x-p.x,f.z-p.z)}};
N.proj=(x,y,z)=>{if(!cam3)return null;cam3.updateMatrixWorld(true);const a=cam3.matrixWorldInverse.elements,P=cam3.projectionMatrix.elements;const vx=a[0]*x+a[4]*y+a[8]*z+a[12],vy=a[1]*x+a[5]*y+a[9]*z+a[13],vz=a[2]*x+a[6]*y+a[10]*z+a[14];const cx=P[0]*vx+P[4]*vy+P[8]*vz+P[12],cy=P[1]*vx+P[5]*vy+P[9]*vz+P[13],cw=P[3]*vx+P[7]*vy+P[11]*vz+P[15];if(cw<=0)return null;return[(cx/cw*.5+.5)*PN.W,(-cy/cw*.5+.5)*PN.H]};
let doorM=[],chestG=null,ring=null;
function placeF(parent,f){const c=cache[f.m];if(!c)return;const w=Math.max(c.mx[0]-c.mn[0],c.mx[2]-c.mn[2])||1,hh=c.mx[1]-c.mn[1]||1,k=Math.min(f.h/hh,f.wmax/w);
  f.w=(c.mx[0]-c.mn[0])*k;f.d=(c.mx[2]-c.mn[2])*k;const g=put(parent,f.m,f.x,0,f.z,hh*k,f.rot*Math.PI/2);return g}
N.rebuild=function(){
  if(!okInit||!L)return;clear(stat);clear(dyn);doorM=[];L.walls=[];
  const th=L.theme;scene.background.set(["#120c1c","#0c1a14","#1c120c"][th]);
  const wall=(x0,x1,z0,z1,h,vis)=>{L.walls.push({x0,x1,z0,z1});const m=box(x1-x0,h,z1-z0,WALL[th]);m.position.set((x0+x1)/2,h/2,(z0+z1)/2);stat.add(m);const t=box(x1-x0+.4,.8,z1-z0+.4,TRIM[th]);t.position.set((x0+x1)/2,h+.4,(z0+z1)/2);stat.add(t);const sk=box(x1-x0+.3,1.4,z1-z0+.3,"#5a3a24");sk.position.set((x0+x1)/2,.7,(z0+z1)/2);stat.add(sk)};
  /* trous de portes par côté */
  const gaps=(r,side)=>{const g=[];L.doors.forEach(d=>{const A=L.rooms[d.i],B=L.rooms[d.i+1];if(d.ax==="x"){if(d.x===r.ox+CW&&Math.abs(d.z-(r.oz+CD/2))<1&&side==="E")g.push(d.z);if(d.x===r.ox&&Math.abs(d.z-(r.oz+CD/2))<1&&side==="W")g.push(d.z)}else{if(d.z===r.oz+CD&&Math.abs(d.x-(r.ox+CW/2))<1&&side==="S")g.push(d.x);if(d.z===r.oz&&Math.abs(d.x-(r.ox+CW/2))<1&&side==="N")g.push(d.x)}});return g};
  const seg=(a0,a1,gs,fn)=>{let s=a0;gs.sort((u,v)=>u-v).forEach(g=>{if(g-6>s)fn(s,g-6);s=g+6});if(a1>s)fn(s,a1)};
  L.rooms.forEach((r,ri)=>{const ox=r.ox,oz=r.oz;
    const fl=box(CW,2,CD,FLOOR[th]);fl.position.set(ox+CW/2,-1,oz+CD/2);stat.add(fl);
    for(let x=ox+4;x<ox+CW;x+=4){const l=box(.2,.05,CD,"#2e1c10");l.position.set(x,.03,oz+CD/2);stat.add(l)}
    wall(ox,ox+CW,oz,oz+2,13,1);
    seg(oz,oz+CD,gaps(r,"W"),(a,b)=>wall(ox,ox+2,a,b,13,1));seg(oz,oz+CD,gaps(r,"E"),(a,b)=>wall(ox+CW-2,ox+CW,a,b,13,1));
    seg(ox,ox+CW,gaps(r,"S"),(a,b)=>wall(a,b,oz+CD-2,oz+CD,3.5,1));
    put(stat,"rug_rectangle_A",ox+CW/2,.1,oz+CD/2+2,0,0,13,.12,9);
    /* décor mur du fond */
    for(let j=0;j<2;j++){const g=put(stat,j?"pictureframe_medium":"pictureframe_large_A",ox+(j?46:18),7.5,oz+2.15,j?4.5:6.5,0);}
    put(stat,"lamp_standing",ox+4,0,oz+5,10,0);put(stat,"lamp_standing",ox+CW-4,0,oz+5,10,0)});
  /* meubles */
  L.fur.forEach(f=>{const g=placeF(stat,f);f.g=g});
  /* portes */
  L.doors.forEach(d=>{if(!d.lock)return;const g=new T.Group(),alongZ=d.ax==="x",W2=12,Hh=11;
    if(d.lock==="cle"){const b=box(2.6,Hh,W2,"#7a4a26");g.add(b);b.position.y=Hh/2;const kn=new T.Mesh(new T.SphereGeometry(.7,8,6),lamb("#ffd84a"));kn.position.set(1.5,5.5,2.4);g.add(kn);for(let k=0;k<3;k++){const pn=box(.3,2.2,W2*.7,"#5a3418");pn.position.set(1.4,2.4+k*3,0);g.add(pn)}}
    else if(d.lock==="manivelle"){for(let k=0;k<7;k++){const bar=box(.5,Hh,.5,"#7a808c");bar.position.set(0,Hh/2,-5+k*1.7);g.add(bar)}const h1=box(.6,.8,W2,"#444a56");h1.position.y=2;g.add(h1);const h2=h1.clone();h2.position.y=Hh-1.5;g.add(h2)}
    else{for(let k=0;k<4;k++){const pl=box(.6,1.6,W2+1,"#a8743c");pl.position.set(0,1.8+k*2.5,0);pl.rotation.x=(k%2?.18:-.18);g.add(pl)}for(let k=0;k<2;k++){const pl=box(.6,Hh,1.5,"#8a5a2c");pl.position.set(0,Hh/2,-4+k*8);g.add(pl)}}
    if(!alongZ)g.rotation.y=Math.PI/2;g.position.set(d.x,0,d.z);dyn.add(g);doorM.push({g,d})});
  /* coffre d'arrivée */
  chestG=new T.Group();put(chestG,"p-chest",0,0,0,4.2,0);ring=new T.Mesh(new T.CylinderGeometry(4.5,4.5,.2,24),bas("#ffe9a0",{transparent:true,opacity:.55}));ring.position.y=.2;chestG.add(ring);chestG.position.set(L.goal.x,0,L.goal.z);stat.add(chestG);
  builtLV=LV};
N.pick=(x,y,col)=>spark(x,y,col,10,18,.7);
function spark(x,y,col,n,sp,life){for(let i=0;i<n;i++){const m=new T.Mesh(new T.SphereGeometry(.35,6,5),bas(col,{transparent:true,opacity:1}));m.position.set(x,y+Math.random(),(i%3-1)*.8+(p?p.z-3:0));scene.add(m);sparks.push({m,vx:(Math.random()-.5)*sp,vy:Math.random()*sp,l:life*(.6+Math.random()*.6),a:0})}}
N.frame=function(){
  try{
    if(!ren){if(!document.getElementById("cv"))return false;canvas2d=document.getElementById("cv");wrap=canvas2d.parentNode;
      cvs=document.createElement("canvas");cvs.width=720;cvs.height=460;cvs.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block;z-index:0";
      wrap.insertBefore(cvs,canvas2d);canvas2d.style.position="relative";canvas2d.style.zIndex="1";
      ren=new T.WebGLRenderer({canvas:cvs,antialias:!MOB,alpha:false,powerPreference:"high-performance"});ren.setPixelRatio(1);ren.setSize(MOB?576:720,MOB?368:460,false);if(T.SRGBColorSpace)ren.outputColorSpace=T.SRGBColorSpace;
      init()}
    if(!N.ready()||!L)return false;
    if(builtLV!==LV)N.rebuild();
    const now=performance.now(),dt=Math.min(.05,(now-lastT)/1000||.016);lastT=now;tnow+=dt;
    /* caméra 3/4, suit l'héroïne */
    if(!N.cx){N.cx=p.x;N.cz=p.z}N.cx+=(p.x-N.cx)*Math.min(1,dt*5);N.cz+=(p.z-N.cz)*Math.min(1,dt*5);
    cam3.position.set(N.cx,74,N.cz+52);cam3.lookAt(N.cx,0,N.cz+2);cam3.updateProjectionMatrix();sun.position.set(N.cx-30,80,N.cz+50);sun.target.position.set(N.cx,0,N.cz);sun.target.updateMatrixWorld();
    const moving=Math.hypot(p.vx,p.vz)>5;heroG.position.set(p.x,0,p.z);
    if(hero.once>0){hero.once-=dt}else{if(moving)hero.ry=Math.atan2(p.vx,p.vz);playH(hero,moving?"Running_A":"Idle_A")}
    let d=hero.ry-heroG.rotation.y;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;heroG.rotation.y+=d*Math.min(1,dt*14);
    hero.mix.timeScale=hero.cur==="Idle_A"?.6:1;hero.mix.update(dt);
    doorM.forEach(o=>{o.g.position.y=-11.5*o.d.open*(o.d.lock==="cle"?0:1);if(o.d.lock==="cle"){o.g.rotation.y=(Math.PI/2*(o.d.ax==="x"?1:0))+o.d.open*1.4}o.g.visible=o.d.open<.97});
    if(ring)ring.material.opacity=.4+.2*Math.sin(tnow*3);if(chestG)chestG.rotation.y=Math.sin(tnow)*.15;
    for(let i=sparks.length-1;i>=0;i--){const q=sparks[i];q.a+=dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.vy-=14*dt;q.m.material.opacity=Math.max(0,1-q.a/q.l);if(q.a>q.l){scene.remove(q.m);q.m.material.dispose();q.m.geometry.dispose();sparks.splice(i,1)}}
    ren.render(scene,cam3);return true
  }catch(e){console.error("G3",e);return false}};
})();
