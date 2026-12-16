/* rendu simple (la qualité auto a été retirée) */
window.__pf=function(ren,scene,cam){ren.render(scene,cam)};
/* chargement des modèles 3D : 2 à la fois (évite de saturer le téléphone) */
(function(){const T=window.THREE;if(!T||!T.GLTFLoader||T.GLTFLoader.prototype.__q)return;const L=T.GLTFLoader.prototype.load;let busy=0;const q=[];
function next(){while(busy<2&&q.length){const j=q.shift();busy++;let done=0;const fin=()=>{if(!done){done=1;busy--;next()}};
 try{L.call(j.s,j.u,g=>{try{j.a&&j.a(g)}finally{fin()}},j.p,e=>{try{j.e&&j.e(e)}finally{fin()}})}catch(x){fin()}}}
T.GLTFLoader.prototype.load=function(u,a,p,e){q.push({s:this,u:u,a:a,p:p,e:e});next()};T.GLTFLoader.prototype.__q=1})();

/* Quatuor Élémentaire — rendu 3D (lumière, ombres, relief). Le plan z=0 = coordonnées 2D du jeu (180x115). */
(function(){
"use strict";
const T=window.THREE;if(!T){window.G3={ready:()=>false,frame:()=>false};return}
const N=window.G3={};
const D=(H/2)/Math.tan(19*Math.PI/180),LIFT=24;
let decor,ren,scene,cam3,sun,hemi,cvs,canvas2d,wrap,okInit=false,heroesReady=false;
const glb={},hero=[],tileM=new Map(),parts=[],bolts=[],anims=[];
let stat,dyn,stoneMat,grassMat,woodMat,iceMat,waterMat,vineMat,sparkGeo,sparkMats={},hillMeshes=[],hillMats=[],ter,cellMap=new Map(),curTheme=-1,fogCol=new T.Color("#cfe8f6"),sunBall;
let gemMeshes=[],objMeshes=[],exitG,cpMeshes=[],lastT=0,tnow=0;
const gdirF=1;const hs=i=>{const x=Math.sin(i*12.9898+4.1)*43758.5453;return x-Math.floor(x)};
function wy(y2d,z){const yc=-(H/2)+LIFT;return yc+((-y2d)-yc)*(D-z)/D}

function mkTex(kind,bump){
  const S=256,c=document.createElement("canvas");c.width=c.height=S;const g=c.getContext("2d");
  if(kind==="rock"){g.fillStyle=bump?"#000":"#2b1a12";g.fillRect(0,0,S,S);
    for(let i=0;i<46;i++){const w=34+hs(i)*34,h=24+hs(i+9)*20,x=hs(i+3)*S,y=hs(i+5)*S;for(const ox of[-S,0,S])for(const oy of[-S,0,S]){const cx=x+ox,cy=y+oy;if(cx<-w||cx>S+w||cy<-h||cy>S+h)continue;g.beginPath();g.ellipse(cx,cy,w/2,h/2,0,0,6.3);
      if(bump){const gr=g.createRadialGradient(cx,cy,2,cx,cy,w/2);gr.addColorStop(0,"#fff");gr.addColorStop(1,"#555");g.fillStyle=gr}else g.fillStyle="hsl("+(22+hs(i)*12)+","+(32+hs(i+2)*14)+"%,"+(36+hs(i+4)*22)+"%)";g.fill()}}}
  else if(kind==="grass"){g.fillStyle=bump?"#777":"#ffffff";g.fillRect(0,0,S,S);for(let i=0;i<900;i++){const x=hs(i)*S,y=hs(i+1)*S,l=3+hs(i+2)*7;g.strokeStyle=bump?(hs(i+3)>.5?"#fff":"#222"):(hs(i+3)>.5?"rgba(255,255,255,.5)":"rgba(0,40,0,.25)");g.lineWidth=1.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+(hs(i+4)-.5)*3,y-l);g.stroke()}}
  else{g.fillStyle="#b9782f";g.fillRect(0,0,S,S);for(let r=0;r<4;r++){g.fillStyle=r%2?"#a56a26":"#c98a3c";g.fillRect(0,r*64+2,S,60);g.fillStyle="rgba(60,30,5,.5)";g.fillRect(0,r*64,S,3)}g.strokeStyle="rgba(60,30,5,.6)";g.lineWidth=5;g.strokeRect(6,6,S-12,S-12);g.beginPath();g.moveTo(6,6);g.lineTo(S-6,S-6);g.moveTo(S-6,6);g.lineTo(6,S-6);g.stroke()}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;if(T.SRGBColorSpace&&!bump)t.colorSpace=T.SRGBColorSpace;return t}
function setUV(geo,w,h,d){const uv=geo.attributes.uv,k=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let v=0;v<4;v++){const i=f*4+v;uv.setXY(i,uv.getX(i)*k[f][0]/22,uv.getY(i)*k[f][1]/22)}uv.needsUpdate=true}
const lamb=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:c},o||{}));

