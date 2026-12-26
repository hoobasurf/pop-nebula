/* Le monde : îles, ruines, pont, temple, plantes, monstres */
import * as T from 'three';import {C,H,L,cl,U,doux,mat,matLisse,Geo,M,ile,lisse} from './outils.js';import {cascades} from './ciel.js';
export const LG=2.5,LA=2.2;/* une dalle : longueur, largeur */
const P1=C('#e4d9c6'),P2=C('#c3b5a8'),P3=C('#9a8c94'),MO=C('#6fbf6a'),MO2=C('#3f9a68'),CY=C('#4ff5e0'),RO=C('#ff7ad0'),OR=C('#ffd257');
/* Les îles de la vue de côté : x0,x1,hauteur,arrière,avant,épaisseur */
const IL=[[-12,14,0,-5,3.2,9],[17.5,25,1.2,-4,3,6],[27.5,30.5,2.8,-2,2,4],[33,36,4.3,-2,2,4],[38.5,54,5,-9,3.2,9],[61,72,2,-4.6,3,7],[80,98,4,-5,5,9]];
export const TZ=c=>(c-6)*2;/* temple : colonne 6 = milieu */
const PLAN=[
"######I######",
"  #.......#S#",
"  #.##.####.#",
"  #.#...#o#.#",
"  #.#.#.#.#.#",
"  #o.....g#.#",
"  ###.#.###g#",
"  #g..#...#.#",
"  #.#.#.#.#.#",
"  #.#g.g#.F.#",
"  #.##.##.#.#",
"  #g.....o#g#",
"######E######"];
/* Les ponts changent chaque jour (les mêmes pour tout le monde) : on enchaîne des morceaux qu'on sait franchissables */
const MOR=["=g= =g= ggg","g== g== =g=","==g ==g =g=","R== R=g ==g","==R g=R g==","=R= gR= g==","R=R =g= =g=","=.= =.= g=g",".== .=g .=g","==. g=. g=.","..= ..g ==g ===","=.. g.. g== ===","... ===","... ... === ggg","g=P ==P ===","P== P=g ===","=P= gPg gPg","P=P PgP PgP","=J= === g=g","J== =g= =g=","==J =g= =g=","J=J =g= ===","LLL === =g= =g=","LLL === === === LLL === ==="],MOC=["ggg ccc ===","cJc === ===","=cc gcc g=. ==="];
const q0=new URLSearchParams(location.search).get('jour'),dj=new Date();export const JOUR=q0||dj.getFullYear()+'-'+String(dj.getMonth()+1).padStart(2,'0')+'-'+String(dj.getDate()).padStart(2,'0');
let gr=0;for(const c of JOUR)gr=(gr*31+c.charCodeAt(0))>>>0;const al=()=>{gr=(gr+0x6D2B79F5)>>>0;let t=gr;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
function tirer(n,M){const r=['===','===','===','===','=g='];let av=[];while(r.length<n-7){let k=Math.floor(al()*M.length);if(av.includes(k))continue;av=[...av,k].slice(-6);const m=M[k].split(' ');if(r.length+m.length>n-6)break;r.push(...m,'===');if(al()<.45)r.push('===')}while(r.length<n)r.push('===');return r.slice(0,n)}
const PONT=tirer(68,[...MOR,...MOC]),FUITE=tirer(66,MOR);
export const X2=98,TX=X2+PONT.length*LG+6,X4=TX+34,XF=X4+FUITE.length*LG+6;
export function faireMonde(S,mod){
 const W={sol:[],dal:[],obs:[],gem:[],mon:[],cri:[],hal:[],R2:PONT.length,R4:FUITE.length};
 const sol=(x0,x1,y0,y1,z0,z1,o)=>{const s={x0,x1,y0,y1,z0,z1,...o};W.sol.push(s);return s};
 const terre=new Geo(),pierre=new Geo(),lum=new Geo(),cas=[],arb=[[],[],[],[],[],[],[],[],[]],herbe=[];
 const pousse=(x0,x1,z0,z1,y,d)=>{const n=(x1-x0)*(z1-z0)*d;for(let i=0;i<n;i++){const r=Math.random();herbe.push(L(x0,x1,Math.random()),y,L(z0,z1,Math.random()),.5+Math.random()*.7,r)}};
 const arbre=(k,x,y,z,s,r)=>arb[k].push([x,y,z,s,r===undefined?H(x,z)*6:r]);
 const bloc=(x,y,z,a,b,c,k,ry=0,rz=0)=>pierre.add(new T.BoxGeometry(1,1,1),M(x,y,z,a,b,c,0,ry,rz),(u,v,w)=>k.clone().multiplyScalar(v>0?1.08:.82));
 /* plantes qui brillent */
 const champi=(x,y,z,s,k)=>{pierre.add(new T.CylinderGeometry(.08,.13,.8,6),M(x,y+.4*s,z,s),P1);lum.add(new T.SphereGeometry(.42,10,5,0,6.3,0,1.6),M(x,y+.72*s,z,s,s*.8,s),(a,b)=>k.clone().multiplyScalar(.45+b*1.6));W.hal.push([x,y+.9*s,z,1.5*s,k])};
 const spire=(x,y,z,s,k)=>{for(let i=0;i<9;i++){const a=i*.75,r=.34*(1-i/10);lum.add(new T.IcosahedronGeometry(.15*(1-i/13),0),M(x+Math.cos(a)*r*s,y+(.2+i*.2)*s,z+Math.sin(a)*r*s,s),k.clone().multiplyScalar(.45+i*.08))}terre.add(new T.CylinderGeometry(.04,.09,1.9,5),M(x,y+.95*s,z,s),MO2);W.hal.push([x,y+1.4*s,z,1.7*s,k])};
 const lianes=(x0,x1,z,y,n)=>{for(let i=0;i<n;i++){const x=L(x0,x1,H(i,x0)),h=1+H(i,x0,2)*3.2;terre.add(new T.CylinderGeometry(.03,.02,h,4),M(x,y-.5-h/2,z+.35),GBL);lum.add(new T.IcosahedronGeometry(.11,0),M(x,y-.5-h,z+.35),i%3?CY:RO);if(i%2===0)W.hal.push([x,y-.5-h,z+.35,.7,i%3?CY:RO])}},GBL=C('#2f7f55');
 /* 1. vue de côté */
 IL.forEach(([x0,x1,y,z0,z1,d],i)=>{ile(terre,x0,x1,z0,z1,y,d,i+1);sol(x0,x1,y-d*.45,y,z0,z1);pousse(x0+.3,x1-.3,z0+.4,z1-.3,y,i===4?6:9);lianes(x0+.6,x1-.6,z1,y,Math.round((x1-x0)/1.7))});
 [[1,-9.5,0,-3.6,1.5],[0,-4,0,-3.9,1.25],[3,4.2,0,-4,1.3],[2,12.6,0,-3.4,1.3],[4,1,0,-4.3,1.1],[0,19,1.2,-3.1,1.2],[3,24,1.2,-3,1],[2,40,5,-4.5,1.3],[1,53,5,-6.4,1.05],[0,39.6,5,-7.6,1.2],[1,62.4,2,-3.6,1.3],[3,70.6,2,-3.5,1.2],[2,66,2,-4,1],[0,81.6,4,-4,1.3],[1,86,4,-4.4,1.35],[3,95.6,4,-4,1.2]].forEach(a=>arbre(...a));
 [[5,-6.4,0,-2.6,1.3],[6,7,0,-3,1.2],[5,22,1.2,-2.7,1],[6,54,5,-3,1],[5,64.6,2,-3,1.1],[6,84,4,-3.2,1.2],[7,10,0,-3.6,1],[8,69,2,-3.4,1],[7,90,4,-3.7,1.2],[5,-7.6,0,2.2,.9],[6,-10.6,0,1.9,.8]].forEach(a=>arbre(...a));
 [[-2,0,-2,.9,CY],[6,0,2.3,.55,RO],[14-1,0,2,.6,CY],[21,1.2,-2.4,.8,RO],[34.8,4.3,-1.2,.7,CY],[42,5,2.3,.6,RO],[53,5,1.9,.7,CY],[63.6,2,2.1,.55,CY],[71,2,-2.4,.9,RO],[88,4,2.9,.7,CY],[96,4,3,.8,RO],[-11,0,.5,1,RO]].forEach(a=>champi(...a));
 [[2.4,0,-3,1.2,RO],[23.4,1.2,-2.6,1.1,CY],[29.8,2.8,-1.3,.8,RO],[52,5,-4,1.4,CY],[65.4,2,-3.2,1.1,RO],[82.8,4,3.4,1,CY],[93,4,-3.6,1.4,RO]].forEach(a=>spire(...a));
 cas.push([10.8,-.15,3.75,2.2,17,0],[43,4.85,3.75,2.4,19,0],[63,1.85,3.55,1.7,15,0],[84,3.85,5.5,2.4,17,0]);
 /* le mur en ruine qui cache un secret (visible seulement d'en haut) */
 for(let i=0;i<8;i++)for(let j=0;j<5;j++){if(j>=[4,5,5,4,5,5,4,3][i])continue;const o=(j%2)*.45;bloc(42.6+i*1.02+o,5.45+j*.92,-3.1+H(i,j)*.12,1,.9,.95,[P1,P2,P3][Math.floor(H(i,j,3)*2.6)])}
 for(let i=0;i<9;i++)terre.add(new T.BoxGeometry(1,1,1),M(42.8+i*.95,5+[4,4.5,4.9,4.8,4.1,4.9,4.9,4,3.1][i]*.92,-3.1,1.05,.22,1.1),MO);
 for(const[x,h]of[[41.4,3.4],[51,5.4]]){for(let j=0;j<h;j++)pierre.add(new T.CylinderGeometry(.55,.6,.95,9),M(x,5.45+j*.95,-3.1,1,1,1,0,j*.4),j%2?P1:P2);bloc(x,5+Math.ceil(h)*.95+.2,-3.1,1.5,.4,1.5,P1)}
 for(let i=0;i<5;i++)lum.add(new T.TorusGeometry(.2,.045,4,10,4.6),M(44+i*1.6,7.2+H(i)*.8,-2.55),CY);
 W.cri.push({x:46.5,y:6.1,z:-6.3,n:0,vu:1});for(let i=0;i<6;i++)W.gem.push([42.8+i*1.5,5.9,-5+(i%2)*-2.4]);arbre(8,49.5,5,-7.6,1.2);
 /* bouton secret n° 1 + marches de lumière */
 W.bou={x:-9.2,y:0,z:0,on:0};W.mar=[[17.6,3.3],[21,5.3],[24.4,7.3],[28,9.1]].map(([x,y])=>sol(x-1.1,x+1.1,y-.3,y,-1.2,1.2,{off:1}));W.cri.push({x:28,y:10.2,z:0,n:1,off:1});
 W.mv=sol(74.2,77.6,2,3,-1.7,1.7);
 [[4,1.1],[5.4,1.1],[6.8,1.1],[14.6,2.6],[15.8,3.3],[17,3.2],[29,4],[34.5,5.5],[31.8,6],[40.6,6.1],[55.3,7.6],[57,7.2],[58.7,6.4],[60.2,5.2],[62.6,3.1],[68,3.1],[69.4,3.1],[75.9,7.4],[75.9,8.6],[81.6,5.1],[83,5.1]].forEach(([x,y])=>W.gem.push([x,y,0]));
 W.oeil={x:39.8,y:6.2,z:0,on:0};
 const mo=(x,y,z,o)=>W.mon.push({x,y,z,x0:x,y0:y,z0:z,t:H(x,z)*9,vie:1,...o});
 mo(9,0,0,{a:7.6,b:12.6,v:1.8,s:1});mo(21,1.2,0,{a:19,b:24,v:1.6,s:1});mo(48,5,0,{a:44.6,b:52,v:2.2,s:1});mo(65,2,0,{a:63,b:66.4,v:1.7,s:1});mo(69,2,0,{a:67.4,b:71.2,v:-1.9,s:1});
 /* 2. et 4. ponts de dalles */
 const pont=(R,X,s)=>R.forEach((r,i)=>{for(let j=0;j<3;j++){const c=r[j],x=X+(i+.5)*LG,z=(j-1)*LA,y=4;if(c==='.')continue;W.dal.push({x,y,z,s,i,j,c:c==='c'?1:0,e:0,t:0,d:0});if(c==='g')W.gem.push([x,5.1,z]);if(c==='R')W.obs.push({x,y,z,s,k:'R',h:1.05,w:1.1});if(c==='P')W.obs.push({x,y,z,s,k:'P',h:3.4,w:1.1});if(c==='J')mo(x,4.7,z,{j:1,s});if(c==='L'&&j===1)W.obs.push({x,y,z,s,k:'L',h:.95,w:3.6})}});
 pont(PONT,X2,2);pont(FUITE,X4,4);W.fin2=X2+PONT.length*LG;W.fin4=X4+FUITE.length*LG;
 /* 3. le temple */
 const x3a=W.fin2-.4,x3b=X4+.2;ile(terre,x3a,x3b,-13.5,13.5,4,13,33,{h1:C('#58c98a'),h2:C('#2f9a86'),h3:C('#9fe07a')});sol(x3a,x3b,2.6,4,-13.5,13.5);
 pousse(x3a+.4,TX-1.4,-12.5,12.5,4,3.2);pousse(TX+25.6,x3b-.6,-12.5,12.5,4,3.2);pousse(TX,TX+24,-13,-10.4,4,3);
 W.pla=[];PLAN.forEach((r,i)=>{for(let c=0;c<13;c++){const q=r[c],x=TX+i*2,z=TZ(c);if(q===' ')continue;
  if(q==='#'||q==='F'){const f=q==='F',h=2.5+(H(i,c)>.82?.35:0);if(!f)sol(x-1,x+1,4,6.6,z-1,z+1);const k=f?C('#8fb0a8'):[P1,P2][Math.floor(H(i,c,2)*2)];bloc(x,4+h*.25,z,1.98,h*.5,1.98,k.clone().multiplyScalar(.86));bloc(x,4+h*.74,z,1.9,h*.48,1.9,k);if(f){lum.add(new T.TorusGeometry(.42,.07,4,14,4.9),M(x,4+h+.06,z,1,1,1,-1.57),CY);W.hal.push([x,6.9,z,1.4,CY])}else terre.add(new T.BoxGeometry(1,1,1),M(x,4+h+.05,z,1.86,.16,1.86),(u,v,w)=>H(i,c,7)>.45?MO:MO2)}
  else{const k=((i+c)&1?C('#c9bcc4'):C('#b3a3b6')).multiplyScalar(.92+H(i,c)*.14);pierre.add(new T.BoxGeometry(1,1,1),M(x,4.02,z,1.9,.1,1.9),k)}
  if(q==='o')W.pla.push({x,y:4,z,on:0});if(q==='g')W.gem.push([x,5,z]);if(q==='S')W.cri.push({x,y:5,z,n:2});
  if(q==='E')W.por=sol(x-.7,x+.7,4,7,z-1,z+1)}});
 W.gem.push([TX+6,5,TZ(11)],[TX+10,5,TZ(11)],[TX+16,5,TZ(11)]);
 mo(TX+10,4,0,{az:TZ(4),bz:TZ(8),v:2.6,s:3});mo(TX+14,4,TZ(8),{az:TZ(7),bz:TZ(9),v:2,s:3});mo(TX+22,4,0,{az:TZ(4),bz:TZ(8),v:-2.4,s:3});mo(TX+2,4,TZ(4),{az:TZ(3),bz:TZ(5),v:1.8,s:3});
 for(const[x,z]of[[TX,-13],[TX,13],[TX+24,-13],[TX+24,13]]){for(let j=0;j<4;j++)bloc(x,4.6+j*1.15,z,1.7-j*.12,1.12,1.7-j*.12,j%2?P1:P2,j*.12);lum.add(new T.OctahedronGeometry(.6),M(x,9.5,z),CY);W.hal.push([x,9.5,z,3,CY])}
 [[0,TX-4,4,-10.6,1.4],[1,TX-3,4,11,1.3],[3,TX+31.4,4,-10.4,1.3],[2,TX+31,4,10.6,1.4],[1,TX+14,4,-12.2,1.2],[4,TX+21,4,-12.2,1.1],[0,TX+5,4,-12.3,1.1]].forEach(a=>arbre(...a));[[TX-2.6,4,-6,1.1,RO],[TX-3.4,4,6.4,1,CY],[TX+30.4,4,-6,1,CY],[TX+31,4,6,1.2,RO],[TX+8,4,-12,.9,CY],[TX+18,4,-11.6,1,RO]].forEach(a=>champi(...a));[[TX-3,4,-3.6,1.2,CY],[TX+30,4,3.8,1.3,CY],[TX+12,4,-11.4,1.2,RO]].forEach(a=>spire(...a));
 cas.push([x3a-.3,3.8,-9,3,18,Math.PI/2],[x3a-.3,3.8,9,3,18,Math.PI/2],[x3b+.4,3.8,-9.5,3.4,20,-Math.PI/2],[x3b+.4,3.8,9.5,3.4,20,-Math.PI/2]);
 /* 5. l'île d'arrivée et son grand arbre de lumière */
 ile(terre,XF,XF+27,-15,12,4,14,44,{h1:C('#4fc7a0'),h2:C('#2a8f8a'),h3:C('#a0f0a0')});sol(XF,XF+27,2.6,4,-15,12);pousse(XF+.5,XF+26.5,-14.5,11.5,4,3.4);
 {const X=XF+13,Z=-10;for(let i=0;i<7;i++){const a=i/7*6.28;terre.add(new T.CylinderGeometry(.35,1.1,9,6),M(X+Math.cos(a)*.9,8,Z+Math.sin(a)*.9,1,1,1,Math.sin(a)*.12,a,-Math.cos(a)*.12),C('#7a5a86').multiplyScalar(.8+H(i)*.4))}
  for(let i=0;i<20;i++){const a=i*2.4,r=1+Math.sqrt(i)*1.35;lum.add(new T.IcosahedronGeometry(1.7+H(i)*1.2,1),M(X+Math.cos(a)*r,13.4+H(i,2)*3-r*.25,Z+Math.sin(a)*r,1,.72,1,H(i),H(i,3)*6),(x,y)=>(i%3?RO:C('#b48cff')).clone().multiplyScalar(.36+cl(y*.22+.35)*.62))}
  for(let i=0;i<34;i++){const a=i*2.1,r=1.5+H(i,5)*5,h=1.5+H(i,6)*4,y=12.4-r*.2;lum.add(new T.CylinderGeometry(.03,.05,h,4),M(X+Math.cos(a)*r,y-h/2,Z+Math.sin(a)*r),(i%2?RO:CY).clone().multiplyScalar(.8));if(i%2)W.hal.push([X+Math.cos(a)*r,y-h,Z+Math.sin(a)*r,1,i%2?RO:CY])}W.hal.push([X,14,Z,20,C('#a050c0')])}
 [[XF+4,4,5,1,CY],[XF+9,4,7.6,1.4,RO],[XF+17,4,6,1.2,CY],[XF+20,4,-3,1,RO],[XF+6,4,-6,1.1,RO]].forEach(a=>champi(...a));[[XF+7,4,9,1.5,CY],[XF+21,4,8,1.4,RO],[XF+3,4,-9,1.4,CY]].forEach(a=>spire(...a));
 cas.push([XF+8,3.8,12.6,3.4,20,0]);
 /* îles lointaines */
 for(let i=0;i<30;i++){const x=-30+i*18+H(i,1)*12,avant=x>108&&i%2;let z=(avant?1:-1)*(24+H(i,2)*58);if(x>TX-14&&x<X4+4&&Math.abs(z)<34)z=Math.sign(z)*40;const w=4+H(i,3)*8,y=-14+H(i,4)*30+(Math.abs(z)-24)*.12;ile(terre,x-w,x+w,z-w*.6,z+w*.6,y,w*(1.1+H(i,5)*.8),60+i);const n=2+Math.floor(H(i,6)*4);for(let j=0;j<n;j++)arbre(j%5,x+(H(i,j,1)-.5)*w*1.4,y,z+(H(i,j,2)-.5)*w*.7,1.4+H(i,j)*1);if(H(i,7)>.35)cas.push([x+(H(i,8)-.5)*w,y-.2,z+w*.6+.6,1.6+w*.18,16+H(i,9)*14,0]);if(H(i,11)>.55){const s=w*.5;for(let k=0;k<13;k++){const a=k/12*Math.PI;bloc(x+Math.cos(a)*s,y+Math.sin(a)*s*1.25,z,s*.3,s*.36,s*.32,P3,0,a)}}}
 /* portails : un anneau de pierre à chaque changement de vue */
 W.ann=[];for(const x of[91.5,W.fin2+2.4,X4-3.4]){const g=new Geo(),l=new Geo();for(let i=0;i<18;i++){const a=i/18*6.283,R=4.5;if(i>11&&i<16)continue;g.add(new T.BoxGeometry(1.3,1.35,1.5),M(x,4+3.5+Math.sin(a)*R,Math.cos(a)*R,1,1,1,-a),(u,v)=>(i%2?P1:P2).clone().multiplyScalar(v<0?.85:1.05));if(i%2)l.add(new T.TorusGeometry(.24,.06,4,8,4.4),M(x-.7,7.5+Math.sin(a)*R,Math.cos(a)*R,1,1,1,0,-1.57),CY)}const gr=new T.Group();S.add(gr);gr.add(g.mesh());const lm=l.mesh(new T.MeshBasicMaterial({vertexColors:true}),0,0);gr.add(lm);
  const d=new T.Mesh(new T.CircleGeometry(3.95,40).rotateY(-Math.PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{t:U.t,k:{value:1},nz:{value:S.userData.nz}},vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float t,k;uniform sampler2D nz;void main(){float r=length(v)*2.,a=atan(v.y,v.x);float n=texture2D(nz,vec2(a*.318+t*.05,r*.35-t*.12)).r;float q=(smoothstep(.45,.75,n)*.5+smoothstep(.75,1.,r)*.8)*k;gl_FragColor=vec4(vec3(.2,.95,.85)*q,q*.6);}'}));d.position.set(x,7.5,0);d.renderOrder=3;gr.add(d);W.ann.push({x,d,gr});if(x<100)W.hal.push([x,7.5,0,9,C('#1f8f88')])}
 const mm=mat();S.add(terre.mesh(mm),pierre.mesh(mm));W.lum=lum.mesh(new T.MeshBasicMaterial({vertexColors:true}),0,0);S.add(W.lum);cascades(S,cas);
 /* arbres et rochers répétés */
 const te=['#fff3c0','#a8f5ff','#e8ffb0','#9ff0e8','#ffb0d8','#ffffff','#d0fff0','#ffffff','#ffffff'];
 ['Tree_1_A','Tree_1_C','Tree_2_B','Tree_3_A','Tree_4_A','Bush_1_A','Bush_3_A','Rock_3_A','Rock_1_H'].forEach((n,i)=>{const A=arb[i];if(!A.length)return;mod[n].scene.traverse(o=>{if(!o.isMesh)return;const m=new T.InstancedMesh(o.geometry,doux(new T.MeshLambertMaterial({map:o.material.map,color:C(te[i]).multiplyScalar(i<7?1.5:1.1)})),A.length);A.forEach(([x,y,z,s,r],q)=>m.setMatrixAt(q,M(x,y-.06,z,s*.95,s*.95,s*.95,0,r).multiply(o.matrixWorld)));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m)})});
 /* herbe qui bouge avec le vent */
 {const n=herbe.length/5,g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.07,0,0,.07,0,0,.045,.32,.03,-.07,0,0,.045,.32,.03,-.045,.32,.03,-.045,.32,.03,.045,.32,.03,0,.62,.13],3));const o=new Float32Array(n*3),k=new Float32Array(n*2);for(let i=0;i<n;i++){o.set(herbe.slice(i*5,i*5+3),i*3);k.set([herbe[i*5+3],herbe[i*5+4]],i*2)}g.setAttribute('o',new T.InstancedBufferAttribute(o,3));g.setAttribute('k',new T.InstancedBufferAttribute(k,2));g.instanceCount=n;
  W.her=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:U.t,so:{value:C('#fff')},f:{value:C('#fff')},h:{value:new T.Vector3()},g:U.glow},vertexShader:`attribute vec3 o;attribute vec2 k;varying float y,d,r;uniform float t;uniform vec3 h;void main(){float a=k.y*6.28;vec3 p=position*vec3(1.15,k.x,1.);p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;y=position.y/.62;r=fract(k.y*7.);float w=sin(t*1.7+o.x*.5+o.z*.35)*.5+sin(t*3.1+o.x*1.3)*.2;p.x+=w*y*y*.24;vec3 q=o+p;vec2 e=q.xz-h.xz;float z=smoothstep(1.,.2,length(e))*step(abs(o.y-h.y),.9);q.xz+=normalize(e+.001)*z*y*.5;q.y-=z*y*.24;vec4 c=viewMatrix*vec4(q,1.);d=-c.z;gl_Position=projectionMatrix*c;}`,
  fragmentShader:`varying float y,d,r;uniform vec3 so,f;uniform float g;void main(){vec3 c=mix(vec3(.03,.27,.12),mix(vec3(.3,.72,.17),vec3(.62,.9,.25),r),y);c*=so;c+=vec3(.05,.7,.6)*g*g*pow(y,3.)*step(.72,r)*.8;c=mix(c,f,smoothstep(45.,170.,d)*.6);gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`}));W.her.frustumCulled=false;S.add(W.her)}
 /* halos de lumière */
 {const n=W.hal.length,g=new T.BufferGeometry(),p=[],k=[];for(const[x,y,z,s,c]of W.hal){p.push(x,y,z);k.push(c.r,c.g,c.b,s)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('k',new T.Float32BufferAttribute(k,4));W.halo=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{h:{value:800},g:U.glow},vertexShader:'attribute vec4 k;varying vec3 c;uniform float h,g;void main(){vec4 q=modelViewMatrix*vec4(position,1.);c=k.rgb*(.12+g*.5);gl_PointSize=min(k.a*h*1.5/-q.z,900.);gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec3 c;void main(){float a=pow(max(1.-length(gl_PointCoord-.5)*2.,0.),2.2);gl_FragColor=vec4(c*a,a);\n#include <colorspace_fragment>\n}'}));W.halo.frustumCulled=false;W.halo.renderOrder=4;S.add(W.halo)}
 /* dalles du pont */
 {const g=new Geo();g.add(new T.BoxGeometry(LG-.1,.5,LA-.1),M(0,-.25,0),(x,y)=>y>0?P1:P2);g.add(new T.CylinderGeometry(.62,.12,.9,7),M(0,-.9,0,1.5,1,1.3),P3);for(let i=0;i<4;i++)g.add(new T.BoxGeometry(1,1,1),M(i<2?0:(i===2?-1.12:1.12),.02,i<2?(i?-.98:.98):0,i<2?LG-.3:.22,.08,i<2?.2:LA-.3),i%2?MO:MO2);g.add(new T.TorusGeometry(.42,.05,3,12).rotateX(1.57),M(0,.01,0),C('#7fd8cc'));W.im=new T.InstancedMesh(g.geo(),mm,W.dal.length);W.im.castShadow=W.im.receiveShadow=true;W.im.frustumCulled=false;S.add(W.im);const c=new T.Color();W.dal.forEach((d,i)=>{c.setScalar(.86+H(i)*.22);if(d.c)c.setRGB(1.05,.62,.5);W.im.setColorAt(i,c)});W.dal.forEach((d,i)=>{d.n=i;W.im.setMatrixAt(i,M(d.x,d.y,d.z))});
  W.gri={2:PONT.map(()=>[]),4:FUITE.map(()=>[])};W.dal.forEach(d=>W.gri[d.s][d.i][d.j]=d)}
 /* obstacles */
 {const R=new Geo();for(let i=0;i<4;i++)R.add(new T.IcosahedronGeometry(.62-i*.09,0),M([0,.55,-.5,.1][i],[.5,.3,.32,.85][i],[0,.35,-.3,.1][i],1,1,1,i,i*2),(x,y)=>[P3,P2,P2,P3][i]);R.add(new T.IcosahedronGeometry(.4,0),M(.05,1.02,.08,1.3,.35,1.3),MO);const gR=R.geo();
  const P=new Geo();for(let i=0;i<4;i++)P.add(new T.BoxGeometry(1.5-i*.07,.86,1.5-i*.07),M(0,.43+i*.86,0,1,1,1,0,i*.16),(x,y)=>(i%2?P1:P2).clone().multiplyScalar(y<0?.84:1.05));P.add(new T.BoxGeometry(1.8,.3,1.8),M(0,3.55,0),MO);const gP=P.geo();
  const Q=new Geo();Q.add(new T.CylinderGeometry(.48,.52,LA*3+.3,9).rotateX(1.57),M(0,.48,0),(x,y,z)=>C('#8a5f4a').multiplyScalar(.8+H(Math.round(z*3),Math.round(y*4))*.4));for(const z of[-1,1])Q.add(new T.CylinderGeometry(.4,.4,.06,9).rotateX(1.57),M(0,.48,z*(LA*1.5+.17)),C('#e0b890'));for(let i=0;i<7;i++)Q.add(new T.IcosahedronGeometry(.3,0),M(H(i)*.4-.2,.92,-3+i,1.3,.4,1.3),i%2?MO:MO2);const gL=Q.geo();
  W.obs.forEach(o=>{o.m=new T.Mesh({R:gR,P:gP,L:gL}[o.k],mm);o.m.position.set(o.x,o.y,o.z);o.m.castShadow=o.m.receiveShadow=true;o.vie=1;if(o.k==='R')o.m.rotation.y=o.x;S.add(o.m)})
  /* flèches rouges au sol, un peu avant l'obstacle (utile dans la vue de devant) */
  const al=new Geo();for(let i=0;i<2;i++)for(const s of[-1,1])al.add(new T.BoxGeometry(.75,.03,.2),M(-i*.55,.05,s*.24,1,1,1,0,s*.7),C('#ff4a4a'));const ga=al.geo(),ma=new T.MeshBasicMaterial({vertexColors:true,transparent:true});W.alm=ma;W.obs.forEach(o=>{if(o.s!==4)return;for(const z of o.k==='L'?[-LA,0,LA]:[o.z]){const m=new T.Mesh(ga,ma);m.position.set(o.x-3.6,o.y+.03,z);S.add(m);(o.al=o.al||[]).push(m)}})}
 /* diamants, cristaux */
 {const g=new Geo();g.add(new T.OctahedronGeometry(.36),M(0,0,0,.85,1.2,.85),(x,y,z,i)=>C(['#2fe6c8','#7dfbe6','#19b8b0','#c0fff4'][Math.floor(i/3)%4]));W.gm=new T.InstancedMesh(g.geo(),doux(new T.MeshLambertMaterial({vertexColors:true,emissive:C('#1fae9c'),emissiveIntensity:.55}),1.6),W.gem.length);W.gm.frustumCulled=false;W.gm.castShadow=true;S.add(W.gm);W.gem=W.gem.map(([x,y,z])=>({x,y,z,p:0}));
  const c=new Geo();c.add(new T.OctahedronGeometry(.62),M(0,0,0,.8,1.35,.8),(x,y,z,i)=>C(['#ff8ad8','#ffc4ee','#d94fb8','#fff0fb'][Math.floor(i/3)%4]));for(let i=0;i<3;i++)c.add(new T.OctahedronGeometry(.2),M(Math.cos(i*2.1)*.85,-.3,Math.sin(i*2.1)*.85,1,1.5,1),OR);const cg=c.geo();W.cri.forEach(q=>{q.m=new T.Mesh(cg,doux(new T.MeshLambertMaterial({vertexColors:true,emissive:C('#d03fa8'),emissiveIntensity:.5}),1.6));q.m.position.set(q.x,q.y,q.z);q.m.visible=!q.off;S.add(q.m)})}
 /* bouton, dalles du temple, porte, plateforme, marches, œil */
 {const f=(k,k2)=>{const g=new Geo();g.add(new T.CylinderGeometry(.85,1,.24,8),M(0,.12,0),P2);g.add(new T.CylinderGeometry(.6,.66,.26,8),M(0,.3,0),k);g.add(new T.TorusGeometry(.33,.06,4,10).rotateX(1.57),M(0,.44,0),k2);return g.geo()};const g0=f(C('#ff8f4a'),OR),g1=f(C('#2fd8c0'),C('#d8fff8'));
  W.bou.m=new T.Mesh(g0,mm);W.bou.m.position.set(W.bou.x,W.bou.y,W.bou.z);W.bou.g1=g1;S.add(W.bou.m);W.pla.forEach(p=>{p.m=new T.Mesh(g0,mm);p.g0=g0;p.g1=g1;p.m.position.set(p.x,p.y+.06,p.z);p.m.scale.set(.92,.6,.92);S.add(p.m)});
  const d=new Geo();for(let i=0;i<3;i++)d.add(new T.BoxGeometry(1.2,.96,1.96),M(0,.5+i,0),i%2?C('#7f94b8'):C('#93a8c8'));for(let i=0;i<3;i++)d.add(new T.TorusGeometry(.24,.06,4,10).rotateY(1.57),M(-.64,.6+i*.9,0),CY);W.por.m=d.mesh(mm);W.por.m.position.set(TX+24,4,0);S.add(W.por.m);
  const p=new Geo();ile(p,-1.8,1.8,-1.7,1.7,0,2.6,91);W.mv.m=p.mesh(mm);S.add(W.mv.m);
  const l=new T.BoxGeometry(2.2,.24,2.2),lm=new T.MeshBasicMaterial({color:C('#7ffff0'),transparent:true,opacity:.75});W.mar.forEach(s=>{s.m=new T.Mesh(l,lm);s.m.position.set((s.x0+s.x1)/2,s.y1-.12,0);s.m.visible=false;S.add(s.m)});
  const e=new Geo();e.add(new T.SphereGeometry(.42,14,10),M(0,0,0),C('#fffdf0'));e.add(new T.SphereGeometry(.24,12,8),M(0,0,.25),C('#2fb8ff'));e.add(new T.SphereGeometry(.13,8,6),M(0,0,.4),C('#10204a'));e.add(new T.TorusGeometry(.66,.07,5,20),M(0,0,0),OR);W.oeil.m=e.mesh(matLisse());W.oeil.m.position.set(W.oeil.x,W.oeil.y,0);S.add(W.oeil.m)}
 /* monstres */
 {const g=new Geo(),a=C('#8a5cf0'),b=C('#4fd0c8');g.add(new T.IcosahedronGeometry(.72,3),M(0,.66,0,1.08,.9,1),(x,y,z)=>{const k=a.clone().lerp(b,cl(.5-y*.7));return H(Math.round(x*3),Math.round(y*3),Math.round(z*3))>.86?C('#e6ffb0'):k});g.add(new T.SphereGeometry(.4,10,8),M(0,.42,.42,1.1,.72,.7),C('#d8f7ee'));
  for(const s of[-1,1]){g.add(new T.SphereGeometry(.22,12,9),M(s*.27,.86,.55,1,1.15,.7),C('#ffffff'));g.add(new T.SphereGeometry(.115,8,7),M(s*.25,.84,.71,1,1.2,.6),C('#1a1038'));g.add(new T.BoxGeometry(.4,.09,.12),M(s*.28,1.13,.6,1,1,1,0,0,s*.4),C('#3a2080'));g.add(new T.ConeGeometry(.17,.55,6),M(s*.42,1.4,0,1,1,1,0,0,-s*.45),C('#ffd257'));g.add(new T.SphereGeometry(.24,8,6),M(s*.34,.12,.1,1,.6,1.4),C('#5a34b8'));g.add(new T.ConeGeometry(.05,.13,4),M(s*.13,.42,.7,1,1,1,3.14),C('#ffffff'))}
  for(let i=0;i<3;i++)g.add(new T.ConeGeometry(.2,.62,4),M((i-1)*.2,1.42+(i===1?.12:0),-.12,1,1,.45,-.3,0,(1-i)*.45),MO);const gm=lisse(g.geo()),mL=matLisse();
  const j=new Geo();j.add(new T.SphereGeometry(.85,14,7,0,6.3,0,1.6),M(0,0,0,1,.85,1),(x,y)=>RO.clone().lerp(C('#ffe0ff'),cl(y*1.2)));j.add(new T.CylinderGeometry(.85,.7,.14,14),M(0,-.04,0),C('#ffd0f4'));for(let i=0;i<7;i++){const q=i/7*6.28;for(let k=0;k<4;k++)j.add(new T.IcosahedronGeometry(.12-k*.018,0),M(Math.cos(q)*.5,-.3-k*.28,Math.sin(q)*.5),k%2?CY:RO)}for(const s of[-1,1]){j.add(new T.SphereGeometry(.17,9,7),M(-.72,.2,s*.3,.6,1.1,1),C('#fff'));j.add(new T.SphereGeometry(.09,7,6),M(-.83,.2,s*.29,.6,1.2,1),C('#1a1038'))}const gj=lisse(j.geo()),mj=doux(new T.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.92,emissive:C('#b03a90'),emissiveIntensity:.35}),1.8);
  W.mon.forEach(m=>{m.m=new T.Mesh(m.j?gj:gm,m.j?mj:mL);m.m.castShadow=true;S.add(m.m)})}
 /* le gardien de pierre qui poursuit */
 {const G=new T.Group(),g=new Geo(),l=new Geo(),K=[C('#8d80ad'),C('#a99ac2'),C('#746a96')];const roc=(x,y,z,s,sy=s,sz=s,i=0,q=g)=>q.add(new T.IcosahedronGeometry(1,1),M(x,y,z,s,sy,sz,i,i*1.7,i*.6),(a,b,c)=>b>.55&&H(Math.round(a*2),i)>.3?MO2:K[Math.floor(H(Math.round(a*3),Math.round(b*3),Math.round(c*3)+i)*3)]);
  roc(0,3.4,-.6,3.3,3,2.4,1);roc(-1.9,1.3,-.3,1.6,1.5,1.6,2);roc(1.9,1.3,-.3,1.6,1.5,1.6,3);roc(0,6.4,.2,2.35,1.75,1.9,4);roc(-2.6,5.2,-.3,1.5,1.4,1.4,5);roc(2.6,5.2,-.3,1.5,1.4,1.4,6);
  for(let i=0;i<5;i++)g.add(new T.ConeGeometry(.5,2.2,5),M((i-2)*.95,8.1-Math.abs(i-2)*.35,-.2,1,1,1,-.2,0,(2-i)*.28),i%2?C('#8fd8c8'):C('#6fb8b8'));
  g.add(new T.BoxGeometry(4,.7,.9),M(0,7.42,1.75,1,1,1,.3),K[2]);for(const s of[-1,1]){l.add(new T.SphereGeometry(.42,12,8),M(s*.95,6.6,2.2,1.25,.85,.6,0,0,s*.3),C('#ffcf3a').multiplyScalar(1.5))}
  l.add(new T.BoxGeometry(2.7,1.15,.3),M(0,4.95,2.1),C('#ff5a1f'));l.add(new T.BoxGeometry(2.1,.7,.32),M(0,4.95,2.13),C('#ffb03a').multiplyScalar(1.3));for(let i=0;i<5;i++){g.add(new T.ConeGeometry(.27,.72,4),M(-1.1+i*.55,5.38,2.34,1,1,1,3.14),C('#efe6d8'));if(i<4)g.add(new T.ConeGeometry(.25,.62,4),M(-.82+i*.55,4.55,2.34),C('#efe6d8'))}
  for(let i=0;i<4;i++)l.add(new T.TorusGeometry(.42,.09,4,12,4.6),M((i-1.5)*1.05,3+(i%2)*.7,2.05,1,1,1,0,0,i),CY);
  const mg=mat();mg.emissive=C('#3a2a68');G.add(g.mesh(mg));const lm=new T.Mesh(l.geo(),new T.MeshBasicMaterial({vertexColors:true}));G.add(lm);W.go={g:G,b:[]};for(const s of[-1,1]){const b=new Geo();roc(0,-1.1,.2,.95,1.5,.95,7,b);roc(0,-3,1,1.35,1.25,1.35,8,b);const a=b.mesh(mg);a.position.set(s*3.7,5.3,0);G.add(a);W.go.b.push(a)}G.rotation.y=Math.PI/2;G.scale.setScalar(.92);G.visible=false;S.add(G)}
 /* le grand oiseau du ciel : corps en goutte, longues plumes, aigrette dorée */
 {const G=new T.Group(),b0=C('#123f8f'),b1=C('#1f8fe0'),b2=C('#5fe0ea'),w=C('#fffaf0'),or=C('#ffc23d'),m=matLisse(),mix=(a,b,k)=>a.clone().lerp(b,cl(k));m.side=T.DoubleSide;m.emissive=C('#1c4a70');m.emissiveIntensity=.35;
  const g=new Geo(),pr=[[0,-2],[.13,-1.8],[.36,-1.35],[.62,-.75],[.76,-.1],[.72,.45],[.54,.95],[.4,1.3],[.36,1.6],[.42,1.85],[.45,2.1],[.38,2.38],[.2,2.58],[0,2.64]].map(([a,b])=>new T.Vector2(a,b));
  g.add(new T.LatheGeometry(pr,20),new T.Matrix4().makeRotationZ(-Math.PI/2),()=>w);
  /* on relève le cou, puis on peint : dos bleu, ventre crème, joues claires */
  for(let i=0;i<g.p.length;i+=3){const x=g.p[i],k=cl((x-.5)/1.6);const yy=g.p[i+1];g.p[i+1]=yy*.92+k*k*1.05;g.p[i]=x-k*k*.35;const dos=cl(yy*1.5+.42);let c=mix(w,mix(b1,b0,(-x+.3)/2.2),dos*1.25);if(x>1.45)c=mix(c,mix(b2,b1,yy+.4),.55*dos);g.c.splice(i,3,c.r,c.g,c.b)}
  g.add(new T.ConeGeometry(.15,.62,8),M(2.5,1,0,1,1,.8,0,0,-1.75),or);g.add(new T.ConeGeometry(.1,.3,7),M(2.36,.87,0,1,1,.8,0,0,-1.95),C('#f08a2a'));
  for(const q of[-1,1]){g.add(new T.SphereGeometry(.155,12,9),M(1.93,1.2,q*.33,1,1.1,.55),w);g.add(new T.SphereGeometry(.115,10,8),M(1.96,1.2,q*.385,1,1.15,.5),C('#101a38'));g.add(new T.SphereGeometry(.04,6,5),M(2,1.26,q*.435),C('#ffffff'));g.add(new T.SphereGeometry(.1,8,6),M(1.86,.96,q*.35,1.2,.7,.4),C('#ff9aa8'));g.add(new T.CylinderGeometry(.05,.04,.55,6),M(-.1,-.85,q*.24),or);for(let i=0;i<3;i++)g.add(new T.ConeGeometry(.05,.28,5),M(.02,-1.14,q*.24+(i-1)*.1,1,1,1,(i-1)*-.5,0,-2.4),or)}
  const pl=(G,x,y,z,l,la,c1,c2,ry,rz=0,bout)=>G.add(new T.SphereGeometry(1,10,6),new T.Matrix4().multiplyMatrices(M(x,y,z,1,1,1,0,ry,rz),M(-l/2,0,0,l/2,.045,la)),(u)=>bout&&u<-.62?bout:mix(c1,c2,.5-u*.5));
  for(let i=0;i<4;i++)pl(g,1.62-i*.1,1.36+i*.02,0,.42+i*.1,.06,or,C('#ff7a4a'),0,-.45-i*.27);
  for(let i=0;i<5;i++)pl(g,-1.35,.1,(i-2)*.1,2.5-Math.abs(i-2)*.38,.17,b1,b2,(i-2)*.17,.1,i%2?w:or);
  const me=(q)=>{const x=lisse(q.geo(),.2);const o=new T.Mesh(x,m);o.castShadow=true;return o};G.add(me(g));W.ois={g:G,a:[],b:[]};
  for(const q of[-1,1]){const a=new Geo(),e=new Geo(),R=(G,x,z,l,la,c1,c2,an,y=0,bo)=>G.add(new T.SphereGeometry(1,10,6),new T.Matrix4().multiplyMatrices(M(x,y,z*q,1,1,1,0,q*an,0),M(0,0,q*l/2,la,.05,l/2)),(u,v,ww)=>bo&&ww*q>.66?bo:mix(c1,c2,.5+ww*q*.5));
   for(let i=0;i<6;i++)R(a,.62-i*.24,.1,1.75-i*.04,.26,i?b1:b0,b2,-.1-i*.07,.05-i*.02);for(let i=0;i<4;i++)R(a,.55-i*.24,0,1.1,.24,b0,b1,-.1,.13-i*.02);
   for(let i=0;i<7;i++)R(e,.38-i*.17,-.1,2.35-i*.2,.17,b1,b2,-.18-i*.17,.04-i*.015,i%2?w:C('#dffcff'));for(let i=0;i<4;i++)R(e,.36-i*.2,-.1,1,.2,b0,b1,-.15-i*.12,.1-i*.02);
   const A=me(a),B=me(e);A.position.set(.25,.42,q*.45);B.position.set(-.05,0,q*1.62);A.add(B);G.add(A);W.ois.a.push(A);W.ois.b.push(B)}
  G.scale.setScalar(1.05);G.visible=false;S.add(G)}
 W.ind=[{n:1,x:W.bou.x,y:.9,z:0},{n:0,x:46.5,y:9.4,z:-3.1},{n:2,x:TX+18,y:5.6,z:6.7}];
 return W}
