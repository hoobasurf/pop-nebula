"use strict";
/* Les six gardiens. e.f : étape en cours, e.c : chrono de l'étape */
const mkBoss=n=>{const hp=Math.round([16,24,22,26,30,44][n]*(sv.inf?1+(sv.etage-1)*.12:1)),e={boss:1,n,t:"B",x:88,y:52,hp,max:hp,a:0,c:1.6,f:"pause",r:[15,16,15,13,17,12][n],h:[10,14,12,10,14,14][n],d:[1,2,1,2,1,2][n],col:["#5fe08a","#ffd27a","#c8a0ff","#ff7a3d","#ff9ac8","#d9a8ff"][n],kx:0,ky:0,ap:1.3,z:0,nb:0};
 if(n===1)e.garde=(x,y,par)=>e.f!=="sonne"&&par!=="bombe";
 if(n===2)e.garde=(x,y,par)=>e.f!=="ouvert"&&e.f!=="sonne"&&par!=="disque";
 if(n===3){e.q=[];for(let i=0;i<70;i++)e.q.push([88,52]);e.vx=60;e.vy=40}
 if(n===4){e.y=50;e.garde=(x,y,par)=>e.f!=="nue"&&par!=="feu"||E.some(q=>q.bul&&!q.mort)}
 if(n===5)e.garde=(x,y,par)=>(e.bc==="feu"&&par!=="glace")||(e.bc==="glace"&&par!=="feu");
 return e};
