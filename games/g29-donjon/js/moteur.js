"use strict";
const $=i=>document.getElementById(i),cv=$("cv"),cx=cv.getContext("2d"),buf=mkc(W,H),b=buf.getContext("2d"),rcv=mkc(W,RH*T),rx=rcv.getContext("2d"),old=mkc(W,RH*T),ox=old.getContext("2d"),dark=mkc(W,RH*T),dx=dark.getContext("2d");
const sfx=n=>{try{window.PNM&&PNM.sfx(n)}catch(e){}},musique=n=>{try{if(window.PNM&&PNM.ctx||window.PNM&&PNM.ensure()){PNM.stop();PNM.start(n)}}catch(e){}};
const K={up:0,down:0,left:0,right:0,A:0},KEY="pnDonjon1";
let SC=3,mode="titre",R=null,z=HUB,P,E=[],TIR=[],FX=[],DR=[],BO=[],t=0,shake=0,stop=0,flash=0,flashC="#fff",trans=null,box=null,ban=null,boss=null,carte=0,fini=0,swing=0,muet=0,avis=null;
let sv=null;
const neuf=()=>({it:[],sel:0,hp:6,max:6,po:0,cle:[0,0,0,0,0,0],cz:[0,0,0,0,0,0],port:{},cof:{},ok:{},vu:{},boss:[],ep:1,mort:0,tps:0,z:HUB,r:"a",intro:0});
const save=()=>{if(sv.inf&&sv.hp<=0)return;try{localStorage.setItem(sv.inf?KEY2:KEY,JSON.stringify(sv))}catch(e){}},charge=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){return null}};
let morts={};/* monstres battus depuis le dernier passage au Grand Hall */
/* dureté : l'étage du grand donjon, ou la profondeur en infini */
const dur=()=>sv.inf?Math.min(5,sv.etage-1):z;
const rid=()=>z+R.d.id,has=i=>sv.it.includes(i);
const dist=(a,c)=>Math.hypot(a.x-c.x,a.y-c.y);
const part=(x,y,n,cols,sp,g)=>{for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(.3,1)*(sp||60);FX.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(g?40:0),g:g||0,l:rnd(.25,.6),a:0,c:pick(cols),s:pick([1,2,2])})}};
const texteV=(x,y,s,c)=>FX.push({x,y,vx:0,vy:-22,g:0,l:.8,a:0,c:c||"#fff",tx:s});
/* ---------- salles ---------- */
function charS(zz,id,dir,sp){
 const d=DJ[zz].rooms[id];z=zz;const g=[];for(let y=0;y<RH;y++){g.push([]);for(let x=0;x<RW;x++)g[y].push(x&&y&&x<RW-1&&y<RH-1?d.g[y-1][x-1]:"W")}
 R={d,g,t:{},lit:0,feu:[]};E=[];TIR=[];DR=[];BO=[];boss=null;const k0=rid();const ok=sv.ok[k0];
 for(let y=1;y<RH-1;y++)for(let x=1;x<RW-1;x++){const c=g[y][x];
  if("sbkamgin".includes(c)){g[y][x]=".";const id2=k0+x+y;if(!morts[id2]&&!(d.k==="e"&&ok))E.push(monstre(c,x*T+8,y*T+8,id2))}
  else if(c==="c"){if(d.k&&!ok&&!sv.cof[k0])g[y][x]="C"}/* coffre encore caché */
  else if(c==="t"&&ok&&d.k==="t")R.t[x+","+y]=1;else if(c==="q"&&ok&&d.k==="q")R.t[x+","+y]=1;
  else if("ro".includes(c)&&morts[k0+x+y])g[y][x]=".";
  else if(c==="x"&&sv.ok["x"+k0])g[y][x]="."}
 R.ferme=!!(d.k&&!ok);if(d.k==="e"&&!E.length&&!ok)resolu();
 if(d.boss!==undefined){if(sv.boss.includes(d.boss)){g[4][5]="u";if(sv.inf){if(sv.prix!=null)DR.push(sv.prix<0?{x:88,y:56,k:"coeurG",perm:1}:{x:88,y:56,k:"item",i:sv.prix,perm:1})}else if(!has(d.boss)&&d.boss<5)DR.push({x:88,y:56,k:"item",i:d.boss,perm:1})}else{boss=E[0]=mkBoss(d.boss);R.ferme=true}}
 const pos={d:[88,24],u:[88,122],r:[24,74],l:[152,74]}[dir]||sp;
 P.x=pos[0];P.y=pos[1];P.sx=P.x;P.sy=P.y;P.dash=0;P.att=0;P.kx=P.ky=0;
 if(sv.vu[k0]===undefined){sv.vu[k0]=1;if(z!==HUB)scoreSalles++}
 sv.z=z;sv.r=id;save();fond();
 if(boss){ban={t:NBOSS[d.boss],s:"GARDIEN",a:0};sfx("boom");musique("chasse")}
}
let scoreSalles=0;
/* sans la cartouche : le premier donjon en entier. Ceux qui étaient déjà plus loin gardent tout */
const libre=()=>SUITE.a(27)||!!(sv&&!sv.inf&&sv.boss.length>1)||(()=>{const c=charge();return !!(c&&c.boss&&c.boss.length>1)})()||record()>0;
const suite=()=>{K.up=K.down=K.left=K.right=K.A=0;SUITE.montre(27,"La suite est dans la cartouche !","Il reste 5 donjons, 5 gardiens et le Donjon Infini. Trouve la cartouche Donjon Oublié dans une boîte pour tout ouvrir. Ta partie est gardée.","Revenir au jeu")};
function entrer(zz,id){/* escaliers : fondu */trans={k:"f",a:0,go(){const o=z;if(zz===HUB){morts={};charS(HUB,"a",null,[88,88]);if(o!==HUB)sv.hp=Math.max(sv.hp,2)}else{const d=DJ[zz].rooms[id],i=d.m.replace(/\|/g,"").indexOf("u");charS(zz,id,null,[(i%9+1)*T+8,(Math.floor(i/9)+1)*T+8]);P.esc=1}musique(ZONES[zz].mu);if(zz!==HUB)ban={t:ZONES[zz].n.toUpperCase(),s:"ÉTAGE "+(zz+1),a:0}}};sfx("pad")}
function resolu(){R.ferme=false;sv.ok[rid()]=1;for(const l of R.g)l.forEach((c,x)=>{if(c==="C"){l[x]="c";const y=R.g.indexOf(l);part(x*T+8,y*T+8,14,["#ffe45a","#fff"],70)}});/* si le coffre apparaît sous les pieds, on fait un pas de côté */
 if(boite(P.x,P.y,5,4,{j:1}))cherche:for(let r=3;r<40;r+=2)for(let i=0;i<16;i++){const q=i*.3927,x=P.x+Math.cos(q)*r,y=P.y+Math.sin(q)*r;if(x>20&&x<156&&y>20&&y<124&&!boite(x,y,5,4,{j:1})){P.x=x;P.y=y;break cherche}}
 sfx("go");flash=.15;flashC="#fff6c0";save();fond()}
