/* rendu simple (la qualité auto a été retirée) */
window.__pf=function(ren,scene,cam){ren.render(scene,cam)};
/* chargement des modèles 3D : 2 à la fois (évite de saturer le téléphone) */
(function(){const T=window.THREE;if(!T||!T.GLTFLoader||T.GLTFLoader.prototype.__q)return;const L=T.GLTFLoader.prototype.load;let busy=0;const q=[];
function next(){while(busy<2&&q.length){const j=q.shift();busy++;let done=0;const fin=()=>{if(!done){done=1;busy--;next()}};
 try{L.call(j.s,j.u,g=>{try{j.a&&j.a(g)}finally{fin()}},j.p,e=>{try{j.e&&j.e(e)}finally{fin()}})}catch(x){fin()}}}
T.GLTFLoader.prototype.load=function(u,a,p,e){q.push({s:this,u:u,a:a,p:p,e:e});next()};T.GLTFLoader.prototype.__q=1})();

/* Pyramide Perdue : décor désertique en vraie 3D (lumière, ombres, relief) sous le jeu.
   Le plan z=0 de la caméra correspond aux coordonnées du jeu (180x115). */
(function(){
"use strict";
const T=window.THREE;if(!T)return;
const N={ok:false,hero:false};window.N3D=N;
const W=180,H=115,GT=8,KK="../common/kk/";
let ren,scene,cam3,sun,hemi,cvs,wrap,canvas2d;
const runMap=new Map(),cellMap=new Map(),cactMap=new Map(),platMap=new Map();
let sandMat,topMat,stoneMat,cactMat,fogCol=new T.Color("#f6dcb0"),sunBall,hillMats=[],hillMeshes=[],ter,cloudMat,clouds=[];
const hs=i=>{const x=Math.sin(i*12.9898+4.1)*43758.5453;return x-Math.floor(x)};
const D=(H/2)/Math.tan(19*Math.PI/180),LIFT=24;
function wy(y2d,z){const yc=-(H/2)+LIFT;return yc+((-y2d)-yc)*(D-z)/D}

function mkTex(kind,bump){
  const S=256,c=document.createElement("canvas");c.width=c.height=S;const g=c.getContext("2d");
  if(kind==="block"){ /* grands blocs de grès */
    g.fillStyle=bump?"#000":"#6a4a22";g.fillRect(0,0,S,S);
    const rh=42;for(let r=0;r<6;r++){const off=(r%2)*40;for(let cI=-1;cI<4;cI++){const x=cI*86+off+hs(r*7+cI)*6,y=r*rh+2,w=82,h=rh-5;
      g.beginPath();g.moveTo(x+6,y);g.lineTo(x+w-6,y);g.quadraticCurveTo(x+w,y,x+w,y+6);g.lineTo(x+w,y+h-6);g.quadraticCurveTo(x+w,y+h,x+w-6,y+h);g.lineTo(x+6,y+h);g.quadraticCurveTo(x,y+h,x,y+h-6);g.lineTo(x,y+6);g.quadraticCurveTo(x,y,x+6,y);
      if(bump){const gr=g.createLinearGradient(x,y,x+w*.3,y+h);gr.addColorStop(0,"#fff");gr.addColorStop(1,"#888");g.fillStyle=gr}
      else{const l=56+hs(r*3+cI*5)*16;const gr=g.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,"hsl(38,62%,"+(l+8)+"%)");gr.addColorStop(1,"hsl(34,55%,"+(l-8)+"%)");g.fillStyle=gr}
      g.fill()}}
    if(!bump){for(let i=0;i<700;i++){g.fillStyle="rgba(90,50,10,"+hs(i)*.14+")";g.fillRect(hs(i+1)*S,hs(i+2)*S,2,2)}}
  }else{ /* sable */
    g.fillStyle=bump?"#777":"#f1d894";g.fillRect(0,0,S,S);
    for(let i=0;i<1100;i++){const x=hs(i)*S,y=hs(i+1)*S;g.fillStyle=bump?(hs(i+3)>.5?"#aaa":"#555"):(hs(i+3)>.5?"#fbe9b0":"#d9b56a");g.fillRect(x,y,1.6,1.2)}
  }
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;if(T.SRGBColorSpace&&!bump)t.colorSpace=T.SRGBColorSpace;return t}
function setUV(geo,w,h,d){const uv=geo.attributes.uv,k=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let v=0;v<4;v++){const i=f*4+v;uv.setXY(i,uv.getX(i)*k[f][0]/24,uv.getY(i)*k[f][1]/24)}uv.needsUpdate=true}

