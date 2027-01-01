"use strict";
/* LA COURSE DE L'ESPACE : anneaux, adversaires, missiles ; seul ou contre de vrais joueurs qu'on appelle (accepter / refuser, aucun message écrit) */
const COURSE=window.COURSE=(()=>{const o={},M=MONDE,CX=M.C[0],CZ=M.C[1],SP="../common/space/v/",cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sfx=n=>{try{PNM.sfx(n)}catch(e){}},TOURS=2,NA=24,$=i=>document.getElementById(i);
/* ---- le circuit : une route de verre, avec des loopings et des vrilles, entre la base, Mars, la Terre, la Lune et l'ISS ---- */
const PT=[[0,95,-560],[0,120,560],[420,170,1500],[1010,330,2030],[1330,360,2560],[760,300,3150],[180,360,3060],[-330,470,3330],[-1020,470,3500],[-1420,380,3000],[-1190,440,2340],[-1480,260,1500],[-1250,120,350],[-760,60,-760],[-250,70,-1080]],W=42,NS=2400,S=[],TR=[];let LONG=0;
const v3=(a,b,k)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],croix=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],pt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],uni=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},lis=t=>{t=cl(t,0,1);return t*t*(3-2*t)};
/* figures : [position sur la boucle, "L" looping / "V" vrille, rayon ou longueur, côté] */
const FIG=[[.10,"L",150,1],[.127,"V",740,1],[.20,"L",130,-1],[.47,"L",160,1],[.66,"L",120,-1],[.73,"L",150,1],[.775,"V",900,-1]];
(()=>{const n=PT.length,M0=4000,cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),F=[];for(let i=0;i<M0;i++){const u=i/M0*n,k=Math.floor(u),t=u-k,p=q=>PT[(q+n)%n];F.push([0,1,2].map(j=>cr(p(k-1)[j],p(k)[j],p(k+1)[j],p(k+2)[j],t)))}
 const re=(A,N)=>{const m=A.length,D=[0];for(let i=1;i<=m;i++){const a=A[i-1],b=A[i%m];D.push(D[i-1]+Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]))}const L=D[m],o=[];let k=0;for(let i=0;i<N;i++){const d=i/N*L;while(D[k+1]<d)k++;const t=(d-D[k])/(D[k+1]-D[k]||1),a=A[k],b=A[(k+1)%m];o.push(a.map((v,j)=>v+(b[j]-v)*t))}return[o,L]};
 const [B,L]=re(F,M0),ps=L/M0,q=i=>B[(i%M0+M0)%M0],tg=B.map((_,i)=>uni(v3(q(i+6),q(i-6),-1)));
 /* virages relevés : on penche vers l'intérieur */
 let bk=B.map((_,i)=>{const a=tg[(i-20+M0)%M0],b=tg[(i+20)%M0];return cl((a[2]*b[0]-a[0]*b[2])/(40*ps)*-420,-.75,.75)});for(let z=0;z<3;z++){const c=bk;let s=0;const w=70;for(let i=-w;i<=w;i++)s+=c[(i+M0)%M0];bk=c.map((_,i)=>{const v=s/(2*w+1);s+=c[(i+w+1)%M0]-c[(i-w+M0)%M0];return v})}
 const O=[],marque=[];for(let i=0;i<M0;i++){const d=i*ps;let de=0,ro=bk[i],vr=0,lp=null;FIG.forEach(f=>{let e=(i-Math.round(f[0]*M0))*ps;if(e>L/2)e-=L;if(e<-L/2)e+=L;if(f[1]==="L"){const H=(W+16)*f[3],E=430;if(e<0&&e>-E)de-=H*lis(1+e/E);else if(e>=0&&e<E)de+=H*lis(1-e/E);if(i===Math.round(f[0]*M0))lp=f;if(Math.abs(e)<330)ro*=lis((Math.abs(e)-90)/240)}else if(e>=0&&e<f[2])vr+=f[3]*6.28319*lis(e/f[2])});ro+=vr;
  const t=tg[i],h=uni(croix(t,[0,1,0])),u0=croix(h,t),mk=(p,t,u,r,x)=>{const g=croix(t,u);O.push([...v3(p,g,x),...v3([0,0,0].map((_,j)=>u[j]*Math.cos(r)),g,Math.sin(r))])};
  if(lp){const R=lp[2],H=(W+16)*lp[3],nb=Math.ceil(6.28319*R/ps);marque.push([O.length,"L"]);for(let k=0;k<nb;k++){const a=k/nb*6.28319,s=Math.sin(a),c=Math.cos(a),T=v3(t.map(v=>v*c),u0,s),U=v3(u0.map(v=>v*c),t,-s),p=v3(v3(q(i),t,R*s),u0,R*(1-c));const g=h;O.push([...v3(p,g,-H+2*H*lis(k/nb)),...U])}}else FIG.forEach(f=>{if(f[1]==="V"&&i===Math.round(f[0]*M0))marque.push([O.length,"V"])});
  mk(q(i),t,u0,ro,lp?(W+16)*lp[3]:de)}
 let D=0;const cu=O.map((a,i)=>{const b=O[(i+1)%O.length],r=D;D+=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);return r});const [X,LL]=re(O,NS);LONG=LL;marque.forEach(m=>TR.push({d:cu[m[0]],k:m[1]}));
 const P3=X.map(a=>a.slice(0,3));for(let i=0;i<NS;i++){const a=P3[(i-1+NS)%NS],b=P3[(i+1)%NS],t=uni(v3(b,a,-1));let u=X[i].slice(3);u=uni(v3(u,t,-pt(u,t)));S.push({p:P3[i],t,u,g:croix(t,u)})}
 S.forEach((q,i)=>{const a=S[(i-4+NS)%NS].t,b=S[(i+4)%NS].t;q.c=pt(v3(b,a,-1),q.g)/(8*LONG/NS)})})();