const dcase={u:[5,0],d:[5,8],l:[0,4],r:[10,4]};
const ouverte=q=>{const p=R.d.doors[q];return p&&(p.ty==="D"||sv.port[p.id])};
function solide(px,py,o){const x=Math.floor(px/T),y=Math.floor(py/T);o=o||{};
 if(x<0||y<0||x>=RW||y>=RH)return !o.j;const c=R.g[y][x];
 if(c==="W"){if(!o.j)return true;for(const q in dcase)if(dcase[q][0]===x&&dcase[q][1]===y)return R.ferme||!ouverte(q);return true}
 if(o.vol)return false;
 if(c==="~"||c==="w")return !o.dash;
 if("MSBf#roxtqc$".includes(c))return c!=="$"||true;return false}
const boite=(x,y,r,h,o)=>solide(x-r,y-h,o)||solide(x+r-.01,y-h,o)||solide(x-r,y+h-.01,o)||solide(x+r-.01,y+h-.01,o);
function bouge(e,vx,vy,o){const r=o.r||5,h=o.h||4;let ok=true;const n=Math.ceil(Math.max(Math.abs(vx),Math.abs(vy))/3)||1;
 for(let i=0;i<n;i++){if(!boite(e.x+vx/n,e.y,r,h,o))e.x+=vx/n;else ok=false;if(!boite(e.x,e.y+vy/n,r,h,o))e.y+=vy/n;else ok=false}return ok}
const caseA=(x,y)=>[Math.floor(x/T),Math.floor(y/T)],gc=(x,y)=>(R.g[y]||"")[x];
/* ce qu'une case devient quand on la touche */
function brise(x,y,par){const c=gc(x,y);if(c==="o"&&par!=="glace"){R.g[y][x]=".";morts[rid()+x+y]=1;part(x*T+8,y*T+8,9,["#c8683a","#ef9a5e","#8a3a20"],70,200);sfx("bump");butin(x*T+8,y*T+8,.45);fond();return 1}
 if(c==="r"&&par==="bombe"){R.g[y][x]=".";morts[rid()+x+y]=1;part(x*T+8,y*T+8,10,["#6e6888","#a09ac0","#2c2740"],80,200);fond();return 1}
 if(c==="x"&&par==="feu"){if(!R.feu.some(f=>f.x===x&&f.y===y))R.feu.push({x,y,a:0});return 1}
 if(c==="t"&&par==="feu"&&!R.t[x+","+y]){R.t[x+","+y]=1;sfx("fire");fond();verifT("t");return 1}
 if(c==="q"&&!R.t[x+","+y]&&par!=="bombe"){R.t[x+","+y]=1;sfx("gem");part(x*T+8,y*T+6,10,["#fff6a0","#fff"],60);fond();verifT("q");return 1}
 if(c==="w"&&par==="glace"){R.g[y][x]="=";part(x*T+8,y*T+8,4,["#fff","#bff2ff"],30);fond();return 1}
 if(c==="W"&&par==="bombe")for(const q in dcase){const p=R.d.doors[q];if(p&&p.ty==="C"&&!sv.port[p.id]&&Math.abs(dcase[q][0]-x)<1&&Math.abs(dcase[q][1]-y)<1){sv.port[p.id]=1;save();part(x*T+8,y*T+8,20,[ZONES[z].w,ZONES[z].L,"#fff"],90,160);sfx("go");fond();return 1}}
 return 0}
