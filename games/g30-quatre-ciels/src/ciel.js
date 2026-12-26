/* Le ciel : dégradé, soleil, étoiles, nuages, mer de nuages, cascades, lucioles */
import * as T from 'three';import {C,H,L,cl,U,bruit} from './outils.js';
/* une ambiance par vue : matin, plein jour, crépuscule, nuit */
export const AMB=[
 {h:'#1f6fd0',m:'#7cc8f2',b:'#ffe7bd',s:'#fff2cf',f:'#b9e0f2',l:2.7,sol:'#fff0d2',c1:'#d4ecff',c2:'#a9a48c',e:0,g:.12,d:[.35,.38,-1],n:'#ffffff',o:'#9dbfe6',rim:'#dff4ff'},
 {h:'#1a7fc9',m:'#74dbe6',b:'#fff0c8',s:'#fffbe0',f:'#b4ecee',l:2.6,sol:'#fff3d8',c1:'#cdf2ff',c2:'#a0a890',e:0,g:.2,d:[1,.34,-.16],n:'#ffffff',o:'#8fcbe0',rim:'#e2fbff'},
 {h:'#2a2470',m:'#a1569f',b:'#ffb27c',s:'#ffd9a0',f:'#8d5f9d',l:2.4,sol:'#ffd0a8',c1:'#c8b0ff',c2:'#8d76a8',e:.35,g:.75,d:[.9,.2,.5],n:'#ffc9b8',o:'#7a4f9c',rim:'#ffc0e6'},
 {h:'#120a38',m:'#4a2380',b:'#ff6a4d',s:'#ffb46a',f:'#4d2a72',l:2.3,sol:'#e6c8ff',c1:'#a99cff',c2:'#7a5aa8',e:1,g:1,d:[-1,.17,.1],n:'#c98fd0',o:'#36205f',rim:'#7fe8ff'},
 {h:'#2560b8',m:'#8fb9f5',b:'#ffd0a8',s:'#fff0c8',f:'#b9c4ee',l:2.4,sol:'#ffe6c4',c1:'#b9d2ff',c2:'#7d8fa0',e:.15,g:.6,d:[-1,.3,.3],n:'#fff0ec',o:'#9aa6dc',rim:'#fff0d8'}];
