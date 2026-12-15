/* PoP Nebula — moteur d'art cartoon 2D vectoriel (tout est dessiné en code, aucune image).
   Les jeux gardent leurs coordonnées 180x115 ; le canvas est en 720x460 (x4) et on dessine en haute définition. */
(function(){"use strict";
const S=4,W=180,H=115;
const ART=window.ART={S,W,H,lives:-1,flash:0,shake:0,msg:"",top:"",parts:[],pops:[],icon:null};
const TAU=Math.PI*2;
const _k={};ART.edge=(n,v)=>{const r=v&&!_k[n];_k[n]=v;return r};
ART.rnd=(a,b)=>a+Math.random()*(b-a);
let seed=7;ART.srand=s=>{seed=s};ART.r=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
ART.mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return"#"+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,"0")).join("")};
/* ---------- formes de base ---------- */
ART.ell=(c,x,y,rx,ry,fill,stroke,lw,rot)=>{c.beginPath();c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),rot||0,0,TAU);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=lw||.5;c.strokeStyle=stroke;c.stroke()}};
ART.rr=(c,x,y,w,h,r,fill,stroke,lw)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=lw||.5;c.strokeStyle=stroke;c.stroke()}};
ART.poly=(c,pts,fill,stroke,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=lw||.5;c.strokeStyle=stroke;c.lineJoin="round";c.stroke()}};
ART.lg=(c,x0,y0,x1,y1,stops)=>{const g=c.createLinearGradient(x0,y0,x1,y1);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g};
ART.rg=(c,x,y,r0,r1,stops)=>{const g=c.createRadialGradient(x,y,r0,x,y,r1);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g};
ART.shadow=(c,x,y,rx,ry,a)=>ART.ell(c,x,y,rx,ry,"rgba(10,20,30,"+(a==null?.28:a)+")");
ART.glow=(c,x,y,r,col,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col.replace("A",a==null?.9:a));g.addColorStop(1,col.replace("A","0"));c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
ART.heart=(c,x,y,s,fill,stroke)=>{c.beginPath();c.moveTo(x,y+s*.9);c.bezierCurveTo(x-s*1.5,y-s*.1,x-s*.9,y-s*1.1,x,y-s*.35);c.bezierCurveTo(x+s*.9,y-s*1.1,x+s*1.5,y-s*.1,x,y+s*.9);c.closePath();c.fillStyle=fill;c.fill();c.lineWidth=s*.28;c.strokeStyle=stroke||"#3a1030";c.lineJoin="round";c.stroke()};
ART.star=(c,x,y,r,fill,stroke,rot)=>{c.beginPath();for(let i=0;i<10;i++){const a=rot+i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.lineWidth=r*.25;c.strokeStyle=stroke;c.lineJoin="round";c.stroke()}};
ART.eye=(c,x,y,r,look)=>{ART.ell(c,x,y,r,r*1.15,"#fff","#2a1a30",r*.22);ART.ell(c,x+(look||0)*r*.3,y+r*.1,r*.55,r*.68,"#2a1a30");ART.ell(c,x+(look||0)*r*.3-r*.18,y-r*.15,r*.2,r*.2,"#fff")};
/* ---------- décor ---------- */
ART.sky=(c,top,bot)=>{c.fillStyle=ART.lg(c,0,0,0,H,[top,bot]);c.fillRect(0,0,W,H)};
ART.cloud=(c,x,y,s,a)=>{c.save();c.globalAlpha=a==null?.95:a;[[0,0,6],[-5,1.5,4.2],[5,1.5,4.6],[10,2.4,3.2]].forEach(p=>ART.ell(c,x+p[0]*s,y+p[1]*s,p[2]*s,p[2]*s*.8,"#fff"));ART.ell(c,x+2.5*s,y+3*s,11*s,2.4*s,"#fff");c.restore()};
ART.hills=(c,y,amp,col,seedv,freq)=>{ART.srand(seedv||3);c.beginPath();c.moveTo(0,H);const f=freq||.05,ph=ART.r()*6;for(let x=0;x<=W;x+=3)c.lineTo(x,y+Math.sin(x*f+ph)*amp+Math.sin(x*f*2.3+ph*2)*amp*.4);c.lineTo(W,H);c.closePath();c.fillStyle=col;c.fill()};
ART.tree=(c,x,y,r,t,v)=>{ /* arbre rond : (x,y) = pied du tronc */
 const sw=Math.sin((t||0)*1.3+x)*.25;ART.shadow(c,x+1.5,y+1.2,r*1.5,r*.5,.3);
 ART.rr(c,x-1.4,y-6,2.8,7.6,1,ART.lg(c,x-1.4,0,x+1.4,0,["#8a5a32","#5a3a1c"]),"#2e1b0e",.5);
 const col=v?["#2f8f5a","#58c27a","#1d6a42"]:["#2b7f4a","#52b86c","#1c5f3b"],cx=x+sw,cy=y-11;
 [[-4.5,2,6],[4.5,2,6],[0,-2.5,7.4]].forEach(p=>ART.ell(c,cx+p[0],cy+p[1],p[2],p[2]*.92,col[2]));
 [[-4.5,1.4,5.2],[4.5,1.4,5.2],[0,-3,6.6]].forEach(p=>ART.ell(c,cx+p[0],cy+p[1],p[2],p[2]*.9,ART.rg(c,cx+p[0]-p[2]*.3,cy+p[1]-p[2]*.4,0,p[2]*1.1,[col[1],col[0]])));
 ART.ell(c,cx-2,cy-5,2.2,1.2,"rgba(255,255,255,.28)",null,0,-.5);
 c.lineWidth=.55;c.strokeStyle="#124028";c.beginPath();c.ellipse(cx,cy-2.5,7.4,6.8,0,Math.PI*1.1,Math.PI*1.9);c.stroke()};
