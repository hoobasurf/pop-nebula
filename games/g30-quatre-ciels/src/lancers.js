/* Les lancers : le projectile part de la main, rebondit, touche, et explose en grand */
import * as T from 'three';import {C,H,L,cl,U,doux,Geo,M,lisse,matLisse} from './outils.js';import {joue} from './son.js';import {LA} from './monde.js';
import {h,R,S,fx,W} from './jeu.js';import {F,PV,am,multi,tuer,subir,pose,poser3} from './folie.js';import {net,envoyer} from './reseau.js';
let g={},mV,mL,mN,tirs=[],boums=[],glacons=[],num=0;
export function prepTirs(){mV=doux(new T.MeshLambertMaterial({vertexColors:true}),1.4);mL=new T.MeshBasicMaterial({vertexColors:true});const n=()=>new Geo(),W0=C('#ffffff');let q;
 /* boule de feu */
 q=n();q.add(new T.IcosahedronGeometry(.42,1),M(0,0,0),(x,y,z)=>C('#fff3a0').lerp(C('#ffb020'),H(Math.round(x*9),Math.round(y*9))));for(let i=0;i<16;i++){const a=i*2.4,y=1-i/7.5,r=Math.sqrt(Math.max(0,1-y*y));q.add(new T.ConeGeometry(.2,.75,5),M(Math.cos(a)*r*.42-.1,y*.42,Math.sin(a)*r*.42,1,1,1,Math.sin(a)*r*1.5,0,-Math.cos(a)*r*1.5+(y<0?3.14:0)),(x,yy)=>C(['#ff3a10','#ff6a10','#ff9a18'][i%3]).lerp(C('#ffe060'),cl(.4-yy)))}for(let i=0;i<4;i++)q.add(new T.ConeGeometry(.34-i*.05,1.1,6),M(-.55-i*.32,Math.sin(i*2)*.08,Math.cos(i*2)*.08,1,1,1,0,0,1.57),C(['#ffb020','#ff7a10','#ff4a10','#c82a10'][i]));g.feu=[q.geo(),mL];
 /* étoile de glace */
 q=n();q.add(new T.OctahedronGeometry(.42),M(0,0,0),C('#eafcff'));for(let i=0;i<14;i++){const a=i*2.4,y=1-i/6.5,r=Math.sqrt(Math.max(0,1-y*y));q.add(new T.ConeGeometry(.13,.8,4),M(Math.cos(a)*r*.5,y*.5,Math.sin(a)*r*.5,1,1,1,Math.sin(a)*1.57*r,0,-Math.cos(a)*1.57*r+(y<0&&r<.6?3.14:0)),i%2?C('#8fe4ff'):C('#4fb8f0'))}g.glace=[q.geo(),mV];
 /* œuf à pois */
 q=n();q.add(new T.SphereGeometry(.46,16,12),M(0,0,0,.85,1.12,.85),(x,y,z)=>Math.sin(x*16)*Math.sin(y*14)*Math.sin(z*16+1)>.32?C('#ff9a3a'):C('#fff8ea'));g.poule=[lisse(q.geo()),mV];
 /* rayon rapetisseur : boule violette et anneaux */
 q=n();q.add(new T.IcosahedronGeometry(.3,2),M(0,0,0),C('#f0c8ff'));for(let i=0;i<4;i++)q.add(new T.TorusGeometry(.62-i*.13,.055,6,20),M(-.05-i*.34,0,0,1,1,1,0,1.57),C(['#c060ff','#9a4aff','#e08aff','#ffffff'][i]));g.mini=[q.geo(),mL];
 /* bulle */
 g.bulle=new T.SphereGeometry(1,24,16);mN=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:U.t},vertexShader:'varying vec3 n,v;uniform float t;void main(){vec3 p=position*(1.+.05*sin(t*5.+position.y*4.)+.04*cos(t*7.+position.x*5.));vec4 q=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec3 n,v;uniform float t;void main(){float f=1.-abs(dot(n,v));vec3 c=.5+.5*cos(6.28*(f*1.4+n.y*.35+t*.12+vec3(0.,.33,.67)));float s=pow(max(dot(n,normalize(vec3(.4,.8,.5))),0.),26.);gl_FragColor=vec4(mix(vec3(.75,.93,1.),c,.6)+s,.14+pow(f,1.8)*.72+s);\n#include <colorspace_fragment>\n}'});
 q=n();q.add(new T.TorusGeometry(.42,.15,8,14,2.5),M(0,0,0,1,1,1,0,0,.32),C('#ffe23a'));q.add(new T.SphereGeometry(.1,7,5),M(.4,.13,0),C('#6a4a1a'));q.add(new T.SphereGeometry(.08,7,5),M(-.42,.13,0),C('#5a8a2a'));g.banane=[lisse(q.geo()),mV];
 /* pour les explosions */
 g.onde=new T.TorusGeometry(1,.1,6,36).rotateX(1.57);g.eclat=new T.IcosahedronGeometry(1,2);q=n();for(let i=0;i<13;i++){const a=i*2.4,r=.25+Math.sqrt(i)*.36,b=1.7-r*.75;q.add(new T.ConeGeometry(.24-r*.05,b,5),M(Math.cos(a)*r,b*.42,Math.sin(a)*r,1,1,1,Math.sin(a)*r*.42,0,-Math.cos(a)*r*.42),i%3?C('#9fe8ff'):C('#f0fdff'))}g.pics=[q.geo(),mV];
 q=n();for(let i=0;i<3;i++)q.add(new T.ConeGeometry(.13,.5-i*.1,4),M(i*.2-.2,.2,H(i)*.4-.2,1,1,1,H(i,1)-.5,0,H(i,2)-.5),C('#c8f4ff'));g.trace=[q.geo(),mV]}
