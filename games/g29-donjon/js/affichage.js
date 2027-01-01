"use strict";
/* ---------- décor ---------- */
function fond(){const Z=tuiles(z);for(let y=0;y<RH;y++)for(let x=0;x<RW;x++){const c=R.g[y][x],X=x*T,Y=y*T,k=x+","+y;
 if(c==="W"){const bord=y===0&&x>0&&x<RW-1;rx.drawImage(bord?Z.wall:Z.top,X,Y);continue}
 rx.drawImage(Z.f[(x*7+y*13+R.d.id.charCodeAt(0)*3+z)%11<7?0:(x*5+y*3+R.d.id.charCodeAt(0))%4],X,Y);
 if(c==="#")rx.drawImage(Z.pil,X,Y);else if(c==="o")rx.drawImage(Z.pot,X,Y);else if(c==="r")rx.drawImage(Z.roc,X,Y);else if(c==="x")rx.drawImage(Z.ronce,X,Y);
 else if(c==="t")rx.drawImage(R.t[k]?Z.t1:Z.t0,X,Y);else if(c==="q")rx.drawImage(R.t[k]?Z.q1:Z.q0,X,Y);else if(c==="c")rx.drawImage(sv.cof[rid()]?Z.c1:Z.c0,X,Y);else if(c==="u")rx.drawImage(Z.esc,X,Y);else if(c==="=")rx.drawImage(Z.glace,X,Y);
 else if(c==="~"||c==="w"){const eau=c==="w",a=eau?"#2f6fd6":ZONES[z].h,q=eau?"#4a8cf0":ZONES[z].H;rx.fillStyle=a;rx.fillRect(X,Y,T,T);if(gc(x,y-1)!==c){rx.fillStyle=ZONES[z].W;rx.fillRect(X,Y,T,4);rx.fillStyle=ZONES[z].F;rx.fillRect(X,Y,T,2)}rx.fillStyle=q;const s=(x*5+y*3)%7;rx.fillRect(X+s,Y+7,5,1);rx.fillRect(X+(s+7)%12,Y+12,4,1)}
 else if(/[0-5]/.test(c)&&z===HUB){rx.drawImage(tuiles(+c).esc,X,Y);rx.strokeStyle=ZONES[+c].L;rx.strokeRect(X-.5,Y-.5,T+1,T+1);if(+c>sv.boss.length){rx.fillStyle="#2a1f3e";rx.fillRect(X,Y,T,T);rx.fillStyle=ZONES[+c].w;for(let i=0;i<4;i++)rx.fillRect(X+1+i*4,Y+1,2,14);rx.fillRect(X,Y+6,16,2)}else if(sv.boss.includes(+c)){rx.fillStyle="#ffd23d";rx.fillRect(X+6,Y+6,4,4)}}
 else if(c==="f")rx.drawImage(Z.font,X,Y)}
 for(const q in R.d.doors){const p=R.d.doors[q],[x,y]=dcase[q],X=x*T,Y=y*T,o=ouverte(q),Z0=ZONES[z];
  if(p.ty==="C"&&!o){rx.strokeStyle=COL.k;rx.fillStyle=COL.k;[[5,3],[6,5],[8,6],[7,8],[9,10],[8,12],[4,7],[11,5],[12,11]].forEach(a=>rx.fillRect(X+a[0],Y+a[1],2,2));continue}
  rx.fillStyle=Z0.W;rx.fillRect(X-2,Y-(DIRS[q][0]?2:0),DIRS[q][0]?T:T+4,DIRS[q][0]?T+4:T);rx.fillStyle=Z0.L;if(DIRS[q][1]){rx.fillRect(X-2,Y,2,T);rx.fillRect(X+T,Y,2,T)}else{rx.fillRect(X,Y-2,T,2);rx.fillRect(X,Y+T,T,2)}
  rx.fillStyle=o||p.ty==="D"?Z0.F:"#0c0716";rx.fillRect(X,Y,T,T);
  if(!o){const bs=p.ty==="B";rx.fillStyle=bs?"#7a1f38":"#8a5a2e";rx.fillRect(X+1,Y+1,14,14);rx.fillStyle=bs?"#f0405a":"#c98a4a";rx.fillRect(X+2,Y+2,12,2);rx.fillRect(X+2,Y+12,12,2);rx.fillStyle=bs?"#fff6e4":"#ffd23d";if(bs){rx.fillRect(X+4,Y+5,8,5);rx.fillRect(X+5,Y+10,6,2);rx.fillStyle=COL.k;rx.fillRect(X+5,Y+6,2,2);rx.fillRect(X+9,Y+6,2,2);rx.fillRect(X+7,Y+10,1,2)}else{rx.fillRect(X+5,Y+5,6,6);rx.fillStyle=COL.k;rx.fillRect(X+7,Y+6,2,4)}}}
}
const ombre=(c,x,y,r)=>{c.fillStyle="rgba(10,4,20,.35)";c.fillRect(Math.round(x-r),Math.round(y+2),r*2,2);c.fillRect(Math.round(x-r+1),Math.round(y+1),r*2-2,4)};
const dess=(c,s,x,y,w,h)=>{const W0=w||s.width,H0=h||s.height;c.drawImage(s,Math.round(x-W0/2),Math.round(y-H0),Math.round(W0),Math.round(H0))};
/* anime un gros dessin : l'écrase et l'étire en gardant les pixels */
function monstreD(c,e){const f=e.fl>0?"w":e.gel>0?"i":"n";let y=e.y+4;if(e.boss)return bossD(c,e,f);
 if(e.ap>0&&!e.bul&&Math.floor(e.a*0+t*20)%2)return;
 if(e.t==="s"){const q=e.sa>0?1.18:1+Math.sin(e.a*5)*.07;ombre(c,e.x,e.y,6);dess(c,S.s[f],e.x,y-(e.sa>0?Math.sin(e.sa/.42*3.14)*7:0),16*(2-q),13*q)}
 else if(e.t==="b"){const h=6+Math.sin(e.a*6)*2;ombre(c,e.x,e.y,4);dess(c,(Math.floor(e.a*9)%2?S.bA:S.bB)[f],e.x,y-h)}
 else if(e.t==="m"){ombre(c,e.x,e.y,7);c.save();c.translate(Math.round(e.x),Math.round(e.y));c.rotate(Math.round((e.go?e.a*14:e.a*2)/.4)*.4);c.drawImage(S.m[f],-9,-9);c.restore()}
 else if(e.t==="g"){c.globalAlpha=Math.max(.12,e.al===undefined?1:e.al);dess(c,S.g[f],e.x,y-3+Math.sin(e.a*4)*2);c.globalAlpha=1}
 else if(e.t==="U"){ombre(c,e.x,e.y,8);const q=1+Math.sin(e.a*4)*.05;dess(c,S.bulbe[f],e.x,y+4,20*(2-q),20*q)}
 else{const p=e.t==="n"&&e.att<.35&&!(e.ch>0)?Math.round(rnd(-1,1)):0;ombre(c,e.x,e.y,6);dess(c,S[e.t][f],e.x+p,y-(Math.floor(e.a*6)%2));if(e.t==="n"){const v=DIRS[e.dir];c.fillStyle=COL.k;const sx=Math.round(e.x+v[0]*8),sy=Math.round(e.y-3+v[1]*6);if(v[0]){c.fillRect(sx-2,sy-6,4,12);c.fillStyle="#ffd23d";c.fillRect(sx-1,sy-5,2,10)}else{c.fillRect(sx-6,sy-2,12,4);c.fillStyle="#ffd23d";c.fillRect(sx-5,sy-1,10,2)}}}
 if(e.st>0)etoiles(c,e.x,e.y-14)}
