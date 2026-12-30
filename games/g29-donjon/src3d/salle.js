/* Construit une salle en volume à partir du plan du jeu (R.g). Modèles KayKit (Kay Lousberg, CC0), le reste est dessiné en code. */
import * as T from 'three';import {PI,C,cl,X,Z,graine,lire,M,Forme,peint,facette,lumineux,doux,halo,flamme,etiq,GARDE,jette} from './outils.js';
const K={};let tex;const U={t:{value:0}};export {U as uSalle};
export const charge=async()=>{const g=await lire('../g32-brindille/m/donjon.glb?v=1');g.scene.updateMatrixWorld(true);g.scene.traverse(m=>{const n=m.name.replace(/_\d$/,'');if(m.isMesh&&!K[n]){K[n]=m.geometry;GARDE.add(m.geometry);tex=tex||m.material.map}});tex.anisotropy=4};
/* ambiance de chaque étage : teinte des pierres, lumière du ciel, flammes */
export const TH=[
 {sol:'#9db8b4',mur:'#6fb4b0',haut:'#0a1c20',ciel:'#78a4b4',bas:'#123038',lune:'#9fe0ff',li:1.15,hi:1.05,feu:['#ff7a1e','#ffe08a'],lu:'#ff9a4a',rim:'#6fe0d0',liq:0},
 {sol:'#c2aa8a',mur:'#d09a5c',haut:'#20130a',ciel:'#a89080',bas:'#33211a',lune:'#ffd9a0',li:1.2,hi:.95,feu:['#ff7a1e','#ffe08a'],lu:'#ff9a3a',rim:'#ffc070',liq:0},
 {sol:'#c2b4f0',mur:'#b29cec',haut:'#1a1438',ciel:'#bcd4ff',bas:'#5a4a98',lune:'#fff4d8',li:2.5,hi:1.6,feu:['#ff8a3a','#ffe8b0'],lu:'#ffb070',rim:'#dfe8ff',liq:2},
 {sol:'#8f7f88',mur:'#a85a5e',haut:'#1a0a10',ciel:'#8a6a8a',bas:'#4a1c1c',lune:'#ffc8a8',li:.95,hi:.95,feu:['#ff5a1e','#ffd070'],lu:'#ff7a2a',rim:'#ff8a50',liq:3},
 {sol:'#a8b88c',mur:'#7fae72',haut:'#0a1a10',ciel:'#a4c8a8',bas:'#24401f',lune:'#fff0c0',li:1.9,hi:1.2,feu:['#ff7a1e','#ffe08a'],lu:'#ffa050',rim:'#d0ff9a',liq:4},
 {sol:'#c4e2ff',mur:'#94b8f4',haut:'#0a1030',ciel:'#a8ccff',bas:'#22306c',lune:'#e8f4ff',li:1.9,hi:1.25,feu:['#38b8ff','#dff6ff'],lu:'#6ac8ff',rim:'#dff4ff',liq:5},
 {sol:'#ab9cc4',mur:'#a27ed6',haut:'#1c0e34',ciel:'#9a7ad0',bas:'#2c1a50',lune:'#e0c8ff',li:1.35,hi:1.1,feu:['#ff7a1e','#ffe08a'],lu:'#ffa050',rim:'#d9a8ff',liq:0}];
