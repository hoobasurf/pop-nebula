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
const FOV=40,D=(H/2)/Math.tan(FOV/2*Math.PI/180);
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

function putF(parent,n,h,wmax,x,y,z){const c=cache[n];if(!c)return null;const w=Math.max(c.mx[0]-c.mn[0],c.mx[2]-c.mn[2])||1,hh=c.mx[1]-c.mn[1]||1;const k=Math.min(h/hh,wmax/w);return put(parent,n,x,y,z,hh*k,0)}
const box=(w,h,d,c)=>new T.Mesh(new T.BoxGeometry(w,h,d),lamb(c));
const WALL=["#8a6a9a","#6a7a5a","#7a5a4a"],FLOOR=["#6a4430","#5a4030","#4a3828"];
function wallTex(th){const c=document.createElement("canvas");c.width=1024;c.height=512;const g=c.getContext("2d");g.fillStyle=WALL[th];g.fillRect(0,0,1024,512);
  g.fillStyle="rgba(255,255,255,.06)";for(let i=0;i<16;i++)g.fillRect(i*64,0,32,512);
  g.fillStyle="rgba(0,0,0,.18)";g.fillRect(0,400,1024,112);g.fillStyle="rgba(255,255,255,.12)";g.fillRect(0,396,1024,6);
  /* fenêtre sur la nuit */
  const wx=330,wy=60,ww=190,wh=270;const sg=g.createLinearGradient(0,wy,0,wy+wh);sg.addColorStop(0,"#0c1840");sg.addColorStop(1,th===2?"#8a4a5a":"#3a4a8a");g.fillStyle=sg;g.fillRect(wx,wy,ww,wh);
  g.fillStyle="#fff";for(let i=0;i<22;i++){g.globalAlpha=.4+Math.random()*.6;g.fillRect(wx+8+Math.random()*(ww-16),wy+8+Math.random()*(wh-90),2,2)}g.globalAlpha=1;
  g.fillStyle="#fff7d0";g.beginPath();g.arc(wx+ww*.68,wy+wh*.26,20,0,6.3);g.fill();g.fillStyle="rgba(10,20,60,.85)";g.beginPath();g.arc(wx+ww*.68+8,wy+wh*.26-4,18,0,6.3);g.fill();
  g.strokeStyle="#4a2e1c";g.lineWidth=12;g.strokeRect(wx,wy,ww,wh);g.lineWidth=7;g.beginPath();g.moveTo(wx+ww/2,wy);g.lineTo(wx+ww/2,wy+wh);g.moveTo(wx,wy+wh*.5);g.lineTo(wx+ww,wy+wh*.5);g.stroke();
  g.fillStyle="#a8344a";g.fillRect(wx-30,wy-14,34,wh+50);g.fillRect(wx+ww-4,wy-14,34,wh+50);
  const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.wrapT=T.RepeatWrapping;if(T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;return t}
function init(){
  scene=new T.Scene();scene.background=new T.Color("#1a1028");cam3=new T.PerspectiveCamera(FOV,720/460,4,900);
  hemi=new T.HemisphereLight("#ffe8d0","#40304a",1.05);scene.add(hemi);sun=new T.DirectionalLight("#ffe0b0",1.2);sun.position.set(40,80,90);scene.add(sun);scene.add(sun.target);
  stat=new T.Group();dyn=new T.Group();scene.add(stat);scene.add(dyn);
  Promise.all([KN.mclips(T),KN.mini(T,"female-b")]).then(a=>{
    const clips={};a[0]&&a[0].animations.forEach(c=>clips[c.name]=c);const ch=a[1];if(!ch)return;const o=ch.scene;o.traverse(m=>{if(m.isMesh)m.frustumCulled=false});const b=measure(o);
    const grp=new T.Group();grp.add(o);o.position.y=-b.mn[1];const sc=12/((b.mx[1]-b.mn[1])||2);grp.scale.setScalar(sc);heroG=new T.Group();heroG.add(grp);scene.add(heroG);
    hero={mix:new T.AnimationMixer(o),clips,cur:"",grp,once:0};pilotReady=true});
  loadAll();okInit=true}
function playH(h,n){if(h.cur===n||!h.clips[n])return;const a=h.mix.clipAction(h.clips[n]);a.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(.12).play();if(h.cur&&h.clips[h.cur])h.mix.clipAction(h.clips[h.cur]).fadeOut(.12);h.cur=n}
function clear(g){while(g.children.length){const c=g.children[0];g.remove(c);c.traverse&&c.traverse(m=>{if(m.geometry)m.geometry.dispose()})}}
N.ready=()=>okInit&&pilotReady&&assetsReady;
N.searchAnim=()=>{if(hero){hero.once=.55;hero.cur="";playH(hero,"Throw")}};
let doorM=[],gapM=[],stepM=[],furM=[];
N.rebuild=function(){
  if(!okInit||!L)return;clear(stat);clear(dyn);doorM=[];gapM=[];stepM=[];furM=[];
  const th=L.theme;scene.background.set(["#1a1028","#10201a","#201410"][th]);hemi.color.set(["#ffe8d0","#e8ffd8","#ffd8b8"][th]);
  const len=L.len+300;
  /* mur du fond (papier peint + fenêtres) */
  {const wt=wallTex(th);const g=new T.PlaneGeometry(len,70,1,1);const rep=len/90;const uv=g.attributes.uv;uv.setXY(0,0,1);uv.setXY(1,rep,1);uv.setXY(2,0,0);uv.setXY(3,rep,0);const m=new T.Mesh(g,new T.MeshBasicMaterial({map:wt}));m.position.set(len/2-100,-G+31,-14);stat.add(m)}
  /* sol (parquet) + plinthe, trous */
  L.segs.forEach(s=>{const w=s[1]-s[0],d=box(w,40,30,FLOOR[th]);d.position.set(s[0]+w/2,-G-20-1.4+0,-2);stat.add(d);const pl=box(w,2.8,30,["#a47a54","#8a6a4a","#7a5a3a"][th]);pl.position.set(s[0]+w/2,-G-1.4,-2);stat.add(pl);
    for(let x=s[0]+6;x<s[1];x+=6){const l=box(.25,.1,30,"#3a2418");l.position.set(x,-G+.05,-2);stat.add(l)}});
  /* fond des trous : cave sombre */
  L.obs.forEach(o=>{if(o.type==="gap"){const w=new T.Mesh(new T.BoxGeometry(o.x1-o.x0,40,30),lamb("#120a18"));w.position.set((o.x0+o.x1)/2,-G-20,-2);stat.add(w)}});
  /* meubles : on voit des tableaux au mur, des meubles au sol */
  L.fur.forEach(f=>{const g=new T.Group();
    if(f.wall){putF(g,f.m,f.h,11,0,0,0);g.position.set(f.x,-(f.y)-f.h*.5,-13)}
    else{putF(g,f.m,f.h,f.m==='shelf_A_big'?10:14,0,0,0);g.position.set(f.x,-G,-3)}
    stat.add(g);f.g=g;furM.push(f)});
  /* décor : tapis, lampes, piliers/rideaux au premier plan */
  for(let x=20;x<L.len;x+=95){put(stat,"rug_rectangle_A",x,-G+.1,2,0,0,9,.2,9);put(stat,"lamp_standing",x+60,-G,-9,16,0)}
  for(let x=60;x<L.len;x+=120){const c=box(2,70,2,"#3a2418");c.position.set(x,-G+31,16);stat.add(c);const dr=box(5,48,1.5,"#9a2a44");dr.position.set(x+4,-G+34,15.5);stat.add(dr)}
  /* obstacles */
  L.obs.forEach((o,i)=>{const w=o.x1-o.x0,g=new T.Group();
    if(o.type==="door"||o.type==="grille"){
      if(o.type==="door"){const b=box(w+.6,32,10,"#7a4a26");b.position.set(0,16,0);g.add(b);for(let k=0;k<3;k++){const pn=box(w*.8,7,.6,"#5a3418");pn.position.set(0,6+k*9,5.2);g.add(pn)}const kn=new T.Mesh(new T.SphereGeometry(.8,8,6),lamb("#ffd84a"));kn.position.set(-.6,16,5.4);g.add(kn)}
      else{for(let k=0;k<5;k++){const bar=box(.5,32,.5,"#555a66");bar.position.set(-1.2+k*.6,16,0);g.add(bar)}const bh=box(w+2,1,1,"#333844");bh.position.set(0,24,0);g.add(bh);const bh2=bh.clone();bh2.position.y=8;g.add(bh2)}
      g.position.set((o.x0+o.x1)/2,-G,-2);dyn.add(g);doorM.push({g,o})}
    else if(o.type==="gap"){const n=Math.floor(w/4);for(let k=0;k<n;k++){const pl=box(3.6,1.2,18,k%2?"#b8844c":"#a8743c");pl.position.set(-w/2+2+k*(w/n),0,0);g.add(pl)}g.position.set((o.x0+o.x1)/2,-G,-2);dyn.add(g);gapM.push({g,o});
      /* bords cassés */ const b1=box(1.5,3,18,"#3a2418");b1.position.set(o.x0,-G+0,-2);stat.add(b1)}
    else{/* estrade haute + échelle */const e=box(w,22,22,"#7a5a3a");e.position.set(o.x0+w/2,-G+11,-2);stat.add(e);const top=box(w,1.6,22,"#a47a54");top.position.set(o.x0+w/2,-G+22.4,-2);stat.add(top);
      const lg=new T.Group();[-1.8,1.8].forEach(zz=>{const r=box(.8,22,.8,"#c89a5a");r.position.set(0,11,zz);lg.add(r)});for(let k=0;k<6;k++){const r=box(.6,.6,3.8,"#c89a5a");r.position.set(0,3+k*3.6,0);lg.add(r)}
      lg.position.set(o.x0-2.2,-G,-1);lg.rotation.z=.22;lg.visible=false;dyn.add(lg);stepM.push({g:lg,o})}});
  /* arrivée : coffre doré + tonneaux */
  {const g=new T.Group();put(g,"p-chest",0,0,2,5,-.3);put(g,"p-barrel",-7,0,0,5,0);put(g,"p-crate",7,0,0,4,.3);const gl=new T.Mesh(new T.CylinderGeometry(3,3,.3,16),bas("#ffe9a0",{transparent:true,opacity:.5}));gl.position.y=.3;g.add(gl);g.position.set(L.goal,-G,0);stat.add(g)}
  builtLV=LV};
N.pick=(x,y,col)=>spark(x,y,col,10,32,.6);
function spark(x,y,col,n,sp,life){for(let i=0;i<n;i++){const m=new T.Mesh(new T.SphereGeometry(1,6,5),bas(col,{transparent:true,opacity:1}));m.scale.setScalar(.4+Math.random()*.7);m.position.set(x,-y,4);scene.add(m);sparks.push({m,vx:(Math.random()-.5)*sp,vy:(Math.random()-.2)*sp,l:life*(.6+Math.random()*.6),a:0})}}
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
    const cx=Math.round(camX*4)/4+W/2+(shake>0?(Math.random()-.5)*1.4:0),cy=-H/2;
    cam3.position.set(cx,cy,D);cam3.lookAt(cx,cy,0);cam3.updateProjectionMatrix();sun.position.set(cx+30,80,90);sun.target.position.set(cx,-40,0);sun.target.updateMatrixWorld();
    const moving=Math.abs(p.vx)>6;heroG.position.set(p.x,-p.y,2);const ty=face>0?Math.PI/2:-Math.PI/2;heroG.rotation.y+=(ty-heroG.rotation.y)*Math.min(1,dt*14);
    if(hero.once>0)hero.once-=dt;else{playH(hero,!p.on?"Jump_Idle":moving?"Running_A":"Idle_A")}
    hero.mix.timeScale=hero.cur==="Idle_A"?.6:1;hero.mix.update(dt);
    doorM.forEach(d=>{d.g.position.y=-G+32*d.o.open;d.g.visible=d.o.open<.97});
    gapM.forEach(d=>{d.g.visible=d.o.open>0;d.g.scale.x=.3+.7*d.o.open});
    stepM.forEach(d=>{d.g.visible=d.o.open>0});
    furM.forEach(f=>{if(f.g){f.g.rotation.y=f.done?Math.sin(tnow*0)*0:0;f.g.position.y+=((-(f.y)-(f.wall?f.h*.5:0))-f.g.position.y)*.5}});
    for(let i=sparks.length-1;i>=0;i--){const q=sparks[i];q.a+=dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.vy-=20*dt;q.m.material.opacity=Math.max(0,1-q.a/q.l);if(q.a>q.l){scene.remove(q.m);q.m.material.dispose();q.m.geometry.dispose();sparks.splice(i,1)}}
    ren.render(scene,cam3);return true
  }catch(e){console.error("G3",e);return false}};
})();