const angP=e=>Math.atan2(P.y-e.y,P.x-e.x),rage=e=>1-e.hp/e.max;
const onde=(e,n,v,k,o)=>{for(let i=0;i<n;i++)tire(e.x,e.y-6,i/n*6.283+(o||0),v,k||"os")};
const appelle=(c,x,y)=>{if(E.filter(q=>!q.mort).length>5)return;const m=monstre(c,clamp(x,26,150),clamp(y,26,118),null);m.ap=.6;E.push(m);part(m.x,m.y,10,["#fff",m.col],60)};
function iaBoss(e,dt){e.a+=dt;e.fl-=dt;e.inv-=dt;if(e.ap>0){e.ap-=dt;return}if(e.gel>0){e.gel=Math.min(e.gel,.7)-dt;if(e.gel>0)return}e.c-=dt;const g=rage(e),D=dist(e,P);
 const va=(f,c)=>{e.f=f;e.c=c;e.i=1};
 if(e.n===0){/* ROI GELÉE : saute sur toi, éclate en petites gelées */
  if(e.f==="pause"&&e.c<=0){va("saut",.75);e.tx=clamp(P.x,34,142);e.ty=clamp(P.y,38,116);e.ox=e.x;e.oy=e.y;sfx("jump")}
  else if(e.f==="saut"){const k=1-Math.max(0,e.c)/.75;e.x=e.ox+(e.tx-e.ox)*k;e.y=e.oy+(e.ty-e.oy)*k;e.z=Math.sin(k*3.1416)*46;if(e.c<=0){e.z=0;va("pause",1.15-g*.55);shake=5;sfx("boom");part(e.x,e.y+4,16,["#5fe08a","#c8ffcf"],90);if(g>.33)onde(e,g>.66?10:6,70,"goutte",e.a);if(g>.3&&e.nb<1||g>.6&&e.nb<2){e.nb++;appelle("s",e.x-24,e.y);appelle("s",e.x+24,e.y)}}}
 }else if(e.n===1){/* GOLEM : la bombe l'ouvre, l'épée le finit */
  if(e.f==="sonne"){if(e.c<=0)va("marche",2)}
  else if(e.f==="pause"){if(e.c<=0)va("marche",2.2)}
  else if(e.f==="marche"){const a=angP(e);bouge(e,Math.cos(a)*(20+g*14)*dt,Math.sin(a)*(20+g*14)*dt,{vol:1,r:15,h:10});if(e.c<=0)va(Math.random()<.5?"lance":"frappe",.7)}
  else if(e.f==="lance"){if(e.c<=0){const a=angP(e);for(const o of g>.5?[-.45,-.15,.15,.45]:[-.25,.25])tire(e.x,e.y-14,a+o,92,"caillou",{r:5});sfx("bump");va("marche",1.8-g*.6)}}
  else if(e.f==="frappe"){if(e.c<=0){shake=7;sfx("boom");onde(e,g>.5?14:9,80,"caillou");va("marche",2-g*.6)}}
 }else if(e.n===2){/* ŒIL : fermé il ne craint rien, sauf le disque */
  e.x+=(88+Math.sin(e.a*.7)*48-e.x)*dt*2.2;e.y+=(56+Math.sin(e.a*1.3)*24-e.y)*dt*2.2;
  if(e.f==="sonne"){if(e.c<=0)va("ferme",1.6)}
  else if(e.f==="pause"){if(e.c<=0)va("ferme",1.6)}
  else if(e.f==="ferme"){if((e.tt=(e.tt||0)-dt)<=0){e.tt=.62-g*.25;tire(e.x,e.y-4,e.a*2.4,70,"orbe");tire(e.x,e.y-4,e.a*2.4+3.14,70,"orbe")}if(e.c<=0){va("ouvert",1.7);sfx("beep")}}
  else if(e.f==="ouvert"){if(e.i&&e.c<1.2){e.i=0;const a=angP(e);for(const o of g>.5?[-.5,-.25,0,.25,.5]:[-.3,0,.3])tire(e.x,e.y-4,a+o,100,"orbe");sfx("missile");if(g>.4&&Math.random()<.5)appelle("b",e.x,e.y+16)}if(e.c<=0)va("ferme",2.6-g)}
 }else if(e.n===3){/* VER : la tête craint tout, le corps rien. Fonce à travers avec la cape */
  const v=62+g*46;let a=Math.atan2(e.vy,e.vx),w=angP(e)-a;w=Math.atan2(Math.sin(w),Math.cos(w));a+=clamp(w,-1,1)*dt*(1.3+g);const nx=e.x+Math.cos(a)*v*dt,ny=e.y+Math.sin(a)*v*dt;e.vx=Math.cos(a)*v;e.vy=Math.sin(a)*v;if(nx<30||nx>146)e.vx*=-1;else e.x=nx;if(ny<34||ny>118)e.vy*=-1;else e.y=ny;
  e.q.unshift([e.x,e.y]);e.q.length=70;
  for(let i=1;i<=5;i++){const s=e.q[Math.min(69,i*Math.round(13*62/v))];if(s&&Math.hypot(P.x-s[0],P.y-s[1])<12)blesse(1,s[0],s[1])}
  if(e.c<=0){e.c=2.6-g*1.2;const a2=angP(e);for(const o of g>.5?[-.5,-.25,0,.25,.5]:[-.28,0,.28])tire(e.x,e.y-4,a2+o,88,"flamme");sfx("fire");if(g>.35)for(let i=0;i<3;i++)TIR.push({k:"lave",x:rnd(26,150),y:rnd(28,118),vx:0,vy:0,a:0,d:1,r:0,tr:1})}
 }else if(e.n===4){/* REINE : brûle les trois bulbes, puis frappe */
  if(e.f==="pause"){if(e.c<=0){for(const q of[[36,100],[88,112],[140,100]]){const m={t:"U",bul:1,x:q[0],y:q[1],hp:2,d:1,col:"#6fd06a",r:9,h:6,a:0,kx:0,ky:0,ap:.4};m.garde=(x,y,par)=>par!=="feu";E.push(m);part(q[0],q[1],10,["#6fd06a","#ff6aa8"],60)}va("garde",1);sfx("pad")}}
  else if(e.f==="garde"){const viv=E.filter(q=>q.bul&&!q.mort).length;if(!viv){va("nue",5.2);sfx("go");shake=4;avis={t:"Elle est sans défense !",a:0}}else if(e.c<=0){e.c=1.7-g*.7;const m=Math.random();if(m<.55){const a=angP(e);for(const o of[-.4,-.2,0,.2,.4])tire(e.x,e.y-4,a+o,78,"petale")}else for(let i=0;i<4;i++)TIR.push({k:"racine",x:i?rnd(26,150):P.x,y:i?rnd(66,118):P.y,vx:0,vy:0,a:0,d:1,r:0,tr:1});sfx("missile")}}
  else if(e.f==="nue"){if(e.c<=0){va("pause",.8);onde(e,12,70,"petale")}}
 }else{/* ROI OUBLIÉ : change de bouclier, il faut le bon pouvoir */
  if(!e.p2&&e.hp<=e.max*.5){e.p2=1;shake=8;flash=.3;flashC="#c06aff";sfx("boom");avis={t:"Le roi s'énerve !",a:0};onde(e,14,80,"orbe")}
  if(e.f==="pause"&&e.c<=0){e.bc=null;const l=["epee","orbes","appel","feu","glace"];let f;do f=pick(l);while(f===e.df);e.df=f;va("tp",.55);e.nx=f==="epee"?clamp(P.x+(P.x>88?-46:46),30,146):88;e.ny=f==="epee"?clamp(P.y,40,112):50;sfx("pad")}
  else if(e.f==="tp"){e.inv=.1;if(e.i&&e.c<.27){e.i=0;e.x=e.nx;e.y=e.ny;part(e.x,e.y-8,12,["#c06aff","#fff"],60)}if(e.c<=0){va(e.df,e.df==="epee"?.5:e.df==="orbes"?2:e.df==="appel"?.8:4.2);if(e.df==="feu"||e.df==="glace"){e.bc=e.df;avis={t:e.bc==="feu"?"Bouclier de feu : gèle-le !":"Bouclier de glace : brûle-le !",a:0}}}}
  else if(e.f==="epee"){if(e.c<=0){const a=angP(e);e.vx=Math.cos(a)*215;e.vy=Math.sin(a)*215;va("fonce",.45);sfx("turbo")}}
  else if(e.f==="fonce"){if(!bouge(e,e.vx*dt,e.vy*dt,{vol:1,r:10,h:8})||e.c<=0){va("pause",e.p2?.7:1.1)}}
  else if(e.f==="orbes"){if((e.tt=(e.tt||0)-dt)<=0){e.tt=e.p2?.17:.24;tire(e.x,e.y-10,e.a*3.1,84,"orbe");if(e.p2)tire(e.x,e.y-10,-e.a*3.1,84,"orbe")}if(e.c<=0)va("pause",1.3)}
  else if(e.f==="appel"){if(e.i){e.i=0;appelle(pick(["k","g","i"]),40,100);appelle(pick(["k","b","s"]),136,100)}if(e.c<=0)va("pause",1)}
  else{const a=angP(e);if(e.bc)bouge(e,Math.cos(a)*(26+(e.p2?14:0))*dt,Math.sin(a)*(26+(e.p2?14:0))*dt,{vol:1,r:10,h:8});if((e.tt=(e.tt||0)-dt)<=0){e.tt=.9;tire(e.x,e.y-10,a,86,e.f==="feu"?"flamme":"orbe")}if(e.c<=0){e.bc=null;va("pause",1)}}
 }
 if(!(e.n===0&&e.z>12)&&e.f!=="tp"&&Math.hypot(P.x-e.x,P.y-e.y)<e.r+3&&!(e.n===1&&e.f==="sonne")&&!(e.n===4&&e.f==="nue"))blesse(e.d,e.x,e.y)}