const etoiles=(c,x,y)=>{for(let i=0;i<3;i++){const a=t*6+i*2.1;c.fillStyle="#ffd23d";c.fillRect(Math.round(x+Math.cos(a)*8),Math.round(y+Math.sin(a)*3),2,2)}};
function bossD(c,e,f){let s=S.B[e.n],y=e.y+6,q=1+Math.sin(e.a*3)*.03,x=e.x;if(e.fin)x+=rnd(-2,2);if(e.fin&&Math.floor(t*16)%2)f="w";
 if(e.n===3){for(let i=5;i>0;i--){const v=Math.hypot(e.vx,e.vy)||62,p=e.q[Math.min(69,i*Math.round(13*62/v))];if(p){ombre(c,p[0],p[1]+3,8);dess(c,S.anneau[f],p[0],p[1]+8,22-i,20-i)}}}
 if(e.n===0){q=e.f==="saut"?1.12:e.f==="pause"&&e.c<.3?.82:e.c>.9&&e.f==="pause"?.85:q;y-=e.z}
 if(e.n===2){if(e.f==="ferme"||e.f==="pause")s=S.oeilF;y-=6}
 if(e.n===4&&e.f!=="nue"){c.fillStyle="#3f8f4a";for(let i=0;i<10;i++){const a=i*.628+t;c.fillRect(Math.round(x+Math.cos(a)*25)-1,Math.round(e.y-12+Math.sin(a)*20)-1,4,4)}}
 if((e.f==="frappe"||e.f==="lance"||e.f==="epee")&&e.c<.45)x+=rnd(-1.5,1.5);
 if(e.f==="tp"){c.globalAlpha=Math.abs(e.c-.27)/.27*.9+.05}
 ombre(c,x,e.y+4,e.r-e.z*.1);const W0=s.n.width*(2-q),H0=s.n.height*q;dess(c,s[f],x,y,W0,H0);c.globalAlpha=1;
 if(e.bc){for(let i=0;i<14;i++){const a=i*.449+t*3;c.fillStyle=e.bc==="feu"?(i%2?"#ff8a2a":"#ffd23d"):(i%2?"#bff2ff":"#fff");c.fillRect(Math.round(x+Math.cos(a)*22)-1,Math.round(e.y-13+Math.sin(a)*22)-1,3,3)}}
 if(e.f==="sonne"||e.f==="nue"||e.f==="sonne2")etoiles(c,x,e.y-30)}
