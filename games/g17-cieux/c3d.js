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
let stat,dyn,layers=[],sparks=[],balloon,flame,envMat,stormMeshes=[],starMeshes=[],gasMeshes=[],islMeshes=[];
const hs=i=>{const x=Math.sin(i*12.9898+4.1)*43758.5453;return x-Math.floor(x)};
const lamb=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:c},o||{}));
const bas=(c,o)=>new T.MeshBasicMaterial(Object.assign({color:c},o||{}));
const TH=[
 {sky0:"#4aa8ff",sky1:"#d8f0ff",cloud:"255,255,255",far:"#9fc8f0",grass:"#5fd06a",rock:"#8a6a50",fog:"#bfe0ff",hemi:"#ffffff",ground:"#2f8a50"},
 {sky0:"#3a5a96",sky1:"#c9b8e8",cloud:"240,235,255",far:"#8a82c0",grass:"#7ac078",rock:"#6a5a68",fog:"#a7a0d0",hemi:"#e8e0ff",ground:"#3a6a60"},
 {sky0:"#2a1a4a",sky1:"#ff9a5a",cloud:"255,190,150",far:"#6a4a7a",grass:"#6aa860",rock:"#5a4658",fog:"#c07a6a",hemi:"#ffd0b0",ground:"#4a5a48"}];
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
  /* ballon */
  balloon=new T.Group();envMat=new T.MeshLambertMaterial({map:stripeTex()});
  const env=new T.Mesh(new T.SphereGeometry(9,18,14),envMat);env.scale.set(1,1.18,1);env.position.y=11;balloon.add(env);
  const skirt=new T.Mesh(new T.CylinderGeometry(4.2,6.4,3,12),lamb("#d85a3a"));skirt.position.y=0;balloon.add(skirt);
  const bask=new T.Mesh(new T.BoxGeometry(6,3.6,5),lamb("#a8742c"));bask.position.y=-9.2;balloon.add(bask);
  [[-2.6,1.8],[2.6,1.8],[-2.6,-1.8],[2.6,-1.8]].forEach(a=>{const r=new T.Mesh(new T.CylinderGeometry(.14,.14,8.6,4),lamb("#5a3a1c"));r.position.set(a[0]*.85,-4.2,a[1]*.7);r.rotation.z=-a[0]*.05;balloon.add(r)});
  flame=new T.Mesh(new T.ConeGeometry(1.5,4.5,8),bas("#ffb030",{transparent:true,opacity:.9}));flame.position.y=-3.1;flame.rotation.x=Math.PI;balloon.add(flame);
  scene.add(balloon);
  Promise.all([KN.mclips(T),KN.mini(T,"worker")]).then(a=>{
    const clips={};a[0]&&a[0].animations.forEach(c=>clips[c.name]=c);const ch=a[1];if(!ch)return;const o=ch.scene;o.traverse(m=>{if(m.isMesh)m.frustumCulled=false});o.updateMatrixWorld(true);let mn=1e9,mx=-1e9;
    o.traverse(m=>{if(!m.isMesh)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,e=m.matrixWorld.elements;for(let q=0;q<8;q++){const x=q&1?bb.max.x:bb.min.x,y=q&2?bb.max.y:bb.min.y,z=q&4?bb.max.z:bb.min.z,v=e[1]*x+e[5]*y+e[9]*z+e[13];if(v<mn)mn=v;if(v>mx)mx=v}});
    const grp=new T.Group();grp.add(o);o.position.y=-mn;const sc=7/((mx-mn)||2);grp.scale.setScalar(sc);grp.position.set(0,-9.2,0);grp.rotation.y=.5;balloon.add(grp);
    const mix=new T.AnimationMixer(o);pilot={mix,clips,cur:"",grp};pilotReady=true});
  okInit=true}