function build(){
  scene=new T.Scene();scene.fog=new T.Fog("#f6dcb0",170,560);
  cam3=new T.PerspectiveCamera(38,W/H,5,900);
  hemi=new T.HemisphereLight("#d8ecff","#a8743a",1.15);scene.add(hemi);
  sun=new T.DirectionalLight("#fff0cc",2.2);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  const sc=sun.shadow.camera;sc.left=-125;sc.right=125;sc.top=100;sc.bottom=-100;sc.near=10;sc.far=420;sun.shadow.bias=-.0006;sun.shadow.normalBias=.3;
  scene.add(sun);scene.add(sun.target);
  stoneMat=new T.MeshLambertMaterial({map:mkTex("block"),bumpMap:mkTex("block",1),bumpScale:2});
  topMat=new T.MeshLambertMaterial({map:mkTex("sand"),bumpMap:mkTex("sand",1),bumpScale:1});
  cactMat=new T.MeshLambertMaterial({color:"#2fa35c"});
  window.PYSKY=[["#58b8f0","#9ad8f4","#fbe3b0","#ffd6a0","#f6dcb0"],["#7a5ad0","#e08ab0","#ffc39a","#ffe0a8","#ffd2a8"],["#241a5a","#4a3a9a","#9a6ac0","#e0a0c0","#b890c8"],["#2a9a8a","#6ad0b8","#d0f0c0","#f8f0b0","#d8eebc"],["#d8602a","#f0a040","#ffd080","#fff0b0","#ffd9a0"],["#0e1a4a","#243a8a","#5a78c8","#a8c0f0","#90a8e0"]];
  window.pySky=function(lv){const P=PYSKY[((lv||1)-1)%PYSKY.length];const c=document.createElement("canvas");c.width=4;c.height=256;const g=c.getContext("2d"),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,P[0]);gr.addColorStop(.45,P[1]);gr.addColorStop(.8,P[2]);gr.addColorStop(1,P[3]);g.fillStyle=gr;g.fillRect(0,0,4,256);const t=new T.CanvasTexture(c);if(T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;scene.background=t;if(scene.fog)scene.fog.color.set(P[4]);window._pyLv=lv||1};
  pySky(1);
  hillMats=["#ecc88a","#e3b772","#d9a65a"].map(c=>new T.MeshLambertMaterial({color:c}));
  hillMats.forEach((m,i)=>m.color.lerp(fogCol,[.5,.3,.12][i]));
  const P=300;[[-210,70,2],[-140,62,5],[-80,56,9]].forEach((o,i)=>{const z=o[0],seg=240,Wd=1100,g=new T.PlaneGeometry(Wd,260,seg,1),pos=g.attributes.position;
    for(let k=0;k<=seg;k++){const x=-Wd/2+k*Wd/seg,h=o[1]*(.5+.34*Math.sin(x*6.2832/P+o[2])+.18*Math.sin(x*6.2832/P*3+o[2]*2.1));pos.setY(k,h);pos.setY(seg+1+k,-230)}
    pos.needsUpdate=true;g.computeVertexNormals();const m=new T.Mesh(g,hillMats[i]);m.position.z=z;m.userData={P,z,yy:[70,76,84][i]};scene.add(m);hillMeshes.push(m)});
  ter=new T.Mesh(new T.BoxGeometry(900,40,70),new T.MeshLambertMaterial({color:"#dca95c"}));ter.position.set(0,-118,-60);ter.receiveShadow=true;scene.add(ter);
  sunBall=new T.Mesh(new T.SphereGeometry(20,24,16),new T.MeshBasicMaterial({color:"#fff2b0",fog:false}));scene.add(sunBall);
  cloudMat=new T.MeshLambertMaterial({color:"#ffffff",emissive:"#ffffff",emissiveIntensity:.3});
  for(let i=0;i<6;i++){const g=new T.Group();for(let k=0;k<5;k++){const s=new T.Mesh(new T.SphereGeometry(7+hs(i*5+k)*6,14,10),cloudMat);s.position.set(k*9-18,hs(i+k)*5,hs(k)*4);s.scale.y=.7;g.add(s)}g.userData={ph:i*171,y:50+hs(i)*50,sp:.4+hs(i+3)*.6};scene.add(g);clouds.push(g)}
  loadHero()}

