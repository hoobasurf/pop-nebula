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
let ren,scene,cam3,sun,hemi,cvs,canvas2d,wrap,okInit=false,heroesReady=false;
const glb={},hero=[],tileM=new Map(),parts=[],bolts=[],anims=[];
let stat,dyn,stoneMat,grassMat,woodMat,iceMat,waterMat,vineMat,sparkGeo,sparkMats={},hillMeshes=[],hillMats=[],clouds=[],cloudMat=null,ter,cellMap=new Map(),curTheme=-1,fogCol=new T.Color("#cfe8f6"),sunBall;
let gemMeshes=[],objMeshes=[],exitG,cpMeshes=[],lastT=0,tnow=0;
const hs=i=>{const x=Math.sin(i*12.9898+4.1)*43758.5453;return x-Math.floor(x)};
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
  hillMats=[0,1,2,3,4].map(()=>lamb("#9ccbea"));
  const P=300;[[-210,70,2,66],[-140,62,5,72],[-80,56,9,80],[-330,98,1,58],[-110,52,7,88]].forEach((o,i)=>{const z=o[0],seg=240,Wd=1100,g=new T.PlaneGeometry(Wd,260,seg,1),pos=g.attributes.position;
    for(let k=0;k<=seg;k++){const x=-Wd/2+k*Wd/seg,h=o[1]*(.5+.34*Math.sin(x*6.2832/P+o[2])+.18*Math.sin(x*6.2832/P*3+o[2]*2.1));pos.setY(k,h);pos.setY(seg+1+k,-230)}
    pos.needsUpdate=true;g.computeVertexNormals();const m=new T.Mesh(g,hillMats[i]);m.position.z=z;m.userData={P,z,yy:o[3]};scene.add(m);hillMeshes.push(m)});
  ter=new T.Mesh(new T.BoxGeometry(900,40,70),lamb("#3f9a58"));ter.position.set(0,-118,-60);ter.receiveShadow=true;scene.add(ter);
  cloudMat=new T.MeshBasicMaterial({color:"#ffffff",transparent:true,opacity:.88,fog:false,depthWrite:false});
  [[-300,22,5,14,.9],[-220,34,7,11,1.5],[-160,16,10,8,2.4]].forEach((o,li)=>{for(let i=0;i<4;i++){const g=new T.Group();for(let j=0;j<4;j++){const m=new T.Mesh(new T.SphereGeometry(1,10,8),cloudMat);const r=o[3]*(.55+.3*Math.sin(i*2.1+j*1.7+li));m.scale.set(r*1.5,r*.8,r*.6);m.position.set((j-1.5)*o[3]*.9,Math.sin(j*1.3+i)*o[3]*.25,0);g.add(m)}
    g.userData={x0:i*225+li*70,y:o[1]+((i*37)%13),z:o[0],sp:o[4],S:900};scene.add(g);clouds.push(g)}});
  sunBall=new T.Mesh(new T.SphereGeometry(20,24,16),new T.MeshBasicMaterial({color:"#fff6c2",fog:false}));scene.add(sunBall);
  stat=new T.Group();dyn=new T.Group();scene.add(stat);scene.add(dyn);
  ["tree","tree-pine-small"].forEach(n=>{new T.GLTFLoader().load(GL+n+".glb",gl=>{const o=gl.scene;o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});o.updateMatrixWorld(true);let mn=1e9,mx=-1e9;o.traverse(m=>{if(!m.isMesh)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,e=m.matrixWorld.elements;for(let i=0;i<8;i++){const x=i&1?bb.max.x:bb.min.x,y=i&2?bb.max.y:bb.min.y,z=i&4?bb.max.z:bb.min.z,v=e[1]*x+e[5]*y+e[9]*z+e[13];if(v<mn)mn=v;if(v>mx)mx=v}});glb[n]={o,h:(mx-mn)||1,minY:mn}},undefined,()=>{})});
  /* héros */
  const ld=n=>new Promise(r=>{try{new T.GLTFLoader().load(KK+n+".glb",g=>r(g),undefined,()=>r(null))}catch(e){r(null)}});
  Promise.all([KN.mclips(T),Promise.resolve(null),...HEROES.map(h=>KN.mini(T,h.kn))]).then(a=>{
    const clips={};[a[0],a[1]].forEach(g=>g&&g.animations.forEach(c=>clips[c.name]=c));
    HEROES.forEach((h,i)=>{const ch=a[2+i];if(!ch)return;const o=ch.scene;o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.frustumCulled=false}});o.updateMatrixWorld(true);let mn=1e9,mx=-1e9;
      o.traverse(m=>{if(!m.isMesh)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,e=m.matrixWorld.elements;for(let q=0;q<8;q++){const x=q&1?bb.max.x:bb.min.x,y=q&2?bb.max.y:bb.min.y,z=q&4?bb.max.z:bb.min.z,v=e[1]*x+e[5]*y+e[9]*z+e[13];if(v<mn)mn=v;if(v>mx)mx=v}});
      const grp=new T.Group();grp.add(o);o.position.y=-mn;const sc=15/((mx-mn)||2);grp.scale.setScalar(sc);
      const wrapG=new T.Group();wrapG.add(grp);
      const ring=new T.Mesh(new T.CylinderGeometry(6.5,6.5,.5,24),new T.MeshBasicMaterial({color:h.col,transparent:true,opacity:.85}));ring.position.y=.3;ring.visible=false;wrapG.add(ring);
      const mix=new T.AnimationMixer(o);wrapG.visible=false;scene.add(wrapG);hero[i]={g:wrapG,mix,clips,cur:"",grp,sc,ring}});
    heroesReady=hero.filter(Boolean).length===4;if(heroesReady)hero[0]&&(hero[0].g.visible=true)});
  okInit=true}