function verifT(k){if(R.d.k!==k||!R.ferme)return;for(let y=1;y<RH-1;y++)for(let x=1;x<RW-1;x++)if(gc(x,y)===k&&!R.t[x+","+y])return;resolu()}
function butin(x,y,p){if(Math.random()>p)return;const h=sv.hp<sv.max&&Math.random()<(sv.hp<=2?.6:.35);DR.push({x,y,k:h?"coeur":"piece",a:0,vy:-60})}
/* ---------- joueur ---------- */
const VX={l:-1,r:1,u:0,d:0},VY={l:0,r:0,u:-1,d:1};
function blesse(d,x,y){if(P.inv>0||P.dash>0||box||trans||fini||mode!=="jeu")return;sv.hp-=d;P.inv=1.1;const a=Math.atan2(P.y-y,P.x-x);P.kx=Math.cos(a)*170;P.ky=Math.sin(a)*170;shake=5;stop=.07;flash=.18;flashC="#f0405a";sfx("hit");part(P.x,P.y-4,8,["#f0405a","#fff"],80);if(navigator.vibrate)try{navigator.vibrate(30)}catch(e){}
 if(sv.hp<=0){sv.hp=0;ban=avis=null;mode="mort";P.mt=0;sv.mort++;sfx("over");try{PNM.stop()}catch(e){}if(sv.inf)finInf();else save();fin(false)}}
const fin=w=>{try{parent!==window&&parent.postMessage({t:"over",score:scoreSalles+sv.boss.length*5,win:w||scoreSalles>=5},"*")}catch(e){}};
function boutonA(){if(mode==="titre"){return}
 if(mode==="mort"){if(P.mt>1.2){if(sv.inf)lanceInf(true);else revient()}return}if(mode==="fin"){return}
 if(box){if(box.n<box.t.length)box.n=box.t.length;else{const f=box.fin;box=null;f&&f()}return}
 if(carte){carte=0;return}if(trans)return;
 const fx=P.x+VX[P.d]*13,fy=P.y+VY[P.d]*13,[cx0,cy0]=caseA(fx,fy),c=gc(cx0,cy0);
 if(c==="c"&&!sv.cof[rid()])return coffre(cx0,cy0);
 if(c==="$")return marchand();
 if(P.att<=0){P.att=.24;P.cb=0;swing++;sfx("jump")}}
function relacheA(){if(P&&P.cb>.55&&mode==="jeu"&&!box&&!trans){P.att=.42;P.tour=1;swing++;sfx("turbo");shake=2}if(P)P.cb=0}
function boutonB(){if(mode!=="jeu"||box||trans||P.cd>0)return;if(!sv.it.length){avis={t:"Bats un gardien pour gagner un pouvoir !",a:0};return}
 const i=sv.it[sv.sel],ax=VX[P.d],ay=VY[P.d];
 if(i===0){if(BO.length>1)return;BO.push({x:P.x+ax*12,y:P.y+ay*10,a:0});P.cd=.35;sfx("bump")}
 else if(i===1){if(TIR.some(q=>q.k==="disque"))return;let vx=(K.right?1:0)-(K.left?1:0),vy=(K.down?1:0)-(K.up?1:0);if(!vx&&!vy){vx=ax;vy=ay}const n=Math.hypot(vx,vy);TIR.push({k:"disque",x:P.x+vx*8,y:P.y-3+vy*8,vx:vx/n*190,vy:vy/n*190,a:0,moi:1,vus:[]});P.cd=.15;P.att2=.15;sfx("jump")}
 else if(i===2){let vx=(K.right?1:0)-(K.left?1:0),vy=(K.down?1:0)-(K.up?1:0);if(!vx&&!vy){vx=ax;vy=ay}const n=Math.hypot(vx,vy);P.dash=.24;P.dv=0;P.dx=vx/n*245;P.dy=vy/n*245;P.cd=.5;swing++;sfx("turbo")}
 else{TIR.push({k:i===3?"feu":"glace",x:P.x+ax*10,y:P.y-3+ay*10,vx:ax*150,vy:ay*150,a:0,moi:1});P.cd=.32;P.att2=.15;sfx(i===3?"fire":"pad")}}