/* héros : KayKit « Rogue » animé en 3D */
let hmix=null,hobj=null,hclips={},hcur="",hscale=1,hminY=0,lastT=0;
function loadHero(){
  const ld=n=>new Promise(r=>{try{new T.GLTFLoader().load(KK+n+".glb",g=>r(g),undefined,()=>r(null))}catch(e){r(null)}});
  Promise.all([KN.mini(T,"male-g"),KN.mclips(T),Promise.resolve(null)]).then(a=>{
    const ch=a[0];if(!ch)return;const o=ch.scene;o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.frustumCulled=false}});
    o.updateMatrixWorld(true);let mn=1e9,mx=-1e9;o.traverse(m=>{if(!m.isMesh)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,e=m.matrixWorld.elements;for(let i=0;i<8;i++){const x=i&1?bb.max.x:bb.min.x,y=i&2?bb.max.y:bb.min.y,z=i&4?bb.max.z:bb.min.z,v=e[1]*x+e[5]*y+e[9]*z+e[13];if(v<mn)mn=v;if(v>mx)mx=v}});
    hscale=15/((mx-mn)||2);hminY=mn;hmix=new T.AnimationMixer(o);[a[1],a[2]].forEach(g=>g&&g.animations.forEach(c=>hclips[c.name]=c));
    hobj=new T.Group();hobj.add(o);scene.add(hobj);N.hero=true;play("Idle_A")})}
function play(n){if(!hmix||hcur===n||!hclips[n])return;const a=hmix.clipAction(hclips[n]);a.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(.12).play();if(hcur&&hclips[hcur])hmix.clipAction(hclips[hcur]).fadeOut(.12);hcur=n}
function updHero(cx,now){
  if(!hobj)return;const dt=Math.min(.05,(now-lastT)/1000||.016);lastT=now;
  const mv=p.g&&Math.abs(p.vx)>8;let st;if(hurtFlash>0)st="Hit_A";else if(!p.g)st=p.vy<0?"Jump_Start":"Jump_Idle";else if(mv)st="Running_A";else st="Idle_A";
  play(st);hmix.timeScale=(hcur==="Running_A")?Math.min(1.6,.6+Math.abs(p.vx)/45):1;hmix.update(dt);
  const zz=-4,k=(D-zz)/D;hobj.visible=!(inv>0&&Math.floor(inv*12)%2);
  hobj.position.set(cx+(p.x-cx)*k,wy(p.y+.5,zz),zz);hobj.rotation.y+=((p.f>0?1.25:-1.25)-hobj.rotation.y)*.35;
  hobj.scale.setScalar(hscale*k);hobj.children[0].position.y=-hminY}

