/* LE DONJON OUBLIÉ EN VOLUME — le moteur du jeu ne change pas : cette vue lit son état et le dessine en 3D. */
import * as T from 'three';import {PI,C,cl,lerp,X,Z,M,halo,HALO,FLAM,RIM,toile,Forme,peint,jette} from './outils.js';import {charge as cS,salle,TH,uSalle} from './salle.js';import {charge as cE,heros,creer,marchand,eclaire,vers,DA} from './etres.js';import {objet,tir,LUM} from './choses.js';import {ecran} from './ecran.js';
/* sans 3D (très vieux téléphone, mémoire pleine) : le jeu garde son affichage d'origine */
const essai3d=()=>{try{const c=document.createElement('canvas'),g=c.getContext('webgl2');if(!g)return false;const e=g.getExtension('WEBGL_lose_context');e&&e.loseContext();return true}catch(e){return false}};
if(essai3d()){
const LQ=/[?&]leger=1/.test(location.search),cv3=document.createElement('canvas');cv3.id='c3';document.body.insertBefore(cv3,document.body.firstChild);const UI=ecran();
const ren=new T.WebGLRenderer({canvas:cv3,antialias:true,powerPreference:'high-performance'});ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.12;ren.shadowMap.enabled=!LQ;ren.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,1,120),monde=new T.Group();S.add(monde);
const hemi=new T.HemisphereLight('#fff','#222',1),lune=new T.DirectionalLight('#fff',1);lune.castShadow=true;lune.shadow.mapSize.set(1024,1024);{const c=lune.shadow.camera;c.left=-12;c.right=12;c.top=11;c.bottom=-11;c.near=1;c.far=50}lune.shadow.bias=-.0008;lune.shadow.normalBias=.04;lune.shadow.radius=3;S.add(hemi,lune,lune.target);
/* nombre de lumières fixe : rien ne se recalcule en cours de jeu */
const lant=new T.PointLight('#ffb866',20,11,1.5),LP=[];S.add(lant);for(let i=0;i<4;i++){const l=new T.PointLight('#fff',0,13,1.5);S.add(l);LP.push(l)}
/* poussières dans l'air */
const NP=70,pg=new T.BufferGeometry(),pa=new Float32Array(NP*3);pg.setAttribute('position',new T.BufferAttribute(pa,3));const pou=new T.Points(pg,new T.PointsMaterial({map:HALO,size:.17,transparent:true,opacity:.75,depthWrite:false,blending:T.AdditiveBlending}));pou.frustumCulled=false;S.add(pou);
/* éclats */
const NE=180,ecl=new T.InstancedMesh(new T.BoxGeometry(.16,.16,.16),new T.MeshBasicMaterial({toneMapped:false}),NE);ecl.frustumCulled=false;ecl.instanceMatrix.setUsage(T.DynamicDrawUsage);const _c=new T.Color(),_m=new T.Matrix4();for(let i=0;i<NE;i++)ecl.setColorAt(i,_c.set('#fff'));S.add(ecl);
/* traînée de l'épée */
const arcG=(a,r1,r2)=>{const g=new T.RingGeometry(r1,r2,36,3,-a/2,a),p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const an=(Math.atan2(p.getY(i),p.getX(i))+a/2)/a,ra=(Math.hypot(p.getX(i),p.getY(i))-r1)/(r2-r1),v=Math.pow(cl(1-an,0,1),1.6)*Math.pow(ra,1.8);c.fill(v,i*3,i*3+3)}g.setAttribute('color',new T.BufferAttribute(c,3));g.rotateX(-PI/2);return g};
const arcM=new T.MeshBasicMaterial({color:'#cfeaff',transparent:true,opacity:0,vertexColors:true,depthWrite:false,side:2,blending:T.AdditiveBlending,toneMapped:false}),arc=new T.Mesh(arcG(2.4,1.2,2.9),arcM),tour=new T.Mesh(arcG(PI*2,1.5,3.3),arcM);S.add(arc,tour);
const onde=new T.Mesh(new T.RingGeometry(.82,1,36).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#ffe08a',transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));const bou=halo('#ffb040',1,1);S.add(onde,bou);
const ch=halo('#ffe08a',2.2,.8);S.add(ch);
let pret=0,cur=null,anc=null,curR=null,sale=0,H=TH[0],he=null,mar=null,feuR=[],Vus=new Map(),Tv=new Map(),Dv=new Map(),Bv=new Map(),haut=null,hautK='',ang=0,sw0=-1,att0=0,tt=0,cx3=0,cz3=0,sec=0,mort0=0;
const thm=()=>ZONES[z].th===undefined?z===7?0:z:ZONES[z].th;
fond=()=>{sale=1};scene=()=>{};titre=()=>{};
const pose=()=>{const o={th:thm(),hub:z===HUB,cof:!!sv.cof[rid()],boss:sv.boss,ouverte:q=>ouverte(q)};const neuf=curR!==R;he&&he.g.removeFromParent();mar&&mar.g.removeFromParent();haut&&haut.removeFromParent();hautK='';haut=null;if(!neuf&&cur){/* les monstres restent : seule la pierre change */[Vus,Tv,Dv,Bv].forEach(m=>m.forEach(q=>{(q.g||q).removeFromParent();(q.hors||[]).forEach(h=>h.removeFromParent())}));feuR.forEach(q=>q[0].removeFromParent())}
 if(neuf&&cur){if(trans&&trans.k==='s'){anc&&anc.libere();anc=cur;const v=DIRS[trans.d];anc.dir=v;[Vus,Tv,Dv,Bv].forEach(m=>{m.forEach(q=>{const g=q.g||q;anc.g.attach&&anc.g.add(g);(q.hors||[]).forEach(h=>anc.g.add(h))});m.clear()})}else{cur.libere();vide()}}else if(cur)cur.libere();
 cur=salle(R,o);cur.dir=neuf&&trans&&trans.k==='s'?DIRS[trans.d]:null;monde.add(cur.g);if(!neuf){[Vus,Tv,Dv,Bv].forEach(m=>m.forEach(q=>{cur.g.add(q.g||q);(q.hors||[]).forEach(h=>cur.g.add(h))}));feuR.forEach(q=>cur.g.add(q[0]));if(mar&&R.g.some(l=>l.includes('$')))cur.g.add(mar.g)}if(neuf){feuR=[];mar&&mar.g.removeFromParent();if(R.g.some(l=>l.includes('$'))){mar=mar||marchand();monde.add(mar.g)}ambiance()}curR=R;sale=0;ren.shadowMap.needsUpdate=true};
const vide=()=>[Vus,Tv,Dv,Bv].forEach(m=>{m.forEach(q=>{jette(q.g||q);(q.hors||[]).forEach(jette)});m.clear()});
function ambiance(){H=TH[thm()]||TH[0];S.background=C(H.haut).multiplyScalar(.8);hemi.color.set(H.ciel);hemi.groundColor.set(H.bas);hemi.intensity=H.hi*2.1;lune.color.set(H.lune);lune.intensity=H.li*1.9;RIM.value.set(H.rim).multiplyScalar(.42);pou.material.color.set(H.rim)}
/* ---------- cadrage : toute la salle, au-dessus des boutons ---------- */
let W3=0,H3=0,dist=30,tilt=1,cY=0,dpr=1;const AN=[[-8.7,0,7.6],[8.7,0,7.6],[-9,2.8,-7.6],[9,2.8,-7.6]];
function cadre(){const w=innerWidth,h=innerHeight,q=document.documentElement,la=w>h,pc=q.classList.contains('pc'),cons=q.classList.contains('cons');if(!w||!h)return;W3=w;H3=h;dpr=Math.min(cons?1.6:2,devicePixelRatio||1);ren.setPixelRatio(dpr);ren.setSize(w,h,false);
 const pad=la||cons?0:cl(h*.29,206,262),hd=cons?4:la?6:88,k=cl(Math.min(w/390,h/(la?360:760)),.62,1.5);q.style.setProperty('--pad',pad+'px');q.style.setProperty('--u',k.toFixed(2));q.style.setProperty('--k',cons?.08:1);
 cam.aspect=w/h;cam.fov=30;tilt=la?.86:.98;const mw=la&&!pc&&!cons?Math.max(0,w-300):w,mh=h-pad-hd;cY=hd+mh/2;UI.r.style.setProperty('--cy',(cY/h*100).toFixed(0)+'%');
 let a=12,b=90;cam.clearViewOffset();cam.updateProjectionMatrix();const v=new T.Vector3();for(let i=0;i<18;i++){dist=(a+b)/2;vise(0,0);let ok=true,y0=9,y1=-9;for(const p of AN){v.set(...p).project(cam);if(Math.abs(v.x)>mw/w)ok=false;y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}if((y1-y0)/2*h>mh)ok=false;ok?b=dist:a=dist}dist=b;vise(0,0);let y0=9,y1=-9;for(const p of AN){v.set(...p).project(cam);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}const mil=h/2-(y0+y1)/2*h/2;cam.setViewOffset(w,h,0,Math.round(mil-cY),w,h);cam.updateProjectionMatrix()}
const vise=(x,z)=>{cam.position.set(x*.8,Math.sin(tilt)*dist,Math.cos(tilt)*dist+z*.8);cam.lookAt(x,0,z);cam.updateMatrixWorld()};
addEventListener('resize',cadre);addEventListener('orientationchange',()=>setTimeout(cadre,320));cadre();setTimeout(cadre,50);
const _v=new T.Vector3(),proj=(x,y,h=0)=>{_v.set(X(x)+monde.position.x,h,Z(y)+monde.position.z).project(cam);return[(_v.x+1)/2*W3,(1-_v.y)/2*H3]};
cv3.addEventListener('pointerdown',()=>{if(box||mode==='mort'||carte)boutonA();else if(mode==='fin')menu()});
/* ---------- à chaque image ---------- */
const suis=(M0,L,f,cl_)=>{const S0=new Set(L);M0.forEach((v,k)=>{if(!S0.has(k)){jette(v.g||v);(v.hors||[]).forEach(jette);M0.delete(k)}});for(const e of L){let v=M0.get(e);if(!v){v=f(e);M0.set(e,v);cur.g.add(v.g||v);(v.hors||[]).forEach(h=>cur.g.add(h))}cl_(v,e)}};
const grd=(x,y)=>{const c=gc(...caseA(x,y));return c==='~'||c==='w'?-.3:0};
function dessine(dt){tt+=dt;uSalle.t.value=tt;const ti=mode==='titre';
 if(ti){if(!sv||curR!==R||!R){if(!R||z!==HUB||curR!==R){if(!sv)sv=neuf();const s=sv;sv=Object.assign(neuf(),{boss:(charge()||{}).boss||[]});const sa=save;R=null;z=HUB;const d=DJ[HUB].rooms.a,g=[];for(let y=0;y<RH;y++){g.push([]);for(let x=0;x<RW;x++)g[y].push(x&&y&&x<RW-1&&y<RH-1?d.g[y-1][x-1]:'W')}R={d,g,t:{},lit:0,feu:[]};E=[];TIR=[];DR=[];BO=[];boss=null;P.x=88;P.y=96;P.d='d';P.haut=null;P.att=0;trans=null;pose();sv=s}}}
 else if(curR!==R||sale)pose();
 if(!cur)return;const jeu=mode==='jeu'&&!box&&!carte;
 /* glissement d'une salle à l'autre */
 if(cur.dir&&trans&&trans.k==='s'){const k=trans.a/.34,q=k*k*(3-2*k),v=cur.dir;monde.position.set(0,0,0);cur.g.position.set(v[0]*(1-q)*22,0,v[1]*(1-q)*17);if(anc)anc.g.position.set(-v[0]*q*22,0,-v[1]*q*17)}else{if(anc){anc.libere();anc=null}cur.g.position.set(0,0,0);cur.dir=null}
 const ox=cur.g.position.x,oz=cur.g.position.z;
 cur.anim.forEach(f=>f(tt));if(cur.pics)cur.pics(picOn(),dt);for(const q in cur.portes)if(q!=='x'){const g=cur.portes[q],o=R.ferme&&ouverte(q);g.position.y+=((o?0:-2.4)-g.position.y)*Math.min(1,dt*14);g.visible=g.position.y>-2.2}
 /* héros */
 const h=he.g;if(h.parent!==cur.g)cur.g.add(h);const mx=(K.right?1:0)-(K.left?1:0),my=(K.down?1:0)-(K.up?1:0),bg=(mx||my)&&jeu&&!trans||trans&&trans.k==='s';
 h.position.set(X(P.x),grd(P.x,P.y)*0,Z(P.y));ang=P.att>0||P.att2>0||K.A&&P.cb>.2?DA[P.d]:mx||my?Math.atan2(mx,my):DA[P.d];if(P.haut)ang=0;if(ti)ang=Math.sin(tt*.6)*.4;vers(h,ang,dt,20);
 if(mode==='mort'){if(!mort0){mort0=1;he.joue('Death_A',1.3,1)}}else{mort0=0;if(P.haut)he.joue('Cheer',1);else if(P.att>0){if(swing!==sw0||P.att>att0+.05){sw0=swing;P.tour?he.joue('2H_Melee_Attack_Spinning',2.6,1,.04):he.joue('1H_Melee_Attack_Slice_Horizontal',3.6,1,.03)}}else if(P.dash>0)he.joue('Running_A',2.6);else if(bg)he.joue('Running_A',K.A&&P.cb>.4?1:1.45);else he.joue('Idle')}att0=P.att;he.mx.update(stop>0?0:dt);h.position.y+=P.dash>0?.35:0;
 h.visible=!(P.inv>0&&P.dash<=0&&mode==='jeu'&&Math.floor(P.inv*14)%2&&P.inv<8);eclaire(h,P.inv>.95&&P.inv<2&&sv&&mode==='jeu'?1:0);
 /* épée */const at=P.att>0,k=at?1-P.att/(P.tour?.42:.24):1;arc.visible=at&&!P.tour;tour.visible=at&&!!P.tour;arcM.opacity=at?Math.sin(Math.min(1,k*1.05)*PI)*.75:0;if(at){const y=.72;arc.position.set(X(P.x)+ox,y,Z(P.y)+oz);arc.rotation.y=DA[P.d]-PI/2+1.1-k*2.2;arc.scale.setScalar(.92+.12*k);tour.position.set(X(P.x)+ox,y,Z(P.y)+oz);tour.scale.setScalar(.6+k*.5);arcM.color.set(sv.ep>1?'#ffe08a':'#cfeaff')}
 ch.visible=!!(K.A&&P.cb>.55&&jeu);if(ch.visible){ch.position.set(X(P.x)+ox,1,Z(P.y)+oz);ch.scale.setScalar(3+Math.sin(tt*24)*.6)}
 /* objet brandi */const hk=P.haut?P.haut.s===S2.cle?'cle':Object.keys(S2).find(q=>S2[q]===P.haut.s):'';if(hk!==hautK){hautK=hk;haut&&haut.removeFromParent();haut=null;if(hk){haut=objet(hk);haut.scale.setScalar(1.25);const g=halo('#ffe9a0',5,.7);haut.add(g);cur.g.add(haut)}}if(haut){haut.position.set(X(P.x),2.95+Math.sin(tt*3)*.1,Z(P.y));haut.children[0].rotation.y=tt*2}
 /* monstres */
 suis(Vus,E.filter(e=>!e.mort||e.fin),creer,(v,e)=>{const dx=e.x-(e.px===undefined?e.x:e.px),dy=e.y-(e.py===undefined?e.y:e.py);e.px=e.x;e.py=e.y;const s=Math.hypot(dx,dy)/Math.max(.001,dt);e.mv=lerp(e.mv||0,s,.25);if(Math.hypot(dx,dy)>.05)e.ang=Math.atan2(dx,dy);const g=v.g;g.position.set(X(e.x),0,Z(e.y));if(e.fin){g.position.x+=(Math.random()-.5)*.35}const ap=e.ap>0?cl(1-e.ap/(e.boss?1.3:.5),.02,1):1;if(!(e.boss&&e.n===5))g.scale.setScalar(v.ech*ap*(e.fin?Math.max(.05,1-Math.max(0,e.fa-1.1)*1.6):1));if(!(e.gel>0&&!e.boss))v.maj(e,mode==='jeu'&&stop<=0&&!box&&!carte?dt:0,P,e.mv);eclaire(g,e.fl>0||e.fin&&Math.floor(tt*14)%2?1:e.gel>0?2:0);
  if((e.st>0||e.f==='sonne'||e.f==='sonne2'||e.f==='nue')!==!!v.et){if(v.et){v.et.removeFromParent();v.et=null}else{v.et=new T.Group();for(let i=0;i<3;i++){const o=halo('#ffd23d',.75,1);v.et.add(o)}cur.g.add(v.et);v.hors=(v.hors||[]).concat(v.et)}}if(v.et){v.et.position.set(X(e.x),e.boss?3.7:1.9,Z(e.y));v.et.children.forEach((o,i)=>{const a=tt*6+i*2.1;o.position.set(Math.cos(a)*(e.boss?1.4:.65),0,Math.sin(a)*(e.boss?1.4:.65))})}});
 if(mar&&mar.g.parent){for(let y=1;y<8;y++){const x=R.g[y].indexOf('$');if(x>0)mar.g.position.set(X(x*16+8),0,Z(y*16+8))}if(mar.g.parent!==cur.g)cur.g.add(mar.g);mar.mx.update(dt);vers(mar.g,Math.atan2(X(P.x)-mar.g.position.x,Z(P.y)-mar.g.position.z),dt,4)}
 /* tirs, butin, bombes */
 suis(Tv,TIR,s=>tir(s.k),(g,s)=>{g.position.set(X(s.x),g.userData.sol?0:.85,Z(s.y));if(g.userData.sol){const o=s.a>.8;s.r=o&&s.a<1.5?9:0;if(s.a>1.7)s.fin=1;const[a,d,p,l]=g.userData.sol,q=s.a/.8;a.visible=d.visible=!o;a.scale.setScalar(1.6-Math.min(1,q)*.4+Math.sin(tt*18)*.06);d.scale.setScalar(Math.min(1,q)*1.5);const hh=o?Math.min(1,(s.a-.8)*9)*(s.a>1.5?Math.max(0,1-(s.a-1.5)*5):1):0;p.visible=hh>.01;p.scale.set(1,Math.max(.01,hh),1);l.visible=o&&hh>.2}else if(g.userData.dir)g.rotation.y=Math.atan2(s.vx,s.vy);else if(g.userData.roule){g.rotation.y=s.a*9;g.rotation.z=s.a*7}if(g.userData.tourne)g.userData.tourne.rotation.z=s.a*22});
 suis(Dv,DR,d=>{const g=objet(d.k==='item'?ITEMS[d.i].id:d.k);if(d.perm){const l=halo('#ffe9a0',4.5,.6);g.add(l);g.scale.setScalar(1.3)}return g},(g,d)=>{const a=d.a||0,y=a<.35&&!d.perm?Math.sin(a/.35*PI)*1.2:Math.sin(a*4)*.12+.1;g.position.set(X(d.x),(d.perm?1.2:.55)+y,Z(d.y));g.rotation.y=tt*2.4;g.visible=!(!d.perm&&a>7&&Math.floor(a*10)%2)});
 suis(Bv,BO,()=>{const g=objet('bombe'),f=halo('#ffb040',1.1,1);f.position.set(.1,.7,0);g.add(f);return g},(g,o)=>{g.position.set(X(o.x),.42,Z(o.y));const q=1+Math.max(0,o.a-.4)*.35*Math.abs(Math.sin(o.a*o.a*22));g.scale.setScalar(q*1.1);eclaire(g,o.a>.6&&Math.floor(o.a*16)%2?1:0);g.children[1].scale.setScalar(.8+Math.random()*.7)});
 /* ronces qui brûlent */
 for(const f of R.feu)if(!f.f&&!f.v){f.v=1;const g=flammes(X(f.x*16+8),Z(f.y*16+8));cur.g.add(g);feuR.push([g,f])}feuR=feuR.filter(([g,f])=>{if(f.f){g.removeFromParent();return false}g.children.forEach((q,i)=>q.scale.set(1.1+Math.random()*.4,1.9+Math.random()*.7,1));return true});
 /* éclats, ondes */
 let n=0,bx=null;for(const f of FX){if(f.tx)continue;if(f.bo){bx=f;continue}if(n>=NE)break;const q=Math.max(0,1-f.a/f.l);if(f.om){_m.makeScale(.0,.0,.0);continue}const s=(f.s||1)*(.55+.6*q),y=.35+q*.4+(f.g?Math.sin(q*PI)*1.3:.55*(1-q)+.3);_m.makeRotationFromEuler(new T.Euler(f.a*9,f.a*7,0));_m.scale(_v.set(s,s,s));_m.setPosition(X(f.x)+ox,y,Z(f.y)+oz);ecl.setMatrixAt(n,_m);ecl.setColorAt(n,_c.set(f.c));n++}ecl.count=n;ecl.instanceMatrix.needsUpdate=true;if(ecl.instanceColor)ecl.instanceColor.needsUpdate=true;
 onde.visible=bou.visible=!!bx;if(bx){const q=bx.a/bx.l;onde.position.set(X(bx.x)+ox,.3,Z(bx.y)+oz);onde.scale.setScalar(1+q*3.4);onde.material.opacity=1-q;bou.position.set(onde.position.x,1,onde.position.z);bou.scale.setScalar(5+q*6)}
 /* éclair de la cape */om(dt);
 for(let i=0;i<NP;i++){const a=i*2.4+tt*.05,r=2+(i*7.3%9);pa[i*3]=Math.cos(a)*r*1.05+Math.sin(tt*.3+i)*.5;pa[i*3+1]=.4+((i*.37+tt*.09*(1+i%3))%3.4);pa[i*3+2]=Math.sin(a*1.3)*r*.8}pg.attributes.position.needsUpdate=true;
 /* lumières : lanterne du héros + les 4 sources les plus utiles */
 lant.position.set(X(P.x)+ox+Math.sin(h.rotation.y+.8)*.5,1.7,Z(P.y)+oz+Math.cos(h.rotation.y+.8)*.5);lant.intensity=(mode==='mort'?Math.max(0,1-P.mt*1.3):1)*(24+Math.sin(tt*11)*2);
 const L=[];cur.lum.forEach(l=>L.push([l.x,l.y,l.z,l.c,l.k,l.f?-6:Math.hypot(l.x-X(P.x),l.z-Z(P.y))*.35]));for(const s of TIR)if(LUM[s.k])L.push([X(s.x),1.2,Z(s.y),LUM[s.k],13,s.moi?-9:-3]);if(bx)L.push([X(bx.x),1.6,Z(bx.y),'#ffb040',90*(1-bx.a/bx.l),-20]);for(const f of R.feu)if(!f.f)L.push([X(f.x*16+8),1.4,Z(f.y*16+8),'#ff7a1e',16,-5]);L.sort((a,b)=>a[5]-b[5]);LP.forEach((l,i)=>{const q=L[i];if(!q){l.intensity=0;return}l.position.set(q[0]+ox,q[1],q[2]+oz);l.color.set(q[3]);l.intensity=q[4]*2.7*(1+Math.sin(tt*12+i*2)*.06)});
 /* caméra : suit un peu, tremble */
 const sx=ti?Math.sin(tt*.25)*2.2:X(P.x)*.17,sz=ti?0:Z(P.y)*.05,v=Math.min(1,dt*4);cx3+=(sx-cx3)*v;cz3+=(sz-cz3)*v;vise(cx3+(shake>0?(Math.random()-.5)*shake*.07:0),cz3+(shake>0?(Math.random()-.5)*shake*.07:0));
 lune.position.set(-7,17,7);lune.target.position.set(0,0,0);ren.render(S,cam);UI.vue(proj)}
const S2=window.__S;
const flammes=(x,z)=>{const g=new T.Group();[[0,0],[.5,.3],[-.5,.2],[.1,-.4]].forEach(q=>{const f=halo('#ff7a1e',1.6,.95,FLAM);f.position.set(x+q[0],1,z+q[1]);g.add(f)});const h=halo('#ff6a1e',5,.5);h.position.set(x,1,z);g.add(h);return g};
/* images rémanentes pendant la charge éclair */
const rem=[];for(let i=0;i<6;i++){const m=halo('#ffe978',2.2,.55);m.visible=false;S.add(m);rem.push(m)}const om=()=>{let i=0;for(const f of FX)if(f.om&&i<6){const q=1-f.a/f.l,m=rem[i++];m.visible=true;m.position.set(X(f.x),.9,Z(f.y));m.scale.set(1.5*q+.2,2.6*q+.2,1)}for(;i<6;i++)rem[i].visible=false};
/* téléphone qui peine : image un peu moins fine plutôt qu'un jeu au ralenti */
let ln=0,nf=0;const regle=dt=>{nf++;if(nf<90||document.hidden)return;ln=dt>.03?ln+1:Math.max(0,ln-1);if(ln>50&&dpr>1){dpr=Math.max(1,dpr*.8);ren.setPixelRatio(dpr);ren.setSize(W3,H3,false);ln=0;nf=0}};
rendu=dt=>{if(!pret)return;try{dessine(dt)}catch(e){if(!sec++)console.error(e)}regle(dt)};
cv3.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!window.PAS_RELOAD)setTimeout(()=>location.reload(),600)});
const att=document.createElement('div');att.style.cssText='position:fixed;inset:0;z-index:50;background:#07040f;display:grid;place-content:center;color:#ffc62e;font:400 26px Titre,Impact,sans-serif;transition:opacity .5s';att.textContent='On allume les torches…';document.body.appendChild(att);
Promise.all([cS(),cE(),document.fonts?document.fonts.load('40px Titre').catch(()=>{}):0]).then(()=>{he=heros();pret=1;window.DJ_ICI&&DJ_ICI(1);window.V3={ren,S,cam,etat:()=>({n:ren.info.render,m:ren.info.memory}),cadre};att.style.opacity=0;att.style.pointerEvents='none';setTimeout(()=>att.remove(),600)}).catch(e=>{console.error(e);att.textContent='Chargement impossible. Vérifie ta connexion et recharge.'});

}
