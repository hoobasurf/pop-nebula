/* rendu simple (la qualité auto a été retirée) */
window.__pf=function(ren,scene,cam){ren.render(scene,cam)};
/* chargement des modèles 3D : 2 à la fois (évite de saturer le téléphone) */
(function(){const T=window.THREE;if(!T||!T.GLTFLoader||T.GLTFLoader.prototype.__q)return;const L=T.GLTFLoader.prototype.load;let busy=0;const q=[];
function next(){while(busy<2&&q.length){const j=q.shift();busy++;let done=0;const fin=()=>{if(!done){done=1;busy--;next()}};
 try{L.call(j.s,j.u,g=>{try{j.a&&j.a(g)}finally{fin()}},j.p,e=>{try{j.e&&j.e(e)}finally{fin()}})}catch(x){fin()}}}
T.GLTFLoader.prototype.load=function(u,a,p,e){q.push({s:this,u:u,a:a,p:p,e:e});next()};T.GLTFLoader.prototype.__q=1})();

/* Nova Héros : décor en vraie 3D (lumière, ombres, relief) sous le jeu 2D.
   Le plan z=0 de la caméra correspond exactement aux coordonnées 2D du jeu (180x115). */
(function(){
"use strict";
const T=window.THREE;if(!T)return;
const N={ok:false};window.N3=N;
const W=180,H=115,GL="../g23-coop-obby/m/";
let ren,scene,cam3,sun,hemi,cvs,canvas2d,wrap;
const pieceMap=new Map(),cellMap=new Map(),glb={};
let curLook="",rockMat,grassMat,lipMat,sideMat,coneMat,fogCol=new T.Color("#cfe8f6");
const hs=i=>{const x=Math.sin(i*12.9898+4.1)*43758.5453;return x-Math.floor(x)};
const D=(H/2)/Math.tan((38/2)*Math.PI/180),LIFT=24;   /* distance caméra / décalage vertical */

function mkTex(kind,col,col2,bump){
  const S=256,c=document.createElement("canvas");c.width=c.height=S;const g=c.getContext("2d");
  if(kind==="rock"){
    g.fillStyle=bump?"#000":"#2b1a12";g.fillRect(0,0,S,S);
    for(let i=0;i<46;i++){const w=34+hs(i)*34,h=24+hs(i+9)*20,x=hs(i+3)*S,y=hs(i+5)*S;
      for(const ox of [-S,0,S])for(const oy of [-S,0,S]){const cx=x+ox,cy=y+oy;if(cx<-w||cx>S+w||cy<-h||cy>S+h)continue;
        g.save();g.beginPath();g.ellipse(cx,cy,w/2,h/2,0,0,6.3);
        if(bump){const gr=g.createRadialGradient(cx,cy,2,cx,cy,w/2);gr.addColorStop(0,"#fff");gr.addColorStop(1,"#555");g.fillStyle=gr}
        else{const k=.8+hs(i*7)*.4;g.fillStyle="hsl("+(22+hs(i)*12)+","+(32+hs(i+2)*14)+"%,"+(30+hs(i+4)*24)+"%)"}
        g.fill();g.restore()}}
    if(!bump){for(let i=0;i<500;i++){g.fillStyle="rgba(0,0,0,"+hs(i)*.12+")";g.fillRect(hs(i+1)*S,hs(i+2)*S,2,2)}}
  }else{
    g.fillStyle=bump?"#777":col;g.fillRect(0,0,S,S);
    for(let i=0;i<900;i++){const x=hs(i)*S,y=hs(i+1)*S,l=3+hs(i+2)*7;g.strokeStyle=bump?(hs(i+3)>.5?"#fff":"#222"):(hs(i+3)>.5?col2:"rgba(0,40,0,.35)");g.lineWidth=1.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+(hs(i+4)-.5)*3,y-l);g.stroke()}
  }
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;if(T.SRGBColorSpace&&!bump)t.colorSpace=T.SRGBColorSpace;return t}

function setUV(geo,w,h,d){const uv=geo.attributes.uv,k=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let v=0;v<4;v++){const i=f*4+v;uv.setXY(i,uv.getX(i)*k[f][0]/22,uv.getY(i)*k[f][1]/22)}uv.needsUpdate=true}