ART.bush=(c,x,y,s,col)=>{ART.shadow(c,x,y+.5,3.6*s,1*s,.25);[[-2.2,-1.2,2.4],[2.2,-1.2,2.4],[0,-2.2,2.8]].forEach(p=>ART.ell(c,x+p[0]*s,y+p[1]*s,p[2]*s,p[2]*s*.9,col||"#3a9a58","#1c5f3b",.4));ART.ell(c,x-.8*s,y-3*s,1.1*s,.6*s,"rgba(255,255,255,.3)")};
ART.rock=(c,x,y,s)=>{ART.shadow(c,x,y+.6,3*s,.9*s,.3);ART.poly(c,[[x-3*s,y],[x-2.4*s,y-2.2*s],[x-.4*s,y-3.2*s],[x+2*s,y-2.4*s],[x+3*s,y]],ART.lg(c,x,y-3*s,x,y,["#c3c9d6","#8b92a6"]),"#4c5164",.4)};
ART.flower=(c,x,y,col,t)=>{const sw=Math.sin((t||0)*2+x*3)*.3;c.strokeStyle="#2e7a45";c.lineWidth=.4;c.beginPath();c.moveTo(x,y);c.lineTo(x+sw,y-2);c.stroke();for(let i=0;i<5;i++){const a=i*TAU/5;ART.ell(c,x+sw+Math.cos(a)*.9,y-2+Math.sin(a)*.9,.7,.7,col)}ART.ell(c,x+sw,y-2,.55,.55,"#ffe27a")};
/* herbe pré-rendue (rapide) : renvoie un canvas 720x460 */
ART.grassTile=(opts)=>{opts=opts||{};const cv=document.createElement("canvas");cv.width=W*S;cv.height=H*S;const c=cv.getContext("2d");c.scale(S,S);
 c.fillStyle=ART.lg(c,0,0,0,H,[opts.a||"#6fd16a",opts.b||"#3f9a52"]);c.fillRect(0,0,W,H);ART.srand(opts.seed||11);
 for(let i=0;i<38;i++){const x=ART.r()*W,y=ART.r()*H,r=6+ART.r()*16;ART.ell(c,x,y,r,r*.6,ART.r()<.5?"rgba(255,255,255,.07)":"rgba(10,60,40,.10)")}
 for(let i=0;i<260;i++){const x=ART.r()*W,y=ART.r()*H;c.strokeStyle=ART.r()<.5?"rgba(30,100,60,.45)":"rgba(190,255,150,.45)";c.lineWidth=.35;c.beginPath();c.moveTo(x,y);c.lineTo(x-.7,y-1.6);c.moveTo(x,y);c.lineTo(x+.7,y-1.7);c.stroke()}
 return cv};
