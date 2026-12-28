/* Avatars : personnages de Quaternius (CC0), habillés en laiton et cuir par le code */
import * as T from 'three';import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js';
import {Metal,LA,CU,FE,roue,W} from './monde.js';import {M,C} from './outils.js';
const ld=new GLTFLoader(),PI=Math.PI;
export const CORPS=[['exploratrice','f'],['aventurier','h'],['dame','f'],['gentleman','h'],['mecano','f'],['fermier','h'],['magicienne','f']];
export const NOMSC=['Exploratrice','Aventurier','Voyageuse','Gentleman','Mécanicienne','Bricoleur','Magicienne'];
export const TEN=[['#7c2f2c','#3c2a26'],['#2f5a63','#2b2f38'],['#5b4a2c','#35291f'],['#4a2f5e','#2a2333'],['#3e5a38','#2c2a22'],['#b07a2a','#3a2a20'],['#30364a','#22242e'],['#d8c7a4','#6b5138']];
export const PEAU=['#f0c9a4','#d9a679','#b57e52','#8a5a38','#5c3a26'];export const CHEV=['#3a2418','#7a4a22','#c98f42','#a8391f','#17151a','#d9d4cc'];
export const CHAP=['Rien','Haut-de-forme','Lunettes','Casquette','Couronne d’engrenages','Hélice'];
/* chapeaux possibles : certains avatars ont déjà le leur */
export const chapOk=c=>[4,5,6].includes(c)?[0,2]:c===0?[0,1,2,3,4,5]:[0,1,2,3,4,5];
const cache={},anim={};const flat=()=>new T.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:0,envMapIntensity:.7});
export async function charger(f){if(cache[f])return cache[f];return cache[f]=new Promise((ok,non)=>ld.load('m/p_'+f+'.glb?v=1',g=>{g.scene.traverse(m=>{if(m.isSkinnedMesh){m.geometry.computeVertexNormals();m.frustumCulled=false}});ok(g.scene)},undefined,non))}
export async function anims(g){if(anim[g])return anim[g];return anim[g]=new Promise((ok,non)=>ld.load('m/a_'+g+'.glb?v=1',q=>{const o={};q.animations.forEach(a=>o[a.name]=a);ok(o)},undefined,non))}
function chapeau(i,col){const m=new Metal(),t=C(col);if(i===1){m.cyl(0,.0,0,.235,.03,t,0,0,0,.235,24);m.cyl(0,.17,0,.145,.33,t,0,0,0,.165,24);m.cyl(0,.05,0,.152,.07,C('#8a5a2c'),0,0,0,.154,24);m.add(roue(.085,9,.03,.6,4),M(.09,.09,.13,1,1,1,0,.6),LA);m.add(roue(.055,7,.03,0),M(.15,.13,.07,1,1,1,0,1.1),CU)}
 if(i===2||i===1){const y=i===1?.085:-.075,z=i===1?.15:.125;if(i===2){for(const s of[-1,1]){m.cyl(s*.058,y,z,.052,.06,LA,PI/2,0,0,.052,14);m.cyl(s*.058,y,z+.032,.04,.01,C('#3fb8a8'),PI/2,0,0,.04,14)}m.box(0,y,z,.04,.025,.03,CU);m.tore(0,y,0,.142,.016,C('#5a3a22'),PI/2)}}
 if(i===3){m.cyl(0,.04,-.01,.17,.09,t,0,0,0,.185,20);m.bou(0,.08,-.01,.183,t,.25);m.cyl(0,-.005,0,.165,.04,C('#2a2026'),0,0,0,.165,20);m.box(0,-.015,.17,.2,.018,.13,C('#1d181c'),0,.25);m.add(roue(.05,8,.03,0),M(0,.045,.17),LA)}
 if(i===4){m.cyl(0,.0,0,.165,.05,CU,0,0,0,.165,20);for(let k=0;k<7;k++){const a=k/7*PI*2;m.add(roue(k%2?.05:.075,8,.025,k%2?0:.6,4),M(Math.sin(a)*.165,.06,Math.cos(a)*.165,1,1,1,0,a),k%2?CU:LA)}}
 if(i===5){m.bou(0,-.01,0,.165,t,.75);m.cyl(0,.17,0,.014,.12,LA);m.tore(0,.0,0,.165,.018,LA,PI/2)}
 const g=new T.Group();g.add(m.mesh(1));if(i===5){const h=new Metal();h.box(0,0,0,.42,.012,.06,CU,0,.2);h.bou(0,0,0,.025,LA);const x=h.mesh(0);x.position.y=.23;g.add(x);g.hel=x}return g}