const uni={},plat=c=>uni[c]||(uni[c]=new T.MeshLambertMaterial({color:c}));const mt={};const mat=(c,k=.25)=>mt[c+k]||(mt[c+k]=doux(new T.MeshLambertMaterial({map:tex,color:c}),k));
/* lave, eau, ciel et gouffres */
const LQ={};const liquide=n=>LQ[n]||(LQ[n]=new T.ShaderMaterial({uniforms:{t:U.t},vertexShader:'varying vec3 w;void main(){vec4 q=vec4(position,1.);\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nvec4 p=modelMatrix*q;w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:`uniform float t;varying vec3 w;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float v(vec2 p){vec2 i=floor(p),f=fract(p);float d=9.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 g=vec2(a,b),o=vec2(h(i+g),h(i+g+7.));o=.5+.4*sin(t*.7+6.28*o);d=min(d,length(g+o-f));}return d;}
void main(){vec2 p=w.xz;vec3 c;
${n===3?'float a=n(p*.9+vec2(t*.22,t*.1))*.6+n(p*2.1-vec2(t*.3,0.))*.4,b=v(p*.62);c=mix(vec3(1.,.62,.10),vec3(.95,.18,.02),smoothstep(.2,.6,a));c=mix(c,vec3(.30,.04,.03),smoothstep(.42,.78,b)*.85);c*=1.25;'
:n===6?'float b=v(p*.8),d=v(p*1.5+3.);c=mix(vec3(.02,.13,.42),vec3(.05,.30,.62),n(p*.6+t*.2));c+=vec3(.45,.8,1.)*pow(b,4.)*.6+vec3(.5,.8,1.)*pow(d,5.)*.25;'
:n===2?'float a=n(p*.35+vec2(t*.12,0.))*.6+n(p*.9+vec2(t*.2,1.))*.4;c=mix(vec3(.36,.66,.98),vec3(1.),smoothstep(.42,.68,a));'
:n===5?'float a=n(p*.5+t*.05);c=mix(vec3(.03,.05,.20),vec3(.14,.22,.52),a);c+=step(.975,h(floor(p*5.)))*(.5+.5*sin(t*3.+h(floor(p*5.))*90.));'
:'float a=n(p*.5+vec2(t*.10,t*.05))*.6+n(p*1.3-vec2(t*.13,0.))*.4;c=mix('+(n===4?'vec3(.02,.06,.03),vec3(.10,.24,.12)':n===1?'vec3(.05,.02,.01),vec3(.26,.13,.05)':'vec3(.01,.04,.06),vec3(.05,.20,.24)')+',smoothstep(.3,.8,a));'}
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));
const ptG={};const forme=(k,f)=>ptG[k]||(GARDE.add(ptG[k]=f()),ptG[k]);
const roc=()=>forme('roc',()=>{const r=graine(5),f=new Forme();[[0,.62,0,.82],[.5,.3,.45,.42],[-.55,.28,.35,.38]].forEach((q,i)=>{const g=new T.IcosahedronGeometry(q[3],1),p=g.attributes.position;const m={};for(let j=0;j<p.count;j++){const k=[p.getX(j),p.getY(j),p.getZ(j)].map(v=>v.toFixed(2)).join();m[k]=m[k]||.82+r()*.36;p.setXYZ(j,p.getX(j)*m[k],p.getY(j)*m[k],p.getZ(j)*m[k])}g.computeVertexNormals();f.add(g,M(q[0],q[1],q[2]),['#9a94b4','#7f789c','#8a84a8'][i])});return f.geo()});
const ronce=()=>forme('ronce',()=>{const r=graine(9),f=new Forme();for(let i=0;i<7;i++){const a=i*.9,b=.55+r()*.3;f.to(Math.cos(a)*.28,.42+r()*.35,Math.sin(a)*.28,b*.75,.085,i%2?'#2f7a3c':'#1f5a30',r()*2,a,r()*2,PI*1.5)}for(let i=0;i<16;i++){const a=i*2.4,h=.25+r()*.95,q=.35+r()*.5;f.add(new T.ConeGeometry(.06,.26,5),M(Math.cos(a)*q,h,Math.sin(a)*q,1,1,1,r()*3,a,r()*3),'#d8f0b0')}for(let i=0;i<5;i++){const a=i*1.3+.4;f.sp(Math.cos(a)*.55,.55+r()*.6,Math.sin(a)*.55,.15,.12,.15,'#ff6aa8',7);f.sp(Math.cos(a)*.55,.66+r()*.02+.5*0,Math.sin(a)*.55,.06,.06,.06,'#ffe45a',6)}return f.geo()});
const cristal=c=>forme('cri'+c,()=>{const f=new Forme();[[0,.95,0,.32,1.1,0],[.3,.6,.12,.2,.7,.35],[-.3,.62,.05,.2,.75,-.3],[.05,.5,-.32,.17,.6,.1]].forEach(q=>f.add(new T.OctahedronGeometry(1),M(q[0],q[1],q[2],q[3],q[4]*.75,q[3],0,.4,q[5]),c));return f.geo()});
const cailloux=c=>forme('cai'+c,()=>{const f=new Forme();[[0,.18,0,.2],[.26,.1,.12,.12],[-.2,.1,.2,.13]].forEach(q=>f.add(new T.DodecahedronGeometry(q[3]),M(q[0],q[1],q[2],1,.8,1,0,q[0]*9,0),c));return f.geo()});
const herbe=()=>forme('herbe',()=>{const f=new Forme();for(let i=0;i<6;i++){const a=i*1.05;f.add(new T.ConeGeometry(.055,.5,4),M(Math.cos(a)*.14,.22,Math.sin(a)*.14,1,.8+.3*(i%3),1,Math.sin(a)*.35,0,-Math.cos(a)*.35),i%2?'#7ec850':'#5fae44')}return f.geo()});
const fleur=c=>forme('fl'+c,()=>{const f=new Forme();f.cy(0,.2,0,.025,.4,'#4a9a3e',.025,5);for(let i=0;i<5;i++){const a=i*1.257;f.sp(Math.cos(a)*.1,.42,Math.sin(a)*.1,.085,.05,.085,c,6)}f.sp(0,.45,0,.06,.05,.06,'#ffe45a',6);return f.geo()});
const champi=(c)=>forme('ch'+c,()=>{const f=new Forme();[[0,0,1],[.3,.15,.7],[-.22,.24,.55]].forEach(q=>{f.cy(q[0],.16*q[2],q[1],.06*q[2],.34*q[2],'#e8dcc8',.045*q[2],7);f.add(new T.SphereGeometry(.2*q[2],10,6,0,PI*2,0,PI/2),M(q[0],.3*q[2],q[1],1,.8,1),c)});return f.geo()});
const marches=(c,d)=>{const f=new Forme();for(let i=0;i<5;i++)f.bo(0,-.12-i*.3,.72-i*.36,1.7,.3,.4,i%2?c:d);return f.geo()};
const cadreG=()=>forme('cad',()=>{const f=new Forme();[[0,-.98,2,.16],[0,.98,2,.16]].forEach(q=>f.bo(q[0],.08,q[1],q[2],.22,q[3],'#ffffff'));[-1,1].forEach(s=>f.bo(s*.98,.08,0,.16,.22,1.9,'#ffffff'));return f.geo()});
/* ---------- salle ---------- */
export function salle(R,o){const th=o.th,H=TH[th]||TH[0],G=new T.Group(),I={},A=[],L=[],V={g:G,anim:A,lum:L,portes:{},feux:{},pics:null,H},r=graine(R.d.id.charCodeAt(0)*131+th*977+7);
 const pose=(k,geo,m,mx,om=1)=>{const q=I[k]||(I[k]={geo,m,l:[],om});q.l.push(mx)},kk=(n,mx,c=H.sol,om=1)=>pose(n+c,K[n],mat(c),mx,om),gc=(x,y)=>(R.g[y]||'')[x],P=(x,y)=>[X(x*16+8),Z(y*16+8)];
 const vide=c=>c==='~'||c==='w'||c==='u'||/[0-5]/.test(c)&&o.hub;
 for(let y=1;y<8;y++)for(let x=1;x<10;x++){const c=gc(x,y),[a,b]=P(x,y),q=r();
  if(!vide(c)){const rare=q>.955&&c==='.'&&th!==5&&th!==3;if(c==='^'){kk('floor_tile_big_spikes',M(a,0,b,.5),H.sol,0)}else kk(rare?'floor_tile_large_rocks':'floor_tile_large',M(a,0,b,.5,.5,.5,0,Math.floor(q*4)*PI/2),H.sol,0);
   if([[0,1],[1,0],[-1,0],[0,-1]].some(d=>vide(gc(x+d[0],y+d[1])||'.')))pose('bord',forme('bord',()=>new T.BoxGeometry(2,1.5,2)),plat(H.bas),M(a,-.8,b),0)}
  if(c==='.'){/* petits détails au sol, jamais gênants */
   if(th===4&&q<.5)pose('h',herbe(),peint,M(a+(r()-.5)*1.3,.04,b+(r()-.5)*1.3,1+r()*.6,1+r()*.5,1+r()*.6,0,r()*6),0);if(th===4&&q>.72)pose('f'+(q>.86),fleur(q>.86?'#ff8fc0':'#ffffff'),peint,M(a+(r()-.5)*1.2,.04,b+(r()-.5)*1.2,1.1+r()*.5,undefined,undefined,0,r()*6),0);
   if(th===0&&q>.86)pose('c',champi('#2fd0b4'),lumi('#0a8a78',.7),M(a+(r()-.5)*.9,.05,b+(r()-.5)*.9,.9+r()*.5,undefined,undefined,0,r()*6),0);if((th===1||th===3)&&q>.84)pose('k',cailloux(th===1?'#e8a03a':'#4a2a34'),facette,M(a+(r()-.5),.05,b+(r()-.5),1.1,undefined,undefined,0,r()*6))}
  if(c==='#')kk('pillar',M(a,0,b,1.05,.56,1.05),H.mur);
  else if(c==='o'){const j=Math.floor(q*3);if(j===0)kk('barrel_large',M(a,0,b,.82,.72,.82,0,q*20),'#ffffff');else if(j===1)kk('box_small',M(a,0,b,1.35,1.2,1.35,0,(q-.5)*.8),'#ffffff');else kk('keg',M(a,0,b,.72,.62,.72,0,(q-.8)*3),'#ffffff')}
  else if(c==='r')pose('roc',roc(),facette,M(a,0,b,1,.95,1,0,q*6));
  else if(c==='x')pose('ronce',ronce(),peint,M(a,0,b,1.12,1.05,1.12,0,q*6));
  else if(c==='='){pose('ice',forme('ice',()=>new T.BoxGeometry(1.96,.3,1.96)),glace(),M(a,-.18,b),0)}
  else if(c==='t'){kk('column',M(a,0,b,1.5,.72,1.5),H.mur);const on=R.t[x+','+y];if(on){const f=flamme(.95,...H.feu);f.position.set(a,1.05,b);G.add(f);A.push(f.userData.anim);L.push({x:a,y:1.7,z:b,c:H.lu,k:16})}else pose('ch0',forme('bch',()=>{const f=new Forme();for(let i=0;i<4;i++)f.cy(Math.cos(i*1.57)*.12,1.1,Math.sin(i*1.57)*.12,.07,.35,'#3a2418',.07,6,.3*Math.sin(i*1.57),0,.3*Math.cos(i*1.57));return f.geo()}),peint,M(a,0,b))}
  else if(c==='q'){const on=R.t[x+','+y],k=on?'#fff0a0':'#8a6aff';kk('column',M(a,0,b,1.4,.45,1.4),H.mur);const s=new T.Mesh(cristal(k),lumi(k,on?1.1:.35));s.position.set(a,.35,b);s.castShadow=true;G.add(s);const h=halo(on?'#ffd86a':'#7a5cff',on?4:2.2,on?.6:.4);h.position.set(a,1.2,b);G.add(h);A.push(t=>{s.rotation.y=t*.8+x;s.position.y=.4+Math.sin(t*2+x)*.06});if(on)L.push({x:a,y:1.5,z:b,c:'#ffd86a',k:12})}
  else if(c==='c'){const ouv=o.cof,or=R.d.c&&R.d.c!=='$'&&R.d.c!=='K',n=or?'chest_gold':'chest',S=1.0;kk(n,M(a,0,b,S),'#ffffff');const li=new T.Mesh(K[n+'_lid'],mat('#ffffff'));li.castShadow=true;li.scale.setScalar(S);li.position.set(a,.5*S,b-.565*S);if(ouv)li.rotation.x=-1.9;G.add(li);if(!ouv){const h=halo('#ffd23d',3.2,.32);h.position.set(a,.8,b);G.add(h);A.push(t=>h.scale.setScalar(3+Math.sin(t*3)*.35));L.push({x:a,y:1.4,z:b+.6,c:'#ffc85a',k:5})}}
  else if(c==='u'||o.hub&&/[0-5]/.test(c)){const n=c==='u'?-1:+c,h=n<0?H:TH[n],ferme=n>=0&&n>o.boss.length,fait=n>=0&&o.boss.includes(n);const s=new T.Mesh(marches(h.mur,h.sol),facette);s.position.set(a,0,b);s.receiveShadow=true;G.add(s);const tr=new T.Mesh(new T.PlaneGeometry(1.7,1.7),new T.MeshBasicMaterial({color:'#05020a'}));tr.rotation.x=-PI/2;tr.position.set(a,-1.5,b);G.add(tr);[[0,-1],[-1,0],[1,0],[0,1]].forEach(d=>{const w=new T.Mesh(forme('puits',()=>new T.PlaneGeometry(2,1.6)),plat(h.bas));w.position.set(a+d[0]*.92,-.72,b+d[1]*.92);w.rotation.y=d[0]?-d[0]*PI/2:d[1]>0?PI:0;G.add(w)});
   const cd=new T.Mesh(cadreG(),lumi(ferme?'#4a3a66':n<0?'#ffb84a':h.rim,ferme?.05:.28));cd.position.set(a,0,b);G.add(cd);if(!ferme){const q=halo(n<0?'#ffd890':h.rim,4.4,.42);q.position.set(a,.1,b);G.add(q);A.push(t=>q.material&&q.scale.setScalar(3.4+Math.sin(t*2.2+x)*.4));L.push({x:a,y:.9,z:b,c:n<0?'#ffd890':h.rim,k:4})}else{for(let i=-2;i<3;i++){const br=new T.Mesh(forme('barre',()=>new T.CylinderGeometry(.07,.07,1.9,7).rotateX(PI/2)),fer());br.position.set(a+i*.36,.12,b);br.castShadow=true;G.add(br)}}
   if(n>=0){const e=etiq(String(n+1),fait?'#ffd23d':ferme?'#8a78b0':h.rim,1.25);e.position.set(a,1.45,b-.6);G.add(e);if(fait){const co=new T.Mesh(couronne(),orM());co.position.set(a,.5,b);co.scale.setScalar(.62);G.add(co);A.push(t=>{co.rotation.y=t;co.position.y=.55+Math.sin(t*2+x)*.08})}}}
  else if(c==='f'){const f=new Forme();f.cy(0,.3,0,1,.6,'#c8bfe0',.92,18);f.cy(0,.62,0,1.04,.14,'#efe6ff',1.04,18);f.cy(0,.75,0,.16,1.2,'#c8bfe0',.13,10);f.cy(0,1.35,0,.45,.16,'#efe6ff',.52,14);const m=f.mesh();m.position.set(a,0,b);G.add(m);const e=new T.Mesh(new T.CircleGeometry(.88,20),liquide(6));e.rotation.x=-PI/2;e.position.set(a,.7,b);G.add(e);const n=26,go=new T.InstancedMesh(new T.SphereGeometry(.05,5,4),new T.MeshBasicMaterial({color:'#dff4ff'}),n),mx=new T.Matrix4();go.frustumCulled=false;G.add(go);A.push(t=>{for(let i=0;i<n;i++){const k=(t*.8+i/n)%1,w=i*2.4,d=k*.75;mx.makeTranslation(a+Math.cos(w)*d,1.45+k*1.1-k*k*1.9,b+Math.sin(w)*d);go.setMatrixAt(i,mx)}go.instanceMatrix.needsUpdate=true});L.push({x:a,y:1.6,z:b,c:'#8ac8ff',k:9})}
 }
 /* liquides et gouffres : une seule nappe, visible là où le sol manque */
 let nl=0,lx=0,lz=0,eau=0;for(let y=1;y<8;y++)for(let x=1;x<10;x++){const c=gc(x,y);if(c==='~'||c==='w'||c==='='){const n=c==='~'?H.liq:6,[a,b]=P(x,y);pose('liq'+n,forme('nap',()=>new T.PlaneGeometry(2.02,2.02).rotateX(-PI/2)),liquide(n),M(a,n===3||n===6?-.32:-1.25,b),0);if(c==='~'){nl++;lx+=a;lz+=b}else eau++}}
 if(nl&&H.liq===3){L.push({x:lx/nl-3,y:.8,z:lz/nl-2,c:'#ff5a1e',k:16});L.push({x:lx/nl+3,y:.8,z:lz/nl+2,c:'#ff5a1e',k:16})}
 /* murs : hauts au fond et sur les côtés, bas devant pour tout voir */
 const D=R.d.doors||{},dc={u:[0,-7.32,0],d:[0,7.32,PI],l:[-9.32,0,PI/2],r:[9.32,0,-PI/2]};const HM=.72;
 const mur=(x,z,ry,q,h=HM)=>{const n=q>.9?'wall_pillar':'wall';kk(n,M(x,0,z,.5,h,.5,0,ry),H.mur,h>.4)};
 for(let i=-5;i<6;i++){if(i||!D.u)mur(i*2,-7.32,0,i%4===0&&i?1:0);if(i||!D.d)mur(i*2,7.32,PI,0,.11)}for(let i=-3;i<4;i++){if(i||!D.l)mur(-9.32,i*2,PI/2,0);if(i||!D.r)mur(9.32,i*2,-PI/2,0)}
 [[-9.4,-7.4],[9.4,-7.4]].forEach(q=>kk('pillar',M(q[0],0,q[1],.78,.8,.78),H.mur));[[-9.4,7.35],[9.4,7.35]].forEach(q=>kk('pillar',M(q[0],0,q[1],.7,.3,.7),H.mur));
 /* masse de roche derrière les murs */
 const ro=(x,y,z,a,b,c)=>pose('roche',forme('u1',()=>new T.BoxGeometry(1,1,1)),plat(H.haut),M(x,y,z,a,b,c),0);const hh=2.86;
 if(D.u){ro(-7.1,hh/2,-9.1,12.2,hh,3.1);ro(7.1,hh/2,-9.1,12.2,hh,3.1);ro(0,2.5,-9.1,2.2,.8,3.1)}else ro(0,hh/2,-9.1,26.4,hh,3.1);
 [['l',-11.2],['r',11.2]].forEach(([q,x])=>{if(D[q]){ro(x,hh/2,-4.3,3.3,hh,6.6);ro(x,hh/2,5.0,3.3,hh,8);ro(x,2.5,0,3.3,.8,2.2)}else ro(x,hh/2,1,3.3,hh,17)});ro(-6.6,-.9,9.5,11,1.9,4);ro(6.6,-.9,9.5,11,1.9,4);ro(0,D.d?-1.1:-.9,9.5,2.3,D.d?1.9:1.9,4);
 /* rochers sur la masse sombre, pour le relief */
 for(let i=0;i<46;i++){const h0=i<26,x=h0?-11.5+i*.92+r()*.5:-12+(i-26)*1.25,zz=h0?-8.2-r()*2.1:8.8+r()*1.9;if(Math.abs(x)<1.9)continue;const t=.35+r()*.75;pose('cr',roc(),plat(H.bas),M(x,h0?hh-.25:-.2,zz,t,t*(.7+r()*.8),t,0,r()*6),0)}
 if(R.d.boss!==undefined){const e=new T.Mesh(forme('emb',()=>{const f=new Forme();f.add(new T.RingGeometry(4.7,5,48).rotateX(-PI/2),M(),'#fff');f.add(new T.RingGeometry(3.1,3.25,40).rotateX(-PI/2),M(),'#fff');for(let i=0;i<8;i++){const a=i*PI/4;f.add(new T.ConeGeometry(.3,1.2,3).rotateX(-PI/2).scale(1,.01,1),M(Math.sin(a)*3.98,0,Math.cos(a)*3.98,1,1,1,0,a),'#fff')}return f.geo()}),new T.MeshBasicMaterial({color:H.rim,transparent:true,opacity:.3,depthWrite:false}));e.position.y=.12;G.add(e);A.push(t=>e.material.opacity=.26+.1*Math.sin(t*1.6))}
 /* portes */
 for(const q in dc){const p=D[q];if(!p)continue;const[x,z,ry]=dc[q],bas=q==='d',h=bas?.2:HM,ouv=o.ouverte(q),g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;G.add(g);const me=(n,c=H.mur)=>{const m=new T.Mesh(K[n],mat(c));m.scale.set(.5,h,.5);m.castShadow=m.receiveShadow=true;g.add(m);return m};
  if(p.ty==='C'&&!ouv){me('wall_cracked');continue}
  if(!bas)me('wall_doorway',p.ty==='B'?'#e07a8a':H.mur).scale.set(.62,h,.5);else{[-1,1].forEach(s=>{const c=new T.Mesh(K.column,mat(H.mur));c.scale.set(1,.62,1);c.position.set(s*1.12,0,0);c.castShadow=true;g.add(c)})}
  /* le seuil continue dans l'ombre */for(const e of[.9,2.6]){const s=new T.Mesh(K.floor_tile_large,mat(e>1?H.bas:H.sol));s.scale.set(.5,.5,.45);s.position.set(0,-.01,-e);s.receiveShadow=true;g.add(s)}
  if(!bas){const n=new T.Mesh(new T.PlaneGeometry(2.3,2.6),new T.MeshBasicMaterial({color:'#04020a'}));n.position.set(0,1.2,-2.7);g.add(n)}
  if(!ouv){const c=p.ty==='B'?'#ff5a70':'#ffffff',po=new T.Mesh(K.wall_doorway_door,mat(c));po.castShadow=true;if(bas){po.scale.set(.95,.36,.7);po.position.set(-.78,0,0)}else{po.scale.set(.62,h,.6);po.position.set(-.51,0,0)}g.add(po);const e=halo(p.ty==='B'?'#ff3050':'#ffd23d',2,.5);e.position.set(0,bas?.7:1,.5);g.add(e);if(p.ty==='B'){const s=new T.Mesh(crane(),peint);s.position.set(0,bas?1:1.95,.45);s.scale.setScalar(.42);g.add(s)}}
  const gr=new T.Group();for(let i=-3;i<4;i++){const b=new T.Mesh(forme('gri',()=>{const f=new Forme();f.cy(0,.85,0,.065,1.7,'#c8d2e8',.065,6);f.add(new T.ConeGeometry(.1,.26,6),M(0,1.8,0),'#eef4ff');return f.geo()}),peint);b.position.x=i*.29;b.scale.y=bas?.55:1;b.castShadow=true;gr.add(b)}gr.visible=!!(R.ferme&&ouv);gr.position.z=.25;g.add(gr);V.portes[q]=gr}
 /* décor des murs */
 const tor=(x,z,ry)=>{kk('torch_mounted',M(x,1.35,z,.95,.95,.95,0,ry),'#ffffff');const f=flamme(.85,...H.feu);f.position.set(x+Math.sin(ry)*.38,1.95,z+Math.cos(ry)*.38);G.add(f);A.push(f.userData.anim)};tor(-4,-7.08,0);tor(4,-7.08,0);L.unshift({x:-4,y:2.3,z:-5.9,c:H.lu,k:19,f:1},{x:4,y:2.3,z:-5.9,c:H.lu,k:19,f:1});tor(-9.08,-3,PI/2);tor(9.08,3.2,-PI/2);
 if(th!==4&&th!==2){const n=['banner_blue','banner_patternA_red','banner_blue','banner_red','','banner_blue','banner_shield_red'][th];if(n)[-6.4,6.4].forEach(x=>kk(n,M(x,-.05,-7.32,.62,.68,.62),'#ffffff'))}
 if(o.hub)[-1.9,1.9].forEach(x=>kk('sword_shield_gold',M(x,1.75,-7.05,.7),'#ffffff'));
 if(th===4)for(let i=0;i<26;i++){const x=(r()-.5)*18,f=1.2+r()*1.6;pose('lia',forme('lia',()=>{const q=new Forme();for(let j=0;j<7;j++)q.sp(Math.sin(j*1.7)*.12,-j*.2,.06,.13,.1,.08,j%2?'#5fb04a':'#3f8a3c',6);return q.geo()}),peint,M(x,2.7,-7.02,f*.8,f*.75,1),0)}
 if(th===5)for(let i=0;i<9;i++){if(vide(gc(i+1,1)))continue;const s=i%2?1:-1;pose('nei',forme('nei',()=>new T.SphereGeometry(1,12,6,0,PI*2,0,PI/2)),neige(),M(-8.6+i*2.15,-.02,-7+r()*.3,1+r()*.6,.35+r()*.3,.6),0)}
 if(th===1)for(const q of[[-8.5,-6.4],[8.4,-6.3],[-8.5,6],[8.5,6.2]]){const s=new T.Mesh(cristal('#ffb02e'),lumi('#ff9a1e',.55));s.position.set(q[0],-.1,q[1]);s.scale.setScalar(.95);G.add(s);const h=halo('#ff9a1e',3.4,.4);h.position.set(q[0],.7,q[1]);G.add(h)}
 for(const k in I){const q=I[k],m=new T.InstancedMesh(q.geo,q.m,q.l.length);q.l.forEach((x,i)=>m.setMatrixAt(i,x));m.castShadow=!!q.om;m.receiveShadow=true;m.frustumCulled=false;G.add(m)}
 /* pics qui sortent du sol */
 const pi=[];for(let y=1;y<8;y++)for(let x=1;x<10;x++)if(gc(x,y)==='^')pi.push(P(x,y));if(pi.length){const m=new T.InstancedMesh(K.spikes,mat('#dfe8ff'),pi.length);m.castShadow=true;m.frustumCulled=false;G.add(m);let y=-1;const mx=new T.Matrix4();V.pics=(on,dt)=>{y+=((on?0:-1.05)-y)*Math.min(1,dt*18);pi.forEach((q,i)=>m.setMatrixAt(i,M(q[0],y,q[1],.8,.55,.8)));m.instanceMatrix.needsUpdate=true}}
 V.libere=()=>jette(G);return V}
let _g,_f,_n,_o;const glace=()=>_g||(_g=doux(new T.MeshLambertMaterial({color:'#c8f0ff',emissive:'#2a6a9a',emissiveIntensity:.5,transparent:true,opacity:.9}),1.6)),fer=()=>_f||(_f=doux(new T.MeshLambertMaterial({color:'#7a7496'}),1)),neige=()=>_n||(_n=doux(new T.MeshLambertMaterial({color:'#ffffff'}),.8));export const orM=()=>_o||(_o=doux(new T.MeshLambertMaterial({color:'#ffc62e',emissive:'#a85a00',emissiveIntensity:.5}),1.4));
const lm={};export const lumi=(c,k=.8)=>lm[c+k]||(lm[c+k]=doux(new T.MeshLambertMaterial({vertexColors:true,emissive:c,emissiveIntensity:k}),.8));
export const couronne=()=>forme('cou',()=>{const f=new Forme();f.cy(0,0,0,.62,.36,'#ffffff',.66,18);for(let i=0;i<6;i++){const a=i*PI/3;f.add(new T.ConeGeometry(.17,.5,5),M(Math.cos(a)*.56,.36,Math.sin(a)*.56),'#ffffff');f.sp(Math.cos(a)*.56,.66,Math.sin(a)*.56,.08,.08,.08,'#ff5a70',7)}return f.geo()});
export const crane=()=>forme('cra',()=>{const f=new Forme();f.sp(0,.2,0,.62,.56,.5,'#fff6e4',14);f.bo(0,-.32,.1,.66,.34,.5,'#fff6e4');[-1,1].forEach(s=>f.sp(s*.24,.14,.4,.17,.19,.14,'#1a0c22',10));f.sp(0,-.08,.46,.07,.1,.08,'#1a0c22',7);for(let i=-1;i<2;i++)f.bo(i*.18,-.42,.35,.03,.18,.05,'#1a0c22');return f.geo()});
export {K as KK,mat};