function herosD(c){if(P.inv>0&&P.dash<=0&&mode==="jeu"&&Math.floor(P.inv*14)%2&&P.inv<8)return;const m=(K.up||K.down||K.left||K.right)&&P.att<=0?Math.floor(P.pas)%2:0,s=S.heros[P.haut?"d":P.d],f=P.inv>.95&&P.inv<2?"w":"n",X=Math.round(P.x),Y=Math.round(P.y)+4;ombre(c,P.x,P.y+1,5);
 if(P.att>0||P.att2>0)if(P.d==="u")arme(c);
 c.fillStyle=COL.k;if(P.d==="l"||P.d==="r"){c.fillRect(X-4,Y-1,4,m?1:2);c.fillRect(X+1,Y-1,4,m?2:1)}else{c.fillRect(X-4,Y-1,3,m?2:1);c.fillRect(X+1,Y-1,3,m?1:2)}
 c.drawImage(s[f]||s.n,X-8,Y-16+(m?0:1)-1);
 /* petite lanterne */if(!P.haut){const lx=X+(P.d==="l"?-7:P.d==="r"?5:P.d==="u"?-7:5),ly=Y-6;if(P.d!=="u"){c.fillStyle=COL.k;c.fillRect(lx-1,ly-1,4,5);c.fillStyle=Math.sin(t*9)>0?"#ffe45a":"#fff6a0";c.fillRect(lx,ly,2,3)}}
 if((P.att>0||P.att2>0)&&P.d!=="u")arme(c);
 if(K.A&&P.cb>.55){c.fillStyle=Math.floor(t*14)%2?"#fff":"#ffd23d";for(let i=0;i<4;i++){const a=t*8+i*1.57;c.fillRect(Math.round(X+Math.cos(a)*11),Math.round(Y-7+Math.sin(a)*11),2,2)}}
 if(P.haut){const i=P.haut.s.n;c.drawImage(i,X-(i.width>>1),Y-20-i.height);}}
function arme(c){if(P.att<=0)return;const k=1-P.att/(P.tour?.42:.24),base={r:0,d:1.5708,l:3.1416,u:-1.5708}[P.d],a=P.tour?base+k*6.6:base-1.15+Math.min(1,k*1.5)*2.3,X=P.x+Math.cos(a)*5,Y=P.y-4+Math.sin(a)*5,L=P.tour?17:14;
 for(let g=4;g>=0;g--){const q=a-g*.2*(P.tour?1.4:1);c.globalAlpha=g?.32-.06*g:1;for(let i=3;i<L;i++){c.fillStyle=g?"#dff4ff":i<5?"#ffd23d":i%2?"#fff":sv.ep>1?"#ffe45a":"#c3cee6";c.fillRect(Math.round(P.x+Math.cos(q)*(i+4))-1,Math.round(P.y-4+Math.sin(q)*(i+4))-1,2,2)}}c.globalAlpha=1}