export const bulle=r=>{const m=new T.Mesh(g.bulle,mN);m.scale.setScalar(r);m.renderOrder=7;return m};
const forme=k=>k==='levit'?bulle(.6):new T.Mesh(...g[k]);
/* où est l'adversaire (ou le monstre) le plus proche dans la direction visée */
function viser(dx,dz){let b=null,s=1e9;const v=(x,y,z,t,av)=>{const X=x-h.x,Z=z-h.z,d=Math.hypot(X,Z);if(d<.6||d>26||Math.abs(y-h.y)>6)return;const c=(X*dx+Z*dz)/d;if(c<.78)return;const q=d*(1.6-c)-(av||0);if(q<s){s=q;b=t}};if(F.mode==='duel')for(const i in am)if(am[i].vu&&!am[i].fin)v(am[i].x,am[i].y,am[i].z,{a:am[i]},5);W.mon.forEach(m=>{if(m.vie)v(m.x,m.y,m.z,{m})});return b}
export function tirer(k,vis){let dx=Math.sin(h.r),dz=Math.cos(h.r);if(!vis){if(R.vue===0&&!R.oeil){dx=dx<0?-1:1;dz=0}else if(R.vue===1){dx=1;dz=0}else if(R.vue===3){let av=0;if(F.mode==='duel')for(const i in am)if(am[i].x>h.x&&am[i].x<h.x+24)av=1;const mo=W.obs.some(o=>o.vie&&o.x>h.x&&o.x<h.x+9&&Math.abs(o.z-h.z)<1.5);dx=av||mo?1:-1;dz=0}}
 const c=vis?null:viser(dx,dz),vf=Math.max(0,h.vx*dx+h.vz*dz),sp=vis?3.3:(k==='levit'?15:k==='mini'?22:18)+vf;if(c){const o=c.a||c.m,X=o.x-h.x,Z=o.z-h.z,d=Math.hypot(X,Z)||1;dz=L(dz,Z/d,.9);dx=L(dx,X/d,.9)}
 const p={k,x:h.x+dx*.7,y:h.y+1.05,z:h.z+dz*.7,vx:dx*sp,vy:k==='levit'||k==='mini'?.4:3.2,vz:dz*sp,n:net.id+(num++),moi:!vis,c,vis};ajouter(p);if(multi()&&!vis)envoyer({t:'jet',j:{k,x:p.x,y:p.y,z:p.z,vx:p.vx,vy:p.vy,vz:p.vz,n:p.n}});
 joue({feu:'feu',glace:'gel',poule:'cot',mini:'rayon',levit:'bulle',banane:'glisse'}[k]);if(!vis)R.geste();fx.jet(p.x,p.y,p.z,12,PV[k].c,5,.45,2,.35);if(k==='feu')R.bat=.22}
