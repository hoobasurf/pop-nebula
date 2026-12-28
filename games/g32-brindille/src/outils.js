/* Petits outils : hasard, couleurs, fabrique de formes colorées */
import * as T from 'three';
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),L=(a,b,k)=>a+(b-a)*k,es=k=>k*k*(3-2*k);
export const H=(a,b=0,c=0)=>{const s=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return s-Math.floor(s)};
export const C=h=>new T.Color(h);
/* éclairage doux partagé : liseré de lumière sur les bords */
export const U={rim:{value:C('#bfe9ff')},rk:{value:.5},t:{value:0},glow:{value:.2}};
/* o=true : ce qui tombe du ciel se pose dessus (neige, sable…), selon le monde */
export const DS={c:{value:C('#ffffff')},k:{value:0}};
export function doux(m,k=1,o=false){m.onBeforeCompile=s=>{s.uniforms.uRim=U.rim;s.uniforms.uRk=U.rk;s.uniforms.uDc=DS.c;s.uniforms.uDk=DS.k;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uRim,uDc;uniform float uRk,uDk;').replace('#include <opaque_fragment>',`{float r=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);${o?'vec3 wn=inverseTransformDirection(normal,viewMatrix);float q=smoothstep(.3,.72,wn.y)*uDk;float li=dot(outgoingLight,vec3(1.))/max(dot(diffuseColor.rgb,vec3(1.)),.12);outgoingLight=mix(outgoingLight,vec3(li)*uDc,q);':''}outgoingLight+=uRim*r*uRk*${k.toFixed(2)}*(.35+.65*diffuseColor.rgb);}\n#include <opaque_fragment>`)};if(o)m.customProgramCacheKey=()=>'d'+k;else m.customProgramCacheKey=()=>'n'+k;return m}
export const mat=()=>doux(new T.MeshLambertMaterial({vertexColors:true,flatShading:true}));
export const matLisse=()=>doux(new T.MeshLambertMaterial({vertexColors:true}));
export class Geo{
 constructor(){this.p=[];this.c=[]}
 tri(a,b,c,k,k2,k3){this.p.push(...a,...b,...c);k2=k2||k;k3=k3||k;this.c.push(k.r,k.g,k.b,k2.r,k2.g,k2.b,k3.r,k3.g,k3.b)}
 quad(a,b,c,d,k,k2){this.tri(a,b,c,k,k,k2||k);this.tri(a,c,d,k,k2||k,k2||k)}
 /* ajoute une forme three.js déplacée ; f(x,y,z) peut choisir la couleur */
 add(g,m,k){g=g.index?g.toNonIndexed():g;const P=g.attributes.position,v=new T.Vector3();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);const kk=typeof k==='function'?k(v.x,v.y,v.z,i):k;v.applyMatrix4(m);this.p.push(v.x,v.y,v.z);this.c.push(kk.r,kk.g,kk.b)}return this}
 geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.computeVertexNormals();return g}
 mesh(m,o=1,r=1){const x=new T.Mesh(this.geo(),m||mat());x.castShadow=!!o;x.receiveShadow=!!r;return x}
}
const _q=new T.Quaternion(),_e=new T.Euler();
export const M=(x,y,z,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>new T.Matrix4().compose(new T.Vector3(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz)).clone(),new T.Vector3(sx,sy,sz));
const G1=C('#7fd957'),G2=C('#3fae5a'),G3=C('#b6ee6b'),GB=C('#2f8a55'),R1=C('#b79f8f'),R2=C('#7f6f86'),R3=C('#54506f');
/* Une île : dessus d'herbe, bord qui retombe, dessous de roche en pointe */
export function ile(g,x0,x1,z0,z1,y,dep,seed,o={}){
 const cx=(x0+x1)/2,cz=(z0+z1)/2,hx=(x1-x0)/2,hz=(z1-z0)/2,N=Math.max(26,Math.min(120,Math.round((hx+hz)*3.4))),h1=o.h1||G1,h2=o.h2||G2,h3=o.h3||G3;
 const O=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2,c=Math.cos(a),s=Math.sin(a),n=6,r=1/Math.pow(Math.pow(Math.abs(c),n)+Math.pow(Math.abs(s),n),1/n);O.push([c*r,s*r,H(i,seed),H(i,seed,3)])}
 const P=(i,k,yy,j)=>{const q=O[(i+N)%N],w=(j||0)*(q[2]-.3);return[cx+q[0]*(hx*k+w),yy,cz+q[1]*(hz*k+w)]};
 const mix=(a,b,k)=>a.clone().lerp(b,cl(k));
 const K=[0,.45,.8,1];const hc=(i,r)=>mix(mix(h1,h2,H(i>>1,r,seed)*.5),h3,H(i>>2,r,seed+1)>.7?.4:.08);
 for(let i=0;i<N;i++){g.tri([cx,y,cz],P(i+1,.45,y),P(i,.45,y),hc(i>>2,0));for(let r=1;r<3;r++){g.quad(P(i,K[r],y,r===3?.6:0),P(i+1,K[r],y),P(i+1,K[r+1],y,r===2?.55:0),P(i,K[r+1],y,r===2?.55:0),hc(i,r),hc(i+9,r))}}
 for(let i=0;i<N;i++){const d0=.3+Math.pow(H(i,seed,3),2)*1.1,d1=.3+Math.pow(H((i+1)%N,seed,3),2)*1.1;g.quad(P(i,1,y,.55),P(i+1,1,y,.55),P(i+1,1.0,y-d1,.7),P(i,1.0,y-d0,.7),h2,GB)}
 const V=[[.985,-.2],[.93,-.16],[.8,-.34],[.6,-.56],[.36,-.8],[.12,-1]];
 for(let r=0;r<V.length-1;r++)for(let i=0;i<N;i++){const f=(ii,rr)=>{const q=(ii+N)%N,k=V[rr][0]*(1+(rr?(H(q,rr,seed+5)-.5)*.3:0)),yy=y+(rr?V[rr][1]*dep*(1+(H(q>>1,rr,seed)-.5)*.35):-.25);return P(q,k,yy,rr?.4:.2)};const k=mix(mix(R1,R2,r/3),R3,(r-2)/3).multiplyScalar(.82+.36*H(i,r,seed+8));g.quad(f(i,r),f(i+1,r),f(i+1,r+1),f(i,r+1),k)}
 {const f=i=>{const q=(i+N)%N;return P(q,.12*(1+(H(q,5,seed+5)-.5)*.3),y-dep*(1+(H(q>>1,5,seed)-.5)*.35),.4)};for(let i=0;i<N;i++)g.tri(f(i),f(i+1),[cx,y-dep*1.25,cz],R3)}
}
/* Arrondit une forme : les facettes voisines partagent la même lumière */
export function lisse(g,lim=.35){const P=g.attributes.position,N=g.attributes.normal,m={},k=[];for(let i=0;i<P.count;i++){const q=[P.getX(i),P.getY(i),P.getZ(i)].map(v=>Math.round(v*400)).join();k.push(q);(m[q]=m[q]||[]).push(i)}const o=new Float32Array(P.count*3);for(let i=0;i<P.count;i++){const a=[N.getX(i),N.getY(i),N.getZ(i)];let x=0,y=0,z=0;for(const j of m[k[i]]){const b=[N.getX(j),N.getY(j),N.getZ(j)];if(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]>lim){x+=b[0];y+=b[1];z+=b[2]}}const l=Math.hypot(x,y,z)||1;o.set([x/l,y/l,z/l],i*3)}g.setAttribute('normal',new T.BufferAttribute(o,3));return g}
/* Texture de bruit qui se répète */
export function bruit(n=256){const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),d=x.createImageData(n,n),f=(u,v,p,s)=>{const i=Math.floor(u),j=Math.floor(v),a=es(u-i),b=es(v-j),h=(q,w)=>H((q+p)%p,(w+p)%p,s);return L(L(h(i,j),h(i+1,j),a),L(h(i,j+1),h(i+1,j+1),a),b)};
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){let v=0,w=.5,p=4;for(let o=0;o<6;o++){v+=w*f(i/n*p,j/n*p,p,o+2);w*=.5;p*=2}const k=(j*n+i)*4;d.data[k]=d.data[k+1]=d.data[k+2]=v*255;d.data[k+3]=255}x.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t}
/* relief */
export const sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},di=(x,z,a,b)=>Math.hypot(x-a,z-b),ond=(x,z)=>Math.sin(x*.13+1)*Math.cos(z*.11)+.5*Math.sin(x*.29+z*.21);
export const base=(x,z,R0=57,b=5,o=.45)=>{const d=Math.hypot(x,z),t=Math.atan2(z,x),e=R0+4*Math.sin(3*t+1)+2.5*Math.sin(5*t+2)-d;return-3+b*sm(-7,10,e)+o*ond(x,z)*sm(6,16,e)};
export const pl=(h,x,z,c,r1,r2,H)=>L(h,H,1-sm(r1,r2,di(x,z,c[0],c[1])));
export const segd=(x,z,a,b,c,d)=>{const u=c-a,v=d-b,t=cl(((x-a)*u+(z-b)*v)/(u*u+v*v));return[Math.hypot(x-a-u*t,z-b-v*t),t]};
export const rampe=(h,x,z,x0,z0,h0,x1,z1,h1,w=3)=>{const[d,t]=segd(x,z,x0,z0,x1,z1),k=1-sm(w*.85,w*1.45,d);return k>0?L(h,L(h0,h1,t),k*(t<=0||t>=1?1-sm(0,w*1.2,d):1)):h};
export const DJ={y:-100};