const TC={fleche:"#ffe9a0",os:"#fff6e4",goutte:"#5fe08a",caillou:"#c98a35",orbe:"#d9a8ff",petale:"#ff9ac8",flamme:"#ff8a2a"};
function tirD(c,s){const x=Math.round(s.x),y=Math.round(s.y);if(s.k==="disque"){c.save();c.translate(x,y);c.rotate(Math.round(s.a*20)*.785);c.drawImage(S.disque.n,-6,-6);c.restore();return}
 if(s.k==="racine"||s.k==="lave"){const o=s.a>.8;s.r=o&&s.a<1.5?9:0;if(s.a>1.7)s.fin=1;const l=s.k==="lave";if(!o){c.fillStyle=l?"rgba(255,140,40,.5)":"rgba(255,90,160,.5)";const q=3+s.a*7;c.fillRect(x-q,y-1,q*2,3);c.fillRect(x-1,y-q,3,q*2);c.fillRect(x-q*.6,y-q*.6,q*1.2,q*1.2)}else{const h=Math.min(1,(s.a-.8)*9)*(s.a>1.5?Math.max(0,1-(s.a-1.5)*5):1)*18;for(const d of[-5,0,5]){c.fillStyle=COL.k;c.fillRect(x+d-3,y+5-h,5,h);c.fillStyle=l?(d?"#ff8a2a":"#ffe45a"):(d?"#3f8f4a":"#6fd06a");c.fillRect(x+d-2,y+6-h,3,h-2)}}return}
 if(s.k==="feu"||s.k==="glace"||s.k==="flamme"){const g=s.k==="glace";c.fillStyle=COL.k;c.fillRect(x-4,y-4,8,8);c.fillStyle=g?"#7ad8ff":"#ff6a2a";c.fillRect(x-3,y-3,6,6);c.fillStyle=g?"#fff":"#ffe45a";c.fillRect(x-1,y-1,3,3);return}
 if(s.k==="fleche"){const a=Math.atan2(s.vy,s.vx);for(let i=-5;i<5;i++){c.fillStyle=i>2?"#fff":i<-3?"#f0405a":"#a0623a";c.fillRect(Math.round(x+Math.cos(a)*i)-1,Math.round(y+Math.sin(a)*i)-1,2,2)}return}
 const r=s.r>4?4:3;c.fillStyle=COL.k;c.fillRect(x-r-1,y-r,r*2+2,r*2);c.fillRect(x-r,y-r-1,r*2,r*2+2);c.fillStyle=TC[s.k]||"#fff";c.fillRect(x-r,y-r,r*2,r*2);c.fillStyle="#fff";c.fillRect(x-r+1,y-r+1,2,2)}
function scene(c,court){c.drawImage(rcv,0,0);const Z=tuiles(z);
 /* vagues, pics, torches et grilles, animés */
 for(let y=1;y<RH-1;y++)for(let x=1;x<RW-1;x++){const g=R.g[y][x];if(g==="^")c.drawImage(picOn()?Z.p1:Z.p0,x*T,y*T);else if(g==="C"&&0){}else if((g==="~"&&(z===3||z===2||ZONES[z].th===3||ZONES[z].th===2))||g==="w"){const s=Math.floor(t*3+x*3+y*5)%14;c.fillStyle=g==="w"?"#8fc4ff":z===3||ZONES[z].th===3?"#ffe45a":"#ffffff";c.fillRect(x*T+s,y*T+5+(x+y)%3*4,3,1)}else if(g==="$"){ombre(c,x*T+8,y*T+11,6);dess(c,S.M.n,x*T+8,y*T+15+(Math.sin(t*2)>0?1:0))}else if(g==="t"&&R.t[x+","+y]&&Math.random()<.12)FX.push({x:x*T+rnd(6,11),y:y*T+1,vx:0,vy:-18,g:0,l:.4,a:0,c:"#ffd23d",s:1})}
 if(R.ferme)for(const q in R.d.doors){if(!ouverte(q))continue;const[x,y]=dcase[q];c.fillStyle=COL.k;for(let i=0;i<4;i++)DIRS[q][1]?c.fillRect(x*T+1+i*4,y*T,3,T):c.fillRect(x*T,y*T+1+i*4,T,3);c.fillStyle="#c3cee6";for(let i=0;i<4;i++)DIRS[q][1]?c.fillRect(x*T+1+i*4,y*T,1,T):c.fillRect(x*T,y*T+1+i*4,T,1)}
 for(const f of R.feu)if(!f.f){c.fillStyle=f.a>.25?"#ffd23d":"#ff8a2a";for(let i=0;i<5;i++)c.fillRect(f.x*T+rnd(1,12),f.y*T+rnd(0,11),3,5)}
 for(const o of BO){ombre(c,o.x,o.y+2,5);const w=o.a>.6&&Math.floor(o.a*16)%2;dess(c,w?S.bombe.w:S.bombe.n,o.x,o.y+6);c.fillStyle=pick(["#ffd23d","#fff","#ff8a2a"]);c.fillRect(Math.round(o.x+2),Math.round(o.y-9),2,2)}
 for(const d of DR){if(!d.perm&&d.a>7&&Math.floor(d.a*10)%2)continue;const h=d.a<.35&&!d.perm?Math.sin(d.a/.35*3.14)*10:Math.sin((d.a||0)*4)*1.5+1.5;ombre(c,d.x,d.y+2,4);const s=d.k==="item"?S[ITEMS[d.i].id]:S[d.k];if(d.k==="item"){c.fillStyle="rgba(255,240,150,.35)";for(let i=0;i<8;i++){const a=i*.785+t;c.fillRect(Math.round(d.x+Math.cos(a)*13)-1,Math.round(d.y-6+Math.sin(a)*13)-1,3,3)}}dess(c,s.n,d.x,d.y+4-h)}
 const L=E.map(e=>[e.y+(e.boss?6:0),()=>monstreD(c,e)]);if(!court)L.push([P.y,()=>herosD(c)]);L.sort((a,q)=>a[0]-q[0]).forEach(q=>q[1]());
 for(const s of TIR)tirD(c,s);
 for(const f of FX){const k=1-f.a/f.l;if(f.tx)continue;if(f.om){c.globalAlpha=k*.5;const s=S.heros[f.om];c.drawImage(S.heros.d.i&&s.i||s.n,Math.round(f.x)-8,Math.round(f.y)-12);c.globalAlpha=1}else if(f.bo){const r=10+(1-k)*20;c.strokeStyle=k>.5?"#fff":"#ffd23d";c.lineWidth=3;c.beginPath();c.arc(f.x,f.y,r,0,6.3);c.stroke()}else{c.fillStyle=f.c;c.fillRect(Math.round(f.x),Math.round(f.y),f.s,f.s)}}
 nuit(c,court)}