export function ajouter(p,de){p.t=0;p.reb=0;p.de=de;p.m=forme(p.k);p.m.position.set(p.x,p.y,p.z);p.m.castShadow=p.k!=='levit';S.add(p.m);tirs.push(p)}
export function toucheA(n,x,y,z){const p=tirs.find(q=>q.n===n);if(p){p.x=x;p.y=y;p.z=z;finTir(p)}}
function finTir(p,muet){p.fini=1;S.remove(p.m);if(!muet)boum(p.k,p.x,p.y,p.z,p.vis?.42:1)}
/* ---------- la grande explosion, différente pour chaque pouvoir ---------- */
function part(geo,col,o){const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:C(col),transparent:true,depthWrite:false,opacity:o}));m.renderOrder=6;S.add(m);return m}
export function boum(k,x,y,z,s=1){const p=PV[k],pr=Math.abs(x-h.x)<30;const b={k,x,y,z,t:0,s,o:part(g.onde,p.c,.95),e:part(g.eclat,k==='feu'?'#ffd060':p.c,.7),l:[]};if(k==='glace'){const q=new T.Mesh(...g.pics);q.position.set(x,y-.9,z);S.add(q);b.q=q}
 if(k==='feu')for(let i=0;i<7;i++){const a=i/7*6.28,q=new T.Mesh(...g.feu);S.add(q);b.l.push([q,Math.cos(a)*7,5+H(i,x)*4,Math.sin(a)*7])}
 if(k==='poule')for(let i=0;i<5;i++){const a=i/5*6.28;poser3('poussin',x,y,z,Math.cos(a)*4,6+H(i)*3,Math.sin(a)*3)}
 if(k==='levit')for(let i=0;i<9;i++){const q=bulle(.16+H(i,x)*.28);S.add(q);b.l.push([q,(H(i,1)-.5)*7,2+H(i,2)*4,(H(i,3)-.5)*7])}
 if(k==='banane')for(let i=0;i<4;i++){const a=i*1.57+.4,q=new T.Mesh(...g.banane);q.scale.setScalar(.6);S.add(q);b.l.push([q,Math.cos(a)*5,7,Math.sin(a)*5])}
 if(k==='mini')for(let i=0;i<4;i++){const q=part(g.onde,['#c060ff','#ffffff','#e08aff','#9a4aff'][i],.9);b.l.push([q,0,0,0,i])}
 boums.push(b);fx.jet(x,y,z,34,p.c,10,.75,7,.75);fx.jet(x,y,z,14,'#ffffff',6,.5,2,.5);if(pr){R.bat=k==='feu'?.75:.5;joue({feu:'explo',glace:'brise',poule:'cot',mini:'rayon',levit:'bulle',banane:'boum'}[k])}}
