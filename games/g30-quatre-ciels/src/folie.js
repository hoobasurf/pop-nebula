/* Le mode délire : pouvoirs au hasard, évènements, et parties jusqu'à 5 (affrontement ou équipe).
   Une attaque entre joueurs ne fait jamais perdre de cœur. */
import * as T from 'three';import * as SK from 'three/examples/jsm/utils/SkeletonUtils.js';
import {C,H,L,cl,U,doux,Geo,M,lisse,matLisse} from './outils.js';import {son,joue} from './son.js';import {XF,LA} from './monde.js';
import {net,envoyer,entrer,quitter,nouveau,surnom,liste} from './reseau.js';
import {h,R,S,fx,W,VU,CAP,G0,ptr,$,dire,gros,ath,recolore,mn} from './jeu.js';
export const F={on:0,mode:'normal',dep:0,ef:'',eft:0,soi:'',soit:0,pv:null,re:0,touche:0,evt:'',evtt:0,t:0,fini:0};
/* n : nom, e : dessin du bouton, q : ce que ça fait aux autres, a : durée */
const PV={glace:{n:'Glace',e:'🧊',c:'#8fe4ff',a:2.2,q:'te gèle'},feu:{n:'Feu aux fesses',e:'🔥',c:'#ff7a2a',a:2.8,q:'te met le feu aux fesses'},poule:{n:'Poule',e:'🐔',c:'#ffffff',a:4.5,q:'te change en poule'},tornade:{n:'Tornade',e:'🌪️',c:'#c8d8ff',a:1.9,q:'t’envoie dans les airs'},banane:{n:'Banane',e:'🍌',c:'#ffe14a',a:1.3,q:'te fait glisser'},envers:{n:'Tête à l’envers',e:'🙃',c:'#ff8af0',a:3.6,q:'retourne ton écran'},echange:{n:'Échange',e:'🔀',c:'#9affc0',a:0,q:'échange sa place avec toi'},geant:{n:'Géant',e:'🦖',c:'#a0ff6a',a:5.5},turbo:{n:'Prout turbo',e:'💨',c:'#c8ff7a',a:3}};
const DUEL=['glace','feu','poule','tornade','banane','envers','echange','geant','turbo'],MONS=['glace','feu','poule','tornade','geant','turbo'];
const EV=[['lune','GRAVITÉ DE LUNE','Tu sautes super haut !'],['tetes','GROSSES TÊTES','Très sérieux comme jeu.'],['tramp','SOL TRAMPOLINE','Boing ! Boing !'],['mini','TOUT PETITS','Mais où es-tu ?'],['pluie','PLUIE DE POULES','Cot cot codec !']];
const COL=['#ff7a58','#46beff','#78ffcd','#b48cff','#ffd85a'];
let mod=null,gP,gB,gG,mo={},ban=[],am={},evs=[],grn=1,env=0,arr=[],pl=null,plN=0,glace,poule,tete;
const al=()=>{grn=(grn+0x6D2B79F5)>>>0;let t=Math.imul(grn^grn>>>15,grn|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
/* ---------- objets rigolos ---------- */
export function preparer(m,hero){mod=m;const p=new Geo(),w=C('#ffffff'),r=C('#ff4a4a'),o=C('#ffb02a');
 p.add(new T.SphereGeometry(.5,14,10),M(0,.62,0,.95,.9,1.15),(x,y)=>w.clone().multiplyScalar(.86+cl(y+.4)*.2));p.add(new T.SphereGeometry(.27,12,9),M(0,1.16,.38),w);p.add(new T.ConeGeometry(.09,.26,6),M(0,1.12,.74,1,1,1,1.57),o);for(let i=0;i<3;i++)p.add(new T.SphereGeometry(.1,8,6),M(0,1.42-Math.abs(i-1)*.06,.5-i*.13),r);p.add(new T.SphereGeometry(.07,7,5),M(0,.97,.62,1,1.5,1),r);
 for(const s of[-1,1]){p.add(new T.SphereGeometry(.05,7,5),M(s*.16,1.22,.58),C('#1a1420'));p.add(new T.SphereGeometry(.3,10,7),M(s*.47,.68,-.02,.3,.75,1.05),C('#f0ece4'));p.add(new T.CylinderGeometry(.035,.035,.3,5),M(s*.17,.12,0),o);p.add(new T.BoxGeometry(.17,.04,.24),M(s*.17,.02,.07),o)}for(let i=0;i<3;i++)p.add(new T.ConeGeometry(.13,.55,5),M((i-1)*.14,.98,-.62,1,1,.5,-.75,0,(1-i)*.3),w);
 gP=lisse(p.geo());mo.p=matLisse();const b=new Geo();b.add(new T.TorusGeometry(.42,.13,7,12,2.5),M(0,.05,0,1,1,1,.25,0,.3),C('#ffe04a'));b.add(new T.SphereGeometry(.09,6,5),M(.4,.17,.06),C('#6a4a1a'));gB=lisse(b.geo());
 gG=new T.BoxGeometry(1.35,2.05,1.35);mo.g=doux(new T.MeshLambertMaterial({color:C('#9fe8ff'),transparent:true,opacity:.55,emissive:C('#3fb0e0'),emissiveIntensity:.35}),1.6);
 glace=new T.Mesh(gG,mo.g);poule=new T.Mesh(gP,mo.p);poule.castShadow=true;for(const q of[glace,poule]){q.visible=false;S.add(q)}tete=hero.getObjectByName('head');
 pl=new T.InstancedMesh(gP,mo.p,44);pl.frustumCulled=false;pl.visible=false;S.add(pl)}
function etiquette(t,col){const c=document.createElement('canvas');c.width=384;c.height=72;const x=c.getContext('2d');x.font='30px Titre,sans-serif';const w=Math.min(376,x.measureText(t).width+34);x.fillStyle=col;x.beginPath();x.roundRect(192-w/2,8,w,54,18);x.fill();x.fillStyle='#10204a';x.textAlign='center';x.textBaseline='middle';x.fillText(t,192,37,350);const m=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,transparent:true}));m.scale.set(4.3,.81,1);m.position.y=2.5;m.renderOrder=20;return m}
function creer(j,k){const g=SK.clone(mod.hero);const tx=recolore(j.c);g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.map=tx;o.material.emissiveMap=tx;o.material.color.set('#fff');if(j.c===5)o.material.color.set('#ffd0f0');doux(o.material,.8);o.castShadow=true;o.frustumCulled=false}});const G=new T.Group(),co=new T.Group();co.add(g);G.add(co);const e=etiquette(j.n,COL[k]);G.add(e);const gl=new T.Mesh(gG,mo.g),po=new T.Mesh(gP,mo.p);gl.position.y=1;gl.visible=po.visible=false;po.castShadow=true;G.add(gl,po);S.add(G);const mx=new T.AnimationMixer(g),an={};for(const n of['Running_A','Idle_A','Jump_Idle'])an[n]=mx.clipAction(mod.clips[n]);an.Idle_A.play();return{j,k,G,co,g,e,gl,po,mx,an,cur:'Idle_A',tete:g.getObjectByName('head'),x:0,y:0,z:0,r:0,vx:0,vy:0,vz:0,q:performance.now(),v:0,ef:'',so:'',vu:0}}
/* chacun a une couleur différente dans la partie ; hors partie, on remet sa propre cape */
let hab=-1;function habit(c){if(c<0&&hab<0)return;hab=c;const t=recolore(c<0?G0.c:c);if(mod)mod.hero.traverse(o=>{if(o.isMesh){if(!o.t0)o.t0=o.material.map;const m=c<0?o.t0:t;o.material.map=m;o.material.emissiveMap=m}})}
function vider(){for(const i in am){S.remove(am[i].G);am[i].e.material.map.dispose()}am={};ban.forEach(b=>S.remove(b.m));ban=[]}
/* ---------- début, fin ---------- */
export function lancer(mode,g){vider();Object.assign(F,{on:mode!=='normal'?1:0,mode,dep:mode==='duel'||mode==='equipe'?3.2:0,ef:'',eft:0,soi:'',soit:0,re:2.5,touche:0,evt:'',evtt:0,t:0,fini:0});arr=[];grn=(g||Math.random()*1e9)>>>0;evs=[];let q=11+al()*5,av=-1;for(let i=0;i<24;i++){let k=Math.floor(al()*EV.length);if(k===av)k=(k+1)%EV.length;av=k;evs.push([q,k]);q+=16+al()*7}F.pv=null;if(net.on&&F.dep){const pris=new Set();net.js.forEach((j,k)=>{let c=j.c;for(let q=0;pris.has(c);q++)c=q;pris.add(c);if(j.id!==net.id)am[j.id]=creer({...j,c},k);else habit(c)})}else habit(-1);const m=mode==='duel'||mode==='equipe';$('piste').hidden=!m;pion();glace.visible=poule.visible=pl.visible=false;$('pv').hidden=!F.on;bouton()}
export const multi=()=>net.on&&(F.mode==='duel'||F.mode==='equipe');
function tirage(){const l=F.mode==='duel'?DUEL:MONS;let k;do k=l[Math.floor(Math.random()*l.length)];while(k===F.der);F.der=F.pv=k;joue('gemme');bouton()}
function bouton(){const b=$('pv');b.classList.toggle('vide',!F.pv);b.firstChild.textContent=F.pv?PV[F.pv].e:'';b.lastChild.textContent=F.pv?PV[F.pv].n:'…'}
/* ---------- utiliser son pouvoir ---------- */
export function utiliser(){if(!F.on||!F.pv||F.dep>0||F.fini||F.ef==='glace'||R.et!=='jeu')return;const k=F.pv,p=PV[k];F.pv=null;F.re=5.5;bouton();joue('vire');
 if(k==='geant'||k==='turbo'){F.soi=k;F.soit=p.a;if(k==='turbo')joue('prout');dire(p.e+' '+p.n+' !','rose',1300);if(k==='geant')R.bat=.6}
 if(F.mode==='duel'&&k!=='geant'&&k!=='turbo'){if(k==='banane'){const b={x:h.x-1.8,y:h.y,z:h.z,d:net.id};pose(b);envoyer({t:'ban',b});dire('🍌 Banane posée !','rose',1300);return}
  const c=cible();if(c){if(k==='echange'){envoyer({t:'pv',a:c.j.id,k,x:h.x,y:h.y,z:h.z,v:R.vue});const o={x:c.x,y:c.y,z:c.z,v:c.v};trait(h,c,p.c);R.sauter(o.v,o.x,o.y+.6,o.z);dire('🔀 Échange avec '+c.j.n+' !','rose',1700)}else{envoyer({t:'pv',a:c.j.id,k});trait(h,c,p.c);dire(p.e+' sur '+c.j.n+' !','rose',1700)}return}}
 if(k!=='geant'&&k!=='turbo')monstres(k)}