/* pénombre : la lanterne éclaire par paliers, façon vieux jeux */
function nuit(c,court){const n=ZONES[z].nu*(boss?.6:1);dx.globalCompositeOperation="source-over";dx.clearRect(0,0,W,RH*T);dx.fillStyle="rgba(12,4,28,"+n+")";dx.fillRect(0,0,W,RH*T);dx.globalCompositeOperation="destination-out";
 const lum=(x,y,r)=>{for(const[k,a]of[[1,.4],[.74,.5],[.48,.9]]){dx.fillStyle="rgba(0,0,0,"+a+")";const q=Math.round(r*k);for(let j=-q;j<q;j+=2){const w=Math.round(Math.sqrt(q*q-j*j)/2)*2;dx.fillRect(Math.round(x)-w,Math.round(y)+j,w*2,2)}}};
 if(!court)lum(P.x,P.y-4,56+Math.sin(t*7)*1.5);for(const k in R.t){const[x,y]=k.split(",");lum(x*T+8,y*T+4,34+Math.sin(t*8+ +x)*1.5)}for(const s of TIR)if(s.k==="feu"||s.k==="flamme"||s.k==="glace"||s.k==="orbe")lum(s.x,s.y,14);for(const f of R.feu)if(!f.f)lum(f.x*T+8,f.y*T+8,22);
 if(z===HUB)for(let i=0;i<=Math.min(5,sv.boss.length);i++){const q=[[2,2],[5,2],[8,2],[2,6],[5,6],[8,6]][i];lum(q[0]*T+8,q[1]*T+8,18)}
 c.drawImage(dark,0,0)}