function playH(h,n){if(h.cur===n||!h.clips[n])return;const a=h.mix.clipAction(h.clips[n]);a.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(.12).play();if(h.cur&&h.clips[h.cur])h.mix.clipAction(h.clips[h.cur]).fadeOut(.12);h.cur=n}

function theme(n){if(curTheme===n)return;curTheme=n;const th=THEMES[n];
  const c=document.createElement("canvas");c.width=4;c.height=256;const g=c.getContext("2d"),gr2=g.createLinearGradient(0,0,0,256);gr2.addColorStop(0,th.top);gr2.addColorStop(1,th.bot);g.fillStyle=gr2;g.fillRect(0,0,4,256);const t=new T.CanvasTexture(c);if(T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;scene.background=t;
  fogCol.set(th.fog);scene.fog.color.copy(fogCol);sun.color.set(th.sc);sun.intensity=th.si;hemi.groundColor.set(th.hg);hemi.intensity=n===2?.8:1.05;
  hillMats.forEach((m,i)=>{m.color.set(th.hill[i%3]).lerp(fogCol,[.4,.22,.06,.55,.14][i])});if(cloudMat)cloudMat.color.set("#ffffff").lerp(fogCol,n===2?.75:.3);grassMat.color.set(th.ground);ter.material.color.set(th.hill[2]);sunBall.visible=n!==2;sunBall.material.color.set(n===1?"#ffd27a":"#fff6c2")}

function clearGroup(g){while(g.children.length)g.remove(g.children[0])}
function box(w,h,d,mat,x,y,z,sh){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=sh!==false;m.receiveShadow=true;return m}
N.rebuild=function(){
  if(!okInit)return;theme(L.theme);clearGroup(stat);clearGroup(dyn);tileM.clear();gemMeshes=[];objMeshes=[];cpMeshes=[];
  /* terrain en blocs : on regroupe les tuiles « # » par ligne */
  for(let r=0;r<ROWS;r++){let c=0;while(c<L.w){if(L.g[r][c]!=="#"){c++;continue}let c2=c;while(c2+1<L.w&&L.g[r][c2+1]==="#")c2++;const w=(c2-c+1)*GT;
    const b=box(w,GT,14,stoneMat,c*GT+w/2,-(r*GT+GT/2),-7);setUV(b.geometry,w,GT,14);stat.add(b);
    if(r===ROWS-1){const f=box(w,40,14,stoneMat,c*GT+w/2,-(ROWS*GT)-20,-7);setUV(f.geometry,w,40,14);stat.add(f)}
    /* herbe sur les parties exposées */
    let k=c;while(k<=c2){if(r>0&&L.g[r-1][k]!=="#"){let k2=k;while(k2+1<=c2&&L.g[r-1][k2+1]!=="#")k2++;const lw=(k2-k+1)*GT+.8;const lp=box(lw,3.2,15.4,[grassMat,grassMat,grassMat,stoneMat,grassMat,grassMat],k*GT+lw/2-.4,-(r*GT)-1.5,-6.9);setUV(lp.geometry,lw,3.2,15.4);stat.add(lp);k=k2+1}else k++}
    c=c2+1}}
  /* tuiles dynamiques et décor */
  for(let r=0;r<ROWS;r++)for(let c=0;c<L.w;c++){const ch=L.g[r][c],x=c*GT+GT/2,y=-(r*GT+GT/2);
    if(ch==="W"){const m=box(GT-.4,GT-.4,GT,woodMat,x,y,-4);dyn.add(m);tileM.set(c+","+r,m)}
    else if(ch==="D"){const g=new T.Group();g.position.set(x,y,-4);for(let i=-2;i<=2;i++){const b=new T.Mesh(new T.CylinderGeometry(.5,.5,GT,6),lamb(i%2?"#ffd23a":"#2a2a3a"));b.position.x=i*1.6;b.castShadow=true;g.add(b)}
      const bar=box(GT,1,1.4,lamb("#ffd23a"),0,GT/2-.5,0);g.add(bar);const bar2=box(GT,1,1.4,lamb("#ffd23a"),0,-GT/2+.5,0);g.add(bar2);dyn.add(g);tileM.set(c+","+r,g)}
    else if(ch==="v"){const g=new T.Group();g.position.set(x,-(r*GT+GT),-4);const st=new T.Mesh(new T.CylinderGeometry(1.4,1.8,GT,8),vineMat);st.position.y=GT/2;st.castShadow=true;g.add(st);
      for(let i=0;i<3;i++){const lf=new T.Mesh(new T.SphereGeometry(2.6,8,6),lamb("#5fe05a"));lf.scale.set(1.2,.7,.9);lf.position.set(Math.sin(i*2.1)*2.2,1.5+i*2.4,Math.cos(i*2.1)*1.4);lf.castShadow=true;g.add(lf)}
      const bx=box(GT-.6,GT-.4,GT-.6,vineMat,0,GT/2,0);bx.material=lamb("#2f9a3a");g.add(bx);g.scale.set(1,.001,1);g.visible=false;dyn.add(g);tileM.set(c+","+r,g)}
    else if(ch==="I"){const m=box(GT,GT*.62,GT*.9,waterMat,x,-(r*GT+GT*.31+1.5),-4,false);m.receiveShadow=false;dyn.add(m);tileM.set(c+","+r,m);m.userData.water=true}
    else if(ch==="^"){const g=new T.Group();g.position.set(x,-(r*GT+GT-.2),-5);for(let i=-1;i<=1;i++){const s=new T.Mesh(new T.ConeGeometry(1.5,5.5,6),lamb("#c9ccd8"));s.position.set(i*2.4,2.7,0);s.castShadow=true;g.add(s)}dyn.add(g)}}
  L.ob.forEach(o=>{const x=o.c*GT+GT/2,g=new T.Group();g.position.set(x,-(o.r*GT+GT),-5);
    if(o.k==="seed"){const s=new T.Mesh(new T.ConeGeometry(2,5,6),lamb("#7a5a30"));s.position.y=2.5;s.castShadow=true;g.add(s);const sp=new T.Mesh(new T.SphereGeometry(2.4,10,8),lamb("#5fe05a"));sp.position.y=6.2;sp.scale.y=.8;sp.castShadow=true;g.add(sp)}
    else{const b=box(5.5,7,4.5,lamb("#3a3a4a"),0,3.5,0);g.add(b);const an=new T.Mesh(new T.CylinderGeometry(.35,.35,5,6),lamb("#c9ccd8"));an.position.y=9.5;g.add(an);const bl=new T.Mesh(new T.SphereGeometry(1.8,10,8),new T.MeshBasicMaterial({color:"#8a7a2a"}));bl.position.y=12.5;g.add(bl);o.bulb=bl}
    dyn.add(g);o.mesh=g;objMeshes.push(o)});
  L.gems.forEach(gm=>{const m=box(3.6,3.6,3.6,new T.MeshLambertMaterial({color:"#3fe0ff",emissive:"#18a8d0",emissiveIntensity:.8}),gm.c*GT+4,-(gm.r*GT+4),-4);m.rotation.set(.6,.78,.4);m.scale.set(1,1.5,1);dyn.add(m);gm.mesh=m;gemMeshes.push(gm)});
  L.cps.forEach(q=>{const g=new T.Group();g.position.set(q.c*GT+4,-96,-6);const pole=new T.Mesh(new T.CylinderGeometry(.5,.5,14,6),lamb("#e8e8f0"));pole.position.y=7;pole.castShadow=true;g.add(pole);const fl=box(7,4.5,.4,lamb("#ff4f8b"),3.6,11.5,0);g.add(fl);dyn.add(g);q.mesh=g;q.flag=fl});
  /* portail de sortie */
  exitG=new T.Group();exitG.position.set(L.exit*GT+4,-96,-5);const ring=new T.Mesh(new T.CylinderGeometry(8,8,2.4,28),lamb("#ffffff",{emissive:"#a070ff",emissiveIntensity:.6}));ring.rotation.x=Math.PI/2;ring.position.y=11;ring.castShadow=true;exitG.add(ring);
  const disc=new T.Mesh(new T.CylinderGeometry(6.2,6.2,.6,28),new T.MeshBasicMaterial({color:"#c9a0ff",transparent:true,opacity:.75}));disc.rotation.x=Math.PI/2;disc.position.set(0,11,.2);exitG.add(disc);exitG.userData.disc=disc;dyn.add(exitG);
  cellMap.forEach(g=>scene.remove(g));cellMap.clear()}
N.ready=()=>okInit&&heroesReady;

/* --- effets --- */
function spark(x,y,col,n,sp,life,z){for(let i=0;i<n;i++){const m=new T.Mesh(sparkGeo,new T.MeshBasicMaterial({color:col,transparent:true,opacity:1}));m.scale.setScalar(.5+Math.random()*1.1);m.position.set(x,-y,z==null?-3:z);scene.add(m);parts.push({m,vx:(Math.random()-.5)*sp,vy:Math.random()*sp*.9,vz:(Math.random()-.5)*sp*.3,l:life*(.6+Math.random()*.6),a:0})}}
N.burn=(c,r)=>{const m=tileM.get(c+","+r);if(m){anims.push({t:0,d:.5,f:k=>{m.scale.setScalar(1-k);m.position.y+=.05;if(k>=1){dyn.remove(m)}}})}spark(c*GT+4,r*GT+4,"#ff8a2a",22,38,.9,-3);spark(c*GT+4,r*GT+4,"#ffe27a",10,26,.7,-3)};
N.ice=(c,r)=>{const old=tileM.get(c+","+r);if(old)dyn.remove(old);const m=box(GT,GT,GT*.95,iceMat,c*GT+GT/2,-(r*GT+GT/2),-4);m.scale.y=.05;m.position.y=-(r*GT+GT-.2);dyn.add(m);tileM.set(c+","+r,m);anims.push({t:-(Math.abs(c-Math.floor(p.x/GT))*.04),d:.4,f:k=>{const s=Math.max(.05,k);m.scale.y=s;m.position.y=-(r*GT+GT)+GT*s/2}});spark(c*GT+4,r*GT+3,"#bfe8ff",5,18,.6,-3)};
N.grow=o=>{const cs=[];for(let r=0;r<ROWS;r++)for(let c=Math.max(0,o.c-14);c<=Math.min(L.w-1,o.c+14);c++)if(gr[r][c]==="v"){gr[r][c]="u";cs.push([c,r])}
  cs.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);cs.forEach((q,i)=>{const m=tileM.get(q[0]+","+q[1]);if(!m)return;m.visible=true;anims.push({t:-i*.07,d:.4,f:k=>{m.scale.set(1,Math.max(.001,k),1)}});spark(q[0]*GT+4,q[1]*GT+4,"#7af07a",2,16,.5,-3)});spark(o.c*GT+4,(o.r+.5)*GT,"#7af07a",14,24,.8,-3)};
