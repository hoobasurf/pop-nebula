/* CIEUX — rendu 3D : ciel en 3 couches de profondeur, îles flottantes, ballon avec pilote. Le plan z=0 = coordonnées du jeu (y vers le bas). */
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
let pilotG,hullG,prop,clouds=[],birds=[],hullDone=false,stat,dyn,layers=[],sparks=[],balloon,flame,envMat,stormMeshes=[],starMeshes=[],gasMeshes=[],islMeshes=[];
const hs=i=>{const x=Math.sin(i*12.9898+4.1)*43758.5453;return x-Math.floor(x)};
const lamb=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:c},o||{}));
const bas=(c,o)=>new T.MeshBasicMaterial(Object.assign({color:c},o||{}));
const BOW=1;
const TH=[
 {sky0:"#4aa8ff",sky1:"#d8f0ff",cloud:"255,255,255",far:"#9fc8f0",grass:"#5fd06a",rock:"#8a6a50",fog:"#bfe0ff",hemi:"#ffffff",ground:"#2f8a50"},
 {sky0:"#3a5a96",sky1:"#c9b8e8",cloud:"240,235,255",far:"#8a82c0",grass:"#7ac078",rock:"#6a5a68",fog:"#a7a0d0",hemi:"#e8e0ff",ground:"#3a6a60"},
 {sky0:"#2a1a4a",sky1:"#ff9a5a",cloud:"255,190,150",far:"#6a4a7a",grass:"#6aa860",rock:"#5a4658",fog:"#c07a6a",hemi:"#ffd0b0",ground:"#4a5a48"}];
const MD="m/",cache={};let assetsReady=false;
const NAMES_M=["hull","platform_grass","rock_tallA","rock_tallB","rock_tallD","tree_default","tree_oak","tree_pineTallA","tree_pineTallB","tree_fat","tree_default_fall","tree_oak_fall","tree_pineTallC","tree_tall_dark","plant_bushLarge","plant_bush","flower_redA","flower_yellowA","flower_purpleA","mushroom_redGroup","stone_largeA","rock_largeB","tree_palm","tree_thin_dark","tree_pineSmallA","p-tower-complete-large","p-structure","p-palm-bend","p-flag-pirate-high","p-barrel","p-crate","p-chest","p-rocks-a","p-castle-wall","p-tower-complete-small"];
function measure(o){o.updateMatrixWorld(true);let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];o.traverse(m=>{if(!m.isMesh)return;const gg=m.geometry;if(!gg.boundingBox)gg.computeBoundingBox();const bb=gg.boundingBox,e=m.matrixWorld.elements;for(let q=0;q<8;q++){const x=q&1?bb.max.x:bb.min.x,y=q&2?bb.max.y:bb.min.y,z=q&4?bb.max.z:bb.min.z;const v=[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]];for(let i=0;i<3;i++){if(v[i]<mn[i])mn[i]=v[i];if(v[i]>mx[i])mx[i]=v[i]}}});return{mn,mx}}
function loadBalloons(){return new Promise(r=>{try{new T.GLTFLoader().load(MD+"balloon.glb",g=>{for(let k=1;k<=3;k++){const o=g.scene.clone(true);const del=[];o.traverse(n=>{const m=/^V1_HotAirBalloon_(\d)$/.exec(n.name||"");if(m&&+m[1]!==k)del.push(n)});del.forEach(n=>n.parent&&n.parent.remove(n));o.traverse(m=>{if(m.isMesh)m.frustumCulled=false});const b=measure(o);cache["bal"+k]={o,mn:b.mn,mx:b.mx}}r()},undefined,()=>r())}catch(e){r()}})}
function loadAll(){return Promise.all([loadBalloons()].concat(NAMES_M.map(n=>new Promise(r=>{try{new T.GLTFLoader().load(MD+n+".glb",g=>{const o=g.scene;o.traverse(m=>{if(m.isMesh){m.frustumCulled=false}});o.updateMatrixWorld(true);let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
  o.traverse(m=>{if(!m.isMesh)return;const gg=m.geometry;if(!gg.boundingBox)gg.computeBoundingBox();const bb=gg.boundingBox,e=m.matrixWorld.elements;for(let q=0;q<8;q++){const x=q&1?bb.max.x:bb.min.x,y=q&2?bb.max.y:bb.min.y,z=q&4?bb.max.z:bb.min.z;const v=[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]];for(let i=0;i<3;i++){if(v[i]<mn[i])mn[i]=v[i];if(v[i]>mx[i])mx[i]=v[i]}}});
  cache[n]={o,mn,mx};r()},undefined,()=>r())}catch(e){r()}})))).then(()=>{assetsReady=true})}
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