/* ---------- écran ---------- */
/* en anglais, le texte est traduit avant d'être coupé en lignes */
const TR=s=>window.nbT&&typeof s==="string"?nbT(s).replace(/’/g,"'"):s;
function T8(s,x,y,c,al,g,noir){s=TR(s);const k=(g||1)*SC;cx.font=8*k+"px PN8,monospace";cx.textAlign=al||"left";cx.textBaseline="top";let X=Math.round(x*SC),Y=Math.round(y*SC);const s0=s;if(/[ÉÈÊ]/.test(s)){s=s.replace(/[ÉÈÊ]/g,"E");if(al==="center"){X-=Math.round(s.length*4*k);cx.textAlign="left"}}if(noir!==0){cx.fillStyle=noir||COL.k;for(const[a,q]of[[1,0],[-1,0],[0,1],[0,-1],[1,1]])cx.fillText(s,X+a*SC,Y+q*SC)}cx.fillStyle=c||"#fff";cx.fillText(s,X,Y);if(s!==s0)for(let i=0;i<s0.length;i++)if("ÉÈÊ".includes(s0[i])){const X0=X+(i*8+2)*k,g0=s0[i]==="È";for(const[f,o]of noir===0?[[c||"#fff",0]]:[[noir||COL.k,SC],[c||"#fff",0]]){cx.fillStyle=f;cx.fillRect(X0+(g0?0:2*k)-o,Y-3*k-o,2*k+2*o,k+2*o);cx.fillRect(X0+k-o,Y-2*k-o,2*k+2*o,k+(o?0:0))}}}
const lignes=(s,n)=>{const o=[];let l="";for(const m of s.split(" ")){if((l+" "+m).trim().length>n){o.push(l);l=m}else l=(l+" "+m).trim()}o.push(l);return o};
function cadre(x,y,w,h,c){b.fillStyle=COL.k;b.fillRect(x,y,w,h);b.fillStyle=c||"#ffd23d";b.fillRect(x+1,y+1,w-2,h-2);b.fillStyle="#1c1030";b.fillRect(x+2,y+2,w-4,h-4)}
function hud(){b.fillStyle="#160d22";b.fillRect(0,0,W,HUD);b.fillStyle=ZONES[z].w;b.fillRect(0,HUD-1,W,1);const n=sv.max/2,petit=n>7;
 for(let i=0;i<n;i++){const s=sv.hp>=i*2+2?S.coeur:sv.hp>=i*2+1?S.coeurD:S.coeurV;b.drawImage(s.n,2+(i%7)*8,petit?(i<7?0:7):4)}
 b.drawImage(S.piece.n,64,4);if(z!==HUB){b.drawImage(S.cle.n,100,4);if(sv.cz[z])b.drawImage(S.cleB.n,125,4)}
 b.fillStyle="#3a2a58";b.fillRect(W-19,0,18,15);if(sv.it.length){const s=S[ITEMS[sv.it[sv.sel]].id].n;b.drawImage(s,W-10-(s.width>>1),7-(s.height>>1));if(P.cd>0){b.fillStyle="rgba(22,13,34,.6)";b.fillRect(W-19,0,18,15)}}
 if(boss){const w=132;b.fillStyle=COL.k;b.fillRect(22,19,w,6);b.fillStyle="#5a1a30";b.fillRect(23,20,w-2,4);b.fillStyle="#f0405a";b.fillRect(23,20,Math.max(0,(w-2)*boss.hp/boss.max),4);b.fillStyle="#ffb0b8";b.fillRect(23,20,Math.max(0,(w-2)*boss.hp/boss.max),1)}}