export function faireCiel(S){
 const u={h:{value:C(0)},m:{value:C(0)},b:{value:C(0)},s:{value:C(0)},d:{value:new T.Vector3()},e:{value:0},t:U.t,f:{value:C(0)},n:{value:C(0)},o:{value:C(0)},x:{value:new T.Vector3()},nz:{value:bruit()}};
 const dome=new T.Mesh(new T.SphereGeometry(420,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:u,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v;uniform vec3 h,m,b,s,d;uniform float e,t;uniform sampler2D nz;
 float hs(vec3 p){return fract(sin(dot(p,vec3(12.99,78.2,37.7)))*43758.5);}
 void main(){vec3 r=normalize(v);float y=r.y;vec3 c=mix(b,m,smoothstep(-.02,.24,y));c=mix(c,h,smoothstep(.16,.75,y));
 float q=max(dot(r,normalize(d)),0.);c+=s*(pow(q,7.)*.24+pow(q,60.)*.4);c=mix(c,vec3(1.,.97,.88)*1.25,smoothstep(.9935,.9952,q));
 vec2 w=r.xz/(abs(y)+.25);float n=texture2D(nz,w*.16+t*.0012).r*texture2D(nz,w*.4-t*.001).r;c=mix(c,mix(s,vec3(1.),.4),smoothstep(.24,.42,n)*.38*smoothstep(.05,.3,y));
 vec3 g=floor(r*150.);float z=step(.9955,hs(g))*smoothstep(.12,.4,y)*e;vec3 cc=(g+.5)/150.;z*=smoothstep(.0048,.001,length(r-cc))*(.6+.4*sin(t*2.+hs(g+3.)*40.));c+=z*1.6;
 float a=sin(w.x*2.2+t*.12+texture2D(nz,w*.1).r*7.)*.5+.5;c+=vec3(.1,.9,.75)*pow(a,5.)*e*.24*smoothstep(.2,.5,y)*(1.-smoothstep(.6,.95,y));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));dome.renderOrder=-10;dome.frustumCulled=false;S.add(dome);
 /* mer de nuages sous les îles */
 const mer=new T.Mesh(new T.PlaneGeometry(900,900,1,1).rotateX(-Math.PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
 fragmentShader:`varying vec3 w;uniform vec3 f,n,o,b,m,x;uniform float t;uniform sampler2D nz;void main(){vec2 p=w.xz*.0085;float a=texture2D(nz,p+vec2(t*.0025,0.)).r,c=texture2D(nz,p*2.7-vec2(t*.004,t*.002)).r,a2=texture2D(nz,p+vec2(t*.0025+.018,.018)).r;float k=a*.72+c*.28;float li=clamp((a-a2)*7.+.5,0.,1.);
 vec3 q=mix(o,n,clamp(smoothstep(.34,.62,k)*.75+li*.4-.1,0.,1.));float d=length(w.xz-x.xz);q=mix(q,mix(b,m,.25),smoothstep(60.,330.,d));gl_FragColor=vec4(q,1.);
 #include <colorspace_fragment>
 }`}));mer.position.y=-34;mer.renderOrder=-9;mer.frustumCulled=false;S.add(mer);
 /* nuages : 3 dessins, toujours face à la caméra */
 const cv=document.createElement('canvas');cv.width=768;cv.height=256;const x=cv.getContext('2d');
 for(let k=0;k<3;k++){x.save();x.beginPath();x.rect(k*256,0,256,256);x.clip();const B=[];for(let i=0;i<26;i++){const u=H(i,k)*2-1,r=(1-u*u*.75)*(24+H(i,k,2)*30);B.push([k*256+128+u*78,158-H(i,k,4)*66*(1-u*u),r*.86])}
  for(const pass of[0,1])for(const[X,Y,r]of B){const g=x.createRadialGradient(X-(pass?r*.18:0),Y-(pass?r*.32:-8),0,X,Y+(pass?0:8),r);if(pass){g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.55,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)')}else{g.addColorStop(0,'rgba(120,120,120,.9)');g.addColorStop(.6,'rgba(120,120,120,.55)');g.addColorStop(1,'rgba(120,120,120,0)')}x.fillStyle=g;x.fillRect(X-r-9,Y-r-9,r*2+18,r*2+18)}x.restore()}
 const ct=new T.CanvasTexture(cv);
 const N=150,ig=new T.InstancedBufferGeometry(),pg=new T.PlaneGeometry(1,1);ig.index=pg.index;ig.setAttribute('position',pg.attributes.position);ig.setAttribute('uv',pg.attributes.uv);const o=[],k=[];
 for(let i=0;i<N;i++){const X=-70+H(i,1)*620;let z,y;const c=H(i,2);if(X<112||c<.5){z=-(22+H(i,3)*110);if(X>112&&H(i,9)>.5)z=-z}else z=(H(i,3)>.5?1:-1)*(20+H(i,4)*90);y=-26+H(i,5)*(Math.abs(z)>50?66:26);const s=16+H(i,6)*26+Math.abs(z)*.18;o.push(X,y,z);k.push(s,Math.floor(H(i,7)*3),H(i,8)>.5?1:-1,H(i,10))}
 ig.setAttribute('o',new T.InstancedBufferAttribute(new Float32Array(o),3));ig.setAttribute('k',new T.InstancedBufferAttribute(new Float32Array(k),4));ig.instanceCount=N;
 const nu=new T.Mesh(ig,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...u,tx:{value:ct}},vertexShader:`attribute vec3 o;attribute vec4 k;varying vec2 v;varying float d,a;uniform float t;void main(){vec3 p=o;p.x+=sin(t*.05+k.w*9.)*6.;vec4 q=viewMatrix*vec4(p,1.);d=-q.z;a=smoothstep(9.,26.,d);q.xy+=position.xy*vec2(k.x*k.z,k.x*.72);v=vec2((uv.x+k.y)/3.,uv.y);gl_Position=projectionMatrix*q;}`,
 fragmentShader:`varying vec2 v;varying float d,a;uniform sampler2D tx;uniform vec3 n,o,f,b;void main(){vec4 q=texture2D(tx,v);float l=smoothstep(.45,1.,q.r);vec3 c=mix(o,n,l);c=mix(c,mix(f,b,.4),smoothstep(50.,190.,d)*.7);gl_FragColor=vec4(c,q.a*a*.92);
 #include <colorspace_fragment>
 }`}));nu.frustumCulled=false;nu.renderOrder=1;S.add(nu);
 const A={...cles(AMB[0])};function cles(q){const r={};for(const i in q)r[i]=typeof q[i]==='string'?C(q[i]):Array.isArray(q[i])?new T.Vector3(...q[i]):q[i];return r}
 const Z=AMB.map(cles);
 return{u,A,va(i,k){const z=Z[i];for(const n in z){if(z[n].isColor||z[n].isVector3)A[n].lerp(z[n],k);else A[n]=L(A[n],z[n],k)}},
 maj(cam,sc,sun,hemi,ren){for(const n of['h','m','b','s','f','n','o'])u[n].value.copy(A[n]);u.d.value.copy(A.d);u.e.value=A.e;u.x.value.copy(cam.position);dome.position.copy(cam.position);mer.position.x=cam.position.x;mer.position.z=cam.position.z;sc.fog.color.copy(A.f);sun.color.copy(A.sol);sun.intensity=A.l;hemi.color.copy(A.c1);hemi.groundColor.copy(A.c2);U.rim.value.copy(A.rim);U.glow.value=A.g}}
}
/* Cascades : lames d'eau qui défilent */
export function cascades(S,Lt){const g=new T.BufferGeometry(),p=[],uv=[],id=[];Lt.forEach(([x,y,z,w,h,ry],i)=>{const c=Math.cos(ry||0)*w/2,s=Math.sin(ry||0)*w/2,n=6;for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n,f=k=>1+k*.5,ou=k=>Math.sqrt(k)*1.2,q=(sg,k)=>[x+sg*c*f(k)-Math.sin(ry||0)*ou(k),y-h*k,z+sg*s*f(k)+Math.cos(ry||0)*ou(k)];p.push(...q(-1,a),...q(-1,b),...q(1,b),...q(-1,a),...q(1,b),...q(1,a));uv.push(0,a*h,0,b*h,w,b*h,0,a*h,w,b*h,w,a*h);for(let r=0;r<6;r++)id.push([a,b,b,a,b,a][r],w,h)}});
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('q',new T.Float32BufferAttribute(id,3));
 const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{t:U.t,nz:{value:S.userData.nz},g:U.glow},vertexShader:'attribute vec3 q;varying vec2 v;varying vec3 k;void main(){v=uv;k=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 v;varying vec3 k;uniform float t,g;uniform sampler2D nz;void main(){float a=texture2D(nz,vec2(v.x*.16,v.y*.03-t*.42)).r,b=texture2D(nz,vec2(v.x*.4+.3,v.y*.06-t*.7)).r;float e=min(v.x,k.y-v.x)/k.y;float s=smoothstep(.36,.62,a*.6+b*.4);vec3 c=mix(vec3(.25,.68,.92),vec3(.96,1.,1.),s);c=mix(c,vec3(.25,1.,.95),g*.35);float al=(.55+.45*s)*smoothstep(0.,.14,e+a*.06)*(1.-smoothstep(.55,1.,k.x+a*.25-.1));gl_FragColor=vec4(c,al);
 #include <colorspace_fragment>
 }`}));m.renderOrder=2;m.frustumCulled=false;S.add(m)}
/* Étincelles et lucioles */
export function etincelles(S){const N=520,g=new T.BufferGeometry(),P=new Float32Array(N*3),K=new Float32Array(N*4),D=[];for(let i=0;i<N;i++)D.push({l:0,v:[0,0,0]});g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('k',new T.BufferAttribute(K,4));
 const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,premultipliedAlpha:true,uniforms:{h:{value:800}},vertexShader:'attribute vec4 k;varying vec3 c;varying float o;uniform float h;void main(){c=k.rgb;o=step(0.,k.a);vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=abs(k.a)*h/-q.z;gl_Position=projectionMatrix*q;}',/* taille négative = lumière (lucioles) ; positive = vraie couleur, visible même sur le ciel clair */fragmentShader:'varying vec3 c;varying float o;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(1.-d,0.),2.),b=smoothstep(1.,.45,d);gl_FragColor=o>.5?vec4(c*b+a*a*.3,b):vec4(c*a+a*a*a*.6,0.);\n#include <colorspace_fragment>\n}'}));m.frustumCulled=false;m.renderOrder=5;S.add(m);let cur=0;const NF=110,F=[];for(let i=0;i<NF;i++)F.push([H(i,1)*60-30,H(i,2)*16-5,H(i,3)*36-22,H(i,4)*9]);
 return{mat:m.material,jet(x,y,z,n,col,v=5,s=.35,gr=9,lt=.7){const c=C(col);for(let i=0;i<n;i++){const j=NF+cur;cur=(cur+1)%(N-NF);const d=D[j],a=Math.random()*6.28,b=Math.random()*2-1,w=v*(.4+Math.random()*.6);d.l=d.m=lt*(.6+Math.random()*.6);d.g=gr;d.s=s;d.v=[Math.cos(a)*w*Math.sqrt(1-b*b),b*w+v*.35,Math.sin(a)*w*Math.sqrt(1-b*b)];P.set([x,y,z],j*3);d.c=c}},
 maj(dt,h,glow){const t=U.t.value;for(let i=0;i<NF;i++){const f=F[i],w=60,X=h.x-30+(((f[0]-h.x)%w)+w)%w;P.set([X+Math.sin(t*.6+f[3])*1.2,h.y+f[1]+Math.sin(t*.8+f[3]*2)*1.1,f[2]+Math.cos(t*.5+f[3])*1.1],i*3);const b=(.3+.7*Math.pow(.5+.5*Math.sin(t*2.2+f[3]*5),2))*(.25+glow*.75);K.set(i%3?[.25*b,.95*b,.8*b,-.42]:[1*b,.75*b,.35*b,-.36],i*4)}
  for(let i=NF;i<N;i++){const d=D[i];if(d.l>0){d.l-=dt;d.v[1]-=d.g*dt;P[i*3]+=d.v[0]*dt;P[i*3+1]+=d.v[1]*dt;P[i*3+2]+=d.v[2]*dt;const a=cl(d.l/d.m);K.set([d.c.r,d.c.g,d.c.b,d.s*.8*Math.min(1,a*1.6)],i*4)}else K[i*4+3]=0}g.attributes.position.needsUpdate=g.attributes.k.needsUpdate=true}}}
