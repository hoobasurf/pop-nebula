/* outils de dessin : aplats façon affiche, trait noir, fusion des modèles */
import * as T from 'three';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
export const NOIR=0x0a0316;
const L=new GLTFLoader(),mem={};export const charge=p=>mem[p]||(mem[p]=(window.__pre&&window.__pre[p]?window.__pre[p].then(b=>b?L.parseAsync(b,p.slice(0,p.lastIndexOf('/')+1)):L.loadAsync(p)):L.loadAsync(p)));
const g=new T.DataTexture(new Uint8Array([88,150,214,255]),4,1,T.RedFormat);g.minFilter=g.magFilter=T.NearestFilter;g.needsUpdate=true;
export const toon=(o)=>new T.MeshToonMaterial({gradientMap:g,...o});
export const plat=(c,o)=>new T.MeshBasicMaterial({color:c,toneMapped:false,...o});
export const trait=new T.MeshBasicMaterial({color:NOIR,side:T.BackSide});
/* contour : la même forme, un peu gonflée, vue de l'intérieur */
export function contour(geo,e=.035){const s=new T.BufferGeometry();s.setAttribute('position',geo.attributes.position.clone());if(geo.index)s.setIndex(geo.index.clone());const m=mergeVertices(s,1e-3);m.computeVertexNormals();const p=m.attributes.position,n=m.attributes.normal;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*e,p.getY(i)+n.getY(i)*e,p.getZ(i)+n.getZ(i)*e);return m}
/* un modèle -> une seule forme, posée au sol, centrée, à la hauteur voulue */
export async function forme(p,h,sauf){const q=await charge(p);q.scene.updateMatrixWorld(true);const G=[];let map=null;q.scene.traverse(o=>{if(!o.isMesh||sauf&&sauf.test(o.name))return;const a=o.geometry.clone().applyMatrix4(o.matrixWorld);for(const k in a.attributes)if(!/^(position|normal|uv)$/.test(k))a.deleteAttribute(k);G.push(a.index?a.toNonIndexed():a);map=map||o.material.map});const m=mergeGeometries(G);m.computeBoundingBox();const b=m.boundingBox,s=h/(b.max.y-b.min.y);m.translate(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);m.scale(s,s,s);m.computeBoundingBox();return{geo:m,map,bb:m.boundingBox}}
/* le même dessin dans une autre couleur (la teinte tourne, les gris restent) */
export function teinte(map,deg,peau){const c=document.createElement('canvas'),i=map.image;c.width=i.width;c.height=i.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);if(deg){const d=x.getImageData(0,0,c.width,c.height),a=d.data,k=new T.Color(),h={};for(let j=0;j<a.length;j+=4){k.setRGB(a[j]/255,a[j+1]/255,a[j+2]/255).getHSL(h);if(h.s<.2||peau&&h.h>.015&&h.h<.15)continue;k.setHSL((h.h+deg/360)%1,Math.min(1,h.s*1.25),Math.min(.72,h.l*1.08));a[j]=k.r*255;a[j+1]=k.g*255;a[j+2]=k.b*255}x.putImageData(d,0,0)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.flipY=false;return t}
export function toile(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
/* boite colorée avec son trait */
export function bloc(w,h,d,c,x,y,z,o={}){const r=new T.Group(),geo=o.cyl?new T.CylinderGeometry(w,o.w2??w,h,o.seg||20):new T.BoxGeometry(w,h,d);const m=new T.Mesh(geo,o.neon?plat(c):toon({color:c}));m.castShadow=!o.neon;m.receiveShadow=true;r.add(m);if(!o.sans)r.add(new T.Mesh(contour(geo,o.e||.04),trait));r.position.set(x,y,z);if(o.r)r.rotation.y=o.r;return r}