/* terrain : colonnes regroupées en blocs */
function runs(c0,c1){
  const need=new Set();
  for(let i=c0;i<=c1;){const g=cols[i];if(!g){i++;continue}
    let s=i;while(cols[s-1]&&cols[s-1].gy===g.gy)s--;let j=i;while(cols[j+1]&&cols[j+1].gy===g.gy)j++;const key=s+"_"+g.gy+"_"+j;need.add(key);const i0=i;i=j+1;
    if(!runMap.has(key)){const w=(j-s+1)*GT,x=s*GT,top=g.gy*GT,bh=H+60-top,grp=new T.Group();grp.position.x=x;
      const body=new T.Mesh(new T.BoxGeometry(w,bh,14),stoneMat);setUV(body.geometry,w,bh,14);body.position.set(w/2,-top-bh/2-2,-7.2);body.castShadow=body.receiveShadow=true;grp.add(body);
      const lip=new T.Mesh(new T.BoxGeometry(w+1.2,3,15),[topMat,topMat,topMat,stoneMat,topMat,topMat]);setUV(lip.geometry,w,3,15);lip.position.set(w/2,-top-1.5,-7),lip.castShadow=lip.receiveShadow=true;grp.add(lip);
      /* ruines : colonne brisée sur les longs tronçons */
      if(w>=48&&hs(s*1.7)>.45){const cxp=w*(.3+hs(s)*.4),h=10+hs(s+2)*9,col=new T.Mesh(new T.CylinderGeometry(2.6,3,h,10),stoneMat);col.position.set(cxp,-top+h/2,-9);col.castShadow=col.receiveShadow=true;grp.add(col);
        const cap=new T.Mesh(new T.BoxGeometry(7.5,2,7.5),stoneMat);cap.position.set(cxp,-top+h+1,-9);cap.castShadow=true;grp.add(cap)}
      scene.add(grp);runMap.set(key,grp)}}
  for(const [k,g] of runMap){if(!need.has(k)){scene.remove(g);runMap.delete(k)}}}
function plats3(cx){
  const seen=new Set();for(const q of plats){if(q.x>cx+W+80||q.x+q.w<cx-80)continue;seen.add(q);if(!platMap.has(q)){const g=new T.Group(),w=q.w;g.position.x=q.x;
    const b=new T.Mesh(new T.BoxGeometry(w,5,9),stoneMat);setUV(b.geometry,w,5,9);b.position.set(w/2,-q.y-3.2,-4.4);b.castShadow=b.receiveShadow=true;g.add(b);
    const l=new T.Mesh(new T.BoxGeometry(w+1,2.2,9.8),[topMat,topMat,topMat,stoneMat,topMat,topMat]);setUV(l.geometry,w,2.2,9.8);l.position.set(w/2,-q.y-1.1,-4.4);l.castShadow=l.receiveShadow=true;g.add(l);scene.add(g);platMap.set(q,g)}}
  for(const [q,g] of platMap){if(!seen.has(q)){scene.remove(g);platMap.delete(q)}}}
function cactus(){const g=new T.Group(),m=cactMat,add=(geo,x,y,z)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z||0);o.castShadow=o.receiveShadow=true;g.add(o);return o};
  add(new T.CylinderGeometry(2.4,2.6,15,12),0,7.5);add(new T.SphereGeometry(2.4,12,8),0,15);
  add(new T.CylinderGeometry(1.2,1.3,3.5,10),-3.8,8.2).rotation.z=Math.PI/2;add(new T.CylinderGeometry(1.2,1.3,5.5,10),-5.4,10.8);add(new T.SphereGeometry(1.2,10,8),-5.4,13.6);
  add(new T.CylinderGeometry(1.2,1.3,3.5,10),3.8,6.2).rotation.z=Math.PI/2;add(new T.CylinderGeometry(1.2,1.3,5,10),5.4,8.7);add(new T.SphereGeometry(1.2,10,8),5.4,11.3);
  const fl=new T.Mesh(new T.SphereGeometry(1.1,8,6),new T.MeshLambertMaterial({color:"#ff7ac8"}));fl.position.set(0,16.6,0);g.add(fl);return g}
function cacti3(cx){
  const seen=new Set();for(const k of cacti){if(k.x>cx+W+80||k.x<cx-80)continue;seen.add(k);if(!cactMap.has(k)){const g=cactus(),z=-4,s=(D-z)/D;g.position.set(cx+(k.x+4-cx)*s,wy(k.y,z),z);g.scale.setScalar(s);g.userData.cx0=null;scene.add(g);cactMap.set(k,g)}
    const g=cactMap.get(k),z=-4,s=(D-z)/D;g.position.x=cx+(k.x+4-cx)*s}
  for(const [k,g] of cactMap){if(!seen.has(k)){scene.remove(g);cactMap.delete(k)}}}