/* repère de la route à la distance d : point, direction, dessus, droite, courbure */
const rep=d=>{const u=((d/LONG%1)+1)%1*NS,k=Math.floor(u)%NS,t=u-Math.floor(u),a=S[k],b=S[(k+1)%NS],m=(x,y)=>[x[0]+(y[0]-x[0])*t,x[1]+(y[1]-x[1])*t,x[2]+(y[2]-x[2])*t];return{p:m(a.p,b.p),t:uni(m(a.t,b.t)),u:uni(m(a.u,b.u)),g:uni(m(a.g,b.g)),c:a.c+(b.c-a.c)*t}},HV=4.6;
const sur=(q,x,h)=>v3(v3(q.p,q.g,x),q.u,h);
/* flèches de turbo peintes sur le verre */
const PADS=[.035,.10,.17,.235,.31,.385,.45,.53,.60,.67,.745,.82,.90,.955].map((f,i)=>({d:f*LONG,x:[-20,18,0,22,-22,12,-12][i%7]}));
/* ---- décor de la course ---- */
let G3=null,arche=null,feux=[],ombre=null;const uN={value:0},uM={value:0};const NOMS=[["Vortex","striker","#ff5a4a"],["Quasar","challenger","#ffb03a"],["Mirage","executioner","#7dff6a"],["Titan","insurgent","#c08bff"],["Pulsar","pancake","#4ac8ff"]];
const damier=()=>{const c=document.createElement("canvas");c.width=256;c.height=32;const x=c.getContext("2d");for(let i=0;i<32;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?"#fff":"#101018";x.fillRect(i*8,j*8,8,8)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const etiq=(n,col)=>{const c=document.createElement("canvas");c.width=256;c.height=64;const x=c.getContext("2d");x.font="900 34px 'Trebuchet MS',system-ui";x.textAlign="center";x.lineWidth=8;x.lineJoin="round";x.strokeStyle="#12082a";x.strokeText(n,128,42,240);x.fillStyle=col;x.fillText(n,128,42,240);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,fog:false,color:'#b8b8b8'}));s.scale.set(28,7,1);return s};
/* le verre : transparent, reflets en biais, carreaux et bords de néon dont la couleur change le long de la route */
const TEINTE="vec3 teinte(float d){float a=d*6.28319*3.;return clamp(vec3(.5+.5*cos(a+3.3),.42+.40*cos(a+5.6+1.2),.95+.10*cos(a)),.04,1.);}\n";
const verre=()=>{const m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,fog:false,color:"#fff"});m.userData.bri=1;m.customProgramCacheKey=()=>"verre";m.onBeforeCompile=s=>{s.uniforms.uN=uN;s.vertexShader="varying vec2 vQ;varying vec3 vN2,vV2;\n"+s.vertexShader.replace("#include <project_vertex>","#include <project_vertex>\nvQ=uv;vN2=mat3(modelMatrix)*normal;vV2=cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz;");s.fragmentShader="varying vec2 vQ;varying vec3 vN2,vV2;uniform float uN;\n"+TEINTE+s.fragmentShader.replace("#include <opaque_fragment>",`float dm=vQ.x*LG,x=vQ.y,ax=abs(x),px=fwidth(x)+.001,pd=fwidth(dm)+.001,di=length(vV2);vec3 ne=teinte(vQ.x),nb=ne.brg;float f=pow(1.-abs(dot(normalize(vN2),normalize(vV2))),2.2);
float mur=step(WW,ax),h=(ax-WW)/8.;
/* carreaux de verre */
float j=abs(fract(dm/28.)-.5)*28.;float ld=(1.-smoothstep(.22,.22+pd*1.3,14.-j))*min(1.,.9/pd);float k=abs(fract(x/21.)-.5)*21.;float lx=(1.-smoothstep(.16,.16+px*1.3,10.5-k))*min(1.,.8/px);
float gr=max(ld,lx)*(1.-mur);
/* bandes de néon au bord + une lumière qui court */
float b1=1.-smoothstep(.8,.8+px*1.5,abs(ax-WW+2.2));float lu=exp(-max(WW-ax,0.)*.16)*(1.-mur);float cour=pow(max(0.,1.-abs(fract(dm/420.-uN*.9)-.5)*2.),14.);
/* reflets blancs en biais dans le verre */
float re=smoothstep(.80,.98,sin(dm*.045+x*.06)*.5+.5)*.5+smoothstep(.93,.99,sin(dm*.045+x*.06+.7)*.5+.5)*.4;
vec3 c=mix(vec3(.10,.22,.42),ne*.55,.35);float a=.13+f*.26;c+=vec3(.55,.75,.95)*re*.55;a+=re*.10;
c=mix(c,ne*.8+.1,gr*.8);a=max(a,gr*.42);c+=ne*lu*.8;a+=lu*.42;c=mix(c,mix(ne,vec3(1.),.35+.5*cour),b1);a=max(a,b1*.95);c+=ne*cour*lu*.8;
if(mur>.5){c=ne*(.75+.5*cour);a=(1.-h)*(1.-h)*.42+.05+re*.06;}
gl_FragColor=vec4(c*.86,clamp(a,0.,.96));`.replace(/LG/g,LONG.toFixed(1)).replace(/WW/g,W.toFixed(1)))};return m};
const neon=()=>{const m=new T.MeshBasicMaterial({fog:false,color:"#fff"});m.userData.bri=1;m.customProgramCacheKey=()=>"neon";m.onBeforeCompile=s=>{s.uniforms.uN=uN;s.vertexShader="varying vec2 vQ;\n"+s.vertexShader.replace("#include <project_vertex>","#include <project_vertex>\nvQ=uv;");s.fragmentShader="varying vec2 vQ;uniform float uN;\n"+TEINTE+s.fragmentShader.replace("#include <opaque_fragment>",`float co=pow(max(0.,1.-abs(fract(vQ.x*${LONG.toFixed(1)}/420.-uN*.9)-.5)*2.),14.);gl_FragColor=vec4(mix(teinte(vQ.x),vec3(1.),.25+.5*co)*.92,1.);`)};return m};
/* une bande le long de la route : f(repère, v) donne le point et la position en travers */
const ruban=(nv,f)=>{const g=M.geo(NS,nv,(u,v)=>{const i=Math.round(u*NS),q=S[i%NS],r=f(q,Math.round(v*nv));return[r[0][0],r[0][1],r[0][2],i/NS,r[1]]});g.boundingSphere.radius*=1.1;return g};
function decor(){if(G3)return;G3=new T.Group();G3.position.set(CX,0,CZ);scene.add(G3);
 const PR=[[-W-3.5,8],[-W,0],[-W/3,0],[W/3,0],[W,0],[W+3.5,8]],bx=[-W-8,-W,-W/3,W/3,W,W+8],rt=new T.Mesh(ruban(5,(q,k)=>[sur(q,PR[k][0],PR[k][1]),bx[k]]),verre());rt.renderOrder=2;G3.add(rt);
 const nm=neon();[-1,1].forEach(c=>{G3.add(new T.Mesh(ruban(6,(q,k)=>{const a=k/6*6.28319;return[sur(q,c*(W+3.5)+Math.cos(a)*.75,8+Math.sin(a)*.75),0]}),nm));G3.add(new T.Mesh(ruban(4,(q,k)=>{const a=k/4*6.28319;return[sur(q,c*W+Math.cos(a)*.7,-1.2+Math.sin(a)*.7),0]}),nm))});
 /* arches de néon au-dessus de la route */
 const oriente=(g,q)=>{g.position.set(...q.p);const mm=new cam.matrix.constructor(),V=cam.position.constructor;mm.makeBasis(new V(-q.g[0],-q.g[1],-q.g[2]),new V(...q.u),new V(...q.t));g.quaternion.setFromRotationMatrix(mm)};o.oriente=oriente;
 const ag=M.geo(36,6,(u,v)=>{const a=u*3.14159,b=v*6.28319,R=W+9;return[Math.cos(a)*(R+Math.cos(b)*1.1),Math.sin(a)*(R+Math.cos(b)*1.1)*.9-2,Math.sin(b)*1.1]}),ac=["#38f0ff","#ff4fd8","#a06bff","#ffd35a"].map(c=>M.bas(c,{fog:false}));
 for(let i=1;i<30;i++){const w=new T.Mesh(ag,ac[i%4]);oriente(w,rep(i/30*LONG));G3.add(w)}
 /* flèches de turbo */
 const cv=document.createElement("canvas");cv.width=64;cv.height=128;const x=cv.getContext("2d");x.lineWidth=11;x.lineJoin="round";x.lineCap="round";for(let i=0;i<3;i++){x.strokeStyle=["#ffe98a","#ffc23a","#ff8a2a"][i];x.beginPath();x.moveTo(9,46+i*34);x.lineTo(32,18+i*34);x.lineTo(55,46+i*34);x.stroke()}const pm=new T.MeshBasicMaterial({map:M.tex(cv),transparent:true,depthWrite:false,side:T.DoubleSide,fog:false});
 PADS.forEach(q=>{const n=6,Lg=46,m=new T.Mesh(M.geo(1,n,(u,v)=>{const r=rep(q.d+v*Lg-Lg/2);return[...sur(r,q.x+(u-.5)*24,.5),u,v]}),pm);m.renderOrder=3;G3.add(m)});
 /* ligne de départ : damier, portique et feux */
 arche=new T.Group();oriente(arche,rep(0));G3.add(arche);const dm=damier(),mt=new T.MeshBasicMaterial({map:dm,side:T.DoubleSide,fog:false,color:"#ccc"}),ban=new T.Mesh(new T.PlaneGeometry(W*2+22,13),mt);ban.position.set(0,48,0);arche.add(ban);const so=new T.Mesh(new T.PlaneGeometry(W*2,16),mt);so.rotation.x=-Math.PI/2;so.position.set(0,.6,0);so.renderOrder=3;arche.add(so);[-1,1].forEach(c=>{const p=new T.Mesh(new T.BoxGeometry(4,60,4),new T.MeshLambertMaterial({color:"#5b6488"}));p.position.set(c*(W+10),25,0);arche.add(p);const l=new T.Mesh(new T.BoxGeometry(1,56,1),M.bas("#38f0ff",{fog:false}));l.position.set(c*(W+10),25,-2.6);arche.add(l)});
 for(let i=0;i<3;i++){const f=new T.Mesh(new T.SphereGeometry(4.4,16,12),M.bas("#3a1016",{fog:false}));f.position.set((1-i)*15,34,-3);arche.add(f);feux.push(f)}
 /* la lueur du vaisseau sur le verre */
 ombre=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:M.halo(),color:"#5ad8ff",transparent:true,depthWrite:false,fog:false,blending:2,side:T.DoubleSide}));ombre.renderOrder=4;ombre.geometry.rotateX(-Math.PI/2);G3.add(ombre)}