function boutonX(){if(mode!=="jeu"||box||sv.it.length<2)return;sv.sel=(sv.sel+1)%sv.it.length;sfx("beep");avis={t:ITEMS[sv.it[sv.sel]].n,a:.6}}
function boutonY(){if(mode!=="jeu"||box||trans)return;carte=carte?0:1;sfx("beep")}
const dit=(t,f,ic)=>{box={t,n:0,fin:f,ic}};
function coffre(x,y){const id=rid();sv.cof[id]=1;fond();sfx("life");const c=R.d.c;part(x*T+8,y*T+4,16,["#ffe45a","#fff"],70);
 if(c==="K"){sv.cle[z]++;P.haut={s:S.cle,a:0};avis={t:"Une clé !",a:0}}
 else if(c==="Z"){sv.cz[z]=1;P.haut={s:S.cleB,a:0};dit("LA CLÉ DU GARDIEN ! Trouve la porte au crâne et prépare-toi.")}
 else if(c==="H"){sv.max+=2;sv.hp=sv.max;P.haut={s:S.coeurG,a:0};dit("UN CŒUR DE PLUS ! Tu avais bien caché ta curiosité.")}
 else if(c==="S"){sv.ep=2;P.haut={s:S.epee,a:0};dit("L'ÉPÉE ROYALE ! Tes coups font deux fois plus mal.")}
 else{sv.po+=25;P.haut={s:S.piece,a:0};avis={t:"25 pièces !",a:0}}save()}
function marchand(){const prix=sv.max>=20?0:40+((sv.achat||0)*30);if(!prix)return dit("Marchand : je n'ai plus rien pour toi. Bonne chance !");
 if(sv.po<prix)return dit("Marchand : un cœur de plus pour "+prix+" pièces. Il t'en manque "+(prix-sv.po)+".");
 dit("Marchand : un cœur de plus pour "+prix+" pièces ? Marché conclu !",()=>{sv.po-=prix;sv.achat=(sv.achat||0)+1;sv.max+=2;sv.hp=sv.max;P.haut={s:S.coeurG,a:0};sfx("life");save()})}