/* effets propres aux gardiens quand ils sont touchés */
const _fr=frappe;frappe=function(e,d,x,y,par){if(e.boss&&e.n===0&&e.z>12)return 0;
 if(e.boss&&e.n===1&&par==="bombe"&&e.f!=="sonne"){e.f="sonne";e.c=3.4;avis={t:"Sonné ! Frappe-le !",a:0}}
 if(e.boss&&e.n===2&&par==="disque"&&e.f!=="sonne"){e.f="sonne";e.c=2.4;avis={t:"Étourdi ! Frappe-le !",a:0}}
 if(e.boss&&e.n===5&&e.bc&&(e.bc==="feu"?par==="glace":par==="feu")){e.bc=null;e.f="sonne2";e.c=1.8;shake=5;sfx("explode");e.gel=0;d=4;part(e.x,e.y-8,20,["#fff","#7af0ff","#ff8a2a"],100)}
 return _fr(e,d,x,y,par)};
function finBoss(e){E.forEach(q=>{if(q!==e&&!q.mort){q.mort=1;part(q.x,q.y,8,["#fff",q.col],70)}});TIR=TIR.filter(s=>s.moi);boss=null;e.fin=1;e.fa=0;stop=.25;flash=.4;flashC="#fff";sfx("boom");try{PNM.stop()}catch(x){}
 P.inv=9;if(!sv.boss.includes(e.n)){sv.boss.push(e.n);if(!sv.inf)try{localStorage.setItem("pnDonjonRel",Math.min(6,(+localStorage.getItem("pnDonjonRel")||0)+1))}catch(x){}}sv.po+=20;if(sv.inf){const L=[0,1,2,3,4].filter(i=>!has(i));sv.prix=L.length&&(sv.etage<3||Math.random()<.75)?pick(L):sv.max<24?-1:null}else sv.max+=2;save()}
function mortBoss(e,dt){e.fa+=dt;shake=3;if(Math.random()<.5){part(e.x+rnd(-16,16),e.y+rnd(-22,8),10,["#ffd23d","#fff",e.col],90);sfx("explode")}
 if(e.fa>1.7){E=[];P.inv=.5;sv.hp=sv.inf?Math.min(sv.max,sv.hp+6):sv.max;R.ferme=false;sv.ok[rid()]=1;fin(true);flash=.35;flashC="#fff";sfx("go");
  if(sv.inf){R.g[4][5]="u";if(sv.prix!=null)DR.push(sv.prix<0?{x:88,y:56,k:"coeurG",perm:1}:{x:88,y:56,k:"item",i:sv.prix,perm:1});if(Math.hypot(P.x-88,P.y-72)<14)P.esc=1;fond();musique(ZONES[z].mu)}
  else if(e.n<5){R.g[4][5]="u";DR.push({x:88,y:56,k:"item",i:e.n,perm:1});if(Math.hypot(P.x-88,P.y-72)<14)P.esc=1;fond();musique(ZONES[z].mu)}
  else{sv.gagne=1;musique("plaine");setTimeout(()=>dit("Le Roi Oublié s'incline. La lumière revient dans le donjon...",()=>{mode="fin";fini=0;sfx("life")}),700)}save()}}
