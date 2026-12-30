/* Petits outils communs à la vue 3D du donjon */
import * as T from 'three';import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const PI=Math.PI,C=c=>new T.Color(c),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k;
export const X=x=>(x-88)/8,Z=y=>(y-72)/8;/* 16 pixels = 1 case = 2 unités */
export const graine=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
const ld=new GLTFLoader();export const lire=u=>new Promise((ok,non)=>ld.load(u,ok,undefined,non));
const _q=new T.Quaternion(),_e=new T.Euler();
export const M=(x=0,y=0,z=0,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>new T.Matrix4().compose(new T.Vector3(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)).clone(),new T.Vector3(sx,sy,sz));
/* liseré de lumière : détache les personnages du décor */
export const RIM={value:C('#8fb4ff')};
export const doux=(m,k=1)=>{m.onBeforeCompile=s=>{s.uniforms.uRim=RIM;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uRim;').replace('#include <opaque_fragment>',`{float r=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.4);outgoingLight+=uRim*r*${k.toFixed(2)}*(.3+.7*diffuseColor.rgb);}\n#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'r'+k;return m};
/* assemble des formes simples colorées en un seul objet */
export class Forme{constructor(){this.l=[]}
 add(g,m,c){g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);const n=g.attributes.position.count,a=new Float32Array(n*3),k=C(c);for(let i=0;i<n;i++)k.toArray(a,i*3);g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');this.l.push(g);return this}
 bo(x,y,z,a,b,c,k,rx,ry,rz){return this.add(new T.BoxGeometry(a,b,c),M(x,y,z,1,1,1,rx,ry,rz),k)}
 sp(x,y,z,a,b,c,k,n=14){return this.add(new T.SphereGeometry(1,n,Math.ceil(n*.7)),M(x,y,z,a,b,c),k)}
 cy(x,y,z,r,h,k,r2=r,n=12,rx,ry,rz){return this.add(new T.CylinderGeometry(r2,r,h,n),M(x,y,z,1,1,1,rx,ry,rz),k)}
 to(x,y,z,r,e,k,rx,ry,rz,arc=PI*2){return this.add(new T.TorusGeometry(r,e,7,22,arc),M(x,y,z,1,1,1,rx,ry,rz),k)}
 geo(){return mergeGeometries(this.l)}
 mesh(m,o=1){const q=new T.Mesh(this.geo(),m||peint);q.castShadow=!!o;q.receiveShadow=true;return q}}
export const peint=doux(new T.MeshLambertMaterial({vertexColors:true})),facette=doux(new T.MeshLambertMaterial({vertexColors:true,flatShading:true})),lumineux=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
/* halos */
const toile=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};export {toile};
export const HALO=toile(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);[[0,'rgba(255,255,255,1)'],[.18,'rgba(255,255,255,.55)'],[.45,'rgba(255,255,255,.16)'],[1,'rgba(255,255,255,0)']].forEach(q=>g.addColorStop(...q));x.fillStyle=g;x.fillRect(0,0,128,128)});
export const FLAM=toile(64,128,(x,w,h)=>{const g=x.createRadialGradient(32,88,2,32,80,46);[[0,'rgba(255,255,255,1)'],[.35,'rgba(255,255,255,.85)'],[.7,'rgba(255,255,255,.25)'],[1,'rgba(255,255,255,0)']].forEach(q=>g.addColorStop(...q));x.beginPath();x.moveTo(32,2);x.bezierCurveTo(40,38,62,58,58,92);x.bezierCurveTo(54,120,10,120,6,92);x.bezierCurveTo(2,58,24,38,32,2);x.clip();x.fillStyle=g;x.fillRect(0,0,w,h)});
const hm={};export const halo=(c,t,o=1,tex=HALO)=>{const k=c+o+(tex===FLAM);const m=hm[k]||(hm[k]=new T.SpriteMaterial({map:tex,color:c,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));const s=new T.Sprite(m);s.scale.setScalar(t);return s};
export const flamme=(k=1,a='#ff7a1e',b='#ffe08a')=>{const g=new T.Group(),h=halo(a,3.4*k,.42),f=halo(a,1,.95,FLAM),i=halo(b,1,1,FLAM);g.add(h,f,i);const d=Math.random()*9;g.userData.anim=t=>{const q=1+.16*Math.sin(t*13+d)+.1*Math.sin(t*23+d*2);f.scale.set(.62*k*(2-q),1.25*k*q,1);f.position.y=.34*k;i.scale.set(.34*k,.72*k*q,1);i.position.y=.24*k;h.scale.setScalar(3.2*k*(.9+.12*q))};g.userData.anim(0);return g};
const et={};export const etiq=(s,c,t=1.2)=>{const m=new T.Sprite(et[s+c]||(et[s+c]=new T.SpriteMaterial({map:toile(128,128,x=>{x.font='92px Titre,Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=16;x.strokeStyle='#0c0716';x.strokeText(s,64,68);x.fillStyle=c;x.fillText(s,64,68)}),transparent:true,depthWrite:false,toneMapped:false})));m.scale.setScalar(t);m.renderOrder=6;return m};
/* rend la mémoire d'un objet retiré ; les modèles partagés sont gardés */
export const GARDE=new Set();export const jette=o=>{o.traverse(m=>{if(m.isSkinnedMesh&&m.skeleton)m.skeleton.dispose();if(m.isInstancedMesh)m.dispose();if(m.isMesh&&!GARDE.has(m.geometry))m.geometry.dispose()});o.removeFromParent()};