/* ---- pilotes ---- */
let P=[],E=null;const nouveau=(n,mod,col)=>{const g=new T.Group();G3.add(g);const e=etiq(n,col);e.position.y=16;g.add(e);getM(SP+mod+".glb",m=>{const w=fitTo(m,{striker:20,challenger:21,executioner:19,insurgent:27,pancake:19,spitfire:17}[mod]||18,mod==="insurgent"||mod==="striker"?"z":"xz");M.net(w);w.name="v";g.add(w)});const f=new T.Sprite(new T.SpriteMaterial({map:M.halo(),color:col,transparent:true,depthWrite:false,fog:false,blending:2}));f.scale.setScalar(10);f.position.set(0,3,-9);g.add(f);return{n,g,e,col,x:0,y:0,z:0,r:16,d:0,stun:0,tour:0,fin:0,rl:0}};
const enlever=()=>{P.forEach(p=>G3&&G3.remove(p.g));P=[]};
let R=null;/* état de la course */
let LV=0;try{LV=cl(+localStorage.getItem("ur_verre_lv")||0,0,4)}catch(e){}
const avance=()=>R.s;
function lance(joueurs,seed){/* joueurs : [{id,n}] vrais concurrents, sans moi */
 decor();enlever();G3.visible=true;const nb=joueurs.length;joueurs.forEach((j,i)=>{const p=nouveau(j.n,"spitfire",["#ffe04a","#ff7ad0","#7dffea"][i%3]);p.id=j.id;p.reel=1;p.vuT=performance.now();P.push(p)});
 NOMS.slice(0,nb?Math.max(0,4-nb):5).forEach((q,i)=>{const p=nouveau(q[0],q[1],q[2]);p.bot=1;p.i=i;p.vm=(nb?372:350+LV*14)+i*8;p.ph=seed*1.7+i*2.1;P.push(p)});
 const N=P.length+1,moi=nb?o.rang||0:N-1,place=k=>[-34-Math.floor(k/3)*40,(k%3-1)*25];let s=0;P.forEach((p,k)=>{p.s0=p.reel?p.rang=joueurs[k].r:null});
 const pris=new Set([moi]);P.forEach(p=>{if(p.reel)pris.add(p.s0)});P.forEach(p=>{if(p.reel)return;while(pris.has(s))s++;pris.add(s);p.s0=s});P.forEach(p=>{const q=place(p.s0);p.d=q[0];p.lat=q[1];p.v=0;pose(p)});const q=place(moi);
 R={t:-4,s:q[0],x:q[1],vx:0,v:0,h:0,tour:0,pl:1,multi:nb,fin:0,liste:[],tb:3+Math.random()*3,bip:9};M.crs={go:false,stun:0,vise:null,fini:0,rail,cam:camera,tire:c=>{if(R.multi)emet({t:"tir",c:c&&c.id||null})}};
 G.boostT=0;G.nitro=100;CH.item=null;const z=rep(R.s);M.place(CX+z.p[0],z.p[1]+HV,CZ+z.p[2],Math.atan2(z.t[0],z.t[2]),0);R.up=null;G.msgT=0;CH.toast=null;sfx("life")}