function revient(){sv.hp=sv.max;mode="jeu";fini=0;morts={};scoreSalles=0;const zz=sv.z;if(zz===HUB)charS(HUB,"a",null,[88,88]);else entrer(zz,"a");musique(ZONES[zz].mu)}
function joueur(dt){
 P.inv-=dt;P.cd-=dt;P.att2-=dt;if(P.haut){P.haut.a+=dt;if(P.haut.a>1.1&&!box)P.haut=null;return}
 let vx=(K.right?1:0)-(K.left?1:0),vy=(K.down?1:0)-(K.up?1:0);
 if(P.att>0){P.att-=dt;if(P.att<=0)P.tour=0}
 if(K.A&&P.att<=0){P.cb+=dt;if(P.cb>.55&&P.cb-dt<=.55)sfx("beep")}
 if(P.dash>0){P.dash-=dt;bouge(P,P.dx*dt,P.dy*dt,{j:1,dash:1,h:4});
  /* après un trou, la cape s'arrête dès qu'on retrouve le sol */{const c=gc(...caseA(P.x,P.y));if(c==="~"||c==="w")P.dv=1;else if(P.dv&&!boite(P.x,P.y,5,4,{j:1}))P.dash=0}FX.push({x:P.x,y:P.y,vx:0,vy:0,g:0,l:.22,a:0,om:P.d});
  if(P.dash<=0){const[cx0,cy0]=caseA(P.x,P.y),c=gc(cx0,cy0);let v=c==="~"||c==="w";
   if(v||boite(P.x,P.y,5,4,{j:1})){/* se recale sur le bord le plus proche */let best=null;for(let r=2;r<=9&&!best;r+=1)for(const[a,q]of[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]])if(!boite(P.x+a*r,P.y+q*r,5,4,{j:1})){best=[P.x+a*r,P.y+q*r];break}
    if(best){P.x=best[0];P.y=best[1]}else{sfx("over");part(P.x,P.y,10,[ZONES[z].H,"#fff"],50);P.x=P.sx;P.y=P.sy;P.inv=0;blesse(1,P.x,P.y+1);P.kx=P.ky=0}}}
 }else{
  if(vx||vy){const n=Math.hypot(vx,vy);if(P.att<=0&&!(K.A&&P.cb>.2)){if(!(vx&&vy)||(P.d==="l"&&vx>0)||(P.d==="r"&&vx<0)||(P.d==="u"&&vy>0)||(P.d==="d"&&vy<0))P.d=vx&&!vy?(vx>0?"r":"l"):vy&&!vx?(vy>0?"d":"u"):P.d==="l"||P.d==="r"?(vx>0?"r":"l"):(vy>0?"d":"u")}
   const v=(P.att>0?26:K.A&&P.cb>.4?54:80)*dt/n,x0=P.x,y0=P.y;bouge(P,vx*v,vy*v,{j:1,h:4});P.pas+=dt*9;
   /* glisse sur les coins */if(P.x===x0&&P.y===y0||(!vy&&P.x===x0)||(!vx&&P.y===y0)){if(vx&&!vy){const o=((P.y-T/2)%T+T)%T;for(const s of[-1,1])if(!boite(P.x+vx*3,P.y+s*7,5,4,{j:1})){bouge(P,0,s*50*dt,{j:1,h:4});break}}else if(vy&&!vx)for(const s of[-1,1])if(!boite(P.x+s*7,P.y+vy*3,5,4,{j:1})){bouge(P,s*50*dt,0,{j:1,h:4});break}}
   pousse(vx,vy)}
  if(Math.abs(P.kx)+Math.abs(P.ky)>8){bouge(P,P.kx*dt,P.ky*dt,{h:4});P.kx*=Math.pow(.002,dt);P.ky*=Math.pow(.002,dt)}
 }
 /* pics, escaliers, fontaine */
 const[tx,ty]=caseA(P.x,P.y+2),c=gc(tx,ty);
 if(c==="^"&&picOn()&&P.dash<=0)blesse(1,tx*T+8,ty*T+8);
 const esc=c==="u"||(z===HUB&&/[0-5]/.test(c||""));if(!esc)P.esc=0;else if(!P.esc&&!trans){P.esc=1;if(c==="u"){if(sv.inf)descend();else entrer(HUB,"a")}else{const n=+c;if(n>0&&!libre())suite();else if(n<=sv.boss.length)entrer(n,"a");else{avis={t:"Fermé : bats d'abord le gardien "+n+".",a:0}}}}
 /* sortie par une porte */
 for(const q in DIRS){const o=q==="u"?P.y<5:q==="d"?P.y>RH*T-5:q==="l"?P.x<5:P.x>W-5;if(o&&R.d.doors[q]&&!trans){ox.clearRect(0,0,W,RH*T);scene(ox,true);const to=R.d.doors[q].to;charS(z,to,q);trans={k:"s",a:0,d:q};return}}
}
const picOn=()=>t%2.2>1.1;
function pousse(vx,vy){for(const q in dcase){const p=R.d.doors[q];if(!p||R.ferme||ouverte(q))continue;const[x,y]=dcase[q];if(Math.hypot(P.x-(x*T+8),P.y-(y*T+8))<17&&(DIRS[q][0]&&vx===DIRS[q][0]||DIRS[q][1]&&vy===DIRS[q][1])){
  if(p.ty==="L"){if(sv.cle[z]>0){sv.cle[z]--;sv.port[p.id]=1;sfx("gem");part(x*T+8,y*T+8,12,["#ffd23d","#fff"],60);save();fond()}else if(!avis)avis={t:"Fermé à clé. Cherche un coffre !",a:0}}
  else if(p.ty==="B"){if(sv.cz[z]){sv.port[p.id]=1;sfx("boom");shake=4;part(x*T+8,y*T+8,20,["#f0405a","#ffd23d"],70);save();fond()}else if(!avis)avis={t:"Il faut la clé du gardien.",a:0}}
  else if(p.ty==="C"&&!avis)avis={t:has(0)?"Ce mur est fissuré... une bombe ?":"Ce mur est fissuré...",a:0}}}}
/* coups d'épée : arc devant soi, ou tour complet */
function epee(){if(P.att<=0&&P.dash<=0)return;const r=P.tour?25:20,px=P.x+(P.tour?0:VX[P.d]*11),py=P.y-3+(P.tour?0:VY[P.d]*11),hr=P.tour?25:P.dash>0?12:13;
 for(const e of E)if(e.sw!==swing&&!e.mort&&Math.hypot(e.x-px,(e.y-(e.h||4))-py)<hr+(e.r||6)){e.sw=swing;frappe(e,sv.ep*(P.tour?2:1),P.x,P.y,P.dash>0?"cape":"epee")}
 if(P.dash>0)return;for(const q of P.tour?[[1,0],[-1,0],[0,1],[0,-1]]:[[VX[P.d],VY[P.d]]]){const[x,y]=caseA(P.x+q[0]*14,P.y+q[1]*14);if("oq".includes(gc(x,y)||" "))brise(x,y,"epee")}
 for(const s of TIR)if(!s.moi&&s.pare!==0&&Math.hypot(s.x-px,s.y-py)<hr){s.fin=1;part(s.x,s.y,5,["#fff","#ffd23d"],50);sfx("bump")}}
