/* LA SALLE : une seule grande salle d'arcade, en vue de biais. Le décor et ce qu'on peut y faire. */
import * as T from 'three';import {charge,toon,plat,trait,contour,forme,teinte,toile,bloc,NOIR} from './outils.js';
export const W=34,D=25,PAS=.5,NX=W/PAS,NZ=D/PAS;
export const mur=new Uint8Array(NX*NZ);
export const choses=[]; /* ce qu'on peut toucher : {o,k,x,z (où se tenir),a (regard),...} */
export const JEUX=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,18,19,20,21,22,23,24,26,25,27,28];
export const NOMS={1:'Deep Blue',2:'Corsair',3:'Turbo',4:'Robo Lab',5:'UFO Rush',6:'Gravity',7:'Gem Fall',8:'Rewind',9:'Nova',10:'Pyramid',11:'Citadel',12:'Snow Rush',13:'Dune',14:'Manor',15:'Treasure',16:'Neon City',18:'Titan Duel',19:'Orchard',20:'Quartet',21:'Dawn Quest',22:'Astro Run',23:'Duo Obby',24:'Neon Drive',26:'Licornia',25:'Ultimate Race',27:'Donjon Oublié',28:'Quatre Ciels'};
const bloque=(x0,z0,x1,z1)=>{for(let j=Math.max(0,Math.floor(z0/PAS));j<Math.min(NZ,Math.ceil(z1/PAS));j++)for(let i=Math.max(0,Math.floor(x0/PAS));i<Math.min(NX,Math.ceil(x1/PAS));i++)mur[j*NX+i]=1};
const ROSE=0xff2f7a,JAUNE=0xffcf3f,CIEL=0x3df4ff,VERT=0x8dffb0,VIOL=0xb46aff,ORANGE=0xff8a3a;
export const PISTE={x:4,z:15,w:9,d:7};
const anim=[];export const bouge=(t,dt)=>anim.forEach(f=>f(t,dt));
export const surPiste=(x,z)=>x>PISTE.x&&x<PISTE.x+PISTE.w&&z>PISTE.z&&z<PISTE.z+PISTE.d;
/* moquette de salle d'arcade : formes au néon sur fond nuit */
function moquette(){const t=toile(1024,1024,(x,w)=>{x.fillStyle='#1c0b45';x.fillRect(0,0,w,w);let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647,C=['#ff2f7a','#3df4ff','#ffcf3f','#8dffb0','#b46aff','#ff8a3a'];
 for(let j=0;j<8;j++)for(let i=0;i<8;i++){const cx=(i+.5+(R()-.5)*.35)*128,cy=(j+.5+(R()-.5)*.35)*128,c=C[Math.floor(R()*6)],k=(i*3+j*5)%6;x.save();x.translate(cx,cy);x.rotate(R()*6.28);x.globalAlpha=.62;x.strokeStyle=x.fillStyle=c;x.lineWidth=8;x.lineCap=x.lineJoin='round';x.beginPath();
  if(k===0){x.moveTo(-26,20);x.lineTo(26,20);x.lineTo(0,-26);x.closePath();x.stroke()}else if(k===1){for(let a=0;a<5;a++)x.lineTo(-36+a*18,a%2?14:-14);x.stroke()}else if(k===2){x.arc(0,0,20,0,6.3);x.stroke()}else if(k===3){for(let a=0;a<10;a++){const r=a%2?11:27,q=a*Math.PI/5;x.lineTo(Math.cos(q)*r,Math.sin(q)*r)}x.closePath();x.fill()}else if(k===4){x.moveTo(-34,0);x.bezierCurveTo(-17,-34,0,34,17,0);x.quadraticCurveTo(26,-16,34,0);x.stroke()}else{x.moveTo(-18,-18);x.lineTo(18,18);x.moveTo(18,-18);x.lineTo(-18,18);x.stroke()}x.restore()}
 for(let i=0;i<150;i++){x.globalAlpha=.5;x.fillStyle=C[i%6];x.beginPath();x.arc(R()*w,R()*w,3.5,0,6.3);x.fill()}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(W/11,D/11);return t}
const image=u=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
function neon(txt,h,c,ombre){const f=h*.74+'px PopTitre,Impact,sans-serif';const m=document.createElement('canvas').getContext('2d');m.font=f;const w=Math.ceil(m.measureText(txt).width+h*.7);return{w,h,t:toile(w,h,x=>{x.font=f;x.textAlign='center';x.textBaseline='middle';x.transform(1,0,-.12,1,h*.06,0);const y=h*.54;x.lineJoin='round';x.shadowColor=ombre;x.shadowBlur=h*.12;x.fillStyle=ombre;x.fillText(txt,w/2+h*.045,y+h*.045);x.shadowBlur=0;x.lineWidth=h*.1;x.strokeStyle='#0a0316';x.strokeText(txt,w/2,y);x.fillStyle=c;x.fillText(txt,w/2,y)})}}
export async function batis(S,reduit){
 const pose=(o)=>{S.add(o);return o};
 /* sol */
 const sol=new T.Mesh(new T.PlaneGeometry(W,D),toon({map:moquette()}));sol.rotation.x=-Math.PI/2;sol.position.set(W/2,0,D/2);sol.receiveShadow=true;pose(sol);
 pose(bloc(W+.8,1,D+.8,0x2a1160,W/2-.0,-.53,D/2,{sans:1}));
 for(const [w,d,x,z] of[[W+.8,.22,W/2,D+.3],[.22,D+.8,W+.3,D/2]])pose(bloc(w,.16,d,ROSE,x,-.02,z,{neon:1,sans:1}));
 /* murs : dégradé, ville au coucher du soleil par les baies */
 const H=7.6,ville=await image('../assets/fond-ville.svg');
 const mural=(lg,titre)=>toile(2048,Math.round(2048*H/lg),(x,w,h)=>{const u=w/lg;const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a0f66');g.addColorStop(1,'#5a1f8a');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle='#ffffff0d';for(let i=0;i<lg;i+=2){x.fillRect(i*u,0,u,h)}
  const n=titre?3:3,bw=lg/n-1.6;for(let i=0;i<n;i++){if(titre&&i===1)continue;const bx=(i*lg/n+.8)*u,by=.55*u,B=bw*u,Hh=(H-4.6)*u+1.05*u;x.save();x.beginPath();x.rect(bx,by,B,Hh);x.clip();if(ville){const e=Math.max(B/1600,Hh/620);x.drawImage(ville,bx+B/2-800*e,by+Hh-900*e+30*e,1600*e,900*e)}else{x.fillStyle='#ff6a8a';x.fillRect(bx,by,B,Hh)}x.restore();x.lineWidth=.3*u;x.strokeStyle='#0a0316';x.strokeRect(bx,by,B,Hh);x.lineWidth=.12*u;x.strokeStyle=i%2?'#3df4ff':'#ffcf3f';x.strokeRect(bx,by,B,Hh)}
  x.fillStyle='#0a0316';x.fillRect(0,h-.55*u,w,.55*u);x.fillStyle='#ff2f7a';x.fillRect(0,h-.68*u,w,.13*u)});
 const m1=new T.Mesh(new T.PlaneGeometry(W,H),plat(0xffffff,{map:mural(W,1)}));m1.position.set(W/2,H/2,0);pose(m1);
 const m2=new T.Mesh(new T.PlaneGeometry(D,H),plat(0xe6d8ff,{map:mural(D)}));m2.rotation.y=Math.PI/2;m2.position.set(0,H/2,D/2);pose(m2);
 pose(bloc(W+.8,.4,.5,NOIR,W/2-.1,H+.15,-.2,{sans:1}));pose(bloc(.5,.4,D+.5,NOIR,-.2,H+.15,D/2,{sans:1}));pose(bloc(W+.5,.12,.2,ROSE,W/2,H-.05,.1,{neon:1,sans:1}));pose(bloc(.2,.12,D,CIEL,.1,H-.05,D/2,{neon:1,sans:1}));
 /* grande enseigne */
 const ens=(txt,h3,c,o,x,y,z)=>{const e=neon(txt,256,c,o),m=new T.Mesh(new T.PlaneGeometry(h3*e.w/e.h,h3),plat(0xffffff,{map:e.t,transparent:true,depthWrite:false}));m.position.set(x,y,z);m.renderOrder=3;pose(m);return m};
 const e1=ens(window.NBL==='en'?'THE ARCADE':'LA SALLE',2.7,'#ffffff','#ff2f7a',W/2,5.95,.25),e2=ens('PoP NEBULA',1.1,'#ffcf3f','#b46aff',W/2,4.55,.3);anim.push(t=>{const k=Math.sin(t*23)>.97&&Math.sin(t*1.7)>.6?.45:1;e2.material.color.setScalar(k);e1.material.color.setScalar(.93+.07*Math.sin(t*2.4))});
 /* bornes */
 const B=await forme('m/borne.glb',2.75),col=[0,-150,60,140,-95,185].map(d=>toon({map:teinte(B.map,d)})),lieux=[];
 for(let i=0;i<10;i++)lieux.push([4.6+i*2.15,1.45,0]);for(let i=0;i<8;i++)lieux.push([1.45,4.9+i*2.15,Math.PI/2]);for(let i=0;i<6;i++)lieux.push([19.6+i*2.15,10.2,0]);
 const PX=14.2,PZ=9.4;for(const a of[Math.PI/2,Math.PI/4,0])lieux.push([PX+Math.sin(a)*2.3,PZ+Math.cos(a)*2.3,a,1]);
 const at=new T.TextureLoader().load('m/affiches.webp');at.colorSpace=T.SRGBColorSpace;at.anisotropy=8;
 const par=col.map(()=>[]),tous=[],M=new T.Matrix4,Q=new T.Quaternion,U=new T.Vector3(0,1,0),un=new T.Vector3;
 const posA=[],uvA=[],cadres=[];
 lieux.forEach(([x,z,r,gros],i)=>{const y=gros?.3:0,e=gros?1.12:1;Q.setFromAxisAngle(U,r);M.compose(new T.Vector3(x,y,z),Q,un.setScalar(e));(gros?par[2]:par[i%6]).push(M.clone());tous.push(M.clone());
  /* caisson lumineux au-dessus + même image sur l'écran */
  const uv=[(i%6)/6,1-Math.floor(i/6)/5-.2,1/6,.2],quad=(w,h,py,pz,inc,rog)=>{const c=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(([a,b])=>new T.Vector3(a,py+b*Math.cos(inc),pz-b*Math.sin(inc)).applyMatrix4(M));c.forEach(p=>posA.push(p.x,p.y,p.z));const[u,v,du,dv]=uv,a=rog?.06:0,b0=rog?.36:0;[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]].forEach(([s,q])=>uvA.push(u+du*(a+s*(1-2*a)),v+dv*(b0+q*(1-b0-a))))};
  quad(2.02,1.21,3.5,.42,0);quad(1.0,.62,1.62,.36,.32,1);cadres.push(M.clone());
  const zone=1.05*e;bloque(x-(r>1?1.3:zone),z-(r>1?zone:1.3),x+(r>1?1.05:zone),z+(r>1?zone:1.05));
  const g=new T.Mesh(new T.BoxGeometry(2,4.4,2.2),plat(0,{visible:false}));g.position.set(x,2.2+y,z);g.rotation.y=r;g.userData.c={k:'borne',jeu:JEUX[i],x:x+Math.sin(r)*(gros?2.6:1.75),z:z+Math.cos(r)*(gros?2.6:1.75),a:r+Math.PI,gros};pose(g);choses.push(g)});
 par.forEach((l,i)=>{if(!l.length)return;const m=new T.InstancedMesh(B.geo,col[i],l.length);l.forEach((q,j)=>m.setMatrixAt(j,q));m.castShadow=true;m.frustumCulled=false;pose(m)});
 const inst=(geo,mat,l,om)=>{const m=new T.InstancedMesh(geo,mat,l.length);l.forEach((q,j)=>m.setMatrixAt(j,q));m.castShadow=!!om;m.frustumCulled=false;return pose(m)};
 inst(contour(B.geo,.04),trait,tous);const cg=new T.BoxGeometry(2.14,1.33,.5);cg.translate(0,3.5,.16);inst(cg,toon({color:0x1a0a3a}),cadres,1);inst(contour(cg,.05),trait,cadres);
 const ag=new T.BufferGeometry();ag.setAttribute('position',new T.Float32BufferAttribute(posA,3));ag.setAttribute('uv',new T.Float32BufferAttribute(uvA,2));const am=new T.Mesh(ag,plat(0xffffff,{map:at}));am.frustumCulled=false;pose(am);
 /* lueur au pied des bornes */
 const halo=toile(128,128,(x,w)=>{const g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.35,'#ffffff80');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,w,w)});
 const lum=(x,z,c,s,o=.5)=>{const m=new T.Mesh(new T.PlaneGeometry(s,s),plat(c,{map:halo,transparent:true,opacity:o,blending:T.AdditiveBlending,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.03,z);m.renderOrder=1;return pose(m)};
 const CC=[ROSE,JAUNE,CIEL,VERT,VIOL,ORANGE];lieux.slice(0,24).forEach(([x,z,r],i)=>lum(x+Math.sin(r)*1.5,z+Math.cos(r)*1.5,CC[i%6],3.6,.42));
 /* podium des grandes aventures */
 pose(bloc(4.1,.3,0,0x3a1a86,PX+.9,.15,PZ+.9,{cyl:1,seg:36}));const an=[4.12,3.4].map((r,i)=>{const m=new T.Mesh(new T.TorusGeometry(r,.07,8,48),plat(i?ROSE:JAUNE));m.rotation.x=Math.PI/2;m.position.set(PX+.9,.31,PZ+.9);return pose(m)});for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)if(Math.hypot((i+.5)*PAS-PX-.9,(j+.5)*PAS-PZ-.9)<4)mur[j*NX+i]=1;
 choses.slice(24,27).forEach(g=>{const c=g.userData.c,q=Math.atan2(c.x-PX-.9,c.z-PZ-.9);c.x=PX+.9+Math.sin(q)*4.5;c.z=PZ+.9+Math.cos(q)*4.5});
 const ga=ens(window.NBL==='en'?'BIG ADVENTURES':'GRANDES AVENTURES',.95,'#ffcf3f','#ff2f7a',PX-.2,5.9,PZ-.2);ga.rotation.y=Math.PI/4;ga.material.depthTest=true;pose(bloc(.18,5.4,.18,0x1a0a3a,PX-.5,2.9,PZ-.5));anim.push(t=>{an.forEach((m,i)=>m.material.color.setHex(Math.sin(t*3+i*2)>0?(i?ROSE:JAUNE):(i?CIEL:0xfff3c0)));ga.position.y=5.9+.08*Math.sin(t*2)});
 /* piste de danse */
 const nx=9,nz=7,dg=new T.BoxGeometry(.94,.1,.94),dm=new T.InstancedMesh(dg,plat(0xffffff),nx*nz),cc=new T.Color;pose(bloc(nx+.3,.08,nz+.3,NOIR,PISTE.x+nx/2,.03,PISTE.z+nz/2,{sans:1}));for(let i=0;i<nx*nz;i++){dm.setMatrixAt(i,M.makeTranslation(PISTE.x+.5+i%nx,.05,PISTE.z+.5+Math.floor(i/nx)));dm.setColorAt(i,cc.setHex(ROSE))}pose(dm);let der=-1;anim.push(t=>{const k=Math.floor(t*2.2);if(k===der)return;der=k;for(let i=0;i<nx*nz;i++){const a=i%nx,b=Math.floor(i/nx),q=(k>>3)%3;const n=q===0?a+b+k:q===1?Math.floor(Math.hypot(a-4,b-3)*1.3)-k+60:a*2+k*(b%2?1:-1)+60;cc.setHex(CC[((n%6)+6)%6]);if((a+b+k)%2)cc.multiplyScalar(.5);dm.setColorAt(i,cc)}dm.instanceColor.needsUpdate=true});
 const boule=new T.Mesh(new T.SphereGeometry(.8,20,14),plat(0xffffff,{map:toile(256,128,(x,w,h)=>{const C=['#fff','#bfe6ff','#8fb4e8','#e6d0ff','#ffd0ea','#6a86c8'];for(let j=0;j<8;j++)for(let i=0;i<16;i++){x.fillStyle='#2a1a5a';x.fillRect(i*16,j*16,16,16);x.fillStyle=C[(i*7+j*5+i*j)%6];x.fillRect(i*16+1,j*16+1,14,14)}})}));boule.position.set(PISTE.x+4.5,6.6,PISTE.z+3.5);pose(boule);const bc=new T.Mesh(contour(boule.geometry,.05),trait);boule.add(bc);const taches=CC.map((c,i)=>lum(0,0,c,2.1,.6));anim.push(t=>{boule.rotation.y=t*.8;taches.forEach((m,i)=>{const a=t*.7+i*1.047,r=2.6+1.3*Math.sin(t*.9+i*2);m.position.x=PISTE.x+4.5+Math.cos(a)*r*1.3;m.position.z=PISTE.z+3.5+Math.sin(a)*r;m.position.y=.12})});
 /* machines */
 const pl=async(p,h,x,z,r,k,o={})=>{const f=await forme(p,h,o.sauf),m=new T.Mesh(f.geo,toon({map:o.deg?teinte(f.map,o.deg):f.map}));m.castShadow=true;const g=new T.Group;g.add(m,new T.Mesh(contour(f.geo,.04),trait));g.position.set(x,0,z);g.rotation.y=r;pose(g);const lx=f.bb.max.x,lz=f.bb.max.z,c=Math.abs(Math.cos(r))>.5;bloque(x-(c?lx:lz),z-(c?lz:lx),x+(c?lx:lz),z+(c?lz:lx));if(k){const q=new T.Mesh(new T.BoxGeometry(lx*2,h,lz*2),plat(0,{visible:false}));q.position.set(x,h/2,z);q.rotation.y=r;const d=lz+.75;q.userData.c={k,x:x+Math.sin(r)*d,z:z+Math.cos(r)*d,a:r+Math.PI,o:g,...o.c};pose(q);choses.push(q)}return g};
 await Promise.all([pl('m/danse.glb',2.7,6.3,13.2,0,'danse'),pl('m/danse.glb',2.7,10.4,13.2,0,'danse',{deg:-110}),
  pl('m/basket.glb',2.9,28.2,16.6,0,'basket'),pl('m/basket.glb',2.9,31.4,16.6,0,'basket',{deg:120}),
  pl('m/capsules.glb',2.3,20.3,15.4,0,'boite'),pl('m/capsules.glb',2.3,21.8,15.4,0,'boite',{deg:150}),pl('m/capsules.glb',2.3,23.3,15.4,0,'boite',{deg:-90}),pl('m/tickets.glb',2.6,25,15.4,0,'tickets')]);
 lum(28.2,19,ORANGE,4.4,.4);lum(31.4,19,CIEL,4.4,.4);lum(21.8,17,VIOL,5,.4);
 /* bar et gérant */
 const bar=new T.Group;bar.add(bloc(6.6,1.25,1,0x7a2ad0,29.6,.63,4.3),bloc(6.9,.16,1.3,JAUNE,29.6,1.33,4.3),bloc(6.6,.1,.08,ROSE,29.6,.3,4.84,{neon:1,sans:1}),bloc(6.6,.1,.08,CIEL,29.6,.95,4.84,{neon:1,sans:1}));pose(bar);bloque(26.2,0,34,5.1);
 for(let i=0;i<3;i++)bar.add(bloc(6,.12,.7,0xff8a3a,29.8,2.3+i*1.05,.42));const CB=[ROSE,JAUNE,CIEL,VERT,VIOL,ORANGE];for(let i=0;i<27;i++){const c=CB[(i*5+Math.floor(i/9))%6],x=27.2+(i%9)*.64,y=2.36+Math.floor(i/9)*1.05;bar.add(bloc(.13,.5,0,c,x,y+.25,.42,{cyl:1,seg:8,e:.03}))}
 {const e=ens('BAR',1,'#8dffb0','#1c62d6',29.8,6.1,.25);e.renderOrder=3}
 {const f=await forme('m/gerant.glb',2.35),g=new T.Group,m=new T.Mesh(f.geo,toon({map:f.map}));m.castShadow=true;g.add(m,new T.Mesh(contour(f.geo,.035),trait));g.position.set(29.6,.55,2.75);pose(g);anim.push(t=>{g.position.y=.55+.05*Math.abs(Math.sin(t*2.2));g.rotation.y=.25*Math.sin(t*.7)});const q=new T.Mesh(new T.BoxGeometry(2.4,2.8,2.6),plat(0,{visible:false}));q.position.set(29.6,1.6,3.3);q.userData.c={k:'gerant',x:29.6,z:5.75,a:Math.PI,tete:g};pose(q);choses.push(q)}
 for(let i=0;i<4;i++){const x=27+i*1.75,z=5.75;if(i===1||i===2){}const s=new T.Group;s.add(bloc(.42,.18,0,ROSE,0,1,0,{cyl:1}),bloc(.09,.95,0,0xc8c8e8,0,.48,0,{cyl:1,seg:8}),bloc(.36,.08,0,0xc8c8e8,0,.05,0,{cyl:1}));s.position.set(x,0,z);pose(s);assise(x,z,Math.PI,.98,1)}
 /* tables : air hockey et billard */
 const table=(x,z,c,t2,c2)=>{const g=new T.Group;g.add(bloc(3.4,.42,1.9,c,0,.92,0),bloc(3.05,.06,1.55,t2,0,1.14,0,{sans:1}));for(const[a,b]of[[-1.4,-.7],[1.4,-.7],[-1.4,.7],[1.4,.7]])g.add(bloc(.2,.75,.2,NOIR,a,.37,b,{sans:1}));g.position.set(x,0,z);pose(g);bloque(x-1.8,z-1.05,x+1.8,z+1.05);return g};
 const hk=table(18.2,20.6,0x1c62d6,0xeaf6ff);hk.add(bloc(.06,.02,1.5,ROSE,0,1.18,0,{neon:1,sans:1}),bloc(.22,.12,0,ROSE,-1.1,1.23,.2,{cyl:1,e:.03}),bloc(.22,.12,0,VERT,1.1,1.23,-.2,{cyl:1,e:.03}));const pa=bloc(.14,.07,0,JAUNE,0,1.21,0,{cyl:1,e:.025});hk.add(pa);anim.push(t=>{const u=Math.abs((t*.55)%2-1);pa.position.x=-1.1+2.2*u;pa.position.z=.55*Math.sin(t*2.1)});
 const bl=table(23.6,21.2,0x8a3a1a,0x12b86a);[[-.8,0,0xffffff],[.5,0,ROSE],[.68,.1,JAUNE],[.68,-.1,CIEL],[.86,.2,VIOL],[.86,0,NOIR],[.86,-.2,ORANGE]].forEach(([x,z,c])=>{const m=new T.Mesh(new T.SphereGeometry(.085,12,8),toon({color:c}));m.position.set(x,1.25,z);bl.add(m)});
 [[18.2,20.6],[23.6,21.2]].forEach(([x,z],i)=>{const q=new T.Mesh(new T.BoxGeometry(3.4,1.4,1.9),plat(0,{visible:false}));q.position.set(x,.7,z);q.userData.c={k:'table',e:i?'🎱':'🏒',x:x+(i?0:0),z:z+1.6,a:Math.PI};pose(q);choses.push(q)});
 /* coin canapé */
 const tap=new T.Mesh(new T.CircleGeometry(2.7,40),toon({color:0xff5a9a}));tap.rotation.x=-Math.PI/2;tap.position.set(30.2,.03,21.9);tap.receiveShadow=true;pose(tap);const t2=new T.Mesh(new T.RingGeometry(2.2,2.4,40),plat(JAUNE));t2.rotation.x=-Math.PI/2;t2.position.set(30.2,.045,21.9);pose(t2);
 const canap=(x,z,r,l,c)=>{const g=new T.Group;g.add(bloc(l,.55,1.3,c,0,.42,0),bloc(l,1.1,.36,c,0,.85,-.62),bloc(.34,.85,1.4,c,-l/2,.55,0),bloc(.34,.85,1.4,c,l/2,.55,0));g.position.set(x,0,z);g.rotation.y=r;pose(g);const v=Math.abs(Math.cos(r))>.5,a=v?l/2+.2:.8,b=v?.8:l/2+.2;bloque(x-a,z-b,x+a,z+b);const n=Math.round(l/1.3);for(let i=0;i<n;i++){const d=(i-(n-1)/2)*1.15;assise(x+Math.cos(r)*d+Math.sin(r)*.1,z-Math.sin(r)*d+Math.cos(r)*.1,r,.72,0,g)}};
 canap(30.4,20,0,3.6,0x27c3c0);canap(27.3,22,Math.PI/2,2.4,0xff8a3a);{const g=new T.Group;g.add(bloc(.95,.12,0,0xffffff,0,.62,0,{cyl:1,seg:28}),bloc(.14,.6,0,NOIR,0,.3,0,{cyl:1,sans:1}),bloc(.12,.34,0,ROSE,-.3,.85,.1,{cyl:1,seg:10,e:.025}),bloc(.12,.34,0,CIEL,.35,.85,-.15,{cyl:1,seg:10,e:.025}));g.position.set(30.4,0,22.5);pose(g);bloque(29.5,21.6,31.3,23.4)}
 /* juke-box */
 {const g=new T.Group,c=new T.CylinderGeometry(1,1,.9,24,1,false,-Math.PI/2,Math.PI);g.add(bloc(2,1.9,.9,0xb8204a,0,.95,0));const ar=new T.Mesh(new T.CylinderGeometry(1,1,.9,28),toon({color:0xb8204a}));ar.rotation.x=Math.PI/2;ar.position.y=1.9;const ac=new T.Mesh(contour(ar.geometry,.045),trait);ar.add(ac);g.add(ar);const arcs=[JAUNE,ROSE,CIEL].map((k,i)=>{const m=new T.Mesh(new T.TorusGeometry(.86-i*.15,.06,8,28,Math.PI),plat(k));m.position.set(0,1.9,.47);g.add(m);for(const s of[-1,1]){const b=new T.Mesh(new T.BoxGeometry(.12,1.35,.1),plat(k));b.position.set(s*(.86-i*.15),1.22,.47);g.add(b)}return m});g.add(bloc(.8,.5,.1,0xffffff,0,1.55,.5,{neon:1}),bloc(1.5,.4,.12,0x2a0a2a,0,.32,.48));g.position.set(1.05,0,22.9);g.rotation.y=Math.PI/2;pose(g);bloque(0,21.8,1.7,24);anim.push(t=>arcs.forEach((m,i)=>m.material.color.setHex(CC[(Math.floor(t*3)+i)%6])));const q=new T.Mesh(new T.BoxGeometry(2,2.9,1.2),plat(0,{visible:false}));q.position.set(1.05,1.45,22.9);q.rotation.y=Math.PI/2;q.userData.c={k:'juke',x:2.5,z:22.9,a:-Math.PI/2};pose(q);choses.push(q);lum(2.6,22.9,ROSE,4,.5)}
 /* palmiers */
 {const f=await forme('m/palmier.glb',4.6),mt=toon({map:f.map}),ct=contour(f.geo,.045);for(const[x,z]of[[1.7,2.1],[26.1,1.3],[33,8.4]]){const g=new T.Group,m=new T.Mesh(f.geo,mt);m.castShadow=true;g.add(m,new T.Mesh(ct,trait));g.position.set(x,.5,z);g.rotation.y=x*7;pose(g);pose(bloc(.72,.95,0,0xff2f7a,x,.47,z,{cyl:1,w2:.55,seg:14}));bloque(x-.7,z-.7,x+.7,z+.7)}}
 function assise(x,z,r,y,haut,o){const q=new T.Mesh(new T.BoxGeometry(1.1,1.2,1.1),plat(0,{visible:false}));q.position.set(x,.7,z);q.userData.c={k:'assis',x:x+Math.sin(r)*(haut?-0:1.1),z:z+Math.cos(r)*(haut?0:1.1),a:r,sx:x,sz:z,sy:y};if(haut){q.userData.c.x=x;q.userData.c.z=z+.7}pose(q);choses.push(q)}
 bloque(0,0,W,.5);bloque(0,0,.5,D);
}