function cible(){let d=null,s=1e9;for(const i in am){const a=am[i];if(a.fin||!a.vu)continue;const dx=a.x-h.x,q=dx>-1?dx:60-dx;if(q<s){s=q;d=a}}return d}
function trait(a,b,c){for(let i=0;i<26;i++){const k=i/25;fx.jet(L(a.x,b.x,k),L(a.y,b.y,k)+1+Math.sin(k*3.14)*2,L(a.z,b.z,k),1,c,1.2,.7,1,.4+k*.5)}}
/* contre les monstres : tout ce qui est devant y passe, avec style */
function monstres(k){const p=PV[k];let n=0;W.mon.forEach((m,i)=>{if(!m.vie||m.x<h.x-7||m.x>h.x+17)return;n++;tuer(i,k);if(multi())envoyer({t:'mon',n:i,k})});for(const o of W.obs)if(o.vie&&o.x>h.x&&o.x<h.x+17&&Math.abs(o.y-h.y)<6){n++;o.vie=0;o.m.visible=false;(o.al||[]).forEach(a=>a.visible=false);fx.jet(o.x,o.y+.8,o.z,14,p.c,6,.6)}if(R.vue===3)R.gap=Math.min(R.gap+4.5,13);for(let i=0;i<16;i++)fx.jet(h.x+i,h.y+1+Math.sin(i),h.z+(Math.random()-.5)*4,2,p.c,3,.7,2,.6);R.bat=.4;dire(p.e+' '+p.n+' !'+(n?'':' (dans le vide…)'),'rose',1300)}
export function tuer(i,k){const m=W.mon[i];if(!m||!m.vie)return;m.vie=0;m.w=.25;const c=k&&PV[k]?PV[k].c:'#a07aff';fx.jet(m.x,m.y+.7,m.z,18,c,7,.55);if(k==='poule'){const q=new T.Mesh(gP,mo.p);q.position.set(m.x,m.y,m.z);S.add(q);ban.push({m:q,v:5+Math.random()*3,t:2.6,po:1})}if(k&&Math.abs(m.x-h.x)<30)joue(k==='poule'?'cot':'pop')}
function pose(b){const m=new T.Mesh(gB,mo.p);m.position.set(b.x,b.y+.1,b.z);m.castShadow=true;S.add(m);ban.push({...b,m,t:40})}
/* ---------- subir une attaque : on rigole, on ne perd rien ---------- */
export function subir(k,de){if(F.fini||R.et!=='jeu')return;const p=PV[k];if(F.soi==='geant'&&k!=='envers'&&k!=='echange'){dire('🦖 Même pas mal !','rose',1200);return}F.ef=k;F.eft=p.a;F.touche=p.a+2.5;R.bat=.45;fx.jet(h.x,h.y+1,h.z,26,p.c,6,.6);joue({glace:'gel',feu:'aie',poule:'cot',tornade:'vire',banane:'glisse',envers:'glisse',ecrase:'boum'}[k]||'boum');if(k==='tornade'){h.vy=11;h.sol=0}dire(`${p.e} ${de||'Quelqu’un'} ${p.q} !`,'',1900)}
PV.ecrase={n:'Écrasé',e:'🦶',c:'#c0ff9a',a:2,q:'t’écrase comme une crêpe'};
/* ---------- ce qui change dans la conduite du héros ---------- */
export function manette(x,y,saut){if(!F.on)return[x,y];const t=U.t.value;if(F.ef==='glace'){if(saut)F.eft-=.35;return[0,0]}if(F.ef==='tornade')return[x*.3,y*.3];if(F.ef==='banane')return[Math.sin(t*13)*.8,Math.cos(t*13)*.8];if(F.ef==='feu'){const n=Math.sin(t*9)*.55;return R.vue===0&&!R.oeil?[x||1,0]:[cl(x+n,-1,1),R.vue===2?cl(y+Math.cos(t*7)*.5,-1,1):y]}return[x,y]}
export const vitesse=()=>!F.on?1:F.ef==='glace'?0:F.ef==='tornade'?.45:(F.ef==='feu'?1.4:F.ef==='poule'?.8:F.ef==='banane'?.8:F.ef==='ecrase'?.6:1)*(F.soi==='turbo'?1.65:F.soi==='geant'?1.08:1);
export const gravite=()=>!F.on?1:(F.evt==='lune'?.42:1)*(F.ef==='tornade'?.45:F.ef==='poule'?.5:1);
export const solide=()=>F.on&&(F.soi==='geant'||F.soi==='turbo'||F.ef==='tornade');
/* petits sauts en plus : poule, feu aux fesses, sol trampoline ; renvoie la force du saut ou 0 */
export function rebond(saut,sol){if(!F.on)return 0;if(F.ef==='glace')return 0;if(F.ef==='poule'&&saut)return 6.4;if(sol&&F.ef==='feu')return R.vue===2?5.5:8;if(sol&&F.evt==='tramp')return R.vue===2?7.5:12.5;return 0}
/* ---------- à chaque image ---------- */
const mt=new T.Matrix4(),v1=new T.Vector3(),v2=new T.Vector3(),q1=new T.Quaternion(),e1=new T.Euler();
export function image(dt,he){const t=U.t.value,m=multi();
 if(F.on&&R.et==='jeu'&&F.dep<=0){F.t+=dt;F.touche-=dt;if(F.eft>0){F.eft-=dt;if(F.eft<=0){if(F.ef==='glace')fx.jet(h.x,h.y+1,h.z,26,'#bff2ff',6,.5);F.ef=''}}if(F.soit>0){F.soit-=dt;if(F.soit<=0)F.soi=''}if(!F.pv){F.re-=dt;if(F.re<=0)tirage()}
  if(evs.length&&F.t>evs[0][0]&&!R.cd&&!R.rot){const e=EV[evs.shift()[1]];F.evt=e[0];F.evtt=8.5;gros(e[1],e[2]);joue('bouton');plN=0}if(F.evtt>0){F.evtt-=dt;if(F.evtt<=0)F.evt=''}}
 if(F.on){const c=!!(F.evt==='mini')?.52:1,k=F.soi==='geant'?2.15:c;F.ech=L(F.ech||1,k,1-Math.exp(-dt*9));he.scale.multiplyScalar(F.ech);if(F.ef==='ecrase')he.scale.y*=.18,he.scale.x*=1.5,he.scale.z*=1.5;if(F.ef==='tornade'||F.ef==='banane')he.rotation.y=t*19;tete.scale.setScalar(F.evt==='tetes'?2.7:1);const po=F.ef==='poule';if(po)he.visible=false;poule.visible=po;if(po){poule.position.set(h.x,h.y,h.z);poule.rotation.set(Math.sin(t*22)*.12,h.r,Math.sin(t*17)*.16);poule.scale.setScalar(F.ech*1.05)}glace.visible=F.ef==='glace';if(glace.visible){he.visible=true;glace.position.set(h.x+Math.sin(t*40)*.03,h.y+1,h.z);glace.rotation.y=h.r}
  if(F.ef==='feu')fx.jet(h.x-Math.sin(h.r)*.4,h.y+.7,h.z-Math.cos(h.r)*.4,2,Math.random()<.5?'#ff7a1a':'#ffd23a',2.2,.75,-3,.5);if(F.ef==='tornade'){const a=t*15;fx.jet(h.x+Math.cos(a)*1.1,h.y+(t*3%2),h.z+Math.sin(a)*1.1,2,'#dfe8ff',1,.7,-1,.5)}if(F.soi==='turbo')fx.jet(h.x-Math.sin(h.r)*.6,h.y+.7,h.z-Math.cos(h.r)*.6,3,['#b8ff6a','#7ae05a','#ffe27a'][Math.floor(Math.random()*3)],2,1,-.6,.8)}else if(tete)tete.scale.setScalar(1);
 /* bananes et poules qui s'enfuient */
 for(const b of[...ban]){b.t-=dt;if(b.po){b.v-=14*dt;b.m.position.y+=b.v*dt;b.m.position.x+=dt*4;b.m.rotation.y+=dt*9}else{b.m.rotation.y+=dt*1.5;if(R.et==='jeu'&&!F.fini&&Math.abs(b.x-h.x)<.95&&Math.abs(b.z-h.z)<.95&&Math.abs(b.y-h.y)<1&&(b.d!==net.id||b.t<37)){b.t=0;subir('banane','La banane');envoyer({t:'bx',x:b.x,z:b.z})}}if(b.t<=0){S.remove(b.m);ban.splice(ban.indexOf(b),1)}}
 /* pluie de poules */
 if(F.evt==='pluie'||plN>0&&F.evtt>-2&&pl.visible){pl.visible=true;plN+=dt;for(let i=0;i<44;i++){const q=(plN*.75+H(i,3)*2.2)%2.2,X=h.x-9+H(i,1)*26,Z=(H(i,2)-.5)*(R.vue===0?7:14);e1.set(Math.sin(t*9+i)*.4,i+t*3,Math.sin(t*12+i)*.5);mt.compose(v1.set(X,h.y+15-q*q*6.5,Z-(R.vue===0?1.2:0)),q1.setFromEuler(e1),v2.setScalar(.75+H(i)*.5));pl.setMatrixAt(i,mt)}pl.instanceMatrix.needsUpdate=true;if(Math.random()<dt*2.5)joue('cot')}else pl.visible=false;
 /* les copains */
 if(m){env-=dt;if(env<=0&&R.et!=='menu'){env=.15;envoyer({t:'p',p:[+h.x.toFixed(2),+h.y.toFixed(2),+h.z.toFixed(2),+h.r.toFixed(2),R.vue,h.sol?1:0,F.ef,F.soi,+h.vx.toFixed(1),+h.vz.toFixed(1),R.ngem]})}
  for(const i in am){const a=am[i];if(!a.vu){a.G.visible=false;continue}const age=Math.min(.35,(performance.now()-a.q)/1000),X=a.tx+a.vx*age,Z=a.tz+a.vz*age,k=1-Math.exp(-dt*12);if(Math.abs(X-a.x)>9){a.x=X;a.z=Z;a.y=a.ty}a.x+=(X-a.x)*k;a.y+=(a.ty-a.y)*k;a.z+=(Z-a.z)*k;let dr=((a.tr-a.r+Math.PI*3)%(Math.PI*2))-Math.PI;a.r+=dr*k;a.G.visible=Math.abs(a.x-h.x)<75;a.G.position.set(a.x,a.y,a.z);if(!a.G.visible)continue;
   const sp=Math.hypot(a.vx,a.vz),n=!a.sol?'Jump_Idle':sp>.8?'Running_A':'Idle_A';if(n!==a.cur){a.an[n].reset().fadeIn(.12).play();a.an[a.cur].fadeOut(.12);a.cur=n}a.mx.update(a.ef==='glace'?0:dt);a.ec=L(a.ec||1,a.so==='geant'?2.15:F.evt==='mini'?.52:1,k);a.co.scale.setScalar(a.ec);if(a.ef==='ecrase')a.co.scale.set(a.ec*1.5,.2,a.ec*1.5);a.co.rotation.y=a.ef==='tornade'||a.ef==='banane'?t*19:a.r;a.tete.scale.setScalar(F.evt==='tetes'?2.7:1);a.co.visible=a.ef!=='poule';a.po.visible=a.ef==='poule';if(a.po.visible)a.po.rotation.set(Math.sin(t*22)*.12,a.r,Math.sin(t*17)*.16);a.gl.visible=a.ef==='glace';a.e.position.y=2.35*Math.max(1,a.ec);const s=[1,1.15,1.1,1.2,1][R.vue]||1;a.e.scale.set(4.3*s,.81*s,1);if(a.ef==='feu')fx.jet(a.x,a.y+.7,a.z,2,Math.random()<.5?'#ff7a1a':'#ffd23a',2.2,.75,-3,.5);if(a.so==='turbo')fx.jet(a.x-.5,a.y+.7,a.z,2,'#b8ff6a',2,1,-.6,.7);
   if(F.mode==='duel'&&a.so==='geant'&&!F.ef&&!F.soi&&R.et==='jeu'&&Math.hypot(a.x-h.x,a.z-h.z)<1.9&&Math.abs(a.y-h.y)<2.5)subir('ecrase',a.j.n)}
  if((F.pt=(F.pt||0)-dt)<=0){F.pt=.25;pion()}}}