/* engrenages décoratifs sur l'épaule et la poitrine */
export async function creer(l,extra){const[f,g]=l.f?[l.f,l.g]:CORPS[l.c]||CORPS[0],[src,A]=await Promise.all([charger(f),anims(g)]);const o=new T.Group(),s=clone(src);o.add(s);let sk;s.traverse(m=>{if(m.isSkinnedMesh)sk=m});sk.geometry=sk.geometry.clone();sk.material=flat();sk.castShadow=false;
 const P={o,s,sk,l};P.teindre=l2=>{const t=l2.t2?[l2.t,l2.t2]:TEN[l2.t]||TEN[0],pal=[PEAU[l2.p]||PEAU[0],CHEV[l2.k]||CHEV[0],t[0],t[1],'#7a4a2a','#d09a3c','#f0e4cc','#251e20','#1c1512'].map(C),sl=sk.geometry.attributes._slot,n=sl.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){const k=pal[sl.getX(i)]||pal[0];a.set([k.r,k.g,k.b],i*3)}sk.geometry.setAttribute('color',new T.BufferAttribute(a,3));P.coif(l2.h,t[0])};
 s.updateMatrixWorld(true);const os={};s.traverse(b=>{if(b.isBone)os[b.name.replace(/[^A-Za-z0-9]/g,'')]=b});P.os=os;
 /* haut du crâne, en pose de base */const hd=os.Head,v=new T.Vector3(),hp=hd.getWorldPosition(new T.Vector3());P.tete=hp.y+.34;
 let ch=null;P.coif=(i,col)=>{if(ch){ch.removeFromParent();ch=null;P.hel=null}if(!i)return;s.traverse(b=>0);const pose=P.m;ch=chapeau(i,col);const hh=hd;ch.position.copy(P.off);ch.quaternion.copy(P.oq);ch.scale.copy(P.os2);hh.add(ch);P.hel=ch.hel};
 {const g2=new T.Object3D();g2.position.set(0,hp.y+(l.dy||.18),hp.z+.03);s.add(g2);g2.updateMatrixWorld(true);hd.attach(g2);P.off=g2.position.clone();P.oq=g2.quaternion.clone();P.os2=g2.scale.clone().multiplyScalar(.88);g2.removeFromParent()}
 P.teindre(l);
 const mx=P.mx=new T.AnimationMixer(s),ac={};for(const k in A)ac[k]=mx.clipAction(A[k]);P.ac=ac;P.cur=null;
 P.joue=(n,k=.18,v=1)=>{const a=ac[n];if(!a)return;a.timeScale=v;if(P.cur===a)return;a.reset();a.enabled=true;a.setLoop(T.LoopRepeat);a.fadeIn(P.cur?k:0).play();if(P.cur)P.cur.fadeOut(k);P.cur=a};
 P.geste=(n,d=2)=>{P.ges=d;P.gn=n;P.joue(n,.15,n==='Wave'?1:1)};
 P.maj=(dt,vit=0,air=0)=>{if(P.ges>0){P.ges-=dt;if(vit>.6)P.ges=0}if(!(P.ges>0)){if(air){P.joue('Run',.12,.25)}else if(vit>3.6)P.joue('Run',.16,Math.min(1.35,vit/5.6));else if(vit>.25)P.joue('Walk',.16,Math.max(.7,vit/1.7));else P.joue('Idle_Neutral',.22)}mx.update(dt);if(P.hel)P.hel.rotation.y+=dt*(3+vit*4)};
 /* ombre douce */const om=new T.Mesh(OG||(OG=new T.CircleGeometry(.42,20).rotateX(-PI/2)),OM||(OM=new T.MeshBasicMaterial({color:'#1d0f0a',transparent:true,opacity:.33,depthWrite:false})));om.position.y=.03;om.renderOrder=1;o.add(om);P.om=om;P.joue('Idle_Neutral',0);mx.update(.01);return P}
let OG,OM;
/* pseudo au-dessus de la tête */
export function etiquette(t,c='#ffe9b8'){const k=document.createElement('canvas'),x=k.getContext('2d');k.width=512;k.height=96;x.font='46px Titre,sans-serif';const w=Math.min(500,x.measureText(t).width+36);x.fillStyle='rgba(40,22,14,.72)';x.beginPath();x.roundRect(256-w/2,14,w,66,20);x.fill();x.fillStyle=c;x.textAlign='center';x.textBaseline='middle';x.fillText(t,256,49,480);const q=new T.CanvasTexture(k);q.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:q,transparent:true,depthWrite:false,fog:false,toneMapped:false}));s.scale.set(2.3,.43,1);s.renderOrder=5;return s}