function cells(cx){ /* pyramides et dunes lointaines */
  const c0=Math.floor((cx-420)/260),c1=Math.floor((cx+420)/260);
  for(const [k,g] of cellMap){if(k<c0-1||k>c1+1){scene.remove(g);cellMap.delete(k)}}
  for(let c=c0;c<=c1;c++){if(cellMap.has(c))continue;const g=new T.Group(),n=1+(hs(c*3.3)>.55?1:0);
    for(let i=0;i<n;i++){const r=34+hs(c*5+i)*34,h=r*.95,py=new T.Mesh(new T.ConeGeometry(r,h,4),new T.MeshLambertMaterial({color:i?"#d7a45a":"#e6b86c"}));py.rotation.y=Math.PI/4;py.position.set(c*260+30+i*120+hs(c+i)*120,-100+h/2-8,-130-i*40-hs(c*2+i)*40);py.castShadow=false;g.add(py)}
    scene.add(g);cellMap.set(c,g)}}

N.frame=function(){try{if(window.PN&&PN.lv&&window._pyLv!==PN.lv&&window.pySky&&scene)pySky(PN.lv)}catch(e){}
  try{
    if(!ren){canvas2d=document.getElementById("cv");if(!canvas2d||typeof cols==="undefined"||!cols)return false;wrap=canvas2d.parentNode;
      cvs=document.createElement("canvas");cvs.width=720;cvs.height=460;cvs.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block;z-index:0";
      wrap.insertBefore(cvs,canvas2d);canvas2d.style.position="relative";canvas2d.style.zIndex="1";
      ren=new T.WebGLRenderer({canvas:cvs,antialias:!/iPhone|iPad|Android/i.test(navigator.userAgent),alpha:false,powerPreference:"high-performance"});ren.setPixelRatio(1);ren.setSize(/iPhone|iPad|Android/i.test(navigator.userAgent)?576:720,/iPhone|iPad|Android/i.test(navigator.userAgent)?368:460,false);
      ren.shadowMap.enabled=!/iPhone|iPad|Android/i.test(navigator.userAgent);ren.shadowMap.type=T.PCFSoftShadowMap||2;if(T.SRGBColorSpace)ren.outputColorSpace=T.SRGBColorSpace;
      build();N.ok=true}
    const cxl=Math.floor(camX),cx=cxl+W/2,yc=-(H/2)+LIFT;
    cam3.position.set(cx,yc,D);cam3.lookAt(cx,yc,0);
    const px=4,full=460+2*LIFT*px;cam3.aspect=720/full;cam3.setViewOffset(720,full,0,2*LIFT*px,720,460);
    cam3.fov=2*Math.atan((full/px)/2/D)*180/Math.PI;cam3.updateProjectionMatrix();
    sun.position.set(cx-70,70,95);sun.target.position.set(cx,-50,-5);sun.target.updateMatrixWorld();
    const c0=Math.floor(cxl/GT)-3,c1=c0+Math.ceil(W/GT)+8;
    runs(c0,c1);plats3(cx-W/2);cacti3(cx);cells(cx);updHero(cx,performance.now());
    hillMeshes.forEach(m=>{const P=m.userData.P;m.position.x=Math.round(cx/P)*P;m.position.y=wy(m.userData.yy,m.userData.z)});
    ter.position.x=cx;
    const t=PN.t||0;clouds.forEach(g=>{g.position.x=cx+(((g.userData.ph+t*g.userData.sp*4-cx*.04)%520)+520)%520-260;g.position.y=wy(g.userData.y*.6+4,-230);g.position.z=-230});
    sunBall.position.set(cx+48,wy(30,-420),-420);
    window.__pf(ren,scene,cam3);return true
  }catch(e){console.error("N3D",e);if(cvs)cvs.style.display="none";return false}
};
})();