function setLook(){
  const L=(typeof LOOK!=="undefined"&&LOOK)||"jour";if(L===curLook)return;curLook=L;const K=LK;
  const P={jour:{sc:"#fff2d2",si:2.1,hs:"#cfe9ff",hg:"#7c6a48",hi:1.05,fog:"#cfe8f6",top:"#4fb8ff",bot:"#e6f6ff"},
   couchant:{sc:"#ff9a5c",si:2.0,hs:"#ffc9a0",hg:"#6a3a50",hi:.95,fog:"#f6b4b0",top:"#ff7a5a",bot:"#ffe2a6"},
   nuit:{sc:"#8fa0ff",si:.9,hs:"#4a58b0",hg:"#20204a",hi:.8,fog:"#2c3278",top:"#0a0e36",bot:"#3c3c8c"}}[L]||null;
  if(!P)return;
  sun.color.set(P.sc);sun.intensity=P.si;hemi.color.set(P.hs);hemi.groundColor.set(P.hg);hemi.intensity=P.hi;
  fogCol.set(P.fog);scene.fog.color.copy(fogCol);
  const c=document.createElement("canvas");c.width=4;c.height=256;const g=c.getContext("2d"),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,P.top);gr.addColorStop(1,P.bot);g.fillStyle=gr;g.fillRect(0,0,4,256);
  const t=new T.CanvasTexture(c);if(T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;scene.background=t;
  lipMat.color.set(K.gt[0]);grassMat.color.set(K.gt[0]);
  if(hillMats)hillMats.forEach((m,i)=>m.color.set([K.far[1],K.far[0],K.mid[0]][i]||K.mid[0]).lerp(fogCol,[.4,.22,.06][i]));
  terMat.color.set(K.mid[1]);
  sunBall.visible=L==="jour"||L==="couchant";moonBall.visible=L==="nuit";
  sunBall.material.color.set(L==="couchant"?"#ffd27a":"#fff6c2");
  cloudMat.color.set(L==="nuit"?"#6a72c0":(L==="couchant"?"#ffd9c0":"#ffffff"));
}

let hillMats,terMat,sunBall,moonBall,cloudMat,hillMeshes=[],clouds=[];
function wy(y2d,z){ /* hauteur monde pour qu'un point à la profondeur z apparaisse à y2d */
  const yc=-(H/2)+LIFT;return yc+((-y2d)-yc)*(D-z)/D}