const rang=()=>[{moi:1,d:R.fin?1e9-R.fin:avance(),n:"TOI",col:"#fff",fin:R.fin},...P.map(p=>({p,d:p.fin?1e9-p.fin:p.d,n:p.n,col:p.col,fin:p.fin}))].sort((a,b)=>b.d-a.d);
function botD(p,dt){ /* un pilote ordinateur suit la route */p.stun=Math.max(0,p.stun-dt);const dm=avance(),e=p.d-dm;let v=p.vm*(1+.05*Math.sin(R.t*.5+p.ph));if(!R.multi)v*=e>420?.86:e<-1400?1.3:e<-420?1.18:1;if(p.stun>0)v=95;p.v=(p.v||0)+(v-(p.v||0))*Math.min(1,dt*1.6);p.d+=p.v*dt;p.lat+=(Math.sin(p.d*.0021+p.ph)*26-p.lat)*Math.min(1,dt*.8);if(!p.fin&&p.d>=TOURS*LONG){p.fin=R.t;arrive(p)}
}
/* pose un adversaire sur la route */
function pose(p){const q=rep(p.d),w=sur(q,p.lat||0,HV);p.q=q;p.x=w[0]+CX;p.y=w[1];p.z=w[2]+CZ;p.a=Math.atan2(q.t[0],q.t[2]);p.p=Math.asin(cl(q.t[1],-1,1))}
/* ---- mon vaisseau : il colle à la route, même la tête en bas ---- */
function rail(dt,mx){const c=M.crs,go=c.go;let q=rep(R.s),x=R.x;if(go&&c.stun<=0){R.vx+=(mx*92-R.vx)*Math.min(1,dt*7)}else R.vx*=1-Math.min(1,dt*4);
 const t=G.boostT>0,vm=!go?0:c.stun>0?130:R.fin?170:t?565:380;R.v+=(vm-R.v)*Math.min(1,dt*(vm<R.v?1.7:t?3:1.15));R.st=(R.st||0)+(mx-(R.st||0))*Math.min(1,dt*8);
 if(R.fin)R.vx=-R.x*1.2;x+=R.vx*dt-cl(q.c*R.v*R.v*.085,-46,46)*dt*(R.fin?0:1);const B=W-8;if(Math.abs(x)>B){x=Math.sign(x)*B;if(R.vx*x>0)R.vx*=.2;R.v-=R.v*Math.min(1,dt*(R.v>270?1.15:0));if(go&&!R.fin&&!(R.bo>0)){sfx("bord");shake=Math.max(shake,.15)}R.bo=.6}else if(R.bo>0)R.bo-=dt;
 const s0=R.s;R.s+=R.v*dt;const tr=((R.s%LONG)+LONG)%LONG,t0=((s0%LONG)+LONG)%LONG;if(go&&!R.fin)PADS.forEach(p=>{if(t0<=p.d&&tr>p.d&&tr-t0<200&&Math.abs(x-p.x)<17){G.boostT=Math.max(G.boostT,1.25);G.nitro=Math.min(100,G.nitro+18);G.score+=2;sfx("turbo")}});
 /* on se pousse entre vaisseaux, sans se bloquer */
 if(go&&!R.fin)P.forEach(p=>{if(p.parti)return;const dd=p.d-R.s,dl=p.lat-x;if(Math.abs(dd)<15&&Math.abs(dl)<14){const k=dl>0?-1:1;x+=k*40*dt;R.vx+=k*60*dt;if(p.bot)p.lat-=k*40*dt;if(!(R.ch>performance.now())){R.ch=performance.now()+900;sfx("pousse")}}});
 R.x=cl(x,-B,B);q=rep(R.s);R.q=q;R.h=Math.sin(performance.now()/420)*.35;const w=sur(q,R.x,HV+R.h);return{x:w[0]+CX,y:w[1],z:w[2]+CZ,a:Math.atan2(q.t[0],q.t[2]),p:Math.asin(cl(q.t[1],-1,1)),v:R.v}}