function stripeTex(){const c=document.createElement("canvas");c.width=256;c.height=128;const g=c.getContext("2d"),cols=["#ff5a5a","#fff4e0","#ffb347","#fff4e0","#4aa8ff","#fff4e0"];for(let i=0;i<12;i++){g.fillStyle=cols[i%6];g.fillRect(i*256/12,0,256/12+1,128)}return tex(c)}
function init(){
  scene=new T.Scene();scene.fog=new T.Fog("#bfe0ff",160,420);cam3=new T.PerspectiveCamera(FOV,720/460,4,900);
  hemi=new T.HemisphereLight("#ffffff","#88a0c0",1.2);scene.add(hemi);sun=new T.DirectionalLight("#fff4d8",1.5);sun.position.set(40,80,90);scene.add(sun);scene.add(sun.target);
  stat=new T.Group();dyn=new T.Group();scene.add(stat);scene.add(dyn);
  /* dirigeable : coque de bateau pirate + ballon rayé + hélice */
  balloon=new T.Group();hullG=new T.Group();balloon.add(hullG);prop=new T.Group();
  flame=new T.Mesh(new T.ConeGeometry(1.5,4.5,8),bas("#ffb030",{transparent:true,opacity:.9}));flame.position.y=7.2;flame.scale.setScalar(.7);flame.rotation.x=Math.PI;balloon.add(flame);
  scene.add(balloon);
  Promise.all([KN.mclips(T),KN.mini(T,"worker")]).then(a=>{
    const clips={};a[0]&&a[0].animations.forEach(c=>clips[c.name]=c);const ch=a[1];if(!ch)return;const o=ch.scene;o.traverse(m=>{if(m.isMesh)m.frustumCulled=false});o.updateMatrixWorld(true);let mn=1e9,mx=-1e9;
    o.traverse(m=>{if(!m.isMesh)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,e=m.matrixWorld.elements;for(let q=0;q<8;q++){const x=q&1?bb.max.x:bb.min.x,y=q&2?bb.max.y:bb.min.y,z=q&4?bb.max.z:bb.min.z,v=e[1]*x+e[5]*y+e[9]*z+e[13];if(v<mn)mn=v;if(v>mx)mx=v}});
    const grp=new T.Group();grp.add(o);o.position.y=-mn;const sc=6/((mx-mn)||2);grp.scale.setScalar(sc);grp.position.set(1.5,1.6,0);grp.rotation.y=.3;pilotG=grp;balloon.add(grp);
    const mix=new T.AnimationMixer(o);pilot={mix,clips,cur:"",grp};pilotReady=true});
  loadAll();okInit=true}