function build(){
  scene=new T.Scene();scene.fog=new T.Fog("#cfe8f6",150,520);
  cam3=new T.PerspectiveCamera(38,W/H,5,900);
  hemi=new T.HemisphereLight("#cfe9ff","#7c6a48",1.05);scene.add(hemi);
  sun=new T.DirectionalLight("#fff2d2",2.1);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  const sc=sun.shadow.camera;sc.left=-125;sc.right=125;sc.top=100;sc.bottom=-100;sc.near=10;sc.far=420;sun.shadow.bias=-.0006;sun.shadow.normalBias=.3;
  scene.add(sun);scene.add(sun.target);
  rockMat=new T.MeshLambertMaterial({map:mkTex("rock"),bumpMap:mkTex("rock",0,0,1),bumpScale:2.4,roughness:.92,metalness:0});
  grassMat=new T.MeshLambertMaterial({map:mkTex("grass","#79d44a","#b6f070"),bumpMap:mkTex("grass","","",1),bumpScale:1.2,roughness:.95});
  lipMat=new T.MeshLambertMaterial({map:grassMat.map,bumpMap:grassMat.bumpMap,bumpScale:1.2,color:"#8ae662",roughness:.9});
  sideMat=rockMat;coneMat=new T.MeshLambertMaterial({color:"#7a5a40",roughness:.95,flatShading:true});
  terMat=new T.MeshLambertMaterial({color:"#3f9a58",roughness:1});
  /* collines en couches (périodiques pour défiler sans fin) */
  hillMats=[0,1,2].map(()=>new T.MeshLambertMaterial({color:"#9ccbea"}));
  const P=300;[[-210,.55,70,2],[-140,.7,62,5],[-80,.9,56,9]].forEach((o,i)=>{
    const z=o[0],seg=240,Wd=1100,g=new T.PlaneGeometry(Wd,260,seg,1),pos=g.attributes.position;
    for(let k=0;k<=seg;k++){const x=-Wd/2+k*Wd/seg,h=o[2]*(.5+.34*Math.sin(x*6.2832/P*(1+i*.0)+o[3])+.18*Math.sin(x*6.2832/P*3+o[3]*2.1)+.08*Math.sin(x*6.2832/P*7+o[3]));pos.setY(k,h);pos.setY(seg+1+k,-230)}
    pos.needsUpdate=true;g.computeVertexNormals();const m=new T.Mesh(g,hillMats[i]);m.position.z=z;m.userData={P,z,yy:[66,72,80][i]};scene.add(m);hillMeshes.push(m)});
  /* terrasse lointaine où poussent les arbres du fond */
  const ter=new T.Mesh(new T.BoxGeometry(900,40,70),terMat);ter.position.set(0,-118,-60);ter.receiveShadow=true;scene.add(ter);N.ter=ter;
  sunBall=new T.Mesh(new T.SphereGeometry(20,24,16),new T.MeshBasicMaterial({color:"#fff6c2",fog:false}));scene.add(sunBall);
  moonBall=new T.Mesh(new T.SphereGeometry(13,24,16),new T.MeshBasicMaterial({color:"#f4f8ff",fog:false}));scene.add(moonBall);
  cloudMat=new T.MeshLambertMaterial({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.25});
  for(let i=0;i<7;i++){const g=new T.Group();for(let k=0;k<5;k++){const s=new T.Mesh(new T.SphereGeometry(7+hs(i*5+k)*6,14,10),cloudMat);s.position.set(k*9-18,hs(i+k)*5,hs(k)*4);s.scale.y=.7;g.add(s)}g.position.set(0,0,-230);g.userData={ph:i*171,y:60+hs(i)*55,sp:.4+hs(i+3)*.6};scene.add(g);clouds.push(g)}
  ["tree","tree-pine-small","flowers","mushrooms"].forEach(n=>{new T.GLTFLoader().load(GL+n+".glb",gl=>{const o=gl.scene;o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;if(m.material){m.material.roughness=.85;m.material.metalness=0}}});o.updateMatrixWorld(true);let mn=1e9,mx=-1e9;o.traverse(m=>{if(!m.isMesh)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,e=m.matrixWorld.elements;for(let i=0;i<8;i++){const x=i&1?bb.max.x:bb.min.x,y=i&2?bb.max.y:bb.min.y,z=i&4?bb.max.z:bb.min.z,wy2=e[1]*x+e[5]*y+e[9]*z+e[13];if(wy2<mn)mn=wy2;if(wy2>mx)mx=wy2}});glb[n]={o,h:(mx-mn)||1,minY:mn}},undefined,()=>{})});
  curLook="";setLook();loadHero();
}

function addDec(grp,p,d,idx){
  const k=d.k,tall=/Tree|Pine/.test(k);let n=null,hh=d.S;
  if(tall){n=/Pine/.test(k)?"tree-pine-small":"tree";hh=d.S*.62}
  else if(/Flower|Bush/.test(k)){return true}
  else if(/Mushroom/.test(k)){n="mushrooms";hh=d.S*.35}
  else if(/Rock/.test(k)){const r=new T.Mesh(new T.SphereGeometry(d.S*.32,6,4),new T.MeshLambertMaterial({color:"#8a8f98",roughness:.9,flatShading:true}));r.scale.set(1.2,.7,1);r.position.set(d.x,-p.sy+d.S*.15,-8-hs(idx+p.x)*4);r.castShadow=r.receiveShadow=true;grp.add(r);return true}
  else return true;
  const G=glb[n];if(!G)return false;
  const o=G.o.clone(true),s=hh/G.h;o.scale.setScalar(s);o.position.set(d.x,-p.sy-G.minY*s,-8.5-hs(idx*3+p.x*.1)*4.5);o.rotation.y=hs(idx+p.x)*6.28;grp.add(o);return true}