export function majTirs(dt){const t=U.t.value;for(const p of[...tirs]){if(p.fini){tirs.splice(tirs.indexOf(p),1);continue}p.t+=dt;const n=Math.max(1,Math.ceil(dt*60)),d=dt/n;for(let i=0;i<n&&!p.fini;i++)pas(p,d);if(p.fini){tirs.splice(tirs.indexOf(p),1);continue}
  const m=p.m;m.position.set(p.x,p.y,p.z);const a=Math.atan2(-p.vz,p.vx);if(p.k==='feu'){m.rotation.set(t*16,a,Math.atan2(p.vy,Math.hypot(p.vx,p.vz))*.5,'YZX');m.scale.setScalar(1.05+.18*Math.sin(t*40));fx.jet(p.x,p.y,p.z,2,Math.random()<.5?'#ff6a10':'#ffc83a',1.8,.8,-2,.4)}
  else if(p.k==='glace'){m.rotation.set(t*7,t*13,0);fx.jet(p.x,p.y,p.z,2,Math.random()<.5?'#c8f4ff':'#ffffff',1.6,.5,2,.5);p.tr=(p.tr||0)+dt;if(p.tr>.055){p.tr=0;const s=R.sol(p.y+.4,p);if(s>p.y-2.2){const q=new T.Mesh(...g.trace);q.position.set(p.x,s,p.z);q.rotation.y=t*9;S.add(q);glacons.push({m:q,t:1.3})}}}
  else if(p.k==='poule'||p.k==='banane'){m.rotation.set(t*9,a,t*14);fx.jet(p.x,p.y,p.z,1,p.k==='poule'?'#fff4d8':'#ffe23a',1.4,.45,2,.4)}
  else if(p.k==='mini'){m.rotation.set(0,a,0);m.scale.setScalar(1+.22*Math.sin(t*30));fx.jet(p.x,p.y,p.z,2,Math.random()<.5?'#c060ff':'#f0c8ff',1.2,.5,0,.4)}
  else{m.scale.setScalar(.6+.08*Math.sin(t*14));if(Math.random()<.5)fx.jet(p.x,p.y,p.z,1,'#c8f0ff',1.2,.35,-1,.5)}}
 for(const b of[...boums]){b.t+=dt;const k=b.t/.62,o=Math.max(0,1-k),r=1-Math.pow(1-cl(k),3);b.o.position.set(b.x,b.y-.55,b.z);b.o.scale.set(.4+r*4.2*b.s,1+o*2,.4+r*4.2*b.s);b.o.material.opacity=o;b.e.position.set(b.x,b.y,b.z);b.e.scale.setScalar((.5+r*1.7)*b.s);b.e.material.opacity=.7*Math.pow(o,1.7);if(b.q){b.q.scale.setScalar(b.t<.12?b.t/.12*1.25:b.t<.9?1.15:Math.max(.01,1.15-(b.t-.9)*4))}
  for(const l of b.l){const q=l[0];if(b.k==='mini'){const u=cl(b.t/.6-l[4]*.13);q.position.set(b.x,b.y-1+l[4]*.55,b.z);q.scale.setScalar(Math.max(.01,2.6*(1-u)));q.material.opacity=.95*(u<1?1:0);continue}q.position.set(b.x+l[1]*b.t,b.y+l[2]*b.t-(b.k==='levit'?-1.5:11)*b.t*b.t,b.z+l[3]*b.t);if(b.k!=='levit'){q.rotation.set(t*9,t*11,0);if(b.k==='feu')q.scale.setScalar(Math.max(.01,.62*(1-b.t/1.1)))}else if(b.t>.95)q.scale.setScalar(.01)}
  if(b.t>1.15){S.remove(b.o,b.e);b.o.material.dispose();b.e.material.dispose();if(b.q)S.remove(b.q);b.l.forEach(l=>{S.remove(l[0]);if(b.k==='mini')l[0].material.dispose()});boums.splice(boums.indexOf(b),1)}}
 for(const q of[...glacons]){q.t-=dt;q.m.scale.setScalar(q.t<.35?Math.max(.01,q.t/.35):Math.min(1,(1.3-q.t)*9));if(q.t<=0){S.remove(q.m);glacons.splice(glacons.indexOf(q),1)}}}