/* ---------- personnages ---------- */
ART.fox=(c,x,y,face,t,mv,dash,hurt)=>{ /* héros « Roux » : pieds en (x,y) */
 const f=face<0?-1:1,bob=mv?Math.abs(Math.sin(t*13))*.9:Math.sin(t*3)*.25,st=dash?1.25:1;
 ART.shadow(c,x,y+.4,4.4,1.3,.3);c.save();c.translate(x,y-bob);c.scale(f*st,1/st);
 const tail=Math.sin(t*(mv?14:4))*.35;c.save();c.translate(-3.2,-3.2);c.rotate(-.6+tail);
 ART.ell(c,-2.4,-.4,3.2,1.9,ART.lg(c,0,-2,0,2,["#ffa24a","#e9701c"]),"#7a3410",.5,0);ART.ell(c,-4.6,-.4,1.3,1.2,"#fff");c.restore();
 const leg=mv?Math.sin(t*13)*1.1:0;ART.ell(c,-1.5+leg*.4,-.5,1.1,.9,"#7a3410");ART.ell(c,1.8-leg*.4,-.5,1.1,.9,"#7a3410");
 ART.ell(c,0,-3.2,3.9,3.1,ART.lg(c,0,-6,0,0,["#ffa24a","#e9701c"]),"#7a3410",.55);ART.ell(c,.9,-2.4,2.2,1.9,"#fff6e2");
 ART.poly(c,[[-3.6,-6.4],[-2.6,-10.2],[-.7,-7]],"#ff9238","#7a3410",.5);ART.poly(c,[[-3,-7.2],[-2.5,-9],[-1.5,-7.5]],"#ffd0b0");
 ART.poly(c,[[3.6,-6.4],[2.6,-10.2],[.7,-7]],"#ff9238","#7a3410",.5);ART.poly(c,[[3,-7.2],[2.5,-9],[1.5,-7.5]],"#ffd0b0");
 ART.ell(c,0,-5.4,4.4,3.4,ART.lg(c,0,-9,0,-2,["#ffb25e","#ee7a22"]),"#7a3410",.55);
 ART.ell(c,.2,-4,2.5,1.6,"#fff6e2");ART.ell(c,1.7,-4.6,.65,.5,"#2a1a30");
 ART.eye(c,-1.5,-5.8,.95,.7);ART.eye(c,1.7,-5.8,.95,.7);
 if(hurt){c.strokeStyle="#c01830";c.lineWidth=.4;c.beginPath();c.moveTo(-3,-9.4);c.lineTo(-1,-8.6);c.stroke()}
 c.restore()};
ART.wolf=(c,x,y,face,t,chase)=>{const f=face<0?-1:1,bob=Math.abs(Math.sin(t*(chase?11:5)))*.7;
 ART.shadow(c,x,y+.5,4.6,1.3,.3);c.save();c.translate(x,y-bob);c.scale(f,1);
 const tl=Math.sin(t*8)*.3;c.save();c.translate(-3.8,-3.4);c.rotate(-.9+tl);ART.ell(c,-2,0,3,1.6,"#5a6488","#262a44",.5);c.restore();
 ART.ell(c,0,-3.2,4.4,3.2,ART.lg(c,0,-6,0,0,["#8a95bb","#59628a"]),"#262a44",.55);
 ART.poly(c,[[-3.8,-6.6],[-3,-10.6],[-.8,-7.2]],"#6c76a0","#262a44",.5);ART.poly(c,[[3.8,-6.6],[3,-10.6],[.8,-7.2]],"#6c76a0","#262a44",.5);
 ART.ell(c,0,-5.4,4.8,3.4,ART.lg(c,0,-9,0,-2,["#9aa5cb","#646d95"]),"#262a44",.55);
 ART.ell(c,1.6,-4,2.6,1.7,"#c9d0e8");ART.ell(c,2.6,-4.6,.7,.55,"#1a1a2a");
 const gl=.7+.3*Math.sin(t*10);ART.glow(c,-1.2,-6,3,"rgba(255,60,60,A)",gl);ART.glow(c,1.8,-6,3,"rgba(255,60,60,A)",gl);
 ART.poly(c,[[-2.4,-6.6],[-.2,-6],[-2,-5.4]],"#ff3b3b","#400",.3);ART.poly(c,[[.5,-6],[2.7,-6.6],[.7,-5.4]],"#ff3b3b","#400",.3);
 if(chase){ART.poly(c,[[1.2,-3.4],[1.9,-2.2],[2.6,-3.4]],"#fff");ART.poly(c,[[3.1,-3.6],[3.7,-2.4],[4.4,-3.6]],"#fff")}
 c.restore()};
/* ---------- particules & textes flottants ---------- */
ART.burst=(x,y,col,n,sp)=>{for(let i=0;i<(n||8);i++){const a=ART.rnd(0,TAU),v=ART.rnd(.4,1)*(sp||30);ART.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-8,life:ART.rnd(.4,.8),t:0,col:col||"#ffe27a",r:ART.rnd(.5,1.2)})}};
ART.puff=(x,y)=>{for(let i=0;i<4;i++)ART.parts.push({x:x+ART.rnd(-2,2),y:y+ART.rnd(-1,1),vx:ART.rnd(-8,8),vy:ART.rnd(-6,-1),life:.45,t:0,col:"rgba(255,255,255,.7)",r:ART.rnd(1,2)})};
ART.pop=(x,y,txt,col)=>ART.pops.push({x,y,txt,col:col||"#fff3a8",t:0});
function drawParts(c,dt){ART.parts=ART.parts.filter(p=>{p.t+=dt;if(p.t>=p.life)return false;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=40*dt;c.globalAlpha=1-p.t/p.life;ART.ell(c,p.x,p.y,p.r,p.r,p.col);c.globalAlpha=1;return true});
 ART.pops=ART.pops.filter(p=>{p.t+=dt;if(p.t>.9)return false;c.globalAlpha=Math.min(1,(.9-p.t)*3);c.font="bold 6px 'Trebuchet MS',system-ui,sans-serif";c.textAlign="center";c.lineWidth=1.4;c.strokeStyle="#2a1a50";c.lineJoin="round";const yy=p.y-p.t*14;c.strokeText(p.txt,p.x,yy);c.fillStyle=p.col;c.fillText(p.txt,p.x,yy);c.globalAlpha=1;return true})}