/* la caméra roule sur la route, derrière moi : le monde bascule dans les loopings */
let MM=null,V=null;const QX=(g,q,tz,ty)=>{MM=MM||new cam.matrix.constructor();V=V||cam.position.constructor;MM.makeBasis(new V(-q.g[0],-q.g[1],-q.g[2]),new V(...q.u),new V(...q.t));g.quaternion.setFromRotationMatrix(MM);if(ty)g.rotateY(ty);if(tz)g.rotateZ(tz)};
function camera(dt){if(!R||!R.q)return;const q=R.q,g=G.veh===6?planeG:heliG,w=sur(q,R.x,HV+R.h);g.position.set(w[0]+CX,w[1],w[2]+CZ);QX(g,q,(R.st||0)*.5+(R.rl>0?R.rl*9:0),-(R.st||0)*.16);const n=sur(q,R.x,.7);ombre.position.set(...n);QX(ombre,q);ombre.scale.set(34,1,40);ombre.material.opacity=.55+.25*(G.boostT>0?1:0);
 const L=30+R.v*.012+(G.boostT>0?5:0),b=rep(R.s-L),f=rep(R.s+34);R.cx=R.cx==null?R.x:R.cx+(R.x-R.cx)*Math.min(1,dt*6);const c=sur(b,R.cx*.86,HV+10.5),l=sur(f,R.cx*.8,5);let u=uni(v3(b.u,q.u,1));R.up=R.up?uni(v3(R.up.map(v=>v*(1-Math.min(1,dt*14))),u,Math.min(1,dt*14))):u;const j=shake>0?(Math.random()-.5)*shake*3:0;cam.up.set(...R.up);cam.position.set(c[0]+CX+j,c[1]+j,c[2]+CZ);cam.lookAt(l[0]+CX,l[1],l[2]+CZ);camYaw=car.a;const fo=(G.boostT>0?84:70)+(PN.fov||0);cam.fov+=(fo-cam.fov)*Math.min(1,dt*3);cam.updateProjectionMatrix()}
const touche=(p,par)=>{p.stun=1.6;p.rl=1.6;if(par)CH.toastMsg("TOUCHÉ ! "+p.n+" ralentit","#7dff6a");G.score+=5};
const recu=()=>{if(M.crs&&M.crs.stun<=0&&!R.fin&&M.crs.go){M.crs.stun=1.1;R.rl=1.1;shake=.6;sfx("touche");CH.toastMsg("TU ES TOUCHÉ !","#ff6a5a")}};
const toi={r:12,maj:c=>{c.x=car.x;c.y=G.alt;c.z=car.z},touche:()=>{if(Math.abs((M.manche()[0]))>.55&&Math.random()<.75){CH.toastMsg("ESQUIVÉ !","#7dff6a");return}recu()}};
const menace=p=>{if(R.al)return;toi.maj(toi);M.trait(p.x,p.y,p.z,[0,0,1],760,toi,"#ff4a3a",1);R.al=1.4;sfx("missile")};
M.rivaux=()=>R&&M.crs&&!R.fin?P.filter(p=>!p.parti).map(p=>{p.touche=()=>{if(p.reel)emet({t:"hit",a:p.id});touche(p,1)};return p}):[];
function arrive(p){R.liste.push(p)}
M.apres=dt=>{if(!R||!M.crs||window.ATT&&ATT.on)return;const c=M.crs;R.t+=dt;if(c.stun>0)c.stun-=dt;if(R.rl>0){R.rl-=dt}if(R.al>0&&(R.al-=dt)<=0)R.al=0;
 if(R.t<0){const n=Math.ceil(-R.t);if(n<R.bip&&n<=3){R.bip=n;sfx("beep");feux.forEach((f,i)=>f.material.color.set(i<=3-n?"#ff3030":"#3a1016"))}}
 else if(!c.go){c.go=true;feux.forEach(f=>f.material.color.set("#3dff6a"));sfx("go");say("C’EST PARTI !",1.2)}
 if(R.t>=0){P.forEach(p=>{if(p.bot){botD(p,dt);pose(p)}});
  if(!R.fin){const n=Math.max(0,Math.floor(R.s/LONG));if(n>R.tour&&n<TOURS){R.tour=n;say("DERNIER TOUR !",1.6);sfx("life")}if(R.s>=TOURS*LONG){R.fin=R.t;c.fini=1;fini()}
   {const m=((R.s%LONG)+LONG)%LONG,z=TR.find(q=>q.d-m>0&&q.d-m<R.v*.9+60);if(z&&R.zv!==z){R.zv=z;R.zt=1.5}if(R.zt>0)R.zt-=dt}
   /* les adversaires tirent parfois */
   if(!R.multi||P.some(p=>p.bot)){R.tb-=dt;if(R.tb<=0){R.tb=5.5-LV*.6+Math.random()*4;const d=avance(),b=P.filter(p=>p.bot&&p.stun<=0&&p.d<d&&p.d>d-750);if(b.length&&c.stun<=0&&R.t>6)menace(b[Math.random()*b.length|0])}}}}
 if(R.multi){R.nt=(R.nt||0)+dt;if(R.nt>.11){R.nt=0;emet({t:"p",d:+R.s.toFixed(1),l:+R.x.toFixed(1),v:Math.round(R.v),f:R.fin?+R.fin.toFixed(2):0,s:c.stun>0?1:0})}P.forEach(p=>{if(!p.reel)return;if(p.nd!=null){p.nd+=p.nv*dt;const k=Math.min(1,dt*6);p.d+=p.nv*dt+(p.nd-p.nv*dt-p.d)*k;p.lat+=(p.nl-p.lat)*k;pose(p)}if(!p.parti&&performance.now()-p.vuT>12000){p.parti=1;p.g.visible=false;CH.toastMsg(p.n+" est parti","#ffd35a")}})}
 P.forEach(p=>{if(p.rl>0)p.rl-=dt;p.g.position.set(p.x-CX,p.y,p.z-CZ);p.e.visible=Math.hypot(p.x-cam.position.x,p.y-cam.position.y,p.z-cam.position.z)>85;if(p.q)QX(p.g,p.q,p.rl>0?p.rl*8:cl(p.q.c*180,-.5,.5));});uN.value+=dt};
