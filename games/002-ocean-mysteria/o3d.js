/* OCEAN MYSTERIA — rendu 3D : grottes, décor en 3 couches de profondeur, plongeur animé. Le plan z=0 = coordonnées du jeu (180x115, y vers le bas). */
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
let ren,scene,cam3,hemi,sun,cvs,canvas2d,wrap,okInit=false,heroReady=false,hero=null,lastT=0,tnow=0;
let stat,dyn,rockMat,layers=[],fish=[],bubs=[],sparks=[],gateMeshes=[],coralMeshes=[],pearlMeshes=[],airMeshes=[],exitG=null,builtLV=-2,bubT=0;
const hs=i=>{const x=Math.sin(i*12.9898+4.1)*43758.5453;return x-Math.floor(x)};
const lamb=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:c},o||{}));
const bas=(c,o)=>new T.MeshBasicMaterial(Object.assign({color:c},o||{}));
const TH=[
 {bg0:"#0b5a86",bg1:"#021a2e",fog:"#05304f",rock:[200,40,30],coral:"#ff6fa8",ray:"rgba(160,240,255,",kelp:"#0f7a6a",kelp2:"#0a4f55"},
 {bg0:"#2a1a63",bg1:"#080418",fog:"#0f0a2c",rock:[265,35,26],coral:"#7ff0ff",ray:"rgba(190,150,255,",kelp:"#5a3a9a",kelp2:"#3a2470"},
 {bg0:"#0f6f72",bg1:"#031f26",fog:"#083a40",rock:[38,38,38],coral:"#ffd24a",ray:"rgba(255,235,160,",kelp:"#2f8f6a",kelp2:"#1a5f4a"}];