ART.gem=(c,x,y,s,col,dk,t)=>{ART.shadow(c,x,y+s*.9,s*.8,s*.25,.25);ART.poly(c,[[x-s*.8,y-s*.2],[x-s*.45,y-s*.8],[x+s*.45,y-s*.8],[x+s*.8,y-s*.2],[x,y+s*.85]],ART.lg(c,x,y-s,x,y+s,[col,dk]),"#1d0f3a",s*.12);ART.poly(c,[[x-s*.45,y-s*.8],[x,y-s*.2],[x+s*.45,y-s*.8]],"rgba(255,255,255,.28)");ART.ell(c,x-s*.35,y-s*.45,s*.14,s*.08,"rgba(255,255,255,.9)",null,0,-.6)};
ART.ski=(c,x,y,lean,t,jump)=>{ART.shadow(c,x,y+(jump||0)+1.5,3.4,1,.2);c.save();c.translate(x,y);c.rotate(lean*.25);ART.rr(c,-3.4,5,2,.9,.4,"#d03a4a","#601020",.3);ART.rr(c,1.4,5,2,.9,.4,"#d03a4a","#601020",.3);ART.rr(c,-2.4,-.5,1.8,5,.8,"#2a6fd0","#102a60",.4);ART.rr(c,.6,-.5,1.8,5,.8,"#2a6fd0","#102a60",.4);ART.ell(c,0,-3.2,3.2,3.4,ART.lg(c,0,-6,0,0,["#ff6b6b","#d02a3a"]),"#601020",.5);ART.ell(c,0,-8.3,2.9,2.8,"#ffd9b0","#7a4a2a",.5);ART.ell(c,0,-9.6,3.2,2,"#2a6fd0","#102a60",.5);ART.ell(c,0,-11.6,1,1,"#fff","#102a60",.3);ART.eye(c,-1,-8.2,.7,0);ART.eye(c,1.2,-8.2,.7,0);c.restore()};

ART.at=(c,x,y,sc,fn)=>{c.save();c.translate(x,y);c.scale(sc,sc);fn();c.restore()};
ART.fillBG=(c,w,h,stops)=>{c.fillStyle=ART.lg(c,0,0,0,h,stops);c.fillRect(0,0,w,h)};
ART.car=(c,col,dk,t,turbo)=>{ART.shadow(c,.8,1,5.2,8.6,.25);if(turbo){ART.glow(c,0,10,7,"rgba(255,180,50,A)",.9);ART.poly(c,[[-2,8],[0,15+Math.sin(t*50)*2],[2,8]],"#ffd24a","#e06a10",.4)}
 [[-4.6,-5],[4.6,-5],[-4.6,5],[4.6,5]].forEach(p=>ART.rr(c,p[0]-1,p[1]-2,2,4,.8,"#222","#000",.3));
 ART.rr(c,-4,-8,8,16,2.6,ART.lg(c,-4,0,4,0,[col,dk]),"#1a1020",.6);ART.rr(c,-3,-8.5,6,3,1.2,"#ffe9a0","#1a1020",.3);
 ART.rr(c,-2.8,-3.5,5.6,5,1.6,ART.lg(c,0,-4,0,2,["#e8fbff","#7ac0ee"]),"#1a1020",.4);ART.rr(c,-3.4,4,6.8,1.1,.5,"rgba(255,255,255,.35)");ART.rr(c,-2.6,7,5.2,1.2,.6,"#ff4a4a","#1a1020",.25)};