function pas(p,d){/* il suit un peu sa cible */
 const c=p.c&&(p.c.a||p.c.m);if(c&&(p.c.m?c.vie:!c.fin)){const X=c.x-p.x,Z=c.z-p.z,dd=Math.hypot(X,Z),s=Math.hypot(p.vx,p.vz);if(dd>.8&&X*p.vx+Z*p.vz>0){const k=1-Math.exp(-d*5);p.vx=L(p.vx,X/dd*s,k);p.vz=L(p.vz,Z/dd*s,k)}if(p.k==='levit'||p.k==='mini')p.vy+=((c.y+.9-p.y)*5-p.vy)*Math.min(1,d*8)}
 else if(p.k==='levit'||p.k==='mini')p.vy*=1-d*2;if(p.k!=='levit'&&p.k!=='mini')p.vy-=24*d;
 const y0=p.y;p.x+=p.vx*d;p.y+=p.vy*d;p.z+=p.vz*d;const s=R.sol(y0,p),ra=.42;if(p.vy<=0&&p.y-ra<s){p.y=s+ra;if(p.k==='glace')p.vy=0;else if(p.k==='mini'||p.k==='levit')p.vy=.5;else{p.vy=p.k==='feu'?8:6.6;p.reb++;fx.jet(p.x,s+.1,p.z,7,PV[p.k].c,3,.4,4,.35);if(p.reb===1&&Math.abs(p.x-h.x)<25)joue('boing')}}
 if(p.vis){if(p.t>.8)finTir(p);return}
 if(R.mur(p.x,p.y,p.z)){finTir(p);return}
 const fin=p.t>(p.k==='levit'?1.9:1.7)||p.reb>5;if(fin||p.y<h.y-14){if(p.k==='banane'&&p.moi&&s>p.y-2.5&&s>-50){const b={x:p.x,y:s,z:p.z,d:net.id};pose(b);if(multi())envoyer({t:'ban',b});finTir(p,1)}else finTir(p,p.y<h.y-14);return}
 if(p.moi){for(let i=0;i<W.mon.length;i++){const m=W.mon[i];if(m.vie&&Math.abs(m.x-p.x)<1.25&&Math.abs(m.z-p.z)<1.2&&p.y>m.y-1&&p.y<m.y+2.1){finTir(p);W.mon.forEach((q,j)=>{if(q.vie&&Math.hypot(q.x-p.x,q.z-p.z)<2.6&&Math.abs(q.y-p.y)<3){tuer(j,p.k);if(F.mode==='equipe'&&multi())envoyer({t:'mon',n:j,k:p.k})}});if(multi())envoyer({t:'hit',n:p.n,x:p.x,y:p.y,z:p.z});return}}
  if(R.vue===3&&p.vx<0&&p.x<W.go.g.position.x+2.6&&R.gap<30){p.y=Math.max(p.y,6.5);finTir(p);boum(p.k,p.x+.5,9.5,p.z*.5,1.7);R.gap=Math.min(R.gap+3,14);R.choc(p.k);return}}
 for(const o of W.obs)if(o.vie&&Math.abs(o.x-p.x)<1&&Math.abs(o.z-p.z)<o.w&&p.y<o.y+o.h+.2){o.vie=0;o.m.visible=false;(o.al||[]).forEach(a=>a.visible=false);fx.jet(o.x,o.y+.8,o.z,18,'#cbb8c8',7,.55);finTir(p);return}
 /* chacun regarde seulement s'il est touché, lui */
 if(!p.moi&&F.mode==='duel'&&R.et==='jeu'&&!F.fini&&Math.hypot(p.x-h.x,p.z-h.z)<1.25*(F.ech||1)&&p.y>h.y-.5&&p.y<h.y+2.2*(F.ech||1)){finTir(p);envoyer({t:'hit',n:p.n,x:p.x,y:p.y,z:p.z});subir(p.k,p.de)}}
export function viderTirs(){tirs.forEach(p=>S.remove(p.m));tirs=[]}
export const nbTirs=()=>tirs.length;