function tex(c){const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.wrapT=T.RepeatWrapping;if(T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;return t}
function rockTex(th){const S=256,c=document.createElement("canvas");c.width=c.height=S;const g=c.getContext("2d"),r=TH[th].rock;g.fillStyle="hsl("+r[0]+","+r[1]+"%,"+(r[2]-8)+"%)";g.fillRect(0,0,S,S);
  for(let i=0;i<54;i++){const w=30+hs(i)*38,h=22+hs(i+9)*22,x=hs(i+3)*S,y=hs(i+5)*S;for(const ox of[-S,0,S])for(const oy of[-S,0,S]){g.beginPath();g.ellipse(x+ox,y+oy,w/2,h/2,0,0,6.3);g.fillStyle="hsl("+(r[0]+hs(i)*14)+","+(r[1]+hs(i+2)*12)+"%,"+(r[2]+hs(i+4)*18)+"%)";g.fill()}}
  return tex(c)}
/* couche de décor : bande qui se répète, dessinée en vecteurs */
function layerTex(kind,th,Wt,Ht){const c=document.createElement("canvas");c.width=Wt;c.height=Ht;const g=c.getContext("2d"),P=TH[th];
  const wrapX=fn=>{for(const ox of[-Wt,0,Wt])fn(ox)};
  if(kind==="far"){const gr=g.createLinearGradient(0,0,0,Ht);gr.addColorStop(0,P.bg0);gr.addColorStop(1,P.bg1);g.fillStyle=gr;g.fillRect(0,0,Wt,Ht);
    for(let i=0;i<7;i++){const x=hs(i*3+1)*Wt,w=26+hs(i)*60;wrapX(ox=>{const rg=g.createLinearGradient(0,0,0,Ht*.8);rg.addColorStop(0,P.ray+".28)");rg.addColorStop(1,P.ray+"0)");g.fillStyle=rg;g.beginPath();g.moveTo(x+ox-w*.2,0);g.lineTo(x+ox+w*.2,0);g.lineTo(x+ox+w*1.6,Ht*.85);g.lineTo(x+ox-w*1.2,Ht*.85);g.fill()})}
    g.fillStyle="rgba(0,10,25,.5)";for(let i=0;i<5;i++){const x=hs(i*5+2)*Wt,w=90+hs(i)*110,h=90+hs(i+4)*120;wrapX(ox=>{g.beginPath();g.moveTo(x+ox-w/2,Ht);g.quadraticCurveTo(x+ox,Ht-h*1.6,x+ox+w/2,Ht);g.fill()})}
  }else{g.clearRect(0,0,Wt,Ht);const near=kind==="near",n=near?9:14;
    for(let i=0;i<n;i++){const x=hs(i*7+(near?3:1))*Wt,h=(near?.34:.5)*Ht*(.5+hs(i+2)),w=near?14:10;
      wrapX(ox=>{
        if(th===0){g.strokeStyle=near?P.kelp:P.kelp2;g.lineWidth=w*.5;g.lineCap="round";for(let s=0;s<3;s++){g.beginPath();g.moveTo(x+ox+s*9,Ht);g.bezierCurveTo(x+ox+s*9-18,Ht-h*.4,x+ox+s*9+22,Ht-h*.7,x+ox+s*9+4,Ht-h*(.8+s*.07));g.stroke()}}
        else if(th===1){g.fillStyle=near?P.kelp:P.kelp2;g.beginPath();g.moveTo(x+ox-w,0);g.lineTo(x+ox+w,0);g.lineTo(x+ox,h*.9);g.fill();g.fillStyle=near?"rgba(127,240,255,.55)":"rgba(127,240,255,.25)";g.beginPath();g.arc(x+ox,h*.9+4,5+hs(i)*5,0,6.3);g.fill()}
        else{g.fillStyle=near?P.kelp:P.kelp2;const cw=w*1.6,ch=h*.85;g.fillRect(x+ox-cw/2,Ht-ch,cw,ch);g.fillRect(x+ox-cw*.75,Ht-ch-7,cw*1.5,9);g.fillStyle="rgba(0,0,0,.25)";for(let k=0;k<4;k++)g.fillRect(x+ox-cw/2+2+k*cw/4,Ht-ch+4,2,ch-6)}
      })}}
  return tex(c)}
function mkLayer(kind,th,z,yy,hmul){const tw=512*(D+Math.abs(z))/D*.75,Hh=H*(D+Math.abs(z))/D*hmul,Wp=720*(D+Math.abs(z))/D*1.3;
  const g=new T.PlaneGeometry(Wp,Hh,1,1),m=new T.MeshBasicMaterial({map:layerTex(kind,th,512,256),transparent:kind!=="far",depthWrite:false,fog:false});
  const mesh=new T.Mesh(g,m);mesh.userData={tw,Wp,Hh,z,yy,uv0:g.attributes.uv.array.slice()};mesh.renderOrder=-10+(z<-150?0:1);scene.add(mesh);return mesh}

function init(){
  scene=new T.Scene();scene.fog=new T.Fog("#05304f",110,380);cam3=new T.PerspectiveCamera(FOV,720/460,4,900);
  hemi=new T.HemisphereLight("#7fd0ff","#102a44",1.25);scene.add(hemi);sun=new T.DirectionalLight("#cfeaff",1.1);sun.position.set(0,80,90);scene.add(sun);scene.add(sun.target);
  stat=new T.Group();dyn=new T.Group();scene.add(stat);scene.add(dyn);
  const ld=n=>new Promise(r=>{try{new T.GLTFLoader().load(n,g=>r(g),undefined,()=>r(null))}catch(e){r(null)}});
  Promise.all([KN.mclips(T),KN.mini(T,"male-a")]).then(a=>{
    const clips={};a[0]&&a[0].animations.forEach(c=>clips[c.name]=c);const ch=a[1];if(!ch)return;const o=ch.scene;o.traverse(m=>{if(m.isMesh){m.frustumCulled=false}});o.updateMatrixWorld(true);let mn=1e9,mx=-1e9;
    o.traverse(m=>{if(!m.isMesh)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,e=m.matrixWorld.elements;for(let q=0;q<8;q++){const x=q&1?bb.max.x:bb.min.x,y=q&2?bb.max.y:bb.min.y,z=q&4?bb.max.z:bb.min.z,v=e[1]*x+e[5]*y+e[9]*z+e[13];if(v<mn)mn=v;if(v>mx)mx=v}});
    const h0=(mx-mn)||2,grp=new T.Group();grp.add(o);o.position.y=-mn;
    /* équipement de plongée : bouteille, lunettes, lampe */
    const tank=new T.Mesh(new T.CylinderGeometry(.17*h0,.17*h0,.46*h0,10),lamb("#ffc928"));tank.position.set(0,.58*h0,-.3*h0);grp.add(tank);
    const cap=new T.Mesh(new T.SphereGeometry(.17*h0,10,6),lamb("#ffc928"));cap.position.set(0,.82*h0,-.3*h0);grp.add(cap);
    const lamp=new T.Mesh(new T.SphereGeometry(.1*h0,10,8),bas("#fffbc0"));lamp.position.set(.05*h0,.5*h0,.42*h0);grp.add(lamp);
    const sc=13/h0;grp.scale.setScalar(sc);const wr=new T.Group();wr.add(grp);wr.visible=false;scene.add(wr);
    hero={g:wr,grp,mix:new T.AnimationMixer(o),clips,cur:"",lamp,sc};heroReady=true});
  okInit=true}

function playH(h,n){if(h.cur===n||!h.clips[n])return;const a=h.mix.clipAction(h.clips[n]);a.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(.15).play();if(h.cur&&h.clips[h.cur])h.mix.clipAction(h.clips[h.cur]).fadeOut(.15);h.cur=n}
function clear(g){while(g.children.length){const c=g.children[0];g.remove(c);c.traverse&&c.traverse(m=>{if(m.geometry&&!m.userData.keep)m.geometry.dispose()})}}

N.ready=()=>okInit&&heroReady;
N.rebuild=function(){
  if(!okInit||!L)return;clear(stat);clear(dyn);gateMeshes=[];coralMeshes=[];pearlMeshes=[];airMeshes=[];fish=[];layers.forEach(m=>scene.remove(m));layers=[];
  const th=L.theme,P=TH[th];scene.fog.color.set(P.fog);hemi.color.set(th===1?"#a58cff":th===2?"#9fe8d0":"#7fd0ff");
  rockMat=new T.MeshLambertMaterial({map:rockTex(th)});
  /* couches de décor */
  layers.push(mkLayer("far",th,-230,0,1.05),mkLayer("mid",th,-120,0,1.0),mkLayer("near",th,-52,0,.95));
  /* roche : un bloc par colonne (plafond + sol) */
  const geoC={};
  for(let c=0;c<L.w;c++){
    const ct=L.ct[c]*GT,ft=L.ft[c]*GT,x=c*GT+GT/2;
    const a=new T.Mesh(new T.BoxGeometry(GT+.05,ct,26),rockMat);a.position.set(x,-ct/2,-1);stat.add(a);
    const b=new T.Mesh(new T.BoxGeometry(GT+.05,ft,26),rockMat);b.position.set(x,-(ROWS*GT)+ft/2,-1);stat.add(b);
    /* stalactites / stalagmites */
    const hh=hs(c*5.3+th);
    if(hh>.55){const st=new T.Mesh(new T.ConeGeometry(2.2+hh*2.4,6+hh*9,7),rockMat);st.position.set(x+hs(c)*3,-(ct+(6+hh*9)/2-1.2),2+hs(c+3)*6);st.rotation.x=Math.PI;stat.add(st)}
    if(hs(c*2.7+th)>.6){const h2=hs(c*3.1);const sg=new T.Mesh(new T.ConeGeometry(2+h2*2.4,5+h2*9,7),rockMat);sg.position.set(x+hs(c+1)*3,-(ROWS*GT-ft+(5+h2*9)/2-1.2),2+hs(c+8)*6);stat.add(sg)}
    /* décor de sol selon le monde */
    if(hs(c*4.1+7)>.62){const gy=-(ROWS*GT-ft);
      if(th===0){const cc=new T.Mesh(new T.SphereGeometry(2.4+hs(c)*1.6,8,6),lamb(hs(c+5)>.5?"#ff7aa8":"#ffb04a"));cc.position.set(x,gy+2,4+hs(c+9)*8);stat.add(cc);const st2=new T.Mesh(new T.CylinderGeometry(.5,.9,5+hs(c)*4,6),lamb("#ff7aa8"));st2.position.set(x,gy+3,4+hs(c+9)*8);stat.add(st2)}
      else if(th===1){const cc=new T.Mesh(new T.ConeGeometry(1.6,6+hs(c)*6,6),bas("#7ff0ff"));cc.position.set(x,gy+3,3+hs(c+2)*6);cc.material.transparent=true;cc.material.opacity=.8;stat.add(cc)}
      else{const cc=new T.Mesh(new T.BoxGeometry(4,9+hs(c)*7,4),lamb("#c9b27a"));cc.position.set(x,gy+(9+hs(c)*7)/2,-4);cc.rotation.z=(hs(c+3)-.5)*.5;stat.add(cc)}}
  }
  /* fond de grotte (mur lointain) */
  /* corail à allumer */
  L.corals.forEach(k=>{const g=new T.Group(),m=bas("#2a3550"),core=new T.Mesh(new T.SphereGeometry(4.2,10,8),m);core.position.y=4.2;g.add(core);
    for(let i=0;i<5;i++){const br=new T.Mesh(new T.CylinderGeometry(.8,1.3,7+hs(i)*4,6),m);br.position.set((i-2)*2.2,4+hs(i+3)*3,hs(i)*2);br.rotation.z=(i-2)*.25;g.add(br)}
    g.position.set(k.c*GT+4,-((k.r+1)*GT)+.5,3);stat.add(g);k.mesh=g;k.mat=m;coralMeshes.push(k)});
  /* portes */
  L.gates.forEach(gt=>{const g=new T.Group();for(let c=gt.c0;c<=gt.c1;c++){const top=L.ct[c],bot=ROWS-L.ft[c],h=(bot-top)*GT;const m=new T.Mesh(new T.BoxGeometry(GT-.4,h,10),bas(P.coral,{transparent:true,opacity:.5}));m.position.set(c*GT+4,-(top*GT+h/2),0);g.add(m);
      const bars=new T.Mesh(new T.BoxGeometry(1.2,h,1.2),bas("#ffffff"));bars.position.set(c*GT+4,-(top*GT+h/2),5.5);g.add(bars)}
    stat.add(g);gt.mesh=g;gateMeshes.push(gt)});
  /* perles, bulles d'air, oursins */
  L.pearls.forEach(p=>{const m=new T.Mesh(new T.SphereGeometry(2.3,12,10),bas("#fff6f0"));m.position.set(p.c*GT+4,-(p.r*GT+4),1);dyn.add(m);p.mesh=m;pearlMeshes.push(p);
    const h=new T.Mesh(new T.SphereGeometry(3.4,10,8),bas("#ffd0f0",{transparent:true,opacity:.28}));m.add(h)});
  L.air.forEach(a=>{const m=new T.Mesh(new T.SphereGeometry(4.2,14,10),bas("#bff4ff",{transparent:true,opacity:.5}));m.position.set(a.c*GT+4,-(a.r*GT+4),1);dyn.add(m);a.mesh=m;airMeshes.push(a)});
  L.urch.forEach(u=>{const g=new T.Group(),bm=lamb("#3a2060"),b=new T.Mesh(new T.SphereGeometry(2.6,10,8),bm);g.add(b);
    for(let i=0;i<10;i++){const a=i/10*6.283,sp=new T.Mesh(new T.ConeGeometry(.55,4.6,5),lamb("#7a3aa8"));sp.position.set(Math.cos(a)*2.9,Math.sin(a)*2.9,0);sp.rotation.z=a-Math.PI/2;g.add(sp)}
    for(let i=0;i<4;i++){const a=i/4*6.283+.5,sp=new T.Mesh(new T.ConeGeometry(.5,4,5),lamb("#7a3aa8"));sp.position.set(Math.cos(a)*1.6,Math.sin(a)*1.6,2.4);sp.rotation.x=Math.PI/2;g.add(sp)}
    g.position.set(u.x,-u.y,1);dyn.add(g);u.mesh=g});
  /* sortie : disque lumineux vers la surface */
  exitG=new T.Group();const disc=new T.Mesh(new T.CylinderGeometry(15,15,1,28),bas("#e8fbff",{transparent:true,opacity:.6}));disc.rotation.x=Math.PI/2;exitG.add(disc);
  const ray=new T.Mesh(new T.CylinderGeometry(7,12,H,16,1,true),bas("#dffaff",{transparent:true,opacity:.18,side:2}));ray.position.y=H/2-12;exitG.add(ray);exitG.userData.disc=disc;
  const ec=L.exit,top=L.ct[ec]*GT,bot=(ROWS-L.ft[ec])*GT;exitG.position.set(ec*GT+4,-((top+bot)/2),-3);stat.add(exitG);
  /* poissons */
  for(let i=0;i<9;i++){const g=new T.Group(),col=["#ffb347","#5fd0ff","#ff7a9a","#9affc0"][i%4],b=new T.Mesh(new T.SphereGeometry(2.4,8,6),lamb(col));b.scale.set(1.7,.9,.6);g.add(b);const t=new T.Mesh(new T.ConeGeometry(1.6,3.2,4),lamb(col));t.rotation.z=Math.PI/2;t.position.x=-4;g.add(t);
    g.userData={x:hs(i)*L.w*GT,y:L.ct[3]*GT+10+hs(i+4)*45,z:-26-hs(i+2)*40,sp:(8+hs(i)*10)*(i%2?1:-1)};scene.add(g);fish.push(g)}
  builtLV=LV};

N.pearl=p=>{if(p.mesh)p.mesh.visible=false;spark(p.c*GT+4,p.r*GT+4,"#fff0f8",9,34,.6)};
N.air=a=>{if(a.mesh)a.mesh.visible=false;spark(a.c*GT+4,a.r*GT+4,"#bff4ff",14,30,.7)};
N.coral=k=>{spark(k.c*GT+4,(k.r+.5)*GT,TH[L.theme].coral,16,46,.8)};
N.gate=gt=>{gt.fade=1;spark((gt.c0+1)*GT,60,"#ffffff",20,60,1)};
N.hit=()=>spark(p.x,p.y,"#ff8aa0",12,50,.6);
function spark(x,y,col,n,sp,life){for(let i=0;i<n;i++){const m=new T.Mesh(new T.SphereGeometry(1,6,5),bas(col,{transparent:true,opacity:1}));m.scale.setScalar(.5+Math.random()*1);m.position.set(x,-y,4);scene.add(m);sparks.push({m,vx:(Math.random()-.5)*sp,vy:(Math.random()-.2)*sp,l:life*(.6+Math.random()*.6),a:0})}}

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
    cam3.position.set(cx,cy,D);cam3.lookAt(cx,cy,0);cam3.updateProjectionMatrix();sun.position.set(cx,60,80);sun.target.position.set(cx,-40,0);sun.target.updateMatrixWorld();
    /* couches : suivent la caméra, la texture reste fixe dans le monde -> vrai parallaxe */
    layers.forEach(m=>{const u=m.userData,uv=m.geometry.attributes.uv,tw=u.tw,hw=u.Wp/2,span=u.Wp/tw;m.position.set(cx,cy+(u.z<-150?0:u.z<-100?2:-6),u.z);
      const u0=(cx-hw)/tw;const rep=span;uv.setXY(0,u0,1);uv.setXY(1,u0+rep,1);uv.setXY(2,u0,0);uv.setXY(3,u0+rep,0);uv.needsUpdate=true});
    /* plongeur */
    const h=hero;h.g.visible=true;const mv=Math.hypot(p.vx,p.vy)>6;
    playH(h,deadT>0?"Hit_A":"Idle_A");h.mix.timeScale=.55;h.mix.update(dt);
    const bob=Math.sin(tnow*2.2)*.5;h.g.position.set(p.x,-p.y-6.5+bob,1);h.g.rotation.z=-(p.vy/46)*.5*p.f;
    h.grp.rotation.y+=((p.f>0?1.25:-1.25)-h.grp.rotation.y)*.3;if(deadT>0&&deadT%.2<.1)h.g.visible=false;
    h.lamp.scale.setScalar(1+(pulseT>0?1.1:.15*Math.sin(tnow*8)));
    /* éléments animés */
    pearlMeshes.forEach(q=>{if(q.mesh&&!q.got)q.mesh.position.y=-(q.r*GT+4)+Math.sin(tnow*2+q.c)*1.2});
    airMeshes.forEach(a=>{if(a.mesh&&!a.got){a.mesh.position.y=-(a.r*GT+4)+Math.sin(tnow*1.5+a.c)*1.6;a.mesh.scale.setScalar(1+.08*Math.sin(tnow*3+a.c))}});
    L.urch.forEach(u=>{if(u.mesh){u.mesh.rotation.z=Math.sin(tnow*.9+u.x)*.35}});
    coralMeshes.forEach(k=>{if(k.mat){if(k.lit)k.mat.color.set(TH[L.theme].coral);else{const z=.5+.5*Math.sin(tnow*4+k.c);k.mat.color.setRGB(.25+.5*z,.3+.45*z,.55+.4*z)}};if(k.mesh&&k.lit)k.mesh.scale.setScalar(1+.05*Math.sin(tnow*4+k.c))});
    gateMeshes.forEach(gt=>{if(!gt.mesh)return;if(gt.open){gt.fade=Math.max(0,(gt.fade==null?1:gt.fade)-dt*1.2);gt.mesh.children.forEach(m=>{if(m.material){m.material.transparent=true;m.material.opacity=Math.min(m.material.opacity,gt.fade*.5)}});if(gt.fade<=0)gt.mesh.visible=false}
      else gt.mesh.children.forEach((m,i)=>{if(i%2===0)m.material.opacity=.38+.14*Math.sin(tnow*3+i)})});
    if(exitG){exitG.userData.disc.material.opacity=.45+.2*Math.sin(tnow*3)}
    fish.forEach(f=>{const d=f.userData;d.x+=d.sp*dt;const span=L.w*GT+200;if(d.x>span)d.x=-100;if(d.x<-100)d.x=span;f.position.set(d.x,-(d.y+Math.sin(tnow*1.7+d.z)*3),d.z);f.scale.x=d.sp>0?1:-1});
    /* bulles du plongeur */
    bubT-=dt;if(bubT<=0&&!(deadT>0)){bubT=.22+Math.random()*.2;const m=new T.Mesh(new T.SphereGeometry(.7+Math.random()*.7,6,5),bas("#d8f6ff",{transparent:true,opacity:.7}));m.position.set(p.x-p.f*2.5,-p.y+3,2);scene.add(m);sparks.push({m,vx:(Math.random()-.5)*4,vy:11+Math.random()*8,l:1.6,a:0,b:1})}
    for(let i=sparks.length-1;i>=0;i--){const q=sparks[i];q.a+=dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;if(!q.b)q.vy-=26*dt;q.m.material.opacity=Math.max(0,(q.b?.7:1)*(1-q.a/q.l));if(q.a>q.l){scene.remove(q.m);q.m.material.dispose();q.m.geometry.dispose();sparks.splice(i,1)}}
    ren.render(scene,cam3);return true
  }catch(e){console.error("G3",e);return false}};
})();