ART.coin=(c,t,sp)=>{const w=Math.abs(Math.cos(sp||0));ART.glow(c,0,0,6,"rgba(255,220,90,A)",.5);ART.ell(c,0,0,3.3*(.35+.65*w),3.3,ART.lg(c,0,-3,0,3,["#fff0a0","#e8a010"]),"#7a4a00",.5);if(w>.5){ART.star(c,0,0,1.7,"#fff7c8","#b87a00",0)}};
ART.asteroid=(c,r,sd,a,col)=>{c.save();c.rotate(a||0);c.beginPath();for(let i=0;i<9;i++){const an=i/9*6.283,rr=r*(.8+.22*Math.sin(sd+i*2.3));c.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}c.closePath();c.fillStyle=ART.lg(c,0,-r,0,r,[col||"#b09ac0","#5a4a70"]);c.fill();c.lineWidth=.6;c.strokeStyle="#2a1c3a";c.lineJoin="round";c.stroke();ART.ell(c,r*.25,r*.2,r*.28,r*.22,"rgba(40,20,60,.35)");ART.ell(c,-r*.3,-r*.1,r*.18,r*.14,"rgba(40,20,60,.3)");ART.ell(c,-r*.3,-r*.4,r*.3,r*.14,"rgba(255,255,255,.35)",null,0,-.5);c.restore()};
ART.ufo=(c,t,mv)=>{ART.shadow(c,0,12,8,1.2,.2);ART.glow(c,0,4,12,"rgba(120,255,200,A)",.3);ART.ell(c,0,-2.6,4.4,4.2,ART.lg(c,0,-6,0,0,["rgba(220,255,255,.95)","rgba(120,220,240,.8)"]),"#1a3a5a",.5);ART.ell(c,-1,-4,1.3,.9,"rgba(255,255,255,.8)");
 ART.ell(c,0,-1.2,1.6,1.8,"#8aff6a","#2a6a1a",.35);ART.ell(c,-.5,-1.4,.35,.4,"#222");ART.ell(c,.5,-1.4,.35,.4,"#222");
 ART.ell(c,0,.8,9.5,3.2,ART.lg(c,0,-2,0,4,["#e8f0ff","#8a9cc8"]),"#1a2a5a",.6);ART.ell(c,0,1.8,9.5,1.4,"rgba(40,60,130,.35)");for(let i=-1;i<=1;i++){const on=Math.floor(t*6+i)%2;ART.ell(c,i*5,1,.9,.9,on?"#ffe27a":"#ff9a3a","#7a4a00",.25)}};
ART.robot=(c,f,t,run,air)=>{ART.shadow(c,0,.4,4.4,1,.3);c.save();c.scale(f<0?-1:1,1);const b=run?Math.abs(Math.sin(t*14))*.8:Math.sin(t*3)*.2,lg=run?Math.sin(t*14)*1.2:0;
 ART.rr(c,-2.8+lg*.4,-3.4,2.3,3.4,.8,"#7a88b0","#1d2a50",.4);ART.rr(c,.5-lg*.4,-3.4,2.3,3.4,.8,"#7a88b0","#1d2a50",.4);ART.rr(c,-3.4+lg*.4,-.9,3.4,1.2,.6,"#e0a030","#6a4000",.3);ART.rr(c,.2-lg*.4,-.9,3.4,1.2,.6,"#e0a030","#6a4000",.3);c.translate(0,-b);
 ART.rr(c,-4,-9.5,8,6.6,2,ART.lg(c,0,-10,0,-3,["#d0dcf6","#8a9cc8"]),"#1d2a50",.6);ART.rr(c,-1.6,-8,3.2,2.6,.8,"#ffd24a","#7a5a00",.3);ART.ell(c,0,-6.7,.7,.7,"#d03a3a");
 ART.rr(c,-5.6,-9,1.7,4.4,.8,"#7a88b0","#1d2a50",.35);ART.rr(c,3.9,-9,1.7,4.4,.8,"#7a88b0","#1d2a50",.35);
 c.strokeStyle="#1d2a50";c.lineWidth=.5;c.beginPath();c.moveTo(0,-15.5);c.lineTo(0,-13);c.stroke();ART.ell(c,0,-16,1,1,"#ff4a4a","#601010",.3);
 ART.rr(c,-5.4,-14,10.8,5.6,2.6,ART.lg(c,0,-14,0,-8,["#e6eeff","#9ab0dc"]),"#1d2a50",.6);ART.rr(c,-4,-12.8,8,3.2,1.6,"#1d3a5a","#0a1a2a",.3);
 ART.ell(c,-1.9,-11.2,1.1,1.2,"#7cf0ff");ART.ell(c,1.9,-11.2,1.1,1.2,"#7cf0ff");ART.ell(c,-2.2,-11.5,.35,.35,"#fff");ART.ell(c,1.6,-11.5,.35,.35,"#fff");c.restore()};