function frappe(e,d,x,y,par){if(e.mort||e.inv>0)return 0;
 if(e.garde&&e.garde(x,y,par)){sfx("bump");part((e.x+x)/2,(e.y+y)/2-4,6,["#fff","#ffd23d"],70);const a=Math.atan2(P.y-e.y,P.x-e.x);if(par==="epee"){P.kx=Math.cos(a)*110;P.ky=Math.sin(a)*110}e.inv=.15;return 0}
 e.hp-=d;e.fl=.12;e.inv=e.boss?.12:.1;stop=Math.max(stop,e.boss?.04:.05);sfx("stomp");part(e.x,e.y-6,6,["#fff",e.col||"#ffd23d"],80);
 if(!e.boss){const a=Math.atan2(e.y-y,e.x-x);e.kx=Math.cos(a)*190;e.ky=Math.sin(a)*190}
 if(par==="disque")e.st=1.4;if(par==="glace")e.gel=2.6;
 if(e.hp<=0){e.mort=1;if(e.boss)finBoss(e);else{sfx("explode");shake=Math.max(shake,2);part(e.x,e.y-5,16,["#fff",e.col||"#ffd23d","#ffe9a0"],100);if(e.id)morts[e.id]=1;butin(e.x,e.y,.55);if(R.d.k==="e"&&R.ferme&&!E.some(q=>!q.mort&&q.t!=="m"))setTimeout(()=>{if(R.ferme&&R.d.k==="e")resolu()},350)}}
 return 1}
/* ---------- monstres ---------- */
const MT={s:[2,1,"#4fd672"],b:[1,1,"#8a5ad6"],k:[3,1,"#fff6e4"],a:[2,1,"#3f9a5a"],m:[999,1,"#c3cee6"],g:[3,1,"#e6ecff"],i:[2,1,"#ff5a3a"],n:[5,2,"#c3cee6"]};
function monstre(c,x,y,id){const m=MT[c],e={t:c,x,y,id,hp:m[0]+(c==="b"||c==="m"?0:sv.inf?Math.floor((sv.etage-1)/3):z>2&&z<6?1:0),d:m[1]+(sv.inf&&sv.etage>7?1:0),col:m[2],a:rnd(0,2),dir:"d",vx:0,vy:0,kx:0,ky:0,r:7,h:4,att:.8,x0:x,y0:y,ap:.5};
 if(c==="m")e.garde=()=>true;
 if(c==="n")e.garde=(px,py,par)=>{if(par!=="epee"||e.st>0||e.gel>0||e.rp>0)return false;const dx0=px-e.x,dy0=py-e.y,q=Math.abs(dx0)>Math.abs(dy0)?(dx0>0?"r":"l"):(dy0>0?"d":"u");return q===e.dir};
 if(c==="g")e.garde=()=>e.al<.4;return e}
