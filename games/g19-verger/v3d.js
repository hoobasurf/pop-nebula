/* VERGER — rendu 3D : ciel en 3 couches de profondeur, îles flottantes, ballon avec pilote. Le plan z=0 = coordonnées du jeu (y vers le bas). */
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
const NAMES_M=["tree_oak","tree_default","tree_fat","tree_default_fall","tree_oak_fall","tree_pineTallA","tree_pineTallC","tree_tall_dark","plant_bushLarge","plant_bush","flower_redA","flower_yellowA","flower_purpleA","mushroom_redGroup","stone_largeA","rock_largeB","p-barrel","p-crate","p-chest","p-flag-pirate-high"];
function measure(o){o.updateMatrixWorld(true);let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];o.traverse(m=>{if(!m.isMesh)return;const gg=m.geometry;if(!gg.boundingBox)gg.computeBoundingBox();const bb=gg.boundingBox,e=m.matrixWorld.elements;for(let q=0;q<8;q++){const x=q&1?bb.max.x:bb.min.x,y=q&2?bb.max.y:bb.min.y,z=q&4?bb.max.z:bb.min.z;const v=[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]];for(let i=0;i<3;i++){if(v[i]<mn[i])mn[i]=v[i];if(v[i]>mx[i])mx[i]=v[i]}}});return{mn,mx}}
function loadAll(){return Promise.all(NAMES_M.map(n=>new Promise(r=>{try{new T.GLTFLoader().load(MD+n+".glb",g=>{const o=g.scene;o.traverse(m=>{if(m.isMesh){m.frustumCulled=false}});o.updateMatrixWorld(true);let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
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
function init(){
  scene=new T.Scene();scene.fog=new T.Fog("#bfe0ff",160,420);cam3=new T.PerspectiveCamera(FOV,720/460,4,900);
  hemi=new T.HemisphereLight("#ffffff","#88a0c0",1.25);scene.add(hemi);sun=new T.DirectionalLight("#fff4d8",1.4);sun.position.set(40,80,90);scene.add(sun);scene.add(sun.target);
  stat=new T.Group();dyn=new T.Group();scene.add(stat);scene.add(dyn);
  Promise.all([KN.mclips(T),KN.mini(T,"female-b")]).then(a=>{
    const clips={};a[0]&&a[0].animations.forEach(c=>clips[c.name]=c);const ch=a[1];if(!ch)return;const o=ch.scene;o.traverse(m=>{if(m.isMesh)m.frustumCulled=false});const b=measure(o);
    const grp=new T.Group();grp.add(o);o.position.y=-b.mn[1];const sc=12/((b.mx[1]-b.mn[1])||2);grp.scale.setScalar(sc);heroG=new T.Group();heroG.add(grp);scene.add(heroG);
    hero={mix:new T.AnimationMixer(o),clips,cur:"",grp,once:0};pilotReady=true});
  loadAll();okInit=true}
function playH(h,n,ts){if(h.cur===n||!h.clips[n])return;const a=h.mix.clipAction(h.clips[n]);a.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(.12).play();if(h.cur&&h.clips[h.cur])h.mix.clipAction(h.clips[h.cur]).fadeOut(.12);h.cur=n}
function clear(g){while(g.children.length){const c=g.children[0];g.remove(c);c.traverse&&c.traverse(m=>{if(m.geometry)m.geometry.dispose()})}}
N.ready=()=>okInit&&pilotReady&&assetsReady;
N.throwAnim=()=>{if(hero){hero.once=.45;hero.cur="";playH(hero,"Throw")}};
const appleMesh=()=>{const g=new T.Group(),m=new T.Mesh(new T.SphereGeometry(1.4,10,8),lamb("#e8222f"));g.add(m);const s=new T.Mesh(new T.CylinderGeometry(.1,.1,.8,4),lamb("#5a3a1c"));s.position.y=1.5;g.add(s);const l=new T.Mesh(new T.BoxGeometry(1,.1,.6),lamb("#4cc260"));l.position.set(.6,1.6,0);g.add(l);return g};
N.rebuild=function(){
  if(!okInit||!L)return;clear(stat);clear(dyn);layers.forEach(m=>scene.remove(m));layers=[];tgM=[];gateM=[];platM=[];starM=[];appleM=[];
  const th=L.theme,P=TH[th];scene.fog.color.set(P.fog);hemi.color.set(P.hemi);
  layers.push(mkLayer("far",th,-260,1.1),mkLayer("mid",th,-130,1.0),mkLayer("near",th,-60,.95));
  const GR=[P.grass,"#c88a3c","#9a8a50"][0],DIRT=[ "#8a5a36","#7a5a46","#6a5048"][th];
  const TREES=[["tree_oak","tree_default","tree_fat","tree_oak"],["tree_default_fall","tree_oak_fall","tree_default_fall","tree_oak_fall"],["tree_pineTallA","tree_pineTallC","tree_tall_dark","tree_pineTallA"]][th];
  const FL=[["flower_redA","flower_yellowA"],["mushroom_redGroup","flower_purpleA"],["flower_yellowA","mushroom_redGroup"]][th];
  /* sol + rivière */
  L.segs.forEach((s,i)=>{const w=s[1]-s[0],g=new T.Group();const d=box(w,40,26,DIRT);d.position.set(s[0]+w/2,-G-20-1.4,0);stat.add(d);const gt=box(w,2.8,26,GR);gt.position.set(s[0]+w/2,-G-1.4+.01,0);stat.add(gt);
    /* décor */
    const nb=Math.floor(w/11);for(let k=0;k<nb;k++){const x=s[0]+5+k*11+hs(i*9+k)*4;put(stat,TREES[(i+k)%4],x,-G,-13-hs(k+i)*8,10+hs(k*3+i)*7,hs(k)*6);}
    for(let k=0;k<Math.floor(w/7);k++){const x=s[0]+3+k*7+hs(k+i*5)*3;put(stat,k%3?FL[k%2]:"plant_bushLarge",x,-G,9+hs(k+i)*5,k%3?2.2+hs(k)*1.2:3.4,hs(k)*6)}
    if(hs(i+3)>.4)put(stat,"stone_largeA",s[0]+w*.6,-G,7,3.5,hs(i)*6)});
  L.obs.forEach(o=>{if(o.type!=="gate"){const w=new T.Mesh(new T.BoxGeometry(o.x1-o.x0,16,26),new T.MeshLambertMaterial({color:th===2?"#3a5a8a":"#3aa0e0",transparent:true,opacity:.92}));w.position.set((o.x0+o.x1)/2,-(G+10)-8,0);stat.add(w);
      /* bords de la rivière (rochers) */
      }});
  /* pommiers (réserve) : tronc, feuillage, pommes */
  L.trees.forEach((t,i)=>{const g=new T.Group();const tr=new T.Mesh(new T.CylinderGeometry(.9,1.3,6,7),lamb("#7a5430"));tr.position.y=3;g.add(tr);
    const fm=lamb(th===1?"#d88a30":th===2?"#4a8a58":"#4cc260");for(let k=0;k<5;k++){const b=new T.Mesh(new T.SphereGeometry(4.2-.35*Math.abs(k-2),9,7),fm);b.position.set((k-2)*3,9+Math.sin(k*1.7)*1.4,(k%2)*1.4-.7);g.add(b)}
    for(let k=0;k<7;k++){const a=appleMesh();a.scale.setScalar(.9);const an=k*.9+i;a.position.set(Math.cos(an)*5.2,8+Math.sin(k*2.1)*3.2,4.2+Math.sin(an)*.6);g.add(a)}
    g.position.set(t.x,-G,2);stat.add(g)});
  /* cibles */
  L.tgs.forEach(q=>{const g=new T.Group(),pole=new T.Mesh(new T.CylinderGeometry(.5,.6,q.h+8,6),lamb("#7a5430"));pole.position.y=-(q.h+8)/2;
    const disc=new T.Group();[["#ffffff",4.6],["#e8222f",3.4],["#ffffff",2.2],["#e8222f",1.1]].forEach((r,i)=>{const d=new T.Mesh(new T.CylinderGeometry(r[1],r[1],.6+i*.15,20),lamb(r[0]));d.rotation.x=Math.PI/2;disc.add(d)});
    disc.scale.setScalar(1.5);g.add(disc);g.userData={disc,pole,q};if(!q.mov){g.add(pole)}else{const rope=new T.Mesh(new T.CylinderGeometry(.15,.15,40,4),lamb("#5a3a1c"));rope.position.y=20+0;g.add(rope)}
    g.position.set(q.x,-tgY(q),1);dyn.add(g);tgM.push(g)});
  /* portes, ponts, plateformes */
  L.obs.forEach((o,i)=>{if(o.type==="gate"){const g=new T.Group();for(let k=0;k<4;k++){const pl=box(3.4,78,3,"#a8743c");pl.position.set(1.5,39,-5+k*3.3);g.add(pl)}const bar=box(3.2,2.4,14,"#6a4424");bar.position.set(1.5,20,0);g.add(bar);const bar2=bar.clone();bar2.position.y=58;g.add(bar2);g.position.set(o.x,-G,0);dyn.add(g);g.userData={o};gateM.push(g)}
    else{const g=new T.Group(),w=o.x1-o.x0;const n=Math.floor(w/3.2);for(let k=0;k<n;k++){const pl=box(3,1.2,22,k%2?"#b8844c":"#a8743c");pl.position.set(-w/2+1.6+k*(w/n)+.3,0,0);g.add(pl)}
      const rl=box(w,.8,.8,"#6a4424");rl.position.set(0,5,10);g.add(rl);const rl2=rl.clone();rl2.position.z=-10;g.add(rl2);for(let k=0;k<=3;k++){const po=box(.9,5.5,.9,"#6a4424");po.position.set(-w/2+.6+k*(w-1.2)/3,2.5,10);g.add(po);const p2=po.clone();p2.position.z=-10;g.add(p2)}
      g.position.set((o.x0+o.x1)/2,-G,0);g.userData={o};dyn.add(g);platM.push(g)}});
  /* étoiles */
  L.stars.forEach(q=>{const g=new T.Group();const m=new T.Mesh(new T.SphereGeometry(1.6,10,8),lamb("#ffd84a",{emissive:"#a07a10"}));g.add(m);g.position.set(q.x,-q.y,1);q.mesh=g;dyn.add(g);starM.push(q)});
  /* arrivée : coffre, tonneaux, drapeau */
  {const g=new T.Group();put(g,"p-chest",0,0,2,4.5,-.5);put(g,"p-barrel",-6,0,3,4.5,0);put(g,"p-crate",6,0,3,4,.3);put(g,"p-flag-pirate-high",0,0,-3,16,0);g.position.set(L.goal,-G,0);stat.add(g)}
  clouds.forEach(c=>scene.remove(c));clouds=[];
  const cm=lamb("#ffffff",{transparent:true,opacity:.95});if(th===2)cm.color.set("#ffd9c0");if(th===1)cm.color.set("#e4e0f4");
  for(let i=0;i<Math.floor(L.len/45);i++){const g=new T.Group(),sc=7+hs(i+2)*6;for(let k=0;k<5;k++){const m=new T.Mesh(new T.SphereGeometry(sc*(.7-.1*Math.abs(k-2)),10,8),cm);m.position.set((k-2)*sc*.75,Math.abs(k-2)*-.12*sc,0);m.scale.y=.7;g.add(m)}g.position.set(i*45+hs(i)*30,-(8+hs(i+3)*40),-45-hs(i+1)*30);scene.add(g);clouds.push(g)}
  appleM.forEach(m=>scene.remove(m));appleM=[];builtLV=LV};
N.pick=(x,y,col)=>spark(x,y,col,10,32,.6);
N.splat=(x,y)=>spark(x,y,"#e8222f",5,22,.4);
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
    layers.forEach(m=>{const u=m.userData,uv=m.geometry.attributes.uv,tw=u.tw,hw=u.Wp/2,span=u.Wp/tw;m.position.set(cx,cy,u.z);const u0=(cx-hw)/tw;uv.setXY(0,u0,1);uv.setXY(1,u0+span,1);uv.setXY(2,u0,0);uv.setXY(3,u0+span,0);uv.needsUpdate=true});
    /* héroïne */
    const moving=Math.abs(p.vx)>6;heroG.position.set(p.x,-p.y,2);const ty=face>0?Math.PI/2:-Math.PI/2;heroG.rotation.y+=(ty-heroG.rotation.y)*Math.min(1,dt*14);
    if(hero.once>0)hero.once-=dt;else{playH(hero,!p.on?"Jump_Idle":moving?"Running_A":"Idle_A")}
    hero.mix.timeScale=hero.cur==="Idle_A"?.6:1;hero.mix.update(dt);
    /* décor animé */
    tgM.forEach(g=>{const q=g.userData.q;g.position.y=-tgY(q);g.userData.disc.rotation.y=q.hit?g.userData.disc.rotation.y+dt*9:Math.sin(tnow*2)*.25;g.userData.disc.children.forEach((d,i)=>{if(q.hit)d.material.color.set(i%2?"#4cc260":"#d8ffd8")})});
    gateM.forEach(g=>{const o=g.userData.o;g.position.y=-G+78*o.open*(o.open>0?1:0);g.visible=o.open<.98});
    platM.forEach(g=>{const o=g.userData.o,e=o.open*o.open*(3-2*o.open);g.visible=o.open>0;g.position.y=-(o.type==="bridge"?G:G+34*(1-e))+.2;if(o.type==="bridge"){g.scale.x=.4+.6*e}else g.scale.x=1});
    starM.forEach(q=>{if(q.mesh){q.mesh.visible=!q.got;q.mesh.rotation.y+=dt*2.6;q.mesh.position.y=-q.y+Math.sin(tnow*2.4+q.x)*.8}});
    /* pommes lancées */
    while(appleM.length<ap.length){const a=appleMesh();scene.add(a);appleM.push(a)}
    while(appleM.length>ap.length){scene.remove(appleM.pop())}
    ap.forEach((a,i)=>{appleM[i].position.set(a.x,-a.y,3);appleM[i].rotation.z+=dt*8});
    for(let i=sparks.length-1;i>=0;i--){const q=sparks[i];q.a+=dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.vy-=20*dt;q.m.material.opacity=Math.max(0,1-q.a/q.l);if(q.a>q.l){scene.remove(q.m);q.m.material.dispose();q.m.geometry.dispose();sparks.splice(i,1)}}
    ren.render(scene,cam3);return true
  }catch(e){console.error("G3",e);return false}};
})();