function playH(h,n){if(h.cur===n||!h.clips[n])return;const a=h.mix.clipAction(h.clips[n]);a.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(.15).play();if(h.cur&&h.clips[h.cur])h.mix.clipAction(h.clips[h.cur]).fadeOut(.15);h.cur=n}
function clear(g){while(g.children.length){const c=g.children[0];g.remove(c);c.traverse&&c.traverse(m=>{if(m.geometry)m.geometry.dispose()})}}
N.ready=()=>okInit&&pilotReady;
function tree(x,y,z,s,col){const g=new T.Group(),tr=new T.Mesh(new T.CylinderGeometry(.5*s,.7*s,3*s,6),lamb("#7a5430"));tr.position.y=1.5*s;g.add(tr);for(let i=0;i<2;i++){const c=new T.Mesh(new T.ConeGeometry((3.2-i*1)*s,(5-i*1.2)*s,7),lamb(col));c.position.y=(4.2+i*2.2)*s;g.add(c)}g.position.set(x,y,z);return g}
N.rebuild=function(){
  if(!okInit||!L)return;clear(stat);clear(dyn);layers.forEach(m=>scene.remove(m));layers=[];stormMeshes=[];starMeshes=[];gasMeshes=[];islMeshes=[];
  const th=L.theme,P=TH[th];scene.fog.color.set(P.fog);hemi.color.set(P.hemi);
  layers.push(mkLayer("far",th,-260,1.1),mkLayer("mid",th,-130,1.0),mkLayer("near",th,-60,.95));
  L.isl.forEach((s,i)=>{const g=new T.Group(),top=new T.Mesh(new T.BoxGeometry(s.w,s.h*.55,20),lamb(P.grass));top.position.y=-s.h*.05;g.add(top);
    const cone=new T.Mesh(new T.ConeGeometry(s.w*.5,s.h*1.5,8),lamb(P.rock));cone.rotation.x=Math.PI;cone.position.y=-s.h*.85;cone.scale.z=.9;g.add(cone);
    for(let k=0;k<s.tr;k++)g.add(tree((k-(s.tr-1)/2)*s.w*.28,s.h*.22,hs(i*3+k)*5-2,.9+hs(i+k)*.5,th===2?"#3f7a48":"#2f9a52"));
    g.position.set(s.x,-s.y,0);g.userData={ph:i};stat.add(g);islMeshes.push(g)});
  /* île d'arrivée */
  {const g=new T.Group(),top=new T.Mesh(new T.BoxGeometry(110,12,30),lamb(P.grass));g.add(top);const cone=new T.Mesh(new T.ConeGeometry(55,28,10),lamb(P.rock));cone.rotation.x=Math.PI;cone.position.y=-19;g.add(cone);
    const pole=new T.Mesh(new T.CylinderGeometry(.5,.5,22,6),lamb("#e8e0d0"));pole.position.set(10,17,0);g.add(pole);const fl=new T.Mesh(new T.BoxGeometry(12,7,.5),bas("#ff4f6a"));fl.position.set(16,24,0);g.add(fl);
    const pad=new T.Mesh(new T.CylinderGeometry(14,14,.8,20),lamb("#fff4d0"));pad.position.set(-18,6.4,0);g.add(pad);g.add(tree(30,6,-6,1.6,"#2f9a52"));g.add(tree(40,6,4,1.2,"#2f9a52"));
    g.position.set(L.len+30,-62,0);stat.add(g)}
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
    /* ballon */
    balloon.position.set(p.x,-p.y-3,1);balloon.rotation.z=-(p.vx/70)*.18+Math.sin(tnow*1.3)*.04;balloon.rotation.x=(p.vy/60)*.1;
    balloon.visible=!(deadT>0&&Math.floor(deadT*12)%2)&&!(inv>0&&Math.floor(inv*10)%2&&deadT<=0);
    flame.visible=burn>0;if(burn>0){flame.scale.set(1+.2*Math.sin(tnow*30),1+.4*Math.sin(tnow*23),1)}
    playH(pilot,"Idle_A");pilot.mix.timeScale=.6;pilot.mix.update(dt);
    /* décor animé */
    islMeshes.forEach(g=>{g.position.y=-L.isl[g.userData.ph].y+Math.sin(tnow*.8+g.userData.ph)*.8});
    starMeshes.forEach(q=>{if(q.mesh&&!q.got){q.mesh.rotation.y+=dt*2.6;q.mesh.position.y=-q.y+Math.sin(tnow*2.4+q.x)*1}});
    gasMeshes.forEach(q=>{if(q.mesh&&!q.got)q.mesh.position.y=-q.y+Math.sin(tnow*2+q.x)*1.3});
    stormMeshes.forEach(g=>{const fl=Math.sin(tnow*1.9+g.userData.ph*2.3)>.93;g.userData.bolt.material.opacity=fl?.95:0;g.position.x=L.storms[g.userData.ph].x+Math.sin(tnow*.7+g.userData.ph)*1.5});
    for(let i=sparks.length-1;i>=0;i--){const q=sparks[i];q.a+=dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.vy-=20*dt;q.m.material.opacity=Math.max(0,1-q.a/q.l);if(q.a>q.l){scene.remove(q.m);q.m.material.dispose();q.m.geometry.dispose();sparks.splice(i,1)}}
    ren.render(scene,cam3);return true
  }catch(e){console.error("G3",e);return false}};
})();