const tire=(x,y,a,v,k,o)=>TIR.push(Object.assign({k:k||"os",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,a:0,d:1},o||{}));
function ia(e,dt){e.a+=dt;e.fl-=dt;e.inv-=dt;if(e.ap>0){e.ap-=dt;return}
 if(Math.abs(e.kx)+Math.abs(e.ky)>8){bouge(e,e.kx*dt,e.ky*dt,{vol:e.t==="b"||e.t==="g"});e.kx*=Math.pow(.001,dt);e.ky*=Math.pow(.001,dt)}
 if(e.gel>0){e.gel-=dt;return}if(e.st>0){e.st-=dt;return}
 const D=dist(e,P),A=Math.atan2(P.y-e.y,P.x-e.x),q=Math.abs(P.x-e.x)>Math.abs(P.y-e.y)?(P.x>e.x?"r":"l"):(P.y>e.y?"d":"u");
 if(e.t==="s"){e.att-=dt;if(e.att<=0){const a=Math.random()<.6?A:rnd(0,6.28);e.vx=Math.cos(a)*66;e.vy=Math.sin(a)*66;e.sa=.42;e.att=rnd(.9,1.6)}if(e.sa>0){e.sa-=dt;bouge(e,e.vx*dt,e.vy*dt,{})}}
 else if(e.t==="b"){const w=Math.sin(e.a*2.1)*1.6;const v=D<70?44:26;bouge(e,Math.cos(A+w)*v*dt,Math.sin(A+w)*v*dt,{vol:1})}
 else if(e.t==="k"){if(D<84){if(e.cw>0){e.cw-=dt;bouge(e,Math.cos(A+e.cs)*38*dt,Math.sin(A+e.cs)*38*dt,{})}else if(!bouge(e,Math.cos(A)*38*dt,Math.sin(A)*38*dt,{})&&Math.random()<dt*3){e.cw=.6;e.cs=Math.random()<.5?1.3:-1.3}e.m=1}else{e.att-=dt;if(e.att<=0){const p=pick([[1,0],[-1,0],[0,1],[0,-1],[0,0]]);e.vx=p[0]*28;e.vy=p[1]*28;e.att=rnd(.6,1.4)}bouge(e,e.vx*dt,e.vy*dt,{})}}
 else if(e.t==="a"){e.att-=dt;e.dir=q;if(e.att<=0){if(Math.min(Math.abs(P.x-e.x),Math.abs(P.y-e.y))<14||dur()>3){tire(e.x,e.y-3,dur()>3?A:Math.atan2(VY[q],VX[q]),95,"fleche");sfx("bump");e.att=1.7}else e.att=.2}else if(e.att<.9&&D<44)bouge(e,-Math.cos(A)*30*dt,-Math.sin(A)*30*dt,{})}
 else if(e.t==="m"){if(!e.go){for(const d in DIRS){const[ax,ay]=DIRS[d];if(ax?Math.abs(P.y-e.y)<9&&(P.x-e.x)*ax>0:Math.abs(P.x-e.x)<9&&(P.y-e.y)*ay>0){e.go=1;e.vx=ax*135;e.vy=ay*135;sfx("jump");break}}}else if(e.go===1){if(!bouge(e,e.vx*dt,e.vy*dt,{h:6,r:6})){e.go=2;shake=Math.max(shake,1.5);sfx("bump")}}else{const a=Math.atan2(e.y0-e.y,e.x0-e.x);if(Math.hypot(e.x0-e.x,e.y0-e.y)<2){e.x=e.x0;e.y=e.y0;e.go=0}else{e.x+=Math.cos(a)*36*dt;e.y+=Math.sin(a)*36*dt}}}
 else if(e.t==="g"){const c=e.a%4.4;e.al=c<2.6?1:c<3?1-(c-2.6)*2.2:c<4?.12:.12+(c-4)*2.2;const v=e.al<.4?46:30;bouge(e,Math.cos(A)*v*dt,Math.sin(A)*v*dt,{vol:1})}
 else if(e.t==="i"){e.att-=dt;if(e.att<=0){e.att=2;for(const o of dur()>4?[-.3,0,.3]:[0])tire(e.x,e.y-5,A+o,74,"flamme");sfx("fire");const p=rnd(0,6.28);e.vx=Math.cos(p)*34;e.vy=Math.sin(p)*34}if(e.att<1.4)bouge(e,(e.vx||0)*dt,(e.vy||0)*dt,{})}
 else if(e.t==="n"){if(e.ch>0){e.ch-=dt;const v=DIRS[e.dir];if(!bouge(e,v[0]*110*dt,v[1]*110*dt,{}))e.ch=0;if(e.ch<=0)e.rp=1}else if(e.rp>0)e.rp-=dt;else{e.att-=dt;if(e.att>.35){if((e.tq=(e.tq||0)-dt)<=0){e.dir=q;e.tq=.45}const v=DIRS[e.dir];if(!bouge(e,v[0]*32*dt,v[1]*32*dt,{})&&e.tq<.4){/* bloqué : contourne */const o=v[0]?[P.y>e.y?"d":"u",P.y>e.y?"u":"d"]:[P.x>e.x?"r":"l",P.x>e.x?"l":"r"];e.dir=o[Math.random()<.75?0:1];e.tq=rnd(.5,.9)}}else if(e.att<=0){e.ch=.42;e.att=rnd(1.6,2.4);sfx("jump")}}}
 if(e.d&&!(e.al<.4)&&Math.hypot(P.x-e.x,P.y-e.y)<(e.t==="b"?9:11))blesse(e.d,e.x,e.y)}