function makePiece(p){
  const g=new T.Group();g.position.x=p.x;const w=p.w;let ok=true;
  if(p.fl){
    const slab=new T.Mesh(new T.BoxGeometry(w+1.2,4,11),[lipMat,lipMat,lipMat,rockMat,lipMat,lipMat]);setUV(slab.geometry,w,4,11);slab.position.set(w/2,-p.sy-2,-4.6);slab.castShadow=slab.receiveShadow=true;g.add(slab);
    const bd=new T.Mesh(new T.BoxGeometry(w-1,5,9.5),rockMat);setUV(bd.geometry,w,5,9.5);bd.position.set(w/2,-p.sy-6.2,-4.4);bd.castShadow=bd.receiveShadow=true;g.add(bd);
    const cone=new T.Mesh(new T.ConeGeometry(w*.42,10,7),coneMat);cone.rotation.x=Math.PI;cone.scale.z=.75;cone.position.set(w/2,-p.sy-13.5,-4.4);cone.castShadow=true;g.add(cone);
  }else{
    const bh=H+60-p.sy;
    const body=new T.Mesh(new T.BoxGeometry(w-1.4,bh,14),rockMat);setUV(body.geometry,w,bh,14);body.position.set(w/2,-p.sy-bh/2-2.4,-7.4);body.castShadow=body.receiveShadow=true;g.add(body);
    const lip=new T.Mesh(new T.BoxGeometry(w+1.8,3.4,15.6),[lipMat,lipMat,lipMat,rockMat,lipMat,lipMat]);setUV(lip.geometry,w,3.4,15.6);lip.position.set(w/2,-p.sy-1.7,-6.9);lip.castShadow=lip.receiveShadow=true;g.add(lip);
    (p.dec||[]).forEach((d,i)=>{if(!addDec(g,p,d,i))ok=false});
  }
  g.userData.ok=ok;scene.add(g);return g}

/* arbres du fond, par cellules de 46 unités */
function cells(cx){
  const c0=Math.floor((cx-150)/46),c1=Math.floor((cx+150)/46);
  for(const [k,g] of cellMap){if(k<c0-1||k>c1+1){scene.remove(g);cellMap.delete(k)}}
  for(let c=c0;c<=c1;c++){if(cellMap.has(c))continue;if(!glb.tree||!glb["tree-pine-small"])return;
    const g=new T.Group();const n=1+Math.floor(hs(c*3.1)*2.2);
    for(let i=0;i<n;i++){const pine=hs(c*7+i)>.5,G=pine?glb["tree-pine-small"]:glb.tree,hh=30+hs(c+i*9)*26,s=hh/G.h,o=G.o.clone(true);o.scale.setScalar(s);const z=-24-hs(c*5+i)*30;o.position.set(c*46+hs(c*2+i)*46,-98-G.minY*s,z);o.rotation.y=hs(c+i)*6.28;g.add(o)}
    scene.add(g);cellMap.set(c,g)}}


/* héros : vrai personnage 3D animé (KayKit, CC0), éclairé et ombré comme le décor */
let hmix=null,hobj=null,hclips={},hcur="",hscale=1,hminY=0,lastT=0;
function loadHero(){
  const K="../common/kk/",ld=n=>new Promise(r=>{try{new T.GLTFLoader().load(K+n+".glb",g=>r(g),undefined,()=>r(null))}catch(e){r(null)}});
  Promise.all([KN.mini(T,"knight"),KN.mclips(T),Promise.resolve(null)]).then(a=>{
    const ch=a[0];if(!ch)return;const o=ch.scene;o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.frustumCulled=false}});
    o.updateMatrixWorld(true);let mn=1e9,mx=-1e9;o.traverse(m=>{if(!m.isMesh)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,e=m.matrixWorld.elements;for(let i=0;i<8;i++){const x=i&1?bb.max.x:bb.min.x,y=i&2?bb.max.y:bb.min.y,z=i&4?bb.max.z:bb.min.z,v=e[1]*x+e[5]*y+e[9]*z+e[13];if(v<mn)mn=v;if(v>mx)mx=v}});
    hscale=15/((mx-mn)||2);hminY=mn;
    hmix=new T.AnimationMixer(o);[a[0],a[1],a[2]].forEach(g=>g&&g.animations.forEach(c=>hclips[c.name]=c));
    hobj=new T.Group();hobj.add(o);scene.add(hobj);N.hero=true;play("Idle_A")})}