function init(){
  scene=new T.Scene();scene.fog=new T.Fog("#cfe8f6",150,520);cam3=new T.PerspectiveCamera(38,W/H,5,900);
  hemi=new T.HemisphereLight("#cfe9ff","#7c6a48",1.05);scene.add(hemi);
  sun=new T.DirectionalLight("#fff2d2",2.1);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const sc=sun.shadow.camera;sc.left=-125;sc.right=125;sc.top=100;sc.bottom=-100;sc.near=10;sc.far=420;sun.shadow.bias=-.0006;sun.shadow.normalBias=.3;scene.add(sun);scene.add(sun.target);
  stoneMat=new T.MeshLambertMaterial({map:mkTex("rock"),bumpMap:mkTex("rock",1),bumpScale:2.4});
  grassMat=new T.MeshLambertMaterial({map:mkTex("grass"),bumpMap:mkTex("grass",1),bumpScale:1.2,color:"#79d44a"});
  woodMat=new T.MeshLambertMaterial({map:mkTex("wood")});
  iceMat=lamb("#bfe8ff",{transparent:true,opacity:.82,emissive:"#5fb4ff",emissiveIntensity:.25});
  waterMat=lamb("#3da8ff",{transparent:true,opacity:.75,emissive:"#1a6ad0",emissiveIntensity:.3});
  vineMat=lamb("#3fbf48");
  sparkGeo=new T.SphereGeometry(1,8,6);
  hillMats=[0,1,2].map(()=>lamb("#9ccbea"));
  const P=300;[[-210,70,2,66],[-140,62,5,72],[-80,56,9,80]].forEach((o,i)=>{const z=o[0],seg=240,Wd=1100,g=new T.PlaneGeometry(Wd,260,seg,1),pos=g.attributes.position;
    for(let k=0;k<=seg;k++){const x=-Wd/2+k*Wd/seg,h=o[1]*(.5+.34*Math.sin(x*6.2832/P+o[2])+.18*Math.sin(x*6.2832/P*3+o[2]*2.1));pos.setY(k,h);pos.setY(seg+1+k,-230)}
    pos.needsUpdate=true;g.computeVertexNormals();const m=new T.Mesh(g,hillMats[i]);m.position.z=z;m.userData={P,z,yy:o[3]};scene.add(m);hillMeshes.push(m)});
  ter=new T.Mesh(new T.BoxGeometry(900,40,70),lamb("#3f9a58"));ter.position.set(0,-118,-60);ter.receiveShadow=true;scene.add(ter);
  sunBall=new T.Mesh(new T.SphereGeometry(20,24,16),new T.MeshBasicMaterial({color:"#fff6c2",fog:false}));scene.add(sunBall);
  stat=new T.Group();dyn=new T.Group();scene.add(stat);scene.add(dyn);
  ["tree","tree-pine-small"].forEach(n=>{new T.GLTFLoader().load(GL+n+".glb",gl=>{const o=gl.scene;o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});o.updateMatrixWorld(true);let mn=1e9,mx=-1e9;o.traverse(m=>{if(!m.isMesh)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,e=m.matrixWorld.elements;for(let i=0;i<8;i++){const x=i&1?bb.max.x:bb.min.x,y=i&2?bb.max.y:bb.min.y,z=i&4?bb.max.z:bb.min.z,v=e[1]*x+e[5]*y+e[9]*z+e[13];if(v<mn)mn=v;if(v>mx)mx=v}});glb[n]={o,h:(mx-mn)||1,minY:mn}},undefined,()=>{})});
  /* héros */
  const ld=n=>new Promise(r=>{try{new T.GLTFLoader().load(KK+n+".glb",g=>r(g),undefined,()=>r(null))}catch(e){r(null)}});
  Promise.all([KN.mclips(T),Promise.resolve(null),KN.mini(T,"robot")]).then(a=>{
    const clips={};[a[0],a[1]].forEach(g=>g&&g.animations.forEach(c=>clips[c.name]=c));
    [{col:"#6ad0ff"}].forEach((h,i)=>{const ch=a[2+0];if(!ch)return;const o=ch.scene;o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.frustumCulled=false}});o.updateMatrixWorld(true);let mn=1e9,mx=-1e9;
      o.traverse(m=>{if(!m.isMesh)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,e=m.matrixWorld.elements;for(let q=0;q<8;q++){const x=q&1?bb.max.x:bb.min.x,y=q&2?bb.max.y:bb.min.y,z=q&4?bb.max.z:bb.min.z,v=e[1]*x+e[5]*y+e[9]*z+e[13];if(v<mn)mn=v;if(v>mx)mx=v}});
      const grp=new T.Group();grp.add(o);o.position.y=-mn;const sc=15/((mx-mn)||2);grp.scale.setScalar(sc);
      const wrapG=new T.Group();wrapG.add(grp);
      const ring=new T.Mesh(new T.CylinderGeometry(6.5,6.5,.5,24),new T.MeshBasicMaterial({color:"#6ad0ff",transparent:true,opacity:.85}));ring.position.y=.3;ring.visible=false;wrapG.add(ring);
      const mix=new T.AnimationMixer(o);wrapG.visible=false;scene.add(wrapG);hero[i]={g:wrapG,mix,clips,cur:"",grp,sc,ring}});
    heroesReady=!!hero[0]});

  /* ---- décor propre à ce jeu ---- */
  hillMeshes.forEach(m=>m.visible=false);ter.visible=false;sunBall.visible=false;
  const mt=(k)=>{const S=256,c=document.createElement("canvas");c.width=c.height=S;const g=c.getContext("2d");
    if(k==="metal"){g.fillStyle="#2a3550";g.fillRect(0,0,S,S);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?"#34425f":"#2c3a58";g.fillRect(x*64+2,y*64+2,60,60);g.strokeStyle="#5fd0ff";g.globalAlpha=.55;g.lineWidth=2;g.strokeRect(x*64+8,y*64+8,48,48);g.globalAlpha=1;g.fillStyle="#7a8aa8";for(const[ox,oy]of[[8,8],[56,8],[8,56],[56,56]]){g.beginPath();g.arc(x*64+ox,y*64+oy,2.5,0,6.3);g.fill()}}}
    else if(k==="brass"){g.fillStyle="#8a5a1a";g.fillRect(0,0,S,S);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const gr=g.createLinearGradient(0,y*64,0,y*64+64);gr.addColorStop(0,"#d9a43c");gr.addColorStop(1,"#a8741e");g.fillStyle=gr;g.fillRect(x*64+3,y*64+3,58,58);g.fillStyle="#5a3a0a";for(const[ox,oy]of[[10,10],[54,10],[10,54],[54,54]]){g.beginPath();g.arc(x*64+ox,y*64+oy,3,0,6.3);g.fill()}g.strokeStyle="rgba(60,30,0,.55)";g.lineWidth=2;g.strokeRect(x*64+3,y*64+3,58,58)}}
    else{g.fillStyle="#fff";g.fillRect(0,0,S,S)}
    const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;if(T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;return t};
  stoneMat.map=mt("space"==="space"?"metal":"brass");stoneMat.bumpMap=null;stoneMat.needsUpdate=true;
  grassMat.map=mt("lip");grassMat.bumpMap=null;grassMat.emissive=new T.Color("space"==="space"?"#1a8ab0":"#8a5a10");grassMat.needsUpdate=true;
  decor=new T.Group();scene.add(decor);

  const mcache={};const getM=(u,cb)=>{const c=mcache[u];if(c&&c.scene){cb(c.scene.clone(true))}else if(c){c.cbs.push(cb)}else{mcache[u]={cbs:[cb]};new T.GLTFLoader().load(u,gl=>{const cbs=mcache[u].cbs;mcache[u]={scene:gl.scene};cbs.forEach((f,i)=>f(i?gl.scene.clone(true):gl.scene))},undefined,()=>{})}};
  const addModel=(u,x,y2,z,Hh,o)=>{o=o||{};getM(u,m=>{m.traverse(q=>{if(q.isMesh){q.castShadow=false;q.receiveShadow=false;q.frustumCulled=true}});m.updateMatrixWorld(true);
    let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];m.traverse(q=>{if(!q.isMesh)return;const g=q.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,e=q.matrixWorld.elements;for(let i=0;i<8;i++){const X=i&1?bb.max.x:bb.min.x,Y=i&2?bb.max.y:bb.min.y,Z=i&4?bb.max.z:bb.min.z;const v=[e[0]*X+e[4]*Y+e[8]*Z+e[12],e[1]*X+e[5]*Y+e[9]*Z+e[13],e[2]*X+e[6]*Y+e[10]*Z+e[14]];for(let k=0;k<3;k++){if(v[k]<a[k])a[k]=v[k];if(v[k]>b[k])b[k]=v[k]}}});
    const inner=new T.Group();inner.add(m);m.position.set(-(a[0]+b[0])/2,-a[1],-(a[2]+b[2])/2);const w=new T.Group();w.add(inner);const base=o.w?o.w/((b[0]-a[0])||1):Hh/((b[1]-a[1])||1);
    w.scale.setScalar(base*(D-z)/D);w.position.set(x,wy(y2,z),z);if(o.ry)inner.rotation.y=o.ry;if(o.rz)w.rotation.z=o.rz;if(o.sp){w.userData.sp=o.sp;w.userData.spy=1}(o.grp||decor).add(w)})};
  const st=new T.Group();for(let i=0;i<170;i++){const m=new T.Mesh(new T.SphereGeometry(.5+hs(i+7)*.8,6,4),new T.MeshBasicMaterial({color:hs(i)>.6?"#bfe0ff":"#ffffff",fog:false}));m.position.set(-420+hs(i*3)*840,-140+hs(i*5)*170,-340);st.add(m)}decor.add(st);scene.fog.near=260;scene.fog.far=800;
  const PS="../common/space/";
  [["k_satelliteDish_large",10,92,-110,24],["k_hangar_roundGlass",75,96,-170,26],["b_windturbine_tall",125,96,-150,40],["k_structure_detailed",170,96,-130,26],["b_lander_A",220,96,-100,18],["k_machine_generatorLarge",262,96,-150,18],["b_cargodepot_A",305,96,-120,20],["k_hangar_largeA",-45,96,-160,24],["b_basemodule_A",-95,96,-110,18]].forEach(q=>addModel(PS+q[0]+".glb",q[1],q[2],q[3],q[4]));
  [["k_craft_speederA",30,40,-70,8,.5],["k_craft_racer",115,34,-85,9,-.4],["k_craft_miner",195,44,-90,10,.3],["k_craft_speederC",275,36,-75,8,-.6],["k_meteor_detailed",58,70,-95,9,.6],["k_meteor_detailed",150,60,-120,12,-.3],["k_meteor",238,72,-100,10,.5],["k_meteor_detailed",-18,56,-130,13,.3],["k_rock_crystalsLargeA",92,96,-80,14,0],["k_rock_crystalsLargeB",205,96,-85,14,0],["k_meteor",330,64,-110,12,-.4]].forEach(q=>addModel(PS+q[0]+".glb",q[1],q[2],q[3],q[4],{sp:q[5],ry:hs(q[1])*6}));
  okInit=true}