function rendu(dt){b.setTransform(1,0,0,1,0,0);b.imageSmoothingEnabled=false;b.fillStyle="#0c0716";b.fillRect(0,0,W,H);
 if(mode==="titre"){titre();cx.imageSmoothingEnabled=false;cx.drawImage(buf,0,0,cv.width,cv.height);titreT();return}
 const sx=shake>0?Math.round(rnd(-shake,shake)*.5):0,sy=shake>0?Math.round(rnd(-shake,shake)*.5):0;
 b.save();b.beginPath();b.rect(0,HUD,W,RH*T);b.clip();
 if(trans&&trans.k==="s"){const k=trans.a/.34,q=k*k*(3-2*k),v=DIRS[trans.d];b.translate(0,HUD);b.drawImage(old,Math.round(-v[0]*q*W),Math.round(-v[1]*q*RH*T));b.translate(Math.round(v[0]*(1-q)*W),Math.round(v[1]*(1-q)*RH*T));scene(b)}
 else{b.translate(sx,HUD+sy);scene(b)}b.restore();hud();
 if(trans&&trans.k==="f"){const k=trans.a<.3?trans.a/.3:Math.max(0,1-(trans.a-.3)/.35),r=Math.max(0,(1-k)*110);dx.globalCompositeOperation="source-over";b.fillStyle="#0c0716";for(let y=0;y<H;y+=2){const d=y-(P.y+HUD),w=Math.abs(d)<r?Math.sqrt(r*r-d*d):0;b.fillRect(0,y,Math.max(0,P.x-w),2);b.fillRect(P.x+w,y,W,2)}}
 if(box)cadre(4,H-52,W-8,48);if(carte)carteD();if(mode==="mort"){b.fillStyle="rgba(12,2,20,"+Math.min(.8,P.mt)+")";b.fillRect(0,0,W,H)}if(mode==="fin"){ban=avis=null;b.fillStyle="rgba(20,8,48,.86)";b.fillRect(0,0,W,H);b.drawImage(S.B[5].n,70,34);b.drawImage(S.heros.d.n,80,82)}
 if(flash>0){b.globalAlpha=Math.min(.75,flash*3);b.fillStyle=flashC;b.fillRect(0,0,W,H);b.globalAlpha=1}
 cx.imageSmoothingEnabled=false;cx.drawImage(buf,0,0,cv.width,cv.height);
 T8(String(sv.po),72,4,"#ffd23d","left",1,0);if(z!==HUB)T8(String(sv.cle[z]),110,4,"#fff","left",1,0);if(sv.it.length>1)T8("B",W-28,4,"#8a7ab0","left",1,0);
 for(const f of FX)if(f.tx)T8(f.tx,f.x,f.y+HUD,f.c,"center");
 if(z===HUB&&!box&&!carte&&mode==="jeu")[[2,2],[5,2],[8,2],[2,6],[5,6],[8,6]].forEach((q,i)=>T8(String(i+1),q[0]*T+8,q[1]*T+HUD-9,i<=sv.boss.length?ZONES[i].L:"#5a4a78","center"));
 if(ban){const k=Math.min(1,ban.a*5)*Math.min(1,Math.max(0,(2.4-ban.a)*4));cx.globalAlpha=k;cx.fillStyle="rgba(22,13,34,.82)";cx.fillRect(0,52*SC,W*SC,32*SC);T8(ban.s,W/2,56,"#ff9ab0","center");T8(ban.t,W/2,69,"#ffd23d","center");cx.globalAlpha=1}
 if(avis&&!avis.tr){avis.t=TR(avis.t);avis.tr=1}if(box&&!box.tr){box.t=TR(box.t);box.tr=1}
 if(avis&&!box&&!carte){const k=Math.min(1,(2.2-avis.a)*4),l=lignes(avis.t,20);cx.globalAlpha=Math.max(0,k);cx.fillStyle="rgba(22,13,34,.8)";const y=P.y>90?(boss?30:20):H-14-l.length*11;cx.fillRect(0,(y-3)*SC,W*SC,(l.length*11+4)*SC);l.forEach((s,i)=>T8(s,W/2,y+i*11,"#fff","center"));cx.globalAlpha=1}
 if(box){lignes(box.t.slice(0,Math.floor(box.n)),19).slice(-4).forEach((s,i)=>T8(s,10,H-47+i*10,i===0&&box.t===box.t.toUpperCase()?"#ffd23d":"#fff","left",1,0));if(box.n>=box.t.length&&Math.floor(t*3)%2)T8("A",W-16,H-13,"#ffd23d","left",1,0)}
 if(carte)carteT();
 if(mode==="mort"&&P.mt>.7){T8("TA LANTERNE",W/2,52,"#ff9ab0","center");T8("S'EST ÉTEINTE",W/2,64,"#ff9ab0","center");if(sv.inf){T8("Étage "+sv.etage,W/2,86,"#fff","center",1.5);T8("Record : étage "+record(),W/2,103,"#ffd23d","center")}else{T8("Tu gardes tout ce",W/2,88,"#fff","center");T8("que tu as trouvé.",W/2,99,"#fff","center")}if(P.mt>1.2&&Math.floor(t*2.5)%2)T8(sv.inf?"A : REJOUER":"A : REPARTIR",W/2,117,"#ffd23d","center")}
 if(mode==="fin"){const s=Math.floor(sv.tps),v=Object.keys(sv.vu).length;T8("TU AS GAGNÉ !",W/2,16,"#ffd23d","center");T8("Temps "+Math.floor(s/60)+" min "+s%60+" s",W/2,108,"#fff","center");T8("Salles "+v+"/"+NSALLES,W/2,120,"#fff","center");T8("Défaites "+sv.mort,W/2,132,"#fff","center");T8("Merci d'avoir joué",W/2,148,"#ff9ab0","center")}}