function playH(h,n){if(h.cur===n||!h.clips[n])return;const a=h.mix.clipAction(h.clips[n]);a.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(.15).play();if(h.cur&&h.clips[h.cur])h.mix.clipAction(h.clips[h.cur]).fadeOut(.15);h.cur=n}
function clear(g){while(g.children.length){const c=g.children[0];g.remove(c);c.traverse&&c.traverse(m=>{if(m.geometry)m.geometry.dispose()})}}
N.ready=()=>okInit&&pilotReady&&assetsReady;
function tree(x,y,z,s,col){const g=new T.Group(),tr=new T.Mesh(new T.CylinderGeometry(.5*s,.7*s,3*s,6),lamb("#7a5430"));tr.position.y=1.5*s;g.add(tr);for(let i=0;i<2;i++){const c=new T.Mesh(new T.ConeGeometry((3.2-i*1)*s,(5-i*1.2)*s,7),lamb(col));c.position.y=(4.2+i*2.2)*s;g.add(c)}g.position.set(x,y,z);return g}
N.rebuild=function(){
  if(!okInit||!L)return;clear(stat);clear(dyn);layers.forEach(m=>scene.remove(m));layers=[];stormMeshes=[];starMeshes=[];gasMeshes=[];islMeshes=[];
  const th=L.theme,P=TH[th];scene.fog.color.set(P.fog);hemi.color.set(P.hemi);
  layers.push(mkLayer("far",th,-260,1.1),mkLayer("mid",th,-130,1.0),mkLayer("near",th,-60,.95));
  /* coque du dirigeable (une seule fois) */
  while(hullG.children.length)hullG.remove(hullG.children[0]);{const bk='bal'+(1+(LV%3)),c=cache[bk];if(c){const g=put(hullG,bk,0,-11,0,38,0);pilotG&&(pilotG.position.set(0,-11+38*.045,0))}}
  if(false){const hg=put(hullG,"hull",0,0,0,0,0,2.3,2.3,2.3);if(hg){hg.rotation.y=BOW*Math.PI/2;hg.position.set(0,0,0)}hullDone=true}
  const TREES=[["tree_default","tree_oak","tree_fat","tree_default"],["tree_pineTallA","tree_pineTallB","tree_pineTallC","tree_tall_dark"],["tree_default_fall","tree_oak_fall","tree_palm","tree_default_fall"]][th];
  const FLW=[["flower_redA","flower_yellowA"],["flower_purpleA","mushroom_redGroup"],["flower_yellowA","mushroom_redGroup"]][th];
  const island=(g,w,h,x,topY,seed,nTr,rich)=>{
    put(g,"platform_grass",x,topY-h*.5,0,0,0,w/.89,(h*.5)/.08,24/.72);
    const R=["rock_tallA","rock_tallB","rock_tallD"];
    const rk=put(g,R[seed%3],x,topY-h*.5,0,0,0,w*.92/.98,h*1.5,15/.68);if(rk){rk.rotation.x=Math.PI}
    const rk2=put(g,R[(seed+1)%3],x+w*.22,topY-h*.5,2,0,0,w*.4/.98,h*1,8/.68);if(rk2)rk2.rotation.x=Math.PI;
    for(let k=0;k<nTr;k++){const tx=x+(k-(nTr-1)/2)*w*.28+(hs(seed+k)-.5)*w*.08,hh=11+hs(seed*3+k)*7;put(g,TREES[(seed+k)%TREES.length],tx,topY,(hs(seed+k+5)-.5)*9,hh,hs(seed+k)*6.28)}
    for(let k=0;k<4;k++)put(g,k%2?"plant_bushLarge":"plant_bush",x+(hs(seed+k*3)-.5)*w*.8,topY,5+hs(seed+k)*4,3.2+hs(seed+k+9)*2,hs(k)*6);
    for(let k=0;k<5;k++)put(g,FLW[k%2],x+(hs(seed+k*7)-.5)*w*.85,topY,6+hs(seed+k+2)*3,2.1+hs(k+seed)*1.2,hs(k)*6);
    if(hs(seed+11)>.55)put(g,"stone_largeA",x-w*.3,topY,6,3.6,hs(seed)*6);
    if(rich&&cache["p-structure"])put(g,"p-structure",x-w*.25,topY,-3,7.5,.3)};
  L.isl.forEach((s,i)=>{const g=new T.Group();island(g,s.w,s.h,0,0,i+L.theme*7,s.tr,i%4===1);g.position.set(s.x,-(s.y-s.h*.45),0);g.userData={ph:i};stat.add(g);islMeshes.push(g)});
  /* île d'arrivée : tour, maison, palmiers, trésor, drapeau */
  {const g=new T.Group();island(g,118,13,0,0,99,0,false);
    put(g,"p-tower-complete-large",12,0,-2,26,.5);put(g,"p-flag-pirate-high",12,26,-2,9,0);put(g,"p-structure",-22,0,2,9,-.4);put(g,"p-palm-bend",34,0,6,10,.4);put(g,"p-palm-bend",-42,0,4,9,2.6);
    put(g,"p-chest",-6,0,8,3.2,.5);put(g,"p-barrel",-2,0,9,3.2,0);put(g,"p-barrel",2,0,8,3,0);put(g,"p-crate",-10,0,9,3,.4);put(g,"p-castle-wall",40,0,-4,9,1.2);
    const pad=new T.Mesh(new T.CylinderGeometry(9,9,.7,24),lamb("#fff4d0"));pad.position.set(-34,.4,3);g.add(pad);
    g.position.set(L.len+30,-62,0);stat.add(g)}
  /* nuages en volume + mer de nuages en bas + oiseaux */
  clouds.forEach(c=>scene.remove(c));clouds=[];
  const cm=lamb(P.cloud?"#ffffff":"#ffffff",{transparent:true,opacity:.95});if(th===2)cm.color.set("#ffd9c0");if(th===1)cm.color.set("#e4e0f4");
  const puffAt=(x,y,z,sc)=>{const g=new T.Group();for(let k=0;k<5;k++){const m=new T.Mesh(new T.SphereGeometry(sc*(.7-.1*Math.abs(k-2)),10,8),cm);m.position.set((k-2)*sc*.75,Math.abs(k-2)*-.12*sc,hs(k+x)*sc*.4);m.scale.y=.7;g.add(m)}g.position.set(x,y,z);scene.add(g);clouds.push(g);return g};
  for(let i=0;i<Math.floor(L.len/38);i++){puffAt(i*38+hs(i)*30,-(10+hs(i+3)*96),-26-hs(i+1)*34,7+hs(i+2)*7)}
  for(let i=0;i<Math.floor(L.len/26);i++){puffAt(i*26+hs(i+9)*20,-(112+hs(i+6)*10),-6+hs(i+4)*22,12+hs(i+5)*9)}
  birds.forEach(b=>scene.remove(b));birds=[];
  for(let f=0;f<5;f++)for(let k=0;k<3;k++){const g=new T.Group(),m=bas("#2a3a5a");const w1=new T.Mesh(new T.BoxGeometry(3.2,.35,.6),m),w2=new T.Mesh(new T.BoxGeometry(3.2,.35,.6),m);w1.position.x=-1.6;w2.position.x=1.6;const a1=new T.Group(),a2=new T.Group();a1.add(w1);a2.add(w2);g.add(a1,a2);g.userData={a1,a2,x:hs(f)*L.len,y:20+hs(f+7)*60+k*3,z:-22-hs(f+2)*18,off:k*6,sp:9+hs(f+1)*5};scene.add(g);birds.push(g)}
  L.storms.forEach((s,i)=>{const g=new T.Group(),m=lamb("#3a3a52");for(let k=0;k<6;k++){const b=new T.Mesh(new T.SphereGeometry(s.r*(.45+hs(i+k)*.25),10,8),m);b.position.set((k-2.5)*s.r*.4,Math.sin(k*1.7)*s.r*.25,hs(k+i)*4-2);g.add(b)}
    const bolt=new T.Mesh(new T.BoxGeometry(1.2,s.r*1.4,1.2),bas("#fff6a0",{transparent:true,opacity:0}));bolt.position.set(0,-s.r*.9,3);g.add(bolt);g.userData={bolt,ph:i};g.position.set(s.x,-s.y,0);dyn.add(g);stormMeshes.push(g)});
  L.stars.forEach(q=>{const m=new T.Mesh(new T.SphereGeometry(2.3,10,8),bas("#ffe45a"));m.scale.set(1,1,.5);m.position.set(q.x,-q.y,1);const h=new T.Mesh(new T.SphereGeometry(3.6,10,8),bas("#fff6b0",{transparent:true,opacity:.3}));m.add(h);dyn.add(m);q.mesh=m;starMeshes.push(q)});
  L.gas.forEach(q=>{const g=new T.Group(),b=new T.Mesh(new T.CylinderGeometry(2.4,2.4,5.6,10),lamb("#e8452a"));g.add(b);const bd=new T.Mesh(new T.CylinderGeometry(2.5,2.5,1.2,10),lamb("#ffffff"));g.add(bd);const hh=new T.Mesh(new T.SphereGeometry(4.6,10,8),bas("#ffd0a0",{transparent:true,opacity:.28}));g.add(hh);g.position.set(q.x,-q.y,1);dyn.add(g);q.mesh=g;gasMeshes.push(q)});
  builtLV=LV};