/* ---- affichage ---- */
const tex0=M.texte;M.texte=c=>{const v=tex0(c);if(v||!R||!M.crs)return v;const Z=FS.on?FS.pos(true):{W:720,H:460,CX:360,rx:0,ry:0,hy:60,low:0},t=(s,x,y,z,col,al)=>{c.font="900 "+z+"px 'Trebuchet MS',system-ui";c.textAlign=al||"center";c.lineJoin="round";c.lineWidth=Math.max(4,z/5);c.strokeStyle="#12082a";c.strokeText(s,x,y,Z.W-16);c.fillStyle=col;c.fillText(s,x,y,Z.W-16)};c.save();
 if(R.t<0){const n=Math.ceil(-R.t);t(n>3?"PRÊT ?":String(n),Z.CX,Z.H*.33,n>3?44:92,"#ffd35a");t("Reste sur le verre · flèches jaunes : turbo · B : missile",Z.CX,Z.H*.33+44,15,"#fff")}
 else if(!R.fin){const L=rang(),i=L.findIndex(q=>q.moi);R.pl=i+1;t((i+1)+(i?"e":"er"),Z.CX-74,Z.hy+60,40,i===0?"#7dff6a":"#ffd35a");t("/ "+L.length,Z.CX-28,Z.hy+60,17,"#fff","left");const tn=Math.min(TOURS,Math.max(0,Math.floor(R.s/LONG))+1),pc=cl((R.s/LONG-(tn-1)),0,1);t("TOUR "+tn+"/"+TOURS,Z.CX+84,Z.hy+48,17,"#fff");c.fillStyle="#12082acc";c.fillRect(Z.CX+44,Z.hy+56,80,9);c.fillStyle="#38f0ff";c.fillRect(Z.CX+46,Z.hy+58,76*pc,5);if(R.zt>0)t(R.zv.k==="L"?"LOOPING !":"VRILLE !",Z.CX,Z.H*.30,38,"#ff8af0");if(R.al)t("⚠ MISSILE ! TOURNE !",Z.CX,Z.H*.62,24,"#ff5a4a")}
 c.restore();return false};