function playH(h,n){if(h.cur===n||!h.clips[n])return;const a=h.mix.clipAction(h.clips[n]);a.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(.12).play();if(h.cur&&h.clips[h.cur])h.mix.clipAction(h.clips[h.cur]).fadeOut(.12);h.cur=n}

function theme(n){if(curTheme===n)return;curTheme=n;const th=THEMES[n];
  const c=document.createElement("canvas");c.width=4;c.height=256;const g=c.getContext("2d"),gr2=g.createLinearGradient(0,0,0,256);gr2.addColorStop(0,th.top);gr2.addColorStop(1,th.bot);g.fillStyle=gr2;g.fillRect(0,0,4,256);const t=new T.CanvasTexture(c);if(T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;scene.background=t;
  fogCol.set(th.fog);scene.fog.color.copy(fogCol);sun.color.set(th.sc);sun.intensity=th.si;hemi.groundColor.set(th.hg);hemi.intensity=n===2?.8:1.05;
  hillMats.forEach((m,i)=>{m.color.set(th.hill[i]).lerp(fogCol,[.4,.22,.06][i])});grassMat.color.set(th.ground);ter.material.color.set(th.hill[2]);sunBall.visible=false;sunBall.material.color.set(n===1?"#ffd27a":"#fff6c2")}

function clearGroup(g){while(g.children.length)g.remove(g.children[0])}
function box(w,h,d,mat,x,y,z,sh){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=sh!==false;m.receiveShadow=true;return m}
N.rebuild=function(){
  if(!okInit)return;theme(L.theme);clearGroup(stat);clearGroup(dyn);gemMeshes=[];cpMeshes=[];
  const S=(c,r)=>r>=0&&r<ROWS&&c>=0&&c<L.w&&L.g[r][c]==="#";
  for(let r=0;r<ROWS;r++){let c=0;while(c<L.w){if(L.g[r][c]!=="#"){c++;continue}let c2=c;while(c2+1<L.w&&L.g[r][c2+1]==="#")c2++;const w=(c2-c+1)*GT;
    const b=box(w,GT,14,stoneMat,c*GT+w/2,-(r*GT+GT/2),-7);setUV(b.geometry,w,GT,14);stat.add(b);
    if(r===ROWS-1){const f=box(w,40,14,stoneMat,c*GT+w/2,-(ROWS*GT)-20,-7);setUV(f.geometry,w,40,14);stat.add(f)}
    if(r===0){const f=box(w,40,14,stoneMat,c*GT+w/2,20,-7);setUV(f.geometry,w,40,14);stat.add(f)}
    for(const side of[-1,1]){let k=c;while(k<=c2){if(!S(k,r+side)){let k2=k;while(k2+1<=c2&&!S(k2+1,r+side))k2++;const lw=(k2-k+1)*GT+.8,yy=side<0?-(r*GT)-1.5:-((r+1)*GT)+1.5;
      const lp=box(lw,3.2,15.4,[grassMat,grassMat,grassMat,grassMat,grassMat,grassMat],k*GT+lw/2-.4,yy,-6.9);setUV(lp.geometry,lw,3.2,15.4);stat.add(lp);k=k2+1}else k++}}
    c=c2+1}}
  for(let r=0;r<ROWS;r++)for(let c=0;c<L.w;c++){const ch=L.g[r][c];if(ch!=="^"&&ch!=="V")continue;const g=new T.Group(),up=ch==="^";g.position.set(c*GT+4,up?-(r*GT+GT-.2):-(r*GT+.2),-5);
    for(let i=-1;i<=1;i++){const sp=new T.Mesh(new T.ConeGeometry(1.5,5.8,6),lamb("#d4d8e8",{emissive:"#6a6ab0",emissiveIntensity:.25}));sp.position.set(i*2.4,up?2.9:-2.9,0);if(!up)sp.rotation.z=Math.PI;sp.castShadow=true;g.add(sp)}stat.add(g)}
  L.gems.forEach(gm=>{const m=box(3.6,3.6,3.6,new T.MeshLambertMaterial({color:"#3fe0ff",emissive:"#18a8d0",emissiveIntensity:.8}),gm.c*GT+4,-(gm.r*GT+4),-4);m.rotation.set(.6,.78,.4);m.scale.set(1,1.5,1);dyn.add(m);gm.mesh=m;gemMeshes.push(gm)});
  L.cps.forEach(q=>{const g=new T.Group();g.position.set(q.c*GT+4,-96,-6);const pole=new T.Mesh(new T.CylinderGeometry(.5,.5,14,6),lamb("#e8e8f0"));pole.position.y=7;g.add(pole);const fl=box(7,4.5,.4,lamb("#ff4f8b"),3.6,11.5,0);g.add(fl);dyn.add(g);q.mesh=g;q.flag=fl});
  exitG=new T.Group();exitG.position.set(L.exit*GT+4,-(6*GT),-5);const ring=new T.Mesh(new T.CylinderGeometry(11,11,2.4,28),lamb("#ffffff",{emissive:"#a070ff",emissiveIntensity:.6}));ring.rotation.x=Math.PI/2;exitG.add(ring);
  const disc=new T.Mesh(new T.CylinderGeometry(8.6,8.6,.6,28),new T.MeshBasicMaterial({color:"#c9a0ff",transparent:true,opacity:.75}));disc.rotation.x=Math.PI/2;disc.position.z=.2;exitG.add(disc);exitG.userData.disc=disc;dyn.add(exitG);
  cellMap.forEach(g=>scene.remove(g));cellMap.clear()}
N.dbg=()=>hero;N.ready=()=>okInit&&heroesReady;

/* --- effets --- */
function spark(x,y,col,n,sp,life,z){for(let i=0;i<n;i++){const m=new T.Mesh(sparkGeo,new T.MeshBasicMaterial({color:col,transparent:true,opacity:1}));m.scale.setScalar(.5+Math.random()*1.1);m.position.set(x,-y,z==null?-3:z);scene.add(m);parts.push({m,vx:(Math.random()-.5)*sp,vy:Math.random()*sp*.9,vz:(Math.random()-.5)*sp*.3,l:life*(.6+Math.random()*.6),a:0})}}
N.gem=g=>{if(g.mesh)dyn.remove(g.mesh);spark(g.c*GT+4,g.r*GT+4,"#3fe0ff",10,30,.6,-3)};
function fxIn(){fx.forEach(f=>{if(f.d3)return;f.d3=1;if(f.k==="puff")spark(f.x,f.y-1,"#e8e0d0",6,22,.45,-3);else if(f.k==="burst")spark(f.x,f.y,f.col,16,44,.7,-3)})}
const boltMesh=[];

function cells(cx){const c0=Math.floor((cx-150)/46),c1=Math.floor((cx+150)/46);for(const[k,g]of cellMap){if(k<c0-1||k>c1+1){scene.remove(g);cellMap.delete(k)}}
  for(let c=c0;c<=c1;c++){if(cellMap.has(c))continue;if(!glb.tree||!glb["tree-pine-small"])return;const g=new T.Group(),n=1+Math.floor(hs(c*3.1)*2.2);
    for(let i=0;i<n;i++){const pine=hs(c*7+i)>.5,G=pine?glb["tree-pine-small"]:glb.tree,hh=30+hs(c+i*9)*26,s=hh/G.h,o=G.o.clone(true);o.scale.setScalar(s);o.position.set(c*46+hs(c*2+i)*46,-98-G.minY*s,-24-hs(c*5+i)*30);o.rotation.y=hs(c+i)*6.28;g.add(o)}
    scene.add(g);cellMap.set(c,g)}}

N.frame=function(){
  try{
    if(!ren){if(!T||!document.getElementById("cv"))return false;canvas2d=document.getElementById("cv");wrap=canvas2d.parentNode;
      cvs=document.createElement("canvas");cvs.width=720;cvs.height=460;cvs.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block;z-index:0";
      wrap.insertBefore(cvs,canvas2d);canvas2d.style.position="relative";canvas2d.style.zIndex="1";
      ren=new T.WebGLRenderer({canvas:cvs,antialias:!/iPhone|iPad|Android/i.test(navigator.userAgent),alpha:false,powerPreference:"high-performance"});ren.setPixelRatio(1);ren.setSize(/iPhone|iPad|Android/i.test(navigator.userAgent)?576:720,/iPhone|iPad|Android/i.test(navigator.userAgent)?368:460,false);ren.shadowMap.enabled=!/iPhone|iPad|Android/i.test(navigator.userAgent);ren.shadowMap.type=T.PCFSoftShadowMap||2;if(T.SRGBColorSpace)ren.outputColorSpace=T.SRGBColorSpace;
      init();if(L)N.rebuild()}
    if(!N.ready()||!L){return false}
    if(!stat.children.length)N.rebuild();
    const now=performance.now(),dt=Math.min(.05,(now-lastT)/1000||.016);lastT=now;tnow+=dt;
    const cxl=Math.round(camX*4)/4+(shake>0?(Math.random()-.5)*1.6:0),cx=cxl+W/2,yc=-(H/2)+LIFT;
    cam3.position.set(cx,yc,D);cam3.lookAt(cx,yc,0);const px=4,full=460+2*LIFT*px;cam3.aspect=720/full;cam3.setViewOffset(720,full,0,2*LIFT*px,720,460);cam3.fov=2*Math.atan((full/px)/2/D)*180/Math.PI;cam3.updateProjectionMatrix();
    sun.position.set(cx-70,70,95);sun.target.position.set(cx,-50,-5);sun.target.updateMatrixWorld();
    /* héros actif */
    const k=(D-1)/D;
    const h=hero[0];h.g.visible=true;
    {const mv=p.on&&Math.abs(p.vx)>8;let st="Idle_A";if(deadT>0)st="Hit_A";else if(!p.on)st="Jump_Idle";else if(mv)st="Running_A";
      playH(h,st);h.mix.timeScale=st==="Running_A"?Math.min(1.6,.6+Math.abs(p.vx)/45):1;h.mix.update(dt);
      const fy=p.y-(flipA>1.57?0:0);const feet=p.y-HH*(flipA/Math.PI);
      h.g.position.set(cx+(p.x-cx)*k,wy(feet-(gdir>0?1.4:-1.4),1),1);h.g.scale.setScalar(k);h.g.rotation.z=flipA;if(p.on&&Math.abs(p.vx)>8)h.g.position.y+=Math.abs(Math.sin(tnow*14))*1.1*(gdir>0?1:-1);if(!p.on)h.g.rotation.x=0;h.grp.rotation.y+=(((p.f*(flipA>1.57?-1:1))>0?1.25:-1.25)-h.grp.rotation.y)*.35;h.ring.material.opacity=.6+.3*Math.sin(tnow*6)}
    {let shad=N.__s;if(!shad){shad=N.__s=new T.Mesh(new T.CylinderGeometry(1,1,.05,24),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.4,depthWrite:false}));shad.renderOrder=2;scene.add(shad)};const c0=Math.floor(p.x/GT),dn=gdir>0,ft=p.y-HH*(flipA/Math.PI);let sr=-1;
     if(dn){for(let q=Math.max(0,Math.floor((ft+.5)/GT));q<ROWS;q++){if(L.g[q]&&L.g[q][c0]==="#"){sr=q;break}}}else{for(let q=Math.min(ROWS-1,Math.floor((ft-.5)/GT));q>=0;q--){if(L.g[q]&&L.g[q][c0]==="#"){sr=q;break}}}
     if(sr<0){shad.visible=false}else{const gy=dn?sr*GT:(sr+1)*GT,hh=Math.abs(gy-ft),f=Math.max(.3,1-hh/60),kz=(D+1)/D;shad.visible=true;shad.position.set(cx+(p.x-cx)*kz,-gy+(dn?.4:-.4),-1);shad.scale.set(4.8*f,1,3.4*f);shad.material.opacity=.15+.3*f}}
    /* animations d'objets */
    gemMeshes.forEach(g=>{if(!g.got&&g.mesh){g.mesh.rotation.y+=dt*2.4;g.mesh.position.y=-(g.r*GT+4)+Math.sin(tnow*3+g.c)*1}});
    if(exitG){exitG.userData.disc.rotation.z+=dt*1.5;exitG.userData.disc.material.opacity=.55+.25*Math.sin(tnow*4)}
    L.cps.forEach(q=>{if(q.flag)q.flag.material.color.set(q.on?"#5fff7a":"#ff4f8b")});
    
    for(let i=anims.length-1;i>=0;i--){const a=anims[i];a.t+=dt;if(a.t<0)continue;const kk=Math.min(1,a.t/a.d);a.f(kk);if(kk>=1)anims.splice(i,1)}
    fxIn();for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.a+=dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.m.position.z+=q.vz*dt;q.vy-=26*dt;q.m.material.opacity=Math.max(0,1-q.a/q.l);q.m.scale.multiplyScalar(.985);if(q.a>q.l){scene.remove(q.m);q.m.material.dispose();parts.splice(i,1)}}
    /* éclairs */
    boltMesh.forEach(m=>scene.remove(m));boltMesh.length=0;for(let i=bolts.length-1;i>=0;i--){const b=bolts[i];b.t+=dt;if(b.t>b.d){bolts.splice(i,1);continue}
      let px0=b.x0,py0=b.y0;const n=7;for(let s=1;s<=n;s++){const f=s/n,tx=b.x0+(b.x1-b.x0)*f+(s<n?(Math.random()-.5)*7:0),ty=b.y0+(b.y1-b.y0)*f+(s<n?(Math.random()-.5)*7:0),dx=tx-px0,dy=ty-py0,len=Math.hypot(dx,dy)||1;
        const m=new T.Mesh(new T.BoxGeometry(len,1.2,1.2),new T.MeshBasicMaterial({color:"#fff7a0"}));m.position.set((px0+tx)/2,-(py0+ty)/2,-3);m.rotation.z=-Math.atan2(dy,dx);scene.add(m);boltMesh.push(m);px0=tx;py0=ty}}
    
    decor&&(decor.position.x=cx*.8,decor.children.forEach(c=>{if(c.userData.sp)c.children[0].rotation.y+=c.userData.sp*dt}));hillMeshes.forEach(m=>{const P=m.userData.P;m.position.x=Math.round(cx/P)*P;m.position.y=wy(m.userData.yy,m.userData.z)});ter.position.x=cx;sunBall.position.set(cx+55,wy(26,-420),-420);
    window.__pf(ren,scene,cam3);return true
  }catch(e){console.error("G3",e);N.err=String(e&&e.message||e).slice(0,120);return false}};
})();