/* ---------- tirs, bombes, butin ---------- */
function tirs(dt){for(const s of TIR){s.a+=dt;
  if(s.k==="disque"){if(s.a>.42||s.ret){s.ret=1;const a=Math.atan2(P.y-3-s.y,P.x-s.x);s.vx=Math.cos(a)*220;s.vy=Math.sin(a)*220;if(Math.hypot(P.x-s.x,P.y-3-s.y)<9)s.fin=1}
   for(const d of DR)if(!d.perm&&dist(d,s)<11){d.x=s.x;d.y=s.y}}
  if(s.ac)s.vx+=s.ac*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;const[x,y]=caseA(s.x,s.y),c=gc(x,y);
  if(s.moi){for(const e of E)if(!e.mort&&!(s.vus&&s.vus.includes(e))&&Math.hypot(e.x-s.x,e.y-(e.h||4)-s.y)<(e.r||7)+5){if(e.t==="g"&&e.al<.4)continue;const d=s.k==="feu"?2:s.k==="glace"?1:1;frappe(e,e.boss&&s.k==="feu"?2:d,s.x-s.vx*.05,s.y-s.vy*.05,s.k);if(s.vus){s.vus.push(e);if(e.boss)s.ret=1}else s.fin=1}
   if(c==="w"&&s.k==="glace")brise(x,y,"glace");if(c==="w"&&s.k==="feu"){}
   if(c&&"oxtq#rcCMSf$".includes(c)){if(brise(x,y,s.k)&&s.k!=="disque")s.fin=1;else if(c!=="C"){if(s.k==="disque"){if(c!=="o")s.ret=1}else s.fin=1}}
   if(!c||c==="W"){if(s.k==="disque"){if(!s.ret){s.ret=1;sfx("bump")}}else{s.fin=1;brise(x,y,s.k)}}
   if(s.k==="feu"&&Math.random()<.5)FX.push({x:s.x,y:s.y,vx:rnd(-8,8),vy:-14,g:0,l:.3,a:0,c:pick(["#ff8a2a","#ffd23d"]),s:2});if(s.k==="glace"&&Math.random()<.5)FX.push({x:s.x,y:s.y,vx:rnd(-10,10),vy:rnd(-10,10),g:0,l:.3,a:0,c:"#dff4ff",s:1})}
  else{if(!c||c==="W"||(!s.tr&&c&&"#rqtoc".includes(c)))s.fin=1;if(Math.hypot(P.x-s.x,P.y-3-s.y)<(s.r||4)+4&&!s.fin){if(P.dash<=0){blesse(s.d,s.x-s.vx*.1,s.y-s.vy*.1);if(!s.tr)s.fin=1}}}
  if(s.a>4)s.fin=1;if(s.fin&&s.k!=="disque")part(s.x,s.y,4,[s.k==="glace"?"#bff2ff":s.k==="feu"||s.k==="flamme"?"#ff8a2a":"#fff"],40)}
 TIR=TIR.filter(s=>!s.fin);
 for(const o of BO){o.a+=dt;if(o.a>1){o.fin=1;sfx("explode");shake=6;flash=.08;flashC="#ffe9a0";part(o.x,o.y,30,["#ffd23d","#ff8a2a","#fff","#76829f"],130);FX.push({x:o.x,y:o.y,vx:0,vy:0,g:0,l:.25,a:0,bo:1});
   for(const e of E)if(!e.mort&&Math.hypot(e.x-o.x,e.y-o.y)<26+(e.r||6))frappe(e,4,o.x,o.y,"bombe");if(Math.hypot(P.x-o.x,P.y-o.y)<22)blesse(1,o.x,o.y);
   const[x,y]=caseA(o.x,o.y);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)brise(x+i,y+j,"bombe");for(const[i,j]of[[0,-2],[0,2],[-2,0],[2,0]])if(gc(x+i,y+j)==="W")brise(x+i,y+j,"bombe")}}
 BO=BO.filter(o=>!o.fin);
 for(const f of R.feu){f.a+=dt;if(!f.p&&f.a>.22){f.p=1;for(const q of[[1,0],[-1,0],[0,1],[0,-1]])if(gc(f.x+q[0],f.y+q[1])==="x")brise(f.x+q[0],f.y+q[1],"feu")}if(f.a>.5&&!f.f){f.f=1;R.g[f.y][f.x]=".";fond();for(const e of E)if(!e.boss&&!e.mort&&Math.hypot(e.x-f.x*T-8,e.y-f.y*T-8)<16)frappe(e,2,f.x*T+8,f.y*T+8,"feu")}if(Math.random()<.4)FX.push({x:f.x*T+rnd(2,14),y:f.y*T+rnd(2,12),vx:0,vy:-24,g:0,l:.35,a:0,c:pick(["#ff8a2a","#ffd23d","#fff6e4"]),s:2})}
 if(R.feu.length&&R.feu.every(f=>f.f)){R.feu=[];if(!R.g.some(l=>l.includes("x"))){sv.ok["x"+rid()]=1;save()}}
 for(const d of DR){d.a=(d.a||0)+dt;if(d.a>.25&&Math.hypot(P.x-d.x,P.y-d.y)<12){d.fin=1;if(d.k==="coeur"){sv.hp=Math.min(sv.max,sv.hp+2);sfx("life");texteV(d.x,d.y-6,"+1","#ff8fa0")}else if(d.k==="piece"){const n=sv.inf?Math.min(6,sv.etage+1):z<6?1+z:1;sv.po+=n;sfx("coin");texteV(d.x,d.y-6,"+"+n,"#ffd23d")}else if(d.k==="item"){sv.prix=null;gagne(d.i)}else if(d.k==="coeurG"){sv.prix=null;sv.max+=2;sv.hp=sv.max;sfx("life");P.haut={s:S.coeurG,a:0}}save()}if(!d.perm&&d.a>9)d.fin=1}
 DR=DR.filter(d=>!d.fin)}
function gagne(i){if(!sv.it.includes(i))sv.it.push(i);sv.sel=sv.it.indexOf(i);P.d="d";P.haut={s:S[ITEMS[i].id],a:-1};sfx("life");flash=.3;flashC="#fff";part(P.x,P.y-16,30,["#ffe45a","#fff"],90);save();dit(ITEMS[i].n+" ! "+ITEMS[i].t+(sv.inf?" L'escalier descend plus bas...":i<4?" L'étage "+(i+2)+" est ouvert.":" Le dernier étage est ouvert."))}