ART.gear=(c,r,a,col)=>{c.save();c.rotate(a);c.beginPath();for(let i=0;i<16;i++){const an=i/16*6.283,rr=i%4<2?r:r*.75;c.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}c.closePath();c.fillStyle=ART.lg(c,0,-r,0,r,[col||"#ffe27a","#e0a020"]);c.fill();c.lineWidth=.6;c.strokeStyle="#7a4a00";c.lineJoin="round";c.stroke();ART.ell(c,0,0,r*.38,r*.38,"#5a3a10","#2a1800",.4);ART.ell(c,-r*.3,-r*.35,r*.2,r*.1,"rgba(255,255,255,.6)",null,0,-.5);c.restore()};
ART.boat=(c,tilt,boost,t)=>{const bob=Math.sin(t*3)*.5;c.save();c.translate(0,bob);c.rotate(tilt||0);
 ART.ell(c,0,7.2,10,2.2,"rgba(255,255,255,.5)");if(boost){ART.poly(c,[[-3,8],[0,16],[3,8]],"rgba(255,255,255,.7)")}
 ART.poly(c,[[-9,1],[9,1],[6,7.5],[-6,7.5]],ART.lg(c,0,1,0,8,["#c0823a","#7a4a1c"]),"#3a1c0a",.6);ART.rr(c,-8.2,1,16.4,1.3,.6,"#e8b060");[-4,0,4].forEach(x=>ART.ell(c,x,4.4,.8,.8,"#3a1c0a"));
 ART.rr(c,-.5,-13,1,14,.4,"#5a3a1a","#2a1608",.3);ART.poly(c,[[1,-12],[9,-1],[1,-1]],"#fff","#3a1c0a",.45);ART.poly(c,[[-1,-10],[-8,-1],[-1,-1]],"#f0f0f0","#3a1c0a",.45);ART.poly(c,[[-.5,-13],[3.5,-12],[-.5,-10.5]],"#e03a4a","#601020",.3);
 ART.ell(c,3,-6,1.6,1.6,"#2a2a2a");ART.ell(c,2.6,-6.4,.3,.3,"#fff");c.restore()};

ART.kid=(c,f,t,mv,o)=>{o=o||{};const sh=o.shirt||"#e8374f",sh2=o.shirt2||"#a01830",hair=o.hair||"#6a3a1c",bob=mv?Math.abs(Math.sin(t*13))*.7:Math.sin(t*3)*.2,lg=mv?Math.sin(t*13)*1.3:0;
 ART.shadow(c,0,.4,3.8,1,.3);c.save();c.scale(f<0?-1:1,1);
 ART.rr(c,-2.2+lg*.4,-3.6,1.9,3.8,.8,"#3a4a8a","#1a1a44",.4);ART.rr(c,.3-lg*.4,-3.6,1.9,3.8,.8,"#3a4a8a","#1a1a44",.4);ART.ell(c,-1.4+lg*.4,0,1.5,.8,"#4a2a1a","#1a0a00",.3);ART.ell(c,1.4-lg*.4,0,1.5,.8,"#4a2a1a","#1a0a00",.3);c.translate(0,-bob);
 ART.rr(c,-3,-8.8,6,5.8,2,ART.lg(c,0,-9,0,-3,[sh,sh2]),"#2a0a10",.5);ART.rr(c,-3.5,-7.5,1.4,3.6,.7,"#ffd9b0","#6a3a1a",.3);if(!o.noarm)ART.rr(c,2.1,-7.8,1.4,3.6,.7,"#ffd9b0","#6a3a1a",.3);
 ART.ell(c,0,-11.8,3.8,3.6,"#ffd9b0","#6a3a1a",.5);
 if(o.hat){ART.ell(c,0,-14.2,4.2,2.2,o.hat,"#2a1a00",.45);ART.rr(c,-4.8,-13.2,9.6,1.1,.5,o.hat,"#2a1a00",.4)}else{ART.ell(c,0,-13.6,3.9,2.1,hair,"#2a1000",.45);ART.ell(c,-3.2,-12,1.2,1.8,hair)}
 ART.eye(c,-1.2,-11.6,.85,.6);ART.eye(c,1.8,-11.6,.85,.6);ART.ell(c,.3,-9.9,.9,.45,"#c05a4a");c.restore()};