/* ---------- la piste en haut : où est chacun ---------- */
function pion(){const p=$('piste');if(p.hidden)return;const l=net.js.map((j,k)=>({j,k,x:j.id===net.id?h.x:am[j.id]?am[j.id].x:0}));p.innerHTML='';l.forEach(o=>{const i=document.createElement('i');i.style.left=cl(o.x/(XF+5))*100+'%';i.style.background=COL[o.k];if(o.j.id===net.id)i.className='moi';p.append(i)});if(F.mode==='duel'){const r=l.filter(o=>o.j.id!==net.id&&(o.x>h.x||arr.some(a=>a.i===o.j.id))).length+1;const s=document.createElement('span');s.textContent=r===1?'1er':r+'e';p.append(s)}}
/* quand un joueur d'équipe n'a plus de cœur, il repart à côté d'un copain */
export function copain(){let d=null,s=1e9;for(const i in am){const a=am[i];if(!a.vu||a.fin||!a.sol||a.y<-1&&a.v>0)continue;const q=Math.abs(a.x-h.x)-(a.x>h.x?20:0);if(q<s){s=q;d=a}}return d}
export function dalle(n){if(F.mode==='equipe'&&multi())envoyer({t:'dal',n})}
export function monstreMort(i){if(F.mode==='equipe'&&multi())envoyer({t:'mon',n:i,k:''})}
/* ---------- arrivée à plusieurs ---------- */
export function arrivee(){F.fini=1;F.ef=F.soi='';$('pv').hidden=true;const s=+R.tps.toFixed(1);if(!arr.some(a=>a.i===net.id))arr.push({i:net.id,s,g:R.ngem});envoyer({t:'fin',s,g:R.ngem});tableau()}
export function tableau(){const l=$('cla');l.innerHTML='';arr.sort((a,b)=>a.s-b.s);const moi=arr.findIndex(a=>a.i===net.id),tous=net.js.every(j=>arr.some(a=>a.i===j.id));$('fit').textContent=F.mode==='equipe'?(tous?'EN ÉQUIPE, BRAVO !':'ARRIVÉ !'):moi===0?'TU GAGNES !':(moi+1)+'e !';
 const f=(j,t,n)=>{const d=document.createElement('div'),b=document.createElement('b'),s=document.createElement('span');b.textContent=n+j.n+(j.id===net.id?' (toi)':'');s.textContent=t;const k=net.js.indexOf(j);d.style.borderLeftColor=COL[k]||'#fff';d.append(b,s);l.append(d)};arr.forEach((a,k)=>{const j=net.js.find(q=>q.id===a.i);if(j)f(j,mn(a.s),F.mode==='duel'?['🥇 ','🥈 ','🥉 '][k]||'':'✓ ')});net.js.forEach(j=>{if(!arr.some(a=>a.i===j.id))f(j,'court encore…','')});
 const tg=arr.reduce((s,a)=>s+(a.g||0),0);$('clt').textContent=F.mode==='equipe'?`Diamants de l’équipe : ${tg}`:'';$('rem').hidden=!net.hote;$('att').hidden=net.hote}