N.zap=o=>{o.bulb&&o.bulb.material.color.set("#ffe84a");const gates=[];for(let r=0;r<ROWS;r++)for(let c=0;c<L.w;c++)if(gr[r][c]==="D"&&Math.abs(c-o.c)<=22){gr[r][c]=".";gates.push([c,r])}
  gates.forEach(q=>{const m=tileM.get(q[0]+","+q[1]);if(!m)return;bolts.push({x0:o.c*GT+4,y0:o.r*GT+2,x1:q[0]*GT+4,y1:q[1]*GT+4,t:0,d:.55});anims.push({t:-.3,d:.7,f:k=>{m.position.y=-(q[1]*GT+GT/2)+k*GT*1.6;m.scale.y=Math.max(.01,1-k);if(k>=1)dyn.remove(m)}})});
  spark(o.c*GT+4,o.r*GT+3,"#ffe84a",20,50,.7,-3)};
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
    hero.forEach((h,i)=>{if(!h)return;h.g.visible=i===cur;if(i!==cur)return;
      const mv=p.on&&Math.abs(p.vx)>8;let st="Idle_A";if(deadT>0)st="Hit_A";else if(!p.on)st=p.vy<0?"Jump_Start":"Jump_Idle";else if(mv)st="Running_A";
      playH(h,st);h.mix.timeScale=st==="Running_A"?Math.min(1.6,.6+Math.abs(p.vx)/45):1;h.mix.update(dt);
      h.g.position.set(cx+(p.x-cx)*k,wy(p.y-1.4,1),1);h.g.scale.setScalar(k);h.grp.rotation.y+=((p.f>0?1.25:-1.25)-h.grp.rotation.y)*.35;h.ring.material.opacity=.6+.3*Math.sin(tnow*6)});
    {let shad=N.__s;if(!shad){shad=N.__s=new T.Mesh(new T.CylinderGeometry(1,1,.05,24),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.4,depthWrite:false}));shad.renderOrder=2;scene.add(shad)};const c0=Math.floor(p.x/GT);let sr=-1;for(let q=Math.max(0,Math.floor((p.y-1.5)/GT));q<ROWS;q++){if(solid(c0,q)){sr=q;break}}
     if(sr<0){shad.visible=false}else{const gy=sr*GT,hh=Math.max(0,gy-p.y),f=Math.max(.3,1-hh/60),kz=(D+1)/D;shad.visible=true;shad.position.set(cx+(p.x-cx)*kz,-gy+.35,-1);shad.scale.set(4.8*f,1,3.4*f);shad.material.opacity=.15+.3*f}}
    /* animations d'objets */
    gemMeshes.forEach(g=>{if(!g.got&&g.mesh){g.mesh.rotation.y+=dt*2.4;g.mesh.position.y=-(g.r*GT+4)+Math.sin(tnow*3+g.c)*1}});
    if(exitG){exitG.userData.disc.rotation.z+=dt*1.5;exitG.userData.disc.material.opacity=.55+.25*Math.sin(tnow*4)}
    L.cps.forEach(q=>{if(q.flag)q.flag.material.color.set(q.on?"#5fff7a":"#ff4f8b")});
    objMeshes.forEach(o=>{if(o.k==="seed"&&o.done&&o.mesh)o.mesh.children[1]&&(o.mesh.children[1].material.color.set("#9aff8a"))});
    for(let i=anims.length-1;i>=0;i--){const a=anims[i];a.t+=dt;if(a.t<0)continue;const kk=Math.min(1,a.t/a.d);a.f(kk);if(kk>=1)anims.splice(i,1)}
    fxIn();for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.a+=dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.m.position.z+=q.vz*dt;q.vy-=26*dt;q.m.material.opacity=Math.max(0,1-q.a/q.l);q.m.scale.multiplyScalar(.985);if(q.a>q.l){scene.remove(q.m);q.m.material.dispose();parts.splice(i,1)}}
    /* éclairs */
    boltMesh.forEach(m=>scene.remove(m));boltMesh.length=0;for(let i=bolts.length-1;i>=0;i--){const b=bolts[i];b.t+=dt;if(b.t>b.d){bolts.splice(i,1);continue}
      let px0=b.x0,py0=b.y0;const n=7;for(let s=1;s<=n;s++){const f=s/n,tx=b.x0+(b.x1-b.x0)*f+(s<n?(Math.random()-.5)*7:0),ty=b.y0+(b.y1-b.y0)*f+(s<n?(Math.random()-.5)*7:0),dx=tx-px0,dy=ty-py0,len=Math.hypot(dx,dy)||1;
        const m=new T.Mesh(new T.BoxGeometry(len,1.2,1.2),new T.MeshBasicMaterial({color:"#fff7a0"}));m.position.set((px0+tx)/2,-(py0+ty)/2,-3);m.rotation.z=-Math.atan2(dy,dx);scene.add(m);boltMesh.push(m);px0=tx;py0=ty}}
    cells(cx);
    hillMeshes.forEach(m=>{const P=m.userData.P;m.position.x=Math.round(cx/P)*P;m.position.y=wy(m.userData.yy,m.userData.z)});clouds.forEach(g=>{const u=g.userData;let x=u.x0+tnow*u.sp;x+=u.S*Math.round((cx-x)/u.S);g.position.set(x,wy(u.y,u.z),u.z)});ter.position.x=cx;sunBall.position.set(cx+55,wy(26,-420),-420);
    window.__pf(ren,scene,cam3);return true
  }catch(e){console.error("G3",e);N.err=String(e&&e.message||e).slice(0,120);return false}};
})();
