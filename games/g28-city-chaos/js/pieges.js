"use strict";
/* BOMBES + PIÈGES : bombes en vol avec viseur, route qui s'effondre, brouillard, nuit néon */
const PG=(()=>{
const R=Math.random,rnd=(a,b)=>a+R()*(b-a),sfx=n=>{try{PNM.sfx(n)}catch(e){}},o={ammo:3},BL_R=15;
let built=false,bombs=[],booms=[],craters=[],sight,crack,holes=[],trail=[],save=null,fg=0,qk=0,tr=0,heli=[];
const bas=(c,op)=>new T.MeshBasicMaterial({color:c,transparent:op!=null,opacity:op==null?1:op,depthWrite:op==null});
/* trou : bord fissuré, lave au fond */
function holeTex(lava){const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d");x.translate(64,64);const ring=(r,j,f)=>{x.beginPath();for(let i=0;i<22;i++){const a=i/22*6.283,q=r*(1-j+j*2*hs(i*3.1+r));x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.closePath();x.fillStyle=f;x.fill()};
 x.strokeStyle="#0b0708";x.lineCap="round";for(let i=0;i<13;i++){let a=i/13*6.283+hs(i)*.3,r=34;x.lineWidth=4;x.beginPath();x.moveTo(Math.cos(a)*r,Math.sin(a)*r);for(let k=0;k<3;k++){r+=9;a+=(hs(i*7+k)-.5)*.35;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.stroke()}
 ring(46,.12,"#5a5250");ring(41,.12,"#1c1414");if(lava){ring(35,.14,"#c22a08");ring(27,.16,"#ff7a1a");ring(17,.2,"#ffd45a")}else ring(34,.14,"#060404");return new T.CanvasTexture(c)}
function crackTex(){const c=document.createElement("canvas");c.width=c.height=mobile?256:512;const x=c.getContext("2d");x.scale(c.width/512,c.width/512);x.lineCap=x.lineJoin="round";const L=[];for(let i=0;i<15;i++){let a=hs(i*5)*6.283,X=hs(i*9+1)*512,Y=hs(i*11+2)*512;const p=[[X,Y]];for(let k=0;k<14;k++){a+=(hs(i*13+k)-.5)*1.5;X+=Math.cos(a)*24;Y+=Math.sin(a)*24;p.push([X,Y])}L.push(p)}
 [[15,"#0a0606"],[8,"#d8380a"],[3.5,"#ffc04a"]].forEach(s=>{x.strokeStyle=s[1];L.forEach((p,i)=>[-512,0,512].forEach(ox=>[-512,0,512].forEach(oy=>{x.lineWidth=s[0]*(.6+hs(i)*.7);x.beginPath();p.forEach((q,k)=>k?x.lineTo(q[0]+ox,q[1]+oy):x.moveTo(q[0]+ox,q[1]+oy));x.stroke()})))});
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(4,4);return t}
function build(){if(built)return;built=true;const flat=(w,m)=>{const q=new T.Mesh(new T.PlaneGeometry(w,w),m);q.rotation.x=-Math.PI/2;q.visible=false;scene.add(q);return q},tm=t=>new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false});
 crack=flat(480,tm(crackTex()));crack.position.y=.22;const ht=tm(holeTex(true)),ct=tm(holeTex(false));for(let i=0;i<34;i++){const h=flat(1,ht);h.position.y=.3+i*.002;holes.push(h)}for(let i=0;i<10;i++){const h=flat(17,ct);h.position.y=.26+i*.002;craters.push({m:h,t:0})}
 for(let i=0;i<4;i++){const g=new T.Group(),b=new T.Mesh(new T.SphereGeometry(1.1,10,8),new T.MeshLambertMaterial({color:"#23242c"}));b.scale.z=1.7;const f=new T.Mesh(new T.BoxGeometry(2.4,.25,1),bas("#ff3b2a")),f2=f.clone();f.position.z=f2.position.z=-1.8;f2.rotation.z=Math.PI/2;g.add(b,f,f2);g.visible=false;scene.add(g);bombs.push({g,on:false})}
 for(let i=0;i<5;i++){const g=new T.Group(),a=new T.Mesh(new T.SphereGeometry(1,12,8),bas("#ff8a1a",.9)),b=new T.Mesh(new T.SphereGeometry(1,10,6),bas("#fff0a0",.95)),r=new T.Mesh(new T.CylinderGeometry(1,1,.4,24,1,true),new T.MeshBasicMaterial({color:"#ffd24d",transparent:true,opacity:.8,side:T.DoubleSide,depthWrite:false}));g.add(a,b,r);const d=[];for(let k=0;k<7;k++){const q=new T.Mesh(new T.BoxGeometry(1.3,1,1.1),new T.MeshLambertMaterial({color:k%2?"#4a4646":"#6b6560"}));g.add(q);d.push({q,a:k*.9,v:rnd(9,20),u:rnd(16,30)})}g.visible=false;scene.add(g);booms.push({g,a,b,r,d,t:9})}
 sight=new T.Group();const sm=new T.MeshBasicMaterial({color:"#ff4040",transparent:true,opacity:.85,side:T.DoubleSide,depthWrite:false,fog:false});sight.userData.m=sm;sight.add(new T.Mesh(new T.CylinderGeometry(BL_R*.8,BL_R*.8,1.6,30,1,true),sm),new T.Mesh(new T.CylinderGeometry(3,3,1.6,18,1,true),sm));[0,1].forEach(i=>{const q=new T.Mesh(new T.BoxGeometry(BL_R*2,.5,.9),sm);q.rotation.y=i*Math.PI/2;q.position.y=.6;sight.add(q)});sight.visible=false;scene.add(sight);
 const tg=new T.BoxGeometry(.5,2.2,1);["#00f0ff",...CH.bots.map(b=>b.col)].forEach(c=>{const m=bas(c),s=[];for(let i=0;i<9;i++){const q=new T.Mesh(tg,m);q.visible=false;scene.add(q);s.push(q)}trail.push({s,p:[],t:0})});
 CH.bots.forEach(()=>{const w=new T.Group();w.visible=false;scene.add(w);heli.push(w)})}
let hOK=false;const mkHeli=()=>{if(hOK)return;hOK=true;heli.forEach(w=>getM(CITY+"veh/heli.glb",m=>w.add(fitTo(m,12,"z"))))};
o.reset=()=>{build();o.ammo=3;o.rel=0;o.fall=0;o.cool=0;o.tgt=null;bombs.forEach(b=>{b.on=false;b.g.visible=false});booms.forEach(b=>{b.t=9;b.g.visible=false});craters.forEach(c=>{c.t=0;c.m.visible=false});qk=tr=0;fogOff();CH.bots.forEach(b=>b.air=false)};
o.hide=()=>{if(!built)return;o.reset();sight.visible=crack.visible=false;holes.forEach(h=>h.visible=false);trail.forEach(t=>t.s.forEach(q=>q.visible=false));heli.forEach(h=>h.visible=false)};
/* ---- bombes ---- */
const fallT=h=>Math.sqrt(2*Math.max(1,h)/60);
o.drop=()=>{if(CH.stun>0||o.cool>0)return;if(o.ammo<1){say("Bombes en recharge…",.8);return}const b=bombs.find(b=>!b.on);if(!b)return;o.ammo--;o.cool=.35;b.on=true;b.x=car.x;b.y=CH.y-1;b.z=car.z;b.vx=car.vx;b.vz=car.vz;b.vy=0;b.g.visible=true;sfx("missile")};
o.boom=(x,z,mine)=>{const b=booms.reduce((a,q)=>q.t>a.t?q:a);b.t=0;b.g.position.set(x,.5,z);b.g.visible=true;const c=craters.reduce((a,q)=>q.t<a.t?q:a);c.t=14;c.m.position.x=x;c.m.position.z=z;c.m.visible=true;const d=Math.hypot(car.x-x,car.z-z);if(d<220){sfx("explode");shake=Math.max(shake,d<60?.6:.25)}
 let n=0;CH.bots.forEach(q=>{if(Math.hypot(q.x-x,q.z-z)<BL_R&&q.y<9){n++;CH.hitBot(q)}});if(mine){if(n){G.score+=12*n;CH.toastMsg(n>1?"DOUBLE TOUCHE ! +"+12*n:"TOUCHÉ ! +12","#7dff6a");sfx("life")}net.send({t:"bm",x:+x.toFixed(1),z:+z.toFixed(1)})}else if(d<BL_R&&CH.y<6)CH.knock()};
/* ---- boucle ---- */
o.update=dt=>{if(o.cool>0)o.cool-=dt;if(o.ammo<3&&(o.rel+=dt)>3){o.rel=0;o.ammo++}
 bombs.forEach(b=>{if(!b.on)return;b.vy-=60*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.g.position.set(b.x,b.y,b.z);b.g.rotation.set(Math.min(1.5,-b.vy*.03),Math.atan2(b.vx,b.vz),0);if(b.y<=.5){b.on=false;b.g.visible=false;o.boom(b.x,b.z,true)}});
 /* viseur : rouge loin, orange pas loin, vert on lâche */
 o.tgt=null;if(G.veh>=5){const t=fallT(CH.y),x=car.x+car.vx*t,z=car.z+car.vz*t;let bd=1e9;const see=(n,X,Z,y,c)=>{const d=Math.hypot(X-x,Z-z);if(d<bd){bd=d;o.tgt={n,d,x:X,z:Z,c}}};CH.bots.forEach(b=>{if(b.y<9)see(b.n,b.x+(b.stun>0?0:Math.sin(b.a)*b.v*t),b.z+(b.stun>0?0:Math.cos(b.a)*b.v*t))});if(G.mode&&G.other&&(G.other.y||0)<6)see("AMI",G.other.x,G.other.z);
  const lv=bd<BL_R-1?2:bd<55?1:0;if(o.tgt)o.tgt.lv=lv;if(lv===2&&o.lv!==2)sfx("lock");o.lv=lv;sight.position.set(x,.7,z);sight.userData.m.color.set(["#ff3b3b","#ffa02a","#4dff6a"][lv]);sight.visible=!G.zen;sight.scale.setScalar(lv===2?1+.08*Math.sin(CH.t*18):1)}else sight.visible=false;
 /* effondrement : au sol, on tombe dans le trou */
 const Q=CH.ev==="quake"&&CH.evOn;if(Q){shake=Math.max(shake,.12);if(o.fall<=0&&CH.y<4&&G.veh<5&&o.safe<=0){o.fall=1.3;G.score=Math.max(0,G.score-10);say("TOMBÉ DANS LE TROU ! -10",1.6);sfx("over");CH.lose()}}
 if(o.safe>0)o.safe-=dt;if(o.fall>0){o.fall-=dt;car.vx*=.8;car.vz*=.8;if(o.fall<=0){CH.setVeh(2);G.alt=6;o.safe=2;CH.toastMsg("Un hélico te repêche !","#7ff4ff")}}else if(!Q)o.safe=.9};
o.safe=.9;
const fogOff=()=>{fg=0;if(save){scene.fog.near=save.n;scene.fog.far=save.f;scene.fog.color=save.c;scene.background=save.b;skyDome.visible=save.s;clouds.forEach(c=>c.visible=true);save=null}};
o.brume=()=>fg;
o.place=dt=>{const S=e=>CH.ev===e&&CH.evOn;
 booms.forEach(b=>{if(b.t>=1.1){b.g.visible=false;return}b.t+=dt;const k=Math.min(1,b.t/.45),e=1-(1-k)*(1-k);b.a.scale.setScalar(2+e*12);b.b.scale.setScalar(1+e*7);b.a.material.opacity=.9*Math.max(0,1-b.t/.7);b.b.material.opacity=.95*Math.max(0,1-b.t/.4);b.r.scale.set(3+e*18,1,3+e*18);b.r.material.opacity=.8*Math.max(0,1-b.t/.6);b.d.forEach(q=>{q.q.position.set(Math.cos(q.a)*q.v*b.t,Math.max(0,q.u*b.t-32*b.t*b.t),Math.sin(q.a)*q.v*b.t);q.q.rotation.x+=dt*8})});
 craters.forEach(c=>{if(c.t>0){c.t-=dt;if(c.t<=0)c.m.visible=false}});
 /* sol qui casse */
 const w=CH.ev==="quake"&&!CH.evOn;if(w&&!o.qw){o.qw=true;mkHeli();holes.forEach((h,i)=>{const hz=i%2,near=i<7,l=nearLine(hz?car.z:car.x,near?60:230,R()),s=(hz?car.x:car.z)+(near?rnd(-70,120):rnd(-230,230));h.position.x=hz?s:l*CELL+rnd(-6,6);h.position.z=hz?l*CELL+rnd(-6,6):s;h.userData.s=rnd(15,30);h.userData.d=R()*.5})}else if(!w&&!S("quake")&&qk<=0)o.qw=false;
 qk+=((S("quake")?1:w?.28*(1-CH.evT/6):0)-qk)*Math.min(1,dt*3);if(qk<.01&&!w&&!S("quake"))qk=0;crack.visible=qk>0;if(qk>0){crack.position.x=Math.round(car.x/120)*120;crack.position.z=Math.round(car.z/120)*120;crack.material.opacity=Math.min(1,qk*1.6)}holes.forEach(h=>{const k=Math.max(0,Math.min(1,(qk-.2-h.userData.d*.5)*2.4));h.visible=k>0;if(k>0)h.scale.setScalar(h.userData.s*k)});
 if(o.fall>0){const q=1.3-o.fall;carG.position.y=-q*q*9;carG.rotation.x=q*.7;const h=holes[0];h.visible=true;h.position.x=car.x;h.position.z=car.z;h.scale.setScalar(26*Math.min(1,q*4))}else carG.rotation.x=0;
 CH.bots.forEach((b,i)=>{const a=S("quake")&&b.y>5&&b.stun<=0,h=heli[i];h.visible=a&&Math.hypot(b.x-car.x,b.z-car.z)<330;if(a){b.g.visible=false;h.position.set(b.x,b.y,b.z);h.rotation.y=b.a}});
 /* brouillard */
 const f=S("fog")?1:0;if(f||fg>0){if(!save&&!(window.NB_NF>.01))save={n:scene.fog.near,f:scene.fog.far,c:scene.fog.color,b:scene.background,s:skyDome.visible};if(save){fg+=(f-fg)*Math.min(1,dt*2);const c=new T.Color("#b9c2c9");scene.fog.color=c;scene.fog.near=save.n+(2-save.n)*fg;scene.fog.far=save.f*(1-fg)+58*fg;if(fg>.12){scene.background=c;skyDome.visible=false;clouds.forEach(q=>q.visible=false)}else{skyDome.visible=save.s}if(!f&&fg<.04)fogOff()}}
 /* nuit néon + traînées de lumière */
 const n=S("tron")?1:0;tr+=(n-tr)*Math.min(1,dt*3.5);if(!n&&tr<.02)tr=0;trail.forEach((L,i)=>{const e=i?CH.bots[i-1]:{x:car.x,z:car.z,y:CH.y};if(!n){if(L.p.length){L.p=[];L.s.forEach(q=>q.visible=false)}return}L.t-=dt;if(L.t<=0||!L.p.length){L.t=.13;L.p.unshift([e.x,e.y,e.z]);if(L.p.length>L.s.length)L.p.pop()}
  let a=[e.x,e.y,e.z];L.s.forEach((q,k)=>{const b=L.p[k];if(!b){q.visible=false;return}const dx=a[0]-b[0],dz=a[2]-b[2],l=Math.hypot(dx,dz);q.visible=l>.2&&l<40;q.position.set((a[0]+b[0])/2,(a[1]+b[1])/2+1.3,(a[2]+b[2])/2);q.rotation.y=Math.atan2(dx,dz);q.scale.set(1,1-k*.07,l);a=b})})};
/* image néon : on ne garde que les contours lumineux, façon Tron */
let gl,pr,tx,bf,u;
o.post=()=>{if(tr<=0||o.noPost)return;try{if(!gl){gl=ren.getContext();const sh=(t,s)=>{const q=gl.createShader(t);gl.shaderSource(q,s);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(q));return q};pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}"));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec2 s;uniform float k;
vec3 c(vec2 o){return texture2D(t,v+o*s).rgb;}
float e(vec2 o,float r){vec3 a=c(o+vec2(r,0.))-c(o-vec2(r,0.)),b=c(o+vec2(0.,r))-c(o-vec2(0.,r));return sqrt(dot(a,a)+dot(b,b));}
void main(){vec3 m=c(vec2(0.));float hi=max(m.r,max(m.g,m.b)),lo=min(m.r,min(m.g,m.b)),sat=(hi-lo)/(hi+.001);
float E=smoothstep(.3,.75,e(vec2(0.),1.)),g=0.;g+=e(vec2(3.,0.),1.4)+e(vec2(-3.,0.),1.4)+e(vec2(0.,3.),1.4)+e(vec2(0.,-3.),1.4);g=smoothstep(.9,3.2,g);
vec3 h=mix(vec3(.05,.85,1.),clamp((m-lo)/(hi-lo+.001),0.,1.),smoothstep(.45,.75,sat)*.85);
float lum=smoothstep(.62,.95,hi)*smoothstep(.5,.85,sat);
vec3 n=vec3(.004,.01,.035)+m*.05+h*(E*1.15+g*.38)+m*lum*.95;n+=vec3(1.)*pow(E,4.)*.18;
gl_FragColor=vec4(mix(m,n,k),1.);}`));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error("link");tx=gl.createTexture();bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);u={s:gl.getUniformLocation(pr,"s"),k:gl.getUniformLocation(pr,"k"),t:gl.getUniformLocation(pr,"t"),p:gl.getAttribLocation(pr,"p")}}
  const W=gl.drawingBufferWidth,H=gl.drawingBufferHeight;if(gl.bindVertexArray)gl.bindVertexArray(null);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx);gl.copyTexImage2D(gl.TEXTURE_2D,0,gl.RGB,0,0,W,H,0);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(q=>gl.texParameteri(gl.TEXTURE_2D,q[0],q[1]));
  gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);gl.disable(gl.SCISSOR_TEST);gl.viewport(0,0,W,H);gl.useProgram(pr);gl.uniform1i(u.t,0);gl.uniform2f(u.s,(o.px||1)/W,(o.px||1)/H);gl.uniform1f(u.k,tr);gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.enableVertexAttribArray(u.p);gl.vertexAttribPointer(u.p,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);ren.resetState()}catch(e){o.noPost=true;window.NBerr=String(e);try{ren.resetState()}catch(q){}}};
return o})();
