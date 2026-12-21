"use strict";
/* CARTOUCHE ULTIME EN VRAIE 3D : modèle avec épaisseur et dos, objets du jeu qui en sortent. Si la 3D ne démarre pas, la carte plate reste affichée. */
const C3=(()=>{
const T=window.THREE,P=window.C3P||(u=>u),o={};let ren,sc,cam,g,cv,fl=[],fly=[],coins=[],ready=0,need=1,sn=null,run=false,ay=0,ax=0,vy=0,vx=0,drag=null,free=9,t0=0,rotor=null;
/* faux reflets (or, vernis, holo) calculés dans la matière : pas d'image d'environnement à charger */
const shine=(m,k)=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
{vec3 nR=reflect(-normalize(vViewPosition),normalize(normal));float b=smoothstep(.05,.9,sin(nR.y*4.2+nR.x*2.4+.6)),h=pow(max(0.,1.-abs(dot(normalize(normal),normalize(vViewPosition)))),3.);
gl_FragColor.rgb+=diffuseColor.rgb*b*${k.b}+vec3(1.,.82,.5)*pow(max(0.,sin(nR.y*3.1-nR.x*2.2+.4)),18.)*${k.s}+vec3(1.,.45,.15)*h*${k.r};
gl_FragColor.rgb+=(.5+.5*cos(6.283*(nR.x*1.3+nR.y*1.1+vec3(0.,.33,.67))))*${k.h};}`)};m.needsUpdate=true;return m};
const MAT={or:{b:"1.1",s:".3",r:".2",h:".0"},corps:{b:".9",s:".02",r:".22",h:".022"},noir:{b:".3",s:".01",r:".05",h:".0"},lettres:{b:".22",s:".07",r:".12",h:".0"},obj:{b:".45",s:".35",r:".35",h:".0"}};
const box3=ob=>{const a=[1e9,1e9,1e9],z=[-1e9,-1e9,-1e9];ob.updateMatrixWorld(true);ob.traverse(m=>{if(!m.isMesh)return;const e=m.matrixWorld.elements,p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),q=p.getZ(i);[0,1,2].forEach(k=>{const v=e[k]*x+e[k+4]*y+e[k+8]*q+e[k+12];if(v<a[k])a[k]=v;if(v>z[k])z[k]=v})}});return[a,z]};
const obj=(url,len,pos,rot,tint)=>{need++;new T.GLTFLoader().load(P(url),gl=>{const m=gl.scene;m.traverse(n=>{if(n.name==="rotor")rotor=n;if(!n.isMesh)return;n.material=n.material.clone();const c=n.material;c.metalness=0;c.roughness=.45;if(tint&&c.color&&!c.map){const mx=Math.max(c.color.r,c.color.g,c.color.b),mn=Math.min(c.color.r,c.color.g,c.color.b);if(mx>.3&&(mx-mn)/mx<.3)c.color.set(tint)}shine(c,MAT.obj)});
  const b=box3(m),k=len/Math.max(b[1][0]-b[0][0],b[1][2]-b[0][2]),w=new T.Group(),q=new T.Group();m.position.set(...[0,1,2].map(i=>m.position.getComponent(i)-(b[0][i]+b[1][i])/2));w.add(m);w.scale.setScalar(k);q.add(w);q.rotation.order="YXZ";q.rotation.set(...rot);q.position.set(...pos);g.add(q);fly.push({q,y:pos[1],r:rot[2],p:fly.length*1.7});ready++},undefined,()=>{ready++})};
function init(){cv=document.createElement("canvas");cv.className="sn-cv";ren=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});ren.setClearColor(0,0);
 sc=new T.Scene();cam=new T.PerspectiveCamera(31.5,1,1,120);cam.position.set(0,0,36);g=new T.Group();sc.add(g);
 sc.add(new T.HemisphereLight("#ffe9d0","#5a2040",1.25));[["#fff1d8",2.1,-8,12,16],["#ff6a2a",1.5,14,-4,8],["#6a8cff",1.1,-14,2,-10]].forEach(l=>{const d=new T.DirectionalLight(l[0],l[1]);d.position.set(l[2],l[3],l[4]);sc.add(d)});
 const tl=new T.TextureLoader(),tex=u=>{need++;const t=tl.load(P(u),()=>ready++,undefined,()=>ready++);t.colorSpace=T.SRGBColorSpace;return t};
 new T.GLTFLoader().load(P("img/cartouche.glb"),gl=>{gl.scene.traverse(n=>{if(!n.isMesh)return;let k=n.name.replace(/[^a-z].*/,"");if(!MAT[k])k="lettres";n.material=n.material.clone();({or:1,corps:1,noir:1})[k]&&n.material.color.set({or:'#d98a16',corps:'#4d0414',noir:'#0b0408'}[k]);n.material.metalness=0;n.material.roughness=k==="or"?.45:.85;shine(n.material,MAT[k])});g.add(gl.scene);ready++},undefined,()=>{o.fail=true});
 /* affiche au fond de la fenêtre, et la même ville à l'envers au dos */
 const art=tex("img/fond.webp"),pm=new T.MeshBasicMaterial({map:art}),a=new T.Mesh(new T.PlaneGeometry(9.5,7.2),pm);a.position.set(0,1.85,.34);g.add(a);const b=new T.Mesh(new T.PlaneGeometry(8.9,7.3),pm);b.rotation.set(0,Math.PI,Math.PI);b.position.set(0,1,-1.03);g.add(b);
 /* flammes : deux plans pris dans l'épaisseur des lettres */
 [[1.25,1.04,0],[1.75,1,5]].forEach(q=>{const t=tex("img/flammes.webp");t.repeat.set(.25,1/3);const m=new T.Mesh(new T.PlaneGeometry(12.1*q[1],7.7*q[1]),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,side:T.DoubleSide}));m.position.set(0,-.3,q[0]);g.add(m);fl.push({t,o:q[2]})});
 const C="../common/city/";obj(C+"cars/c_lamb.glb",7.4,[-3.7,2.5,3.1],[-.1,.72,.16]);obj(C+"veh/plane.glb",6,[4.1,6.5,2.6],[-.2,-.7,-.3],"#ffb21a");obj(C+"veh/heli.glb",5,[-4.3,6.9,2.2],[.05,.75,.12],"#ff2f12");
 /* coffre + pièces */
 {const c=new T.Group(),M=(col)=>{const S=new T.MeshLambertMaterial({color:col});return S},w=M("#a8561a"),l=M("#cf7a28"),au=new T.MeshLambertMaterial({color:"#ffc53a",emissive:"#6a3c00"});const add=(ge,m,x,y,z,r)=>{const q=new T.Mesh(ge,m);q.position.set(x,y,z);if(r)q.rotation.z=Math.PI/2;c.add(q)};
  add(new T.BoxGeometry(4.6,2.4,3),w,0,-.3,0);add(new T.CylinderGeometry(1.5,1.5,4.6,20),l,0,.9,0,1);[-1.7,0,1.7].forEach(x=>{add(new T.BoxGeometry(.5,2.5,3.2),au,x,-.3,0);add(new T.CylinderGeometry(1.62,1.62,.5,20),au,x,.9,0,1)});add(new T.BoxGeometry(1,1.1,.5),au,0,.8,1.6);
  c.scale.setScalar(.56);c.rotation.order="YXZ";c.rotation.set(.3,-.55,-.18);c.position.set(5.3,2,3);g.add(c);fly.push({q:c,y:2,r:-.18,p:4.2});
  [[3.3,3.6,2.4,.42],[4.2,.2,3.4,.5],[6.3,-.4,2.6,.36],[2.5,1.4,2.2,.32],[6.6,4.1,2,.34]].forEach((q,i)=>{const e=new T.Group(),d=new T.Mesh(new T.CylinderGeometry(q[3],q[3],.13,22),au),r=new T.Mesh(new T.CylinderGeometry(q[3]*.68,q[3]*.68,.17,22),new T.MeshLambertMaterial({color:"#ffe88a",emissive:"#7a4a00"}));d.rotation.x=r.rotation.x=Math.PI/2;e.add(d,r);e.position.set(q[0],q[1],q[2]);g.add(e);coins.push({e,y:q[1],i})})}}
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
function frame(now){if(!ren||!sn||!sn.isConnected||!sn.offsetWidth){run=false;return}requestAnimationFrame(frame);const t=now/1000,dt=Math.min(.05,t-t0||.016);t0=t;
 if(ready>=need&&!o.fail)sn.classList.add("on3d");const px=Math.round(sn.offsetWidth*1.75*Math.min(2,devicePixelRatio||1));if(cv.width!==px)ren.setSize(px,px,false);
 const c=t%11,ia=o.calm?-.35:Math.sin(t*.95)*.5+(c>7.6?ease((c-7.6)/2.6)*Math.PI*2:0),ix=o.calm?.08:Math.sin(t*.7)*.12;
 if(drag)free=0;else{free+=dt;ay+=vy;ax+=vx;vy*=.95;vx*=.9;ax*=.985;if(free>2.2){const T2=Math.PI*2,d=ia-ay,w=Math.atan2(Math.sin(d),Math.cos(d));ay+=w*Math.min(1,dt*(free>4?14:3));ax+=(ix-ax)*Math.min(1,dt*3)}}
 ax=Math.max(-.9,Math.min(.9,ax));g.rotation.set(ax,ay,0);
 const k=o.calm?0:t*13|0;fl.forEach(f=>{const i=(k+f.o)%12;f.t.offset.set((i%4)/4,1-((i>>2)+1)/3)});
 if(!o.calm){fly.forEach(f=>{f.q.position.y=f.y+Math.sin(t*2+f.p)*.22;f.q.rotation.z=f.r+Math.sin(t*1.5+f.p)*.07});coins.forEach(q=>{q.e.rotation.y=t*3.2+q.i;q.e.position.y=q.y+Math.sin(t*2.4+q.i)*.2});if(rotor)rotor.rotation.y=t*22}
 ren.render(sc,cam)}
o.mount=el=>{if(!T||o.fail)return;try{o.calm=matchMedia("(prefers-reduced-motion:reduce)").matches;if(!ren)init()}catch(e){o.fail=true;return}
 sn=el;el.appendChild(cv);const dn=e=>{drag=[e.clientX,e.clientY];vy=vx=0;try{el.setPointerCapture(e.pointerId)}catch(q){}},mv=e=>{if(!drag)return;vy=(e.clientX-drag[0])*.011;vx=(e.clientY-drag[1])*.008;ay+=vy;ax+=vx;drag=[e.clientX,e.clientY]},up=()=>{drag=null};
 el.addEventListener("pointerdown",dn);el.addEventListener("pointermove",mv);["pointerup","pointercancel","lostpointercapture"].forEach(n=>el.addEventListener(n,up));if(!run){run=true;requestAnimationFrame(frame)}};
o.pose=(a,x)=>{ay=a;ax=x||0;vy=vx=0;free=-99;g.rotation.set(ax,ay,0)};
/* rend toute la mémoire de la carte avant de charger la ville */
o.free=()=>{if(!ren)return;run=false;sn=null;try{sc.traverse(n=>{if(n.geometry)n.geometry.dispose();if(n.material)(Array.isArray(n.material)?n.material:[n.material]).forEach(m=>{if(m.map)m.map.dispose();m.dispose()})});ren.dispose();ren.forceContextLoss()}catch(e){}cv.remove();cv.width=cv.height=1;ren=sc=cam=g=cv=rotor=null;fl=[];fly=[];coins=[];ready=0;need=1;o.fail=true};
return o})();
