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
const FOV=30;const W=180,H=115;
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
const NAMES_M=["cabinet_medium","cabinet_medium_decorated","cabinet_small","shelf_A_big","table_medium","armchair","couch","bed_single_A","pictureframe_large_A","pictureframe_medium","lamp_standing","rug_rectangle_A","p-chest","tree_default","tree_oak","tree_fat","tree_pineTallA","tree_default_fall","plant_bushLarge","plant_bush","flower_redA","flower_yellowA","flower_purpleA","mushroom_redGroup","stone_largeA","rock_largeB","kt/wall","kt/wall-door","kt/wall-window-shutters","kt/wall-window-small","kt/wall-corner","kt/roof","kt/roof-corner","kt/roof-high","kt/roof-high-corner","kt/roof-point","kt/chimney","kt/road","kt/fence","kt/fence-gate","kt/tree","kt/tree-high-round","kt/tree-crooked","kt/hedge","kt/hedge-large","kt/stall-red","kt/cart","kt/fountain-round","kt/lantern","kt/banner-red","kt/rock-large","kt/rock-small","kt/wall-wood","kt/wall-wood-door","kt/wall-wood-window-shutters","kt/wall-wood-corner","kt/windmill","kt/stall-green","kt/stall-bench","kt/hedge-curved","kt/hedge-gate","kt/cart-high","kt/tree-high-crooked","kt/rock-wide","kt/planks","kt/pillar-wood","p-barrel","p-crate"];
function measure(o){o.updateMatrixWorld(true);let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];o.traverse(m=>{if(!m.isMesh)return;const gg=m.geometry;if(!gg.boundingBox)gg.computeBoundingBox();const bb=gg.boundingBox,e=m.matrixWorld.elements;for(let q=0;q<8;q++){const x=q&1?bb.max.x:bb.min.x,y=q&2?bb.max.y:bb.min.y,z=q&4?bb.max.z:bb.min.z;const v=[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]];for(let i=0;i<3;i++){if(v[i]<mn[i])mn[i]=v[i];if(v[i]>mx[i])mx[i]=v[i]}}});return{mn,mx}}
function loadAll(){return Promise.all(NAMES_M.map(n=>new Promise(r=>{try{new T.GLTFLoader().load(MD+n+(/^(cabinet|shelf|table|armchair|couch|bed|pictureframe|lamp|rug)/.test(n)?".gltf":".glb"),g=>{const o=g.scene;o.traverse(m=>{if(m.isMesh){m.frustumCulled=false;const mt=m.material;if(mt&&!/^(cabinet|shelf|table|armchair|couch|bed|pictureframe|lamp|rug)/.test(n)){const nm=new T.MeshLambertMaterial({color:mt.color,map:mt.map||null,vertexColors:!!mt.vertexColors});m.material=nm}}});o.updateMatrixWorld(true);let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];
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
const cyl=(r1,r2,h,c,n)=>new T.Mesh(new T.CylinderGeometry(r1,r2,h,n||12),lamb(c));
let npcG=null,npcs={},gateG=null,doorsM=[],chestG=null,ring=null,roomTheme=0;
const WALLC={h1:"#d8a8a0",h2:"#e8d098",h3:"#a8c8a0",tower:"#9a98b0"},FLOORC={h1:"#a47a54",h2:"#c89a5a",h3:"#7a5a3a",tower:"#6a6a78"};
function init(){
  scene=new T.Scene();scene.background=new T.Color("#4a8a40");cam3=new T.PerspectiveCamera(FOV,720/460,2,700);
  hemi=new T.HemisphereLight("#ffffff","#a0b8c0",1.25);scene.add(hemi);sun=new T.DirectionalLight("#fff4d8",1.3);sun.position.set(-30,80,50);scene.add(sun);scene.add(sun.target);
  stat=new T.Group();dyn=new T.Group();npcG=new T.Group();scene.add(stat);scene.add(dyn);scene.add(npcG);
  Promise.all([KN.mclips(T),KN.mini(T,"female-b")]).then(a=>{
    const clips={};a[0]&&a[0].animations.forEach(c=>clips[c.name]=c);window.__clips=clips;const ch=a[1];if(!ch)return;const o=ch.scene;o.traverse(m=>{if(m.isMesh)m.frustumCulled=false});const b=measure(o);
    const grp=new T.Group();grp.add(o);o.position.y=-b.mn[1];grp.scale.setScalar(7/((b.mx[1]-b.mn[1])||2));heroG=new T.Group();heroG.add(grp);scene.add(heroG);
    hero={mix:new T.AnimationMixer(o),clips,cur:"",grp,once:0,ry:0};pilotReady=true});
  loadAll();okInit=true}
function playH(h,n){if(h.cur===n||!h.clips[n])return;const a=h.mix.clipAction(h.clips[n]);a.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(.12).play();if(h.cur&&h.clips[h.cur])h.mix.clipAction(h.clips[h.cur]).fadeOut(.12);h.cur=n}
function clear(g){while(g.children.length){const c=g.children[0];g.remove(c);c.traverse&&c.traverse(m=>{if(m.geometry&&!m.__keep)m.geometry.dispose()})}}
N.ready=()=>okInit&&pilotReady&&assetsReady;
N.searchAnim=f=>{if(hero){hero.once=.6;hero.cur="";playH(hero,"Throw");hero.ry=Math.atan2(f.x-p.x,f.z-p.z)}};
N.face=(x,z)=>{if(hero){hero.ry=Math.atan2(x-p.x,z-p.z);hero.once=.5;hero.cur="";playH(hero,"Idle_A")}};
N.gateOpen=()=>{if(gateG)gateG.visible=false;spark(65.7,6,"#ffd84a",10,18,.7)};
N.proj=(x,y,z)=>{if(!cam3)return null;cam3.updateMatrixWorld(true);const a=cam3.matrixWorldInverse.elements,P=cam3.projectionMatrix.elements;const vx=a[0]*x+a[4]*y+a[8]*z+a[12],vy=a[1]*x+a[5]*y+a[9]*z+a[13],vz=a[2]*x+a[6]*y+a[10]*z+a[14];const cx=P[0]*vx+P[4]*vy+P[8]*vz+P[12],cy=P[1]*vx+P[5]*vy+P[9]*vz+P[13],cw=P[3]*vx+P[7]*vy+P[11]*vz+P[15];if(cw<=0)return null;return[(cx/cw*.5+.5)*PN.W,(-cy/cw*.5+.5)*PN.H]};
function placeF(parent,f){const c=cache[f.m];if(!c)return;const w=Math.max(c.mx[0]-c.mn[0],c.mx[2]-c.mn[2])||1,hh=c.mx[1]-c.mn[1]||1,k=Math.min(f.h/hh,f.wmax/w);f.w=(c.mx[0]-c.mn[0])*k;f.d=(c.mx[2]-c.mn[2])*k;return put(parent,f.m,f.x,0,f.z,hh*k,f.rot*Math.PI/2)}
const kget=n=>{const c=cache["kt/"+n];return c?c.o.clone(true):null};
function kput(parent,n,x,y,z,sc,ry){const m=kget(n);if(!m)return null;const w=new T.Group();w.add(m);w.scale.setScalar(sc);w.rotation.y=ry||0;w.position.set(x,y,z);parent.add(w);return w}
function house(parent,h,id){const g=KIT.build(T,kget,{cw:h.cw,cd:h.cd,floors:h.fl||1,roof:h.roof,wood:!!h.wood});g.position.set(h.x,0,h.z);parent.add(g);return g}
function loadNpc(q){const key=q.m;const place=ent=>{ent.g.position.set(q.x,0,q.z);ent.g.visible=true;ent.q=q;npcG.add(ent.g);npcs[q.k]=ent};
  if(npcs["_"+key]){const ent=npcs["_"+key];place(ent);return}
  KN.mini(T,key).then(ch=>{if(!ch)return;const o=ch.scene;o.traverse(m=>{if(m.isMesh){m.frustumCulled=false;m.geometry.__keep=true}});const b=measure(o);const grp=new T.Group();grp.add(o);o.position.y=-b.mn[1];grp.scale.setScalar((q.sc==="h1"||q.k==="mamie"?6.2:7)/((b.mx[1]-b.mn[1])||2));const g=new T.Group();g.add(grp);
    const ent={g,mix:new T.AnimationMixer(o),cur:"",clips:window.__clips||{},ry:0,q};npcs["_"+key]=ent;if(S&&S.npcs.includes(q)){place(ent);playH(ent,"Idle_A")}})}
N.rebuild=function(){
  if(!okInit||!S)return;clear(stat);clear(dyn);while(npcG.children.length)npcG.remove(npcG.children[0]);doorsM=[];gateG=null;chestG=null;npcs=Object.fromEntries(Object.entries(npcs).filter(e=>e[0][0]==="_"));
  const id=S.id;
  if(id==="w"){scene.background.set("#4a8a40");
    const gr=box(WW+60,2,WD+60,"#74c25a");gr.position.set(WW/2,-1,WD/2);stat.add(gr);
    for(let gx=0;gx<9;gx++)for(let gz=0;gz<7;gz++){const i=gx*7+gz;if(hs(i,25)<.35)continue;const pp=box(14+hs(i,21)*9,.05,12+hs(i,22)*9,hs(i,26)<.5?"#6cb850":"#8ad46a");pp.position.set(gx*25+12,.02,gz*25+12);stat.add(pp)}
    /* chemins */
    const pt=(x0,x1,z0,z1)=>{const nx=Math.max(1,Math.round((x1-x0)/6)),nz=Math.max(1,Math.round((z1-z0)/6)),sx=(x1-x0)/nx,sz=(z1-z0)/nz;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const w=kput(stat,"road",x0+(i+.5)*sx,.03,z0+(j+.5)*sz,6);if(w){w.scale.set(sx,6,sz);w.traverse(m=>{if(m.isMesh)m.material=lamb(((i+j)%2)?"#d8b887":"#cfae7c")})}}};
    pt(94,106,56,150);pt(26,182,55,63);pt(66,100,109,115);pt(100,180,121,127);pt(173,179,112,127);
    for(const k in HOUSES){const h=HOUSES[k];pt(h.x-3,h.x+3,h.z,63)}
    kput(stat,"stall-red",126,0,72,7,Math.PI);kput(stat,"cart",75,0,69,6,.4);kput(stat,"fountain-round",124,0,82,4,0);
    for(const k in HOUSES){const h=HOUSES[k];[-1,1].forEach(sd=>kput(stat,"lantern",h.x+sd*(h.w/2+2),0,h.z+3,5,0))}
    [[88,60],[112,60],[88,100],[112,100],[88,128],[112,128]].forEach(q=>kput(stat,"lantern",q[0],0,q[1],5,0));
    kput(stat,"rock-large",12,0,100,5,0.5);kput(stat,"rock-small",150,0,130,4,1);
    DECOH.forEach(h=>{const g=house(stat,h,"d");g.position.set(h.x,0,h.z);kput(stat,"hedge",h.x-h.w/2-1,0,h.z+3,6,Math.PI/2);kput(stat,"hedge",h.x+h.w/2+1,0,h.z+3,6,Math.PI/2);kput(stat,"lantern",h.x+3.6,0,h.z+3,5,0);
      [[-1,"flower_redA"],[1,"flower_yellowA"]].forEach(q=>{for(let k=0;k<4;k++)put(stat,k%2?q[1]:"flower_purpleA",h.x+q[0]*(4+k*1.6),0,h.z+2.4,2,k)});put(stat,"p-barrel",h.x+h.w/2-2.5,0,h.z+2.5,3.2,0);put(stat,"p-crate",h.x-h.w/2+2.5,0,h.z+2.5,3,.4)});
    for(const k in HOUSES){const h=HOUSES[k];kput(stat,"hedge",h.x-h.w/2-1,0,h.z+3,6,Math.PI/2);kput(stat,"hedge",h.x+h.w/2+1,0,h.z+3,6,Math.PI/2);put(stat,"p-barrel",h.x+h.w/2-2.5,0,h.z+2.5,3.2,0);put(stat,"p-crate",h.x-h.w/2+2.5,0,h.z+2.5,3,.4);for(let q=0;q<5;q++)put(stat,["flower_redA","flower_yellowA","flower_purpleA"][q%3],h.x-8+q*4,0,h.z+2.2,2,q)}
    kput(stat,"windmill",19,0,15,16,0);
    kput(stat,"stall-green",138,0,72,7,Math.PI);kput(stat,"stall-bench",132,0,76,6,0);kput(stat,"cart-high",144,0,80,6,.5);kput(stat,"banner-red",100,0,70,7,0);kput(stat,"banner-red",94,0,70,7,0);
    kput(stat,"planks",100,.05,122,7,0);kput(stat,"rock-wide",8,0,76,6,.3);kput(stat,"rock-wide",196,0,70,6,2);
    for(let i=0;i<18;i++){const x=70+hs(i,31)*115,z=70+hs(i,32)*45;if((x>88&&x<112)||(x>118&&x<148&&z<90)||(z>118)||(x>140&&x<160&&z>84))continue;put(stat,["flower_redA","flower_yellowA","flower_purpleA"][i%3],x,0,z,2,i)}
    /* étang */
    {const w=box(24,.3,16,"#3a9ae0");w.position.set(32,.12,118);stat.add(w);const ed=box(26,.2,18,"#8a8a96");ed.position.set(32,-.05,118);stat.add(ed);for(let i=0;i<8;i++){const l=cyl(1.4,1.2,.5,"#4cc260",8);l.position.set(24+hs(i,3)*16,.45,112+hs(i,4)*12);stat.add(l)}}
    /* puits */
    {const g=new T.Group();const w=cyl(3.4,3.6,3,"#8a8a96",14);w.position.y=1.5;g.add(w);const wt=cyl(2.6,2.6,.2,"#2a6aa8",14);wt.position.y=3.05;g.add(wt);[-3,3].forEach(s=>{const po=box(.7,7,.7,"#6a3a1c");po.position.set(s,5,0);g.add(po)});const rf=new T.Mesh(new T.ConeGeometry(5.6,3.2,4),lamb("#a8442c"));rf.rotation.y=Math.PI/4;rf.position.y=9.2;g.add(rf);g.position.set(100,0,92);stat.add(g)}
    /* clôtures */
    S.cols.forEach(c=>{if(c.k!=="fence")return;const w=c.x1-c.x0,d=c.z1-c.z0,hor=w>d,len=hor?w:d,n=Math.max(1,Math.round(len/6)),sp=len/n,sc=sp*1.02,off=.46*sc;for(let i=0;i<n;i++){if(hor)kput(stat,"fence",c.x0+(i+.5)*sp,0,(c.z0+c.z1)/2-off,sc,-Math.PI/2);else kput(stat,"fence",(c.x0+c.x1)/2-off,0,c.z0+(i+.5)*sp,sc,0)}});
    gateG=new T.Group();kput(gateG,"fence-gate",65.7-.25*10,0,112,10,0);
    if(S.gate.done)gateG.visible=false;stat.add(gateG);
    for(const k in HOUSES)house(stat,HOUSES[k],k);
    S.trees.forEach(t=>{const kn=["kt/tree","kt/tree-high-round","kt/tree-crooked","kt/tree"][Math.floor(hs(t.x,3)*4)];put(stat,kn,t.x,0,t.z,(t.small?10:13)+hs(t.x,1)*4,hs(t.x,2)*6)});
    S.decor.forEach(d=>{put(stat,d.m,d.x,0,d.z,d.m==="stone_largeA"?2.2:d.m==="plant_bush"?2.6:1.8,hs(d.x,5)*6)});
    S.spots.forEach(s=>{if(s.id.startsWith("b"))put(stat,"plant_bushLarge",s.x,0,s.z,4.2,0)});
    /* clôture du jardin : bords de la carte invisibles, drapeau de la tour */
  }else{
    const th=WALLC[id],FL=FLOORC[id];scene.background.set("#14101c");
    const wall=(x0,x1,z0,z1,h)=>{const m=box(x1-x0,h,z1-z0,th);m.position.set((x0+x1)/2,h/2,(z0+z1)/2);stat.add(m);const t=box(x1-x0+.4,.8,z1-z0+.4,"#f4ecd8");t.position.set((x0+x1)/2,h+.4,(z0+z1)/2);stat.add(t);const sk=box(x1-x0+.3,1.4,z1-z0+.3,"#5a3a24");sk.position.set((x0+x1)/2,.7,(z0+z1)/2);stat.add(sk)};
    const fl=box(IW,2,ID,FL);fl.position.set(IW/2,-1,ID/2);stat.add(fl);for(let x=4;x<IW;x+=4){const l=box(.2,.05,ID,"#2e1c10");l.position.set(x,.03,ID/2);stat.add(l)}
    wall(0,IW,0,2,14);wall(0,2,0,ID,4);wall(IW-2,IW,0,ID,4);wall(0,24,ID-2,ID,3.5);wall(36,IW,ID-2,ID,3.5);
    const mt=box(10,.15,5,"#a8344a");mt.position.set(30,.08,ID-3);stat.add(mt);
    put(stat,"rug_rectangle_A",IW/2,.1,ID/2,0,0,13,.12,9);
    for(let j=0;j<2;j++)put(stat,j?"pictureframe_medium":"pictureframe_large_A",j?46:18,7.5,2.15,j?4.5:6.5,0);
    put(stat,"lamp_standing",4,0,5,10,0);put(stat,"lamp_standing",IW-4,0,5,10,0);
    S.fur.forEach(f=>{f.g=placeF(stat,f)});
    if(id==="tower"){chestG=new T.Group();put(chestG,"p-chest",0,0,0,6,0);ring=new T.Mesh(new T.CylinderGeometry(5,5,.2,24),bas("#ffe9a0",{transparent:true,opacity:.55}));ring.position.y=.2;chestG.add(ring);chestG.position.set(S.chest.x,0,S.chest.z);stat.add(chestG)}}
  S.npcs.forEach(loadNpc);
  builtLV=sc};
N.pick=(x,y,col)=>spark(x,y,col,10,18,.7);
function spark(x,y,col,n,sp,life){for(let i=0;i<n;i++){const m=new T.Mesh(new T.SphereGeometry(.35,6,5),bas(col,{transparent:true,opacity:1}));m.position.set(x,y+Math.random(),(i%3-1)*.8+p.z-3);scene.add(m);sparks.push({m,vx:(Math.random()-.5)*sp,vy:Math.random()*sp,l:life*(.6+Math.random()*.6),a:0})}}
let lastSc=null;
N.frame=function(){
  try{
    if(!ren){if(!document.getElementById("cv"))return false;canvas2d=document.getElementById("cv");wrap=canvas2d.parentNode;
      cvs=document.createElement("canvas");cvs.width=720;cvs.height=460;cvs.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block;z-index:0";
      wrap.insertBefore(cvs,canvas2d);canvas2d.style.position="relative";canvas2d.style.zIndex="1";
      ren=new T.WebGLRenderer({canvas:cvs,antialias:!MOB,alpha:false,powerPreference:"high-performance"});ren.setPixelRatio(1);ren.setSize(MOB?576:720,MOB?368:460,false);if(T.SRGBColorSpace)ren.outputColorSpace=T.SRGBColorSpace;
      init()}
    if(!N.ready()||!S)return false;
    if(lastSc!==S){lastSc=S;builtLV=null;N.rebuild();N.cx=null}
    const now=performance.now(),dt=Math.min(.05,(now-lastT)/1000||.016);lastT=now;tnow+=dt;
    let tx=p.x,tz=p.z;if(S.id==="w"){tx=Math.max(50,Math.min(WW-50,p.x));tz=Math.max(32,Math.min(WD-30,p.z))}else{tx=IW/2;tz=22+(p.z-22)*.25}
    if(N.cx==null){N.cx=tx;N.cz=tz}N.cx+=(tx-N.cx)*Math.min(1,dt*6);N.cz+=(tz-N.cz)*Math.min(1,dt*6);
    cam3.position.set(N.cx,112,N.cz+40);cam3.lookAt(N.cx,0,N.cz+3);cam3.updateProjectionMatrix();sun.position.set(N.cx-30,80,N.cz+50);sun.target.position.set(N.cx,0,N.cz);sun.target.updateMatrixWorld();
    const moving=Math.hypot(p.vx,p.vz)>5;heroG.position.set(p.x,0,p.z);
    if(hero.once>0){hero.once-=dt}else{if(moving)hero.ry=Math.atan2(p.vx,p.vz);playH(hero,moving?"Running_A":"Idle_A")}
    let d=hero.ry-heroG.rotation.y;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;heroG.rotation.y+=d*Math.min(1,dt*14);
    hero.mix.timeScale=hero.cur==="Idle_A"?.6:1;hero.mix.update(dt);
    Object.keys(npcs).forEach(k=>{if(k[0]==="_")return;const e=npcs[k];if(!e||!e.q)return;const dx=p.x-e.q.x,dz=p.z-e.q.z;if(Math.hypot(dx,dz)<14){e.ry=Math.atan2(dx,dz)}let dd=e.ry-e.g.rotation.y;while(dd>Math.PI)dd-=6.2832;while(dd<-Math.PI)dd+=6.2832;e.g.rotation.y+=dd*Math.min(1,dt*8);playH(e,"Idle_A");e.mix.timeScale=.6;e.mix.update(dt)});
    if(ring)ring.material.opacity=.4+.2*Math.sin(tnow*3);if(chestG)chestG.rotation.y=Math.sin(tnow)*.15;
    for(let i=sparks.length-1;i>=0;i--){const q=sparks[i];q.a+=dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.vy-=14*dt;q.m.material.opacity=Math.max(0,1-q.a/q.l);if(q.a>q.l){scene.remove(q.m);q.m.material.dispose();q.m.geometry.dispose();sparks.splice(i,1)}}
    ren.render(scene,cam3);return true
  }catch(e){console.error("G3",e);return false}};
})();