ART.goblin=(c,t,big,hit)=>{const g=hit?"#fff":big?"#c08a3a":"#5ad04a",d=hit?"#fff":big?"#6a4a1a":"#1d7a2a",s=big?1.5:1,bob=Math.abs(Math.sin(t*8))*.8;ART.shadow(c,0,.4,4.5*s,1.1*s,.3);c.save();c.scale(s,s);c.translate(0,-bob);
 ART.rr(c,-2.6,-3.8,2,3.8,.8,d);ART.rr(c,.6,-3.8,2,3.8,.8,d);ART.rr(c,-3.6,-9.4,7.2,6.4,2.4,ART.lg(c,0,-9,0,-3,[g,d]),"#102a10",.5);ART.rr(c,-3.4,-6.2,6.8,1.4,.5,big?"#8a2a1a":"#e0a030");
 ART.poly(c,[[-3.4,-13],[-8,-13.8],[-3.8,-11]],g,"#102a10",.4);ART.poly(c,[[3.4,-13],[8,-13.8],[3.8,-11]],g,"#102a10",.4);ART.ell(c,0,-12,3.8,3.4,ART.lg(c,0,-15,0,-9,[g,d]),"#102a10",.5);
 ART.ell(c,-1.5,-12.4,1,1.1,"#fff","#102a10",.3);ART.ell(c,1.5,-12.4,1,1.1,"#fff","#102a10",.3);ART.ell(c,-1.4,-12.2,.5,.55,"#c01010");ART.ell(c,1.6,-12.2,.5,.55,"#c01010");
 ART.poly(c,[[-1.6,-10.2],[-1,-9],[-.4,-10.2]],"#fff");ART.poly(c,[[.4,-10.2],[1,-9],[1.6,-10.2]],"#fff");if(big){ART.poly(c,[[-3.5,-14.8],[-2.5,-17],[-1.2,-14.5]],"#eee","#444",.35);ART.poly(c,[[3.5,-14.8],[2.5,-17],[1.2,-14.5]],"#eee","#444",.35)}
 ART.rr(c,-5.6,-8,1.8,4,.8,g,"#102a10",.35);ART.rr(c,3.8,-8,1.8,4,.8,g,"#102a10",.35);c.restore()};
ART.ghost=(c,t,f)=>{const w=Math.sin(t*5)*.6;ART.glow(c,0,-4,10,"rgba(190,210,255,A)",.35);c.save();c.scale(f<0?-1:1,1);c.beginPath();c.moveTo(-4.6,0);c.bezierCurveTo(-5.4,-8,-3,-11,0,-11);c.bezierCurveTo(3,-11,5.4,-8,4.6,0);for(let i=0;i<3;i++){const x0=4.6-i*3.07;c.quadraticCurveTo(x0-.8,2.2+w*(i%2?1:-1),x0-1.53,0)}c.closePath();c.fillStyle=ART.lg(c,0,-11,0,2,["rgba(255,255,255,.95)","rgba(170,190,240,.85)"]);c.fill();c.lineWidth=.55;c.strokeStyle="#4a4a8a";c.lineJoin="round";c.stroke();
 ART.ell(c,-1.7,-7,.95,1.4,"#1a1a3a");ART.ell(c,1.7,-7,.95,1.4,"#1a1a3a");ART.ell(c,-1.4,-7.5,.3,.4,"#fff");ART.ell(c,0,-4.6,1.1,1.4,"#1a1a3a");ART.ell(c,-3.6,-4.6,1,.55,"rgba(255,150,190,.6)");ART.ell(c,3.6,-4.6,1,.55,"rgba(255,150,190,.6)");c.restore()};
ART.crate=(c,w,h)=>{ART.shadow(c,0,.4,w*.6,1,.25);ART.rr(c,-w/2,-h,w,h,.8,ART.lg(c,0,-h,0,0,["#d8a050","#8a5a2a"]),"#3a1c08",.55);c.strokeStyle="#5a3410";c.lineWidth=.5;c.beginPath();c.moveTo(-w/2+.6,-h+.6);c.lineTo(w/2-.6,-.6);c.moveTo(w/2-.6,-h+.6);c.lineTo(-w/2+.6,-.6);c.stroke();ART.rr(c,-w/2,-h,w,1.3,.6,"#f0c878")};
ART.bird=(c,t)=>{const fl=Math.sin(t*12);ART.ell(c,0,0,3.4,2,"#5a4a6a","#1a1020",.45);ART.ell(c,3.2,-1,1.7,1.5,"#7a6a8a","#1a1020",.4);ART.poly(c,[[4.6,-1.2],[7,-.4],[4.6,.1]],"#ffb030","#7a4a00",.3);ART.ell(c,3.6,-1.6,.5,.5,"#fff");ART.ell(c,3.7,-1.6,.22,.22,"#000");
 c.save();c.translate(-.5,-.8);c.rotate(fl*.7);ART.ell(c,-1,-3,1.8,4.4,"#7a6a8a","#1a1020",.4,.2);c.restore()};