/* ---------- la salle ---------- */
let mv={n:surnom()};
function ecran(z){for(const k of['menu','caps','salle','fin','finm'])$(k).hidden=k!==z;document.body.classList.toggle('bravo',z==='finm')}
export function ouvrirSalle(code){son.go();ecran('salle');$('salle').classList.remove('serre');$('ath').hidden=true;$('sal1').hidden=false;$('sal2').hidden=true;$('nom').textContent=mv.n;$('sinf').textContent='';if(code)rejoindre(code)}
const err=t=>{$('sinf').textContent=t};
function salle(){$('sal1').hidden=true;$('sal2').hidden=false;$('salle').classList.add('serre');$('scode').textContent=net.code;const l=$('sli');l.innerHTML='';for(let k=0;k<5;k++){const j=net.js[k],d=document.createElement('div');d.textContent=j?j.n+(j.id===net.id?' (toi)':''):'Place libre';d.className=j?'':'li';d.style.borderLeftColor=j?COL[k]:'#ffffff40';l.append(d)}$('md').className=net.mode==='duel'?'on':'';$('me').className=net.mode==='equipe'?'on':'';$('md').disabled=$('me').disabled=!net.hote;$('mex').textContent=net.mode==='duel'?'Le premier arrivé gagne. Tu peux embêter les autres, mais personne ne perd de cœur à cause d’un copain.':'Vous jouez ensemble : les pouvoirs ne touchent que les monstres.';$('sgo').hidden=!net.hote;$('sgo').disabled=net.js.length<2;$('sgo').textContent=net.js.length<2?'ON ATTEND TES POTES':'C’EST PARTI !';$('satt').hidden=net.hote;$('satt').textContent=net.trouve?'Le chef de la salle va lancer la partie.':'On cherche la salle… Le chef doit garder sa page ouverte.'}
function ecouter(m){if(m.t==='liste'){if(!$('salle').hidden)salle();return}
 if(m.t==='souci'){err('Connexion difficile, on réessaie…');return}
 if(m.t==='non'){quitter();$('sal1').hidden=false;$('sal2').hidden=true;err(m.p==='plein'?'Cette salle est pleine (5 joueurs).':'La partie est déjà lancée. Réessaie à la fin.');return}
 if(m.t==='parti'){const a=am[m.i];if(a){dire(a.j.n+' est parti.','',1600);S.remove(a.G);delete am[m.i]}arr=arr.filter(q=>q.i!==m.i||q.s);if(!$('salle').hidden)salle();if(!$('finm').hidden)tableau();if(m.chef&&!net.enJeu){quitter();$('sal1').hidden=false;$('sal2').hidden=true;err('Le chef a fermé la salle.')}return}
 if(m.t==='go'){net.js=m.l;net.mode=m.m;partir(m.g);return}
 if(m.t==='retour'){net.enJeu=false;R.menu();ecran('salle');salle();return}
 if(!net.enJeu)return;
 const a=am[m.i];if(!a)return;
 if(m.t==='p'){const p=m.p;a.tx=p[0];a.ty=p[1];a.tz=p[2];a.tr=p[3];a.v=p[4];a.sol=p[5];if(p[6]&&p[6]!==a.ef&&Math.abs(a.x-h.x)<40)fx.jet(p[0],p[1]+1,p[2],20,(PV[p[6]]||PV.feu).c,6,.6);a.ef=p[6];a.so=p[7];a.vx=p[8];a.vz=p[9];a.g=p[10];a.q=performance.now();if(!a.vu){a.vu=1;a.x=p[0];a.y=p[1];a.z=p[2]}}
 else if(m.t==='pv'&&m.a===net.id&&F.mode==='duel'){if(m.k==='echange'){if(F.fini)return;trait(a,h,PV.echange.c);R.sauter(m.v,m.x,m.y+.6,m.z);F.touche=3;joue('vire');dire('🔀 '+a.j.n+' échange sa place avec toi !','',2000)}else if(PV[m.k]){trait(a,h,PV[m.k].c);subir(m.k,a.j.n)}}
 else if(m.t==='pv'){const b=am[m.a];if(b&&PV[m.k])trait(a,b,PV[m.k].c)}
 else if(m.t==='ban')pose(m.b);else if(m.t==='bx'){const b=ban.find(q=>!q.po&&Math.abs(q.x-m.x)<.1&&Math.abs(q.z-m.z)<.1);if(b)b.t=0}
 else if(m.t==='mon'&&F.mode==='equipe')tuer(m.n,m.k);else if(m.t==='dal'&&F.mode==='equipe')R.dalle(m.n);
 else if(m.t==='fin'){a.fin=1;if(!arr.some(q=>q.i===m.i))arr.push({i:m.i,s:m.s,g:m.g});if(!F.fini)dire((F.mode==='duel'&&arr.length===1?'🥇 ':'')+a.j.n+' est arrivé !','rose',2200);if(!$('finm').hidden)tableau()}}