function play(n){if(!hmix||hcur===n||!hclips[n])return;const a=hmix.clipAction(hclips[n]);a.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(.12).play();if(hcur&&hclips[hcur])hmix.clipAction(hclips[hcur]).fadeOut(.12);hcur=n}
function updHero(cx,now){
  if(!hobj)return;const dt=Math.min(.05,(now-lastT)/1000||.016);lastT=now;
  const h=hero,mv=h.on&&ax;let st;if(inv>1.1)st="Hit_A";else if(!h.on)st=h.vy<0?"Jump_Start":"Jump_Idle";else if(mv)st="Running_A";else if(fcd>.12)st="Throw";else st="Idle_A";
  play(st);if(hcur==="Running_A")hmix.timeScale=Math.min(1.6,.6+Math.abs(h.vx)/70);else hmix.timeScale=1;hmix.update(dt);
  const zz=-4,k=(D-zz)/D,X=cx+(h.x-cx)*k,Y=wy(h.y+1,zz),sc=hscale*k;
  hobj.visible=!(inv>0&&Math.floor(inv*12)%2);
  hobj.position.set(X,Y,zz);hobj.rotation.y+=((face>0?1.25:-1.25)-hobj.rotation.y)*.35;
  hobj.scale.set(sc*(1+h.sq),sc*(1-h.sq),sc*(1+h.sq));hobj.children[0].position.y=-hminY}
N.dbg=function(){const o={};for(const k in glb)o[k]={h:glb[k].h,minY:glb[k].minY};return o};
N.frame=function(){
  try{
    if(!ren){if(!window.THREE)return false;
      canvas2d=document.getElementById("cv");if(!canvas2d)return false;wrap=canvas2d.parentNode;
      cvs=document.createElement("canvas");cvs.width=720;cvs.height=460;cvs.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block;z-index:0";
      wrap.insertBefore(cvs,canvas2d);canvas2d.style.position="relative";canvas2d.style.zIndex="1";
      ren=new T.WebGLRenderer({canvas:cvs,antialias:!/iPhone|iPad|Android/i.test(navigator.userAgent),alpha:false,powerPreference:"high-performance"});ren.setPixelRatio(1);ren.setSize(/iPhone|iPad|Android/i.test(navigator.userAgent)?576:720,/iPhone|iPad|Android/i.test(navigator.userAgent)?368:460,false);
      ren.shadowMap.enabled=!/iPhone|iPad|Android/i.test(navigator.userAgent);ren.shadowMap.type=T.PCFSoftShadowMap||2;if(T.SRGBColorSpace)ren.outputColorSpace=T.SRGBColorSpace;
      build();N.ok=true}
    if(typeof mode!=="undefined"&&mode!=="run"){cvs.style.display="none";return false}
    cvs.style.display="block";setLook();
    const cx=Math.round(cam*4)/4+W/2,yc=-(H/2)+LIFT;
    cam3.position.set(cx,yc,D);cam3.lookAt(cx,yc,0);
    /* décalage d'objectif : le plan z=0 garde exactement les coordonnées 2D */
    const px=4,full=460+2*LIFT*px;cam3.aspect=720/full;cam3.setViewOffset(720,full,0,2*LIFT*px,720,460);
    cam3.fov=2*Math.atan((full/px)/2/D)*180/Math.PI;cam3.updateProjectionMatrix();
    sun.position.set(cx-70,70,95);sun.target.position.set(cx,-50,-5);sun.target.updateMatrixWorld();
    /* pièces visibles */
    const seen=new Set();
    for(const p of pcs){if(p.x>cam+W+70||p.x+p.w<cam-70)continue;seen.add(p);let g=pieceMap.get(p);
      if(!g||!g.userData.ok){if(g){scene.remove(g)}g=makePiece(p);pieceMap.set(p,g)}
      g.position.y=0}
    for(const [p,g] of pieceMap){if(!seen.has(p)){scene.remove(g);pieceMap.delete(p)}}
    cells(cx);updHero(cx,performance.now());
    hillMeshes.forEach(m=>{const P=m.userData.P;m.position.x=Math.round(cx/P)*P;m.position.y=wy(m.userData.yy,m.userData.z)-0});
    if(N.ter){N.ter.position.x=cx}
    const t=PN.t||0;
    clouds.forEach(g=>{g.position.x=cx+(((g.userData.ph+t*g.userData.sp*4-cx*.04)%520)+520)%520-260;g.position.y=wy(g.userData.y*.6+4,-230)});
    sunBall.position.set(cx+55,wy(26,-420),-420);moonBall.position.set(cx+55,wy(26,-420),-420);
    window.__pf(ren,scene,cam3);return true
  }catch(e){console.error("N3",e);if(cvs)cvs.style.display="none";return false}
};
})();