N.pick=(x,y,col)=>{spark(x,y,col,10,32,.6);L.stars.forEach(q=>{if(q.got&&q.mesh)q.mesh.visible=false});L.gas.forEach(q=>{if(q.got&&q.mesh)q.mesh.visible=false})};
N.hit=()=>spark(p.x,p.y,"#ffffff",12,48,.6);
function spark(x,y,col,n,sp,life){for(let i=0;i<n;i++){const m=new T.Mesh(new T.SphereGeometry(1,6,5),bas(col,{transparent:true,opacity:1}));m.scale.setScalar(.5+Math.random());m.position.set(x,-y,4);scene.add(m);sparks.push({m,vx:(Math.random()-.5)*sp,vy:(Math.random()-.2)*sp,l:life*(.6+Math.random()*.6),a:0})}}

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
    layers.forEach(m=>{const u=m.userData,uv=m.geometry.attributes.uv,tw=u.tw,hw=u.Wp/2,span=u.Wp/tw;m.position.set(cx,cy,u.z);const u0=(cx-hw)/tw;uv.setXY(0,u0,1);uv.setXY(1,u0+span,1);uv.setXY(2,u0,0);uv.setXY(3,u0+span,0);uv.needsUpdate=true});
    /* dirigeable */
    balloon.position.set(p.x,-p.y-12,1);balloon.rotation.z=-(p.vx/70)*.1+Math.sin(tnow*1.3)*.03;balloon.rotation.x=(p.vy/60)*.06;
    balloon.visible=!(deadT>0&&Math.floor(deadT*12)%2)&&!(inv>0&&Math.floor(inv*10)%2&&deadT<=0);
    
    flame.visible=burn>0;if(burn>0){flame.scale.set(1+.2*Math.sin(tnow*30),1+.4*Math.sin(tnow*23),1)}
    playH(pilot,"Idle_A");pilot.mix.timeScale=.6;pilot.mix.update(dt);
    /* décor animé */
    islMeshes.forEach(g=>{const q=L.isl[g.userData.ph];g.position.y=-(q.y-q.h*.45)+Math.sin(tnow*.8+g.userData.ph)*.8});
    birds.forEach(b=>{const d=b.userData;d.x+=d.sp*dt;if(d.x>L.len+60)d.x=-60;const f=Math.sin(tnow*7+d.off);d.a1.rotation.z=f*.6;d.a2.rotation.z=-f*.6;b.position.set(d.x+d.off,-(d.y+Math.sin(tnow*.6+d.off)*2),d.z)});
    starMeshes.forEach(q=>{if(q.mesh&&!q.got){q.mesh.rotation.y+=dt*2.6;q.mesh.position.y=-q.y+Math.sin(tnow*2.4+q.x)*1}});
    gasMeshes.forEach(q=>{if(q.mesh&&!q.got)q.mesh.position.y=-q.y+Math.sin(tnow*2+q.x)*1.3});
    stormMeshes.forEach(g=>{const fl=Math.sin(tnow*1.9+g.userData.ph*2.3)>.93;g.userData.bolt.material.opacity=fl?.95:0;g.position.x=L.storms[g.userData.ph].x+Math.sin(tnow*.7+g.userData.ph)*1.5});
    for(let i=sparks.length-1;i>=0;i--){const q=sparks[i];q.a+=dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.vy-=20*dt;q.m.material.opacity=Math.max(0,1-q.a/q.l);if(q.a>q.l){scene.remove(q.m);q.m.material.dispose();q.m.geometry.dispose();sparks.splice(i,1)}}
    ren.render(scene,cam3);return true
  }catch(e){console.error("G3",e);return false}};
})();