/* ---- arrivée ---- */
const panneau=$("zP");const mmss=t=>{const m=Math.floor(t/60),s=t-m*60;return (m?m+" min ":"")+s.toFixed(1).replace(".",",")+" s"};
function fini(){sfx("life");say("ARRIVÉE !",2);const pl=rang().findIndex(q=>q.moi)+1;R.po=POU.gagne([60,35,20,10,5,5][pl-1]||5);if(!R.multi){LV=pl===1?Math.min(4,LV+1):pl>=4?Math.max(0,LV-1):LV;try{localStorage.setItem("ur_verre_lv",LV)}catch(e){}}let rec=0;try{rec=+localStorage.getItem("ur_verre_rec")||0;if(!rec||R.fin<rec)localStorage.setItem("ur_verre_rec",R.fin.toFixed(2))}catch(e){}const r=R;setTimeout(()=>{if(R===r)bilan(rec)},R.multi?3500:2300)}
function bilan(rec){const L=rang(),pl=L.findIndex(q=>q.moi)+1;panneau.innerHTML="<b>"+(pl===1?"VICTOIRE !":pl+"e PLACE")+"</b>"+(!rec||R.fin<rec?'<span style="color:#7dff6a;font:900 16px system-ui">NOUVEAU RECORD : '+mmss(R.fin)+"</span>":'<span style="font:700 15px system-ui">Ton temps : '+mmss(R.fin)+" · record "+mmss(rec)+"</span>")+(R.po?'<span style="color:#ffd35a;font:900 22px system-ui">+'+R.po+' ✦</span>':"")+'<div style="font:900 18px/1.6 system-ui;text-align:left;min-width:min(260px,76vw)">'+L.map((q,i)=>'<div style="color:'+q.col+'">'+(i+1)+". "+q.n.replace(/[<>&]/g,"")+(q.fin?' <small style="display:inline;opacity:.8">'+mmss(q.fin)+"</small>":"")+"</div>").join("")+'</div><button type="button" id="cR" style="background:linear-gradient(180deg,#ff8a2a,#c8261a)">'+(R.multi?"REJOUER ENSEMBLE":"REVANCHE")+'</button>'+(window.COMPTE&&COMPTE.invite()?'<button type="button" id="cK" style="background:#ffcf3f;color:#201000">🎁 3 BOÎTES OFFERTES</button>':'')+'<button type="button" id="cB" style="background:none">SE BALADER</button>';panneau.style.display="flex";panneau.onclick=null;const solo=!R.multi;if($("cK")){$("cK").onclick=e=>{e.stopPropagation();COMPTE.ouvre()};COMPTE.fin(2200)}$("cR").onclick=()=>{panneau.style.display="none";if(solo)lance([],Math.random()*9);else{const h=sal&&sal.hote;stop();h?relance():(o.attente=1,carte("ON ATTEND LE DÉPART…","Ton ami relance la course.",[["QUITTER",quitter,1]]))}};$("cB").onclick=()=>{panneau.style.display="none";quitter()}}
function stop(){enlever();if(cam)cam.up.set(0,1,0);if(G3)G3.visible=false;M.crs=null;R=null}
const quitter=()=>{stop();ferme();carteOff()};
o.decor=()=>G3&&G3.visible?G3:null;o.stop=()=>{if(panneau)panneau.style.display="none";stop();ferme()};
/* ---- petites cartes à l'écran ---- */
const st=document.createElement("style");st.textContent=`#zC{position:fixed;left:50%;top:calc(92px + env(safe-area-inset-top));transform:translateX(-50%);z-index:95;display:none;width:min(340px,90vw);box-sizing:border-box;background:linear-gradient(180deg,#2c1d6e,#140c3c);border:3px solid #ffd35a;border-radius:18px;padding:14px;color:#fff;font:700 15px/1.35 system-ui;text-align:center;box-shadow:0 8px 30px #000a}#zC b{display:block;font:900 19px system-ui;color:#ffd35a;margin-bottom:4px}#zC div{display:flex;gap:8px;margin-top:11px}#zC button{flex:1;font:900 15px system-ui;padding:13px 6px;border-radius:13px;border:2px solid #fff5;color:#fff;background:linear-gradient(180deg,#2fc46a,#0f7a3a);touch-action:manipulation}#zC button.g{background:linear-gradient(180deg,#5a4a7a,#33264e)}`;document.head.appendChild(st);const zc=document.createElement("div");zc.id="zC";document.body.appendChild(zc);
function carte(t,s,L){zc.innerHTML="<b></b><span></span><div></div>";zc.querySelector("b").textContent=t;zc.querySelector("span").textContent=s;const d=zc.querySelector("div");(L||[]).forEach(q=>{const b=document.createElement("button");b.type="button";b.textContent=q[0];if(q[2])b.className="g";b.onclick=q[1];d.appendChild(b)});if(!(L||[]).length)d.remove();zc.style.display="block"}const carteOff=()=>{zc.style.display="none"};
/* ---- en ligne ---- */
const moi={id:Math.random().toString(36).slice(2,9),n:""};try{moi.n=sessionStorage.getItem("ur_nom")||""}catch(e){}if(!moi.n){moi.n="Pilote "+["Comète","Météore","Orion","Véga","Nova","Cosmos","Éclipse","Galaxie","Sirius","Zénith"][Math.random()*10|0]+" "+(10+Math.random()*89|0);try{sessionStorage.setItem("ur_nom",moi.n)}catch(e){}}
let hall=null,chan=null,sal=null,sbp=null,refus=new Map(),dernier=0;const QL=new URLSearchParams(location.search).get("local");
const sb=()=>sbp=sbp||getSb();const canal=async(nom,cb,ok)=>{if(QL){const b=new BroadcastChannel(nom);b.onmessage=e=>cb(e.data);setTimeout(()=>ok&&ok(),30);return{send:m=>b.postMessage(m),close:()=>b.close(),n:()=>1}}const c=(await sb()).channel(nom,{config:{broadcast:{self:false},presence:{key:moi.id}}});const w={send:m=>{try{c.send({type:"broadcast",event:"m",payload:m})}catch(e){}},close:()=>{try{c.unsubscribe()}catch(e){}},n:()=>{try{return Math.max(0,Object.keys(c.presenceState()).length-1)}catch(e){return 0}}};c.on("broadcast",{event:"m"},p=>cb(p.payload||{}));if(nom==="ur-espace")c.on("presence",{event:"sync"},()=>{});c.subscribe(s=>{if(s==="SUBSCRIBED"){if(nom==="ur-espace")c.track({l:1}).catch(()=>{});ok&&ok()}});return w};
const propre=s=>String(s||"").replace(/[^\p{L}\p{N} ]/gu,"").slice(0,22)||"Pilote";
const emet=m=>{if(chan){m.i=moi.id;chan.send(m)}};
const ferme=()=>{if(chan){emet({t:"bye"});const c=chan;setTimeout(()=>c.close(),200)}chan=null;sal=null;o.attente=0};
async function ecoute(){if(hall||o.eh)return;o.eh=1;try{hall=await canal("ur-espace",m=>{if(m.t!=="appel"||!m.c||m.i===moi.id)return;const libre=!M.crs&&!sal&&!M.vol&&!document.hidden&&(G.menu||G.zen||!PN.running)&&zc.style.display!=="block";if(!libre||(refus.get(m.i)||0)>Date.now())return;invite(m)})}catch(e){}o.eh=0}
function invite(m){sfx("life");try{navigator.vibrate&&navigator.vibrate([120,60,120])}catch(e){}const c=String(m.c).replace(/\D/g,"").slice(0,6);let fin=0;const non=()=>{clearTimeout(fin);refus.set(m.i,Date.now()+60000);carteOff();canal("ur-course-"+c,()=>{},function(){}).then(w=>{setTimeout(()=>{w.send({t:"non",i:moi.id,n:moi.n});setTimeout(()=>w.close(),800)},QL?80:900)}).catch(()=>{})};carte("🏁 "+propre(m.n)+" t’appelle !","Une course dans l’espace, maintenant ?",[["ACCEPTER",()=>{clearTimeout(fin);rejoint(c)}],["REFUSER",non,1]]);fin=setTimeout(()=>{if(zc.style.display==="block"&&!sal)carteOff()},22000)}
/* se mettre en place dans l'espace, même depuis le menu */
const prepare=cb=>{const va=()=>{if(M.ici==="espace"){M.orb=M.auto=null;if(G.veh!==6)CH.setVeh(3,true);cb&&cb()}else M.saute(cb)};if(PN.running&&!G.menu&&G.zen&&VIT.jeu&&car){va();return}G.mode=null;G.ai=false;G.zen=true;CH.want=true;window.VA_ESPACE=1;hideMenu();startRun();const k=setInterval(()=>{if(VIT.jeu&&!VIT.att&&car&&!G.menu&&okInit){clearInterval(k);va()}},120)};
function salon(c,hote){sal={c,hote,l:[],pret:0};return canal("ur-course-"+c,recoit,()=>{if(!hote){emet({t:"oui",n:moi.n});sal&&(sal.rap=setInterval(()=>{if(sal&&!sal.top&&!sal.vu)emet({t:"oui",n:moi.n});else sal&&clearInterval(sal.rap)},1200))}}).then(w=>{chan=w})}
function recoit(m){if(!sal)return;const p=P.find(q=>q.id===m.i);if(p)p.vuT=performance.now();
 if(m.t==="oui"&&sal.hote){if(!sal.l.some(q=>q.id===m.i)){if(sal.l.length>=3||sal.top)return;sal.l.push({id:m.i,n:propre(m.n)});sfx("gem");if(!sal.part){sal.part=Date.now()+7000}etat()}emet({t:"vu",a:m.i,h:moi.n})}
 else if(m.t==="vu"&&m.a===moi.id&&!sal.vu){sal.vu=1;carte("C’EST BON !","La course avec "+propre(m.h)+" va partir…",[["QUITTER",quitter,1]])}
 else if(m.t==="non"&&sal.hote){sal.non=(sal.non||0)+1;if(!sal.l.length)etat(propre(m.n)+" a refusé.")}
 else if(m.t==="top"&&!sal.hote&&!R){const k=(m.l||[]).findIndex(q=>q.id===moi.id);if(k<0)return;sal.top=1;o.rang=k;const L=m.l.map((q,r)=>({id:q.id,n:propre(q.n),r})).filter(q=>q.id!==moi.id);depart(L,+m.s||1)}
 else if(m.t==="p"&&p&&R){p.nd=+m.d||0;p.nl=cl(+m.l||0,-W,W);p.nv=cl(+m.v||0,0,700);if(m.s&&!(p.rl>0))p.rl=1;if(m.f&&!p.fin)p.fin=m.f;if(p.parti){p.parti=0;p.g.visible=true}}
 else if(m.t==="hit"&&m.a===moi.id&&R)recu();
 else if(m.t==="tir"&&p&&R){if(m.c===moi.id)menaceV(p);else M.trait(p.x,p.y,p.z,[Math.sin(p.a)*Math.cos(p.p),Math.sin(p.p),Math.cos(p.a)*Math.cos(p.p)],1300,P.find(q=>q.id===m.c)||null,"#ffb03a",2)}
 else if(m.t==="bye"){if(p&&!p.parti&&R){p.parti=1;p.g.visible=false;if(!R.fin)CH.toastMsg(p.n+" est parti","#ffd35a")}else if(!R&&!sal.hote){carte("COURSE ANNULÉE","L’autre joueur est parti.",[["OK",quitter]])}else if(sal.hote&&!sal.top){sal.l=sal.l.filter(q=>q.id!==m.i);etat()}}}