function partir(g){net.enJeu=true;const t=performance.now();net.js.forEach(j=>net.vu[j.id]=t);ecran('');R.partie(net.mode,g)}
function rejoindre(c){c=c.toUpperCase().replace(/[^A-Z]/g,'');if(c.length!==4){err('Le code fait 4 lettres.');return}err('');entrer(c,false,{n:mv.n,c:G0.c},ecouter).catch(()=>err('Pas de connexion. Vérifie Internet et réessaie.'));salle()}
export function brancherBoutons(){$('po').onclick=()=>ouvrirSalle();$('de').onclick=()=>{son.go();R.partie('folie')};$('snom').onclick=()=>{mv.n=surnom();$('nom').textContent=mv.n;joue('gemme')};
 $('scr').onclick=()=>{err('');entrer(nouveau(),true,{n:mv.n,c:G0.c},ecouter).catch(()=>err('Pas de connexion. Vérifie Internet et réessaie.'));salle()};$('srj').onclick=()=>rejoindre($('sin').value);$('sin').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')rejoindre($('sin').value)};
 $('sinv').onclick=()=>{const u=location.origin+location.pathname+'?salle='+net.code,x={title:'Quatre Ciels',text:'Viens jouer avec moi ! Code : '+net.code,url:u};if(navigator.share)navigator.share(x).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(()=>{$('sinv').textContent='LIEN COPIÉ'}).catch(()=>{})};
 const mm=k=>()=>{net.mode=k;liste();salle()};$('md').onclick=mm('duel');$('me').onclick=mm('equipe');
 const go=()=>{if(!net.hote||net.js.length<2)return;const g=Math.floor(Math.random()*1e9);envoyer({t:'go',l:net.js,m:net.mode,g});partir(g)};$('sgo').onclick=go;$('rem').onclick=()=>{if(net.js.length<2){envoyer({t:'retour'});net.enJeu=false;R.menu();ecran('salle');salle()}else go()};
 $('ret2').onclick=()=>{if(net.hote){envoyer({t:'retour'});net.enJeu=false;R.menu();ecran('salle');salle()}else{quitter();vider();R.menu()}};
 $('sqt').onclick=()=>{const d=!$('sal2').hidden;quitter();vider();if(d){$('sal1').hidden=false;$('sal2').hidden=true;err('')}else R.menu()};$('pv').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();utiliser()})}
export const testF={subir,am:()=>am,PV,ban:()=>ban,force:k=>{F.pv=k;bouton()},evt:k=>{F.evt=k;F.evtt=8;plN=0},net,arr:()=>arr};
export{ecran};