/* ---------- carte de l'étage ---------- */
function carteP(){const D=DJ[z].rooms,xs=Object.values(D).map(r=>r.p[0]),ys=Object.values(D).map(r=>r.p[1]),nx=Math.max(...xs)+1,ny=Math.max(...ys)+1,cw=28,ch=20;return{D,cw,ch,ox:Math.round((W-nx*cw)/2),oy:Math.round(40+(100-ny*ch)/2)}}
function carteD(){b.fillStyle="rgba(16,8,30,.93)";b.fillRect(0,HUD,W,H-HUD);if(z===HUB)return;const C=carteP();for(const k in C.D){const r=C.D[k],vu=sv.vu[z+k],vois=Object.values(r.doors).some(p=>sv.vu[z+p.to]&&p.ty!=="C"||sv.port[p.id]);if(!vu&&!vois)continue;const x=C.ox+r.p[0]*C.cw,y=C.oy+r.p[1]*C.ch;
  if(vu)for(const q in r.doors){const p=r.doors[q];if(p.ty==="C"&&!sv.port[p.id])continue;const v=DIRS[q];b.fillStyle=p.ty==="D"||sv.port[p.id]?ZONES[z].L:p.ty==="B"?"#f0405a":"#ffd23d";b.fillRect(x+13+v[0]*13-2,y+9+v[1]*9-2,4,4)}
  b.fillStyle=COL.k;b.fillRect(x+2,y+2,24,16);b.fillStyle=vu?ZONES[z].w:"#3a2a58";b.fillRect(x+3,y+3,22,14);if(k===R.d.id&&Math.floor(t*4)%2){b.fillStyle="#fff";b.fillRect(x+3,y+3,22,14)}
  if(vu&&r.boss!==undefined){b.fillStyle="#f0405a";b.fillRect(x+10,y+6,8,8)}else if(vu&&r.c&&!sv.cof[z+k]){b.fillStyle="#ffd23d";b.fillRect(x+11,y+7,6,5)}}}
function carteT(){T8(z===HUB?"LE GRAND HALL":sv.inf?"Étage "+sv.etage:ZONES[z].n,W/2,22,"#ffd23d","center");if(z===HUB){T8("Gardiens "+sv.boss.length+"/6",W/2,52,"#fff","center");T8("Salles "+Object.keys(sv.vu).length+"/"+NSALLES,W/2,66,"#fff","center");T8("L'escalier "+Math.min(6,sv.boss.length+1),W/2,90,"#ff9ab0","center");T8("t'attend.",W/2,101,"#ff9ab0","center")}else T8("jaune = coffre",W/2,H-14,"#8a7ab0","center",1,0)}
/* ---------- titre ---------- */
let tit=null;function titre(){if(!tit){tit=mkc(W,H);const c=tit.getContext("2d"),q=["#120726","#1c0c3a","#2a124f","#421b63","#6a2a6e","#a8405f"];q.forEach((k,i)=>{c.fillStyle=k;c.fillRect(0,i*20,W,21)});const r=seedR(5);c.fillStyle="#fff";for(let i=0;i<45;i++)c.fillRect(r()*W|0,r()*80|0,1,1);c.fillStyle="#ffe9b0";for(let j=-9;j<=9;j++){const w=Math.floor(Math.sqrt(81-j*j));c.fillRect(150-w,58+j,w*2,1)}c.fillStyle="#1a0c30";for(let i=0;i<12;i++){const h=20+r()*30;c.fillRect(i*16-4,120-h,18,h+40)}c.fillStyle="#0c0716";c.fillRect(40,84,96,76);for(let i=0;i<8;i++)c.fillRect(40+i*13,76,8,10);c.fillRect(28,66,18,94);c.fillRect(130,66,18,94);[28,36,130,138].forEach(x=>c.fillRect(x,60,6,8));c.fillStyle="#ffb03d";[[34,76],[136,76],[34,96],[136,96]].forEach(p=>c.fillRect(p[0],p[1],5,8));c.fillStyle="#3a1a4a";c.fillRect(72,108,32,52);c.fillStyle="#ff9a3d";c.fillRect(76,112,24,48);c.fillStyle="#ffd97a";c.fillRect(80,118,16,42);c.fillStyle="#241038";c.fillRect(0,150,W,10)}
 b.drawImage(tit,0,0);b.drawImage(S.heros.u.n,80,133);ombre(b,88,147,6);for(let i=0;i<14;i++){const y=150-((t*14+i*23)%110);b.fillStyle=i%2?"#ffd23d":"#ff8a2a";b.fillRect(Math.round(20+i*10.5+Math.sin(t+i)*6),Math.round(y),1,1)}}
function titreT(){T8("LE DONJON",W/2,10,"#ffd23d","center",2,"#5a1230");T8("OUBLIÉ",W/2,31,"#ff7a5a","center",2,"#5a1230")}