const menaceV=p=>{toi.maj(toi);M.trait(p.x,p.y,p.z,[0,0,1],1100,{r:12,x:0,y:0,z:0,maj:toi.maj,touche:()=>{}},"#ff4a3a",2);R.al=1.2;sfx("missile")};
const depart=(L,s)=>{carteOff();if(panneau)panneau.style.display="none";const f=()=>lance(L,s);if(M.ici==="espace"&&!o.pre)f();else{o.file=f}};
const mise=()=>{o.pre=1;prepare(()=>{o.pre=0;if(o.file){const f=o.file;o.file=null;f()}})};
function etat(msg){if(!sal||!sal.hote||R)return;const n=sal.l.length,s=sal.part?Math.max(0,Math.ceil((sal.part-Date.now())/1000)):0;if(n)carte(sal.l.map(q=>q.n).join(", ")+(n>1?" arrivent !":" arrive !"),"Départ dans "+s+" s",[["PARTIR",feu],["ANNULER",quitter,1]]);else{const e=hall?hall.n():0;carte(sal.lien?"INVITATION ENVOYÉE":"ON APPELLE…",(msg?msg+" ":"")+(sal.lien?"La course part dès que ton ami ouvre le lien.":e?e+(e>1?" joueurs sont":" joueur est")+" en ligne. On attend une réponse.":"Personne d’autre n’est en ligne pour l’instant. Envoie le lien à un ami !"),[["INVITER UN AMI",lien],["ANNULER",quitter,1]])}}
function feu(){if(!sal||!sal.hote||sal.top||!sal.l.length)return;if(o.pre){sal.part=Date.now()+1500;return}sal.top=1;const s=1+Math.random()*50|0,l=[{id:moi.id,n:moi.n},...sal.l];o.rang=0;for(let k=0;k<3;k++)setTimeout(()=>emet({t:"top",l,s}),k*250);depart(sal.l.map((q,i)=>({id:q.id,n:q.n,r:i+1})),s)}
const relance=()=>{if(!sal){choix();return}sal.top=0;sal.part=Date.now()+4000;etat()};
setInterval(()=>{if(!sal||!sal.hote||sal.top||R)return;if(sal.l.length&&Date.now()>=sal.part){feu();return}if(sal.l.length)etat();else if(Date.now()-sal.t0>45000&&!sal.lien){carte("PERSONNE N’A RÉPONDU","Tu veux faire la course seul ?",[["JOUER SEUL",()=>{const x=sal;ferme();solo()}],["ANNULER",quitter,1]]);sal.t0=1e15}},500);
const lien=()=>{if(!sal)return;sal.lien=1;const u=location.origin+location.pathname+"?appel="+sal.c,t="Viens faire la course dans l’espace contre moi !";etat();if(navigator.share)navigator.share({title:"Ultimate Race",text:t,url:u}).catch(()=>{});else{try{navigator.clipboard.writeText(u)}catch(e){}CH.toastMsg&&say("Lien copié !",2)}};
const solo=()=>{carteOff();prepare(()=>lance([],1+Math.random()*50))};
const appelle=()=>{const c=String(100000+Math.random()*899999|0);ecoute();salon(c,true).then(()=>{sal.t0=Date.now();const a=()=>{if(sal&&sal.c===c&&!sal.top&&!sal.l.length&&hall)hall.send({t:"appel",i:moi.id,n:moi.n,c})};setTimeout(a,500);const k=setInterval(()=>{if(!sal||sal.c!==c||sal.top)clearInterval(k);else a()},8000);etat()}).catch(()=>{sal=null;carte("PAS DE CONNEXION","Réessaie dans un moment.",[["OK",carteOff]])});mise()};
const rejoint=c=>{carte("CONNEXION…","On rejoint la course.",[["QUITTER",quitter,1]]);salon(c,false).catch(()=>carte("PAS DE CONNEXION","Réessaie dans un moment.",[["OK",quitter]]));setTimeout(()=>{if(sal&&!sal.hote&&!sal.vu&&!R)carte("TROP TARD !","La course n’existe plus.",[["OK",quitter]])},14000);mise()};
o.part=prepare;
/* le choix : seul, ou appeler quelqu'un */
const choix=o.choix=()=>PAGE.ouvre({t:"LA COURSE",s:"Route de verre, loopings, vrilles, missiles",c:[{v:"course",t:"SEUL",s:"Contre 5 pilotes",e:"1er : 60 ✦",f:solo},{v:"defi",t:"CONTRE UN JOUEUR",s:"Il reçoit ton appel, il accepte ou refuse",e:"1er : 60 ✦",f:appelle}]});
setTimeout(ecoute,3500);
const ap=(new URLSearchParams(location.search).get("appel")||"").replace(/\D/g,"").slice(0,6);if(ap)setTimeout(()=>carte("🏁 UN AMI T’ATTEND !","Il t’invite à une course dans l’espace.",[["ACCEPTER",()=>rejoint(ap)],["REFUSER",carteOff,1]]),1500);
o.etat=()=>({rang,R,P,sal,moi,S,TR,PADS,rep,L:LONG});o.solo=solo;o.appelle=appelle;return o})();