/* ---------- décor « DS » : colline contourée, sol herbeux à rayures ondulées ---------- */
ART.dsHills=(c,y,amp,fill,line,seedv,freq)=>{ART.srand(seedv||3);const f=freq||.05,ph=ART.r()*6;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=2)c.lineTo(x,y+Math.sin(x*f+ph)*amp+Math.sin(x*f*2.3+ph*2)*amp*.4);c.lineTo(W,H);c.closePath();c.fillStyle=fill;c.fill();c.lineWidth=.7;c.strokeStyle=line;c.lineJoin="round";c.stroke()};
ART.dsCloud=(c,x,y,s)=>{[[0,0,6],[-5,1.5,4.2],[5,1.5,4.6],[10,2.4,3.2]].forEach(p=>ART.ell(c,x+p[0]*s,y+p[1]*s+.8*s,p[2]*s,p[2]*s*.8,"#b8dcff"));ART.ell(c,x+2.5*s,y+3.8*s,11*s,2.4*s,"#b8dcff");ART.cloud(c,x,y,s,1)};
ART.dsGround=(c,y,soil,stripe,grass,grassHi)=>{
 c.fillStyle=ART.lg(c,0,y,0,H,[soil||"#f4c06a","#e49a42"]);c.fillRect(0,y,W,H-y);
 c.lineWidth=1.3;c.strokeStyle=stripe||"#e8643a";c.lineCap="round";
 for(let r=0;r<4;r++){const yy=y+7+r*6.5;c.beginPath();for(let x=-2;x<=W+2;x+=2)c.lineTo(x,yy+Math.sin(x*.16+r*1.7)*1.6);c.stroke()}
 c.fillStyle="rgba(120,50,10,.14)";c.fillRect(0,y,W,3);
 const g=grass||"#52d04a",d="#1f6e2a",hi=grassHi||"#a6f470";
 c.fillStyle=d;c.fillRect(0,y-2.6,W,6.2);for(let x=-3;x<W+6;x+=5.4)ART.ell(c,x,y+3.4,3.5,4,d);
 c.fillStyle=ART.lg(c,0,y-2,0,y+3,[hi,g]);c.fillRect(0,y-2,W,5);for(let x=-3;x<W+6;x+=5.4)ART.ell(c,x,y+3,2.9,3.4,g);
 c.fillStyle="rgba(255,255,255,.35)";for(let x=-3;x<W+6;x+=5.4)ART.ell(c,x-.8,y-.6,1.4,.55,"rgba(255,255,255,.4)")};
/* ---------- init : même API que PX.init (lives, hurt, msg, top) ---------- */
ART.hurt=msg=>{ART.lives--;if(!PN.ownSfx)try{PNM.sfx("hit")}catch(e){};ART.flash=.25;ART.shake=.3;if(ART.lives<=0)PN.over(msg||"Perdu !")};
ART.init=function(cfg){const ud=cfg.onDraw,os=cfg.onStart,uu=cfg.onUpdate;
 cfg.onStart=function(){ART.flash=0;ART.shake=0;ART.msg="";ART.top="";ART.lives=-1;ART.parts=[];ART.pops=[];os();if(ART.lives>0&&ART.lives<=3){ART.lives=6;ART.max=6}};
 cfg.onUpdate=function(dt){ART.flash-=dt;ART.shake-=dt;uu(dt)};
 cfg.onDraw=function(c,dt){c.save();c.imageSmoothingEnabled=true;
  if(ART.shake>0)c.translate((Math.random()-.5)*ART.shake*18,(Math.random()-.5)*ART.shake*18);
  c.scale(S,S);ud(c,dt);drawParts(c,dt);c.restore();
  /* HUD en pixels */
  if(ART.lives>=0){const nh=Math.max(3,ART.max||3),st=nh>3?25:44,sz=nh>3?9.5:14;for(let i=0;i<nh;i++){ART.heart(c,22+i*st,30,sz,i<ART.lives?ART.lg(c,0,14,0,40,["#ff6b86","#e0243f"]):"#4a3a5a")}}
  c.save();c.textAlign="right";c.font="900 34px 'Trebuchet MS',system-ui,sans-serif";c.lineJoin="round";c.lineWidth=7;c.strokeStyle="#2a1a50";const sc=String(PN.score);
  if(ART.icon){ART.star(c,PN.W-24-c.measureText(sc).width-26,24,15,"#ffd24a","#7a4d00",PN.t*1.5)}
  c.strokeText(sc,PN.W-18,38);c.fillStyle="#fff";c.fillText(sc,PN.W-18,38);
  c.textAlign="center";if(ART.top){c.font="900 24px 'Trebuchet MS',system-ui,sans-serif";c.lineWidth=6;c.strokeText(ART.top,PN.W/2,34);c.fillStyle="#fff";c.fillText(ART.top,PN.W/2,34)}
  if(ART.msg){c.font="900 22px 'Trebuchet MS',system-ui,sans-serif";c.lineWidth=6;c.strokeText(ART.msg,PN.W/2,PN.H-16);c.fillStyle="#ffd978";c.fillText(ART.msg,PN.W/2,PN.H-16)}
  if(ART.flash>0){c.fillStyle="rgba(224,40,60,"+ART.flash*1.1+")";c.fillRect(0,0,PN.W,PN.H)}
  c.restore()};
 PN.init(cfg)};
})();
