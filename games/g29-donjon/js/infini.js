"use strict";
/* DONJON INFINI : chaque étage est tiré au hasard, puis vérifié avant d'être joué (portes, clés et coffres atteignables) */
const INF=7,KEY2="pnDonjonInf",KEYR="pnDonjonRec";
ZONES[INF]=Object.assign({},ZONES[0]);DJ[INF]={rooms:{a:{id:"a",z:INF,p:[0,0],m:"",g:[],doors:{}}},links:""};
const record=()=>{try{return +localStorage.getItem(KEYR)||0}catch(e){return 0}};
const PORTE={u:[4,0],d:[4,6],l:[0,3],r:[8,3]};
/* cases atteignables depuis une porte, avec les pouvoirs qu'on a */
function atteint(g,de){const V=new Set(),Q=[],add=(x,y)=>{const s=x+","+y;if(x>=0&&y>=0&&x<9&&y<7&&!V.has(s)){V.add(s);Q.push([x,y])}},ok=c=>c!==undefined&&(".^osbkamgin".includes(c)||(c==="r"&&has(0))||(c==="x"&&has(3))||(c==="w"&&has(4))),vide=c=>c==="~"||c==="w",at=(x,y)=>(g[y]||"")[x];
 if(ok(at(...de)))add(...de);while(Q.length){const[x,y]=Q.shift();for(const[a,q]of[[1,0],[-1,0],[0,1],[0,-1]]){if(ok(at(x+a,y+q)))add(x+a,y+q);if(has(2))for(let n=2;n<4;n++){let v=1;for(let i=1;i<n;i++)if(!vide(at(x+a*i,y+q*i)))v=0;if(v&&ok(at(x+a*n,y+q*n)))add(x+a*n,y+q*n)}}}return V}
const cote=(V,x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,q])=>V.has((x+a)+","+(y+q)));
/* une salle est bonne si toutes ses portes se rejoignent, et si coffre, torches et cristaux sont à portée */
function bonne(g,ds){for(const d of ds){const s=PORTE[d];if(!".^o".includes(g[s[1]][s[0]]))return false}const V=atteint(g,PORTE[ds[0]]);for(const d of ds)if(!V.has(PORTE[d].join()))return false;
 for(const d of ds)if(!atteint(g,PORTE[d]).has(PORTE[ds[0]].join()))return false;
 for(let y=0;y<7;y++)for(let x=0;x<9;x++)if("ct".includes(g[y][x])&&!cote(V,x,y))return false;
 for(let y=0;y<7;y++)for(let x=0;x<9;x++)if((has(1)||has(3)||has(4)?"skn":"sknai").includes(g[y][x])&&!V.has(x+","+y))return false;return V}
const melange=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const monstresDe=e=>["s","b","k","s","k"].concat(e>1?["a","b"]:[],e>2?["g","i"]:[],e>3?["n","m"]:[],e>5?["n","i","g"]:[]);
/* modèles tirés du grand donjon, retournés au hasard */
function modele(ds,e){const L=[];for(let n=0;n<6;n++)for(const k in DJ[n].rooms){const r=DJ[n].rooms[k];if(r.boss===undefined&&k!=="a"&&k!=="s"&&k!=="t")L.push(r)}
 for(const r of melange(L).slice(0,14)){if(r.m.includes("q")&&!has(1)||r.m.includes("t")&&!has(3))continue;let g=r.g.slice();if(Math.random()<.5)g=g.map(l=>[...l].reverse().join(""));if(Math.random()<.5)g.reverse();
  const P0=monstresDe(e);g=g.map(l=>l.replace(/[skagin]/g,()=>pick(P0)).replace(/c/g,"."));if(e<4)g=g.map(l=>l.replace(/m/g,"."));
  if(!bonne(g,ds))g=g.map(l=>l.replace(/[sknai]/g,"b"));if(bonne(g,ds))return{g,k:g.join("").includes("q")?"q":g.join("").includes("t")?"t":null}}return null}
/* salle dessinée au hasard, en miroir sur les deux axes */
function hasard(ds,e){const obs=["#","o","~","#","o"].concat(has(0)?["r"]:[],has(3)?["x"]:[],has(4)?["w"]:[],e>1?["^"]:[]),P0=monstresDe(e);
 for(let q=0;q<60;q++){const a=pick(obs),b2=pick(obs),p=rnd(.1,.34),g=[];for(let y=0;y<7;y++)g.push(Array(9).fill("."));for(let y=0;y<4;y++)for(let x=0;x<5;x++)if(Math.random()<p&&!(x===4&&y===0)&&!(x===0&&y===3)){const c=Math.random()<.7?a:b2;[[x,y],[8-x,y],[x,6-y],[8-x,6-y]].forEach(s=>g[s[1]][s[0]]=c)}
  const V=bonne(g.map(l=>l.join("")),ds);if(!V||V.size<30)continue;const li=melange([...V].map(s=>s.split(",").map(Number)).filter(s=>g[s[1]][s[0]]==="."&&ds.every(d=>Math.abs(PORTE[d][0]-s[0])+Math.abs(PORTE[d][1]-s[1])>2)));
  const n=Math.min(li.length,2+Math.floor(Math.random()*2)+Math.min(3,Math.floor(e/3)));for(let i=0;i<n;i++)g[li[i][1]][li[i][0]]=pick(P0);return{g:g.map(l=>l.join("")),k:null}}
 return{g:["o.......o",".........","..s...s..",".........","..k...k..",".........","o.......o"],k:null}}
function coffreDans(r,ds){const V=atteint(r.g,PORTE[ds[0]]),L=[];if(r.g[3][4]===".")L.push([4,3]);melange([...V].map(s=>s.split(",").map(Number))).forEach(s=>L.push(s));
 for(const[x,y]of L){if(r.g[y][x]!=="."||ds.some(d=>PORTE[d][0]===x&&PORTE[d][1]===y))continue;const g=r.g.slice();g[y]=g[y].slice(0,x)+"c"+g[y].slice(x+1);if(bonne(g,ds)){r.g=g;return true}}return false}
function plan(e){/* renvoie {rooms,links} */
 for(let essai=0;essai<80;essai++){const n=Math.min(11,5+Math.ceil(e/2)+(Math.random()*2|0)),A=[{x:0,y:0,par:-1,pr:0,enf:0}],occ={"0,0":0},B4=[[1,0],[-1,0],[0,1],[0,-1]];let x0=0,x1=0,y0=0,y1=0,garde=0;
  while(A.length<n&&garde++<400){const i=Math.random()<.55?A.length-1:Math.random()*A.length|0,s=A[i],[a,q]=pick(B4),x=s.x+a,y=s.y+q;if(occ[x+","+y]!==undefined||Math.max(x1,x)-Math.min(x0,x)>4||Math.max(y1,y)-Math.min(y0,y)>4)continue;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);occ[x+","+y]=A.length;s.enf++;A.push({x,y,par:i,pr:s.pr+1,enf:0})}
  const feuilles=A.map((s,i)=>i).filter(i=>i&&!A[i].enf);if(A.length<n||feuilles.length<2)continue;feuilles.sort((a,b)=>A[b].pr-A[a].pr);const boss=feuilles[0];if(A[boss].pr<3)continue;const cleZ=pick(feuilles.slice(1)),sous=(i,r)=>{while(i>0){if(i===r)return true;i=A[i].par}return false};
  /* une serrure devant la branche de la clé du gardien, sa clé ailleurs */
  let ser=-1,cleK=-1;const cand=melange(A.map((s,i)=>i).filter(i=>i&&i!==boss&&sous(cleZ,i)));for(const i of cand){const ho=A.map((s,j)=>j).filter(j=>j&&j!==boss&&!sous(j,i)&&!sous(boss,j)||j&&j!==boss&&!sous(j,i));if(ho.length){ser=i;cleK=pick(ho);break}}
  const nom=i=>i===0?"a":i===boss?"x":String.fromCharCode(97+i+(i>22?1:0)),rooms={},links=[];
  A.forEach((s,i)=>{if(i)links.push(nom(s.par)+"-"+nom(i)+(i===boss?":B":i===ser?":L":""))});
  A.forEach((s,i)=>{const ds=[];A.forEach((t,j)=>{if(j===s.par||t.par===i){const a=t.x-s.x,q=t.y-s.y;ds.push(a===1?"r":a===-1?"l":q===1?"d":"u")}});s.ds=ds});
  /* passage secret : relie deux salles voisines par un mur fissuré */
  if(has(0)&&Math.random()<.7){const L=[];A.forEach((s,i)=>A.forEach((t,j)=>{if(j>i&&i!==boss&&j!==boss&&t.par!==i&&s.par!==j&&Math.abs(s.x-t.x)+Math.abs(s.y-t.y)===1&&!sous(j,ser)&&!sous(i,ser))L.push([i,j])}));if(L.length){const[i,j]=pick(L),s=A[i],t=A[j],a=t.x-s.x,q=t.y-s.y,d=a===1?"r":a===-1?"l":q===1?"d":"u";s.ds.push(d);t.ds.push(OPP[d]);links.push(nom(i)+"-"+nom(j)+":C")}}
  let bon=true;A.forEach((s,i)=>{const p=[s.x-x0,s.y-y0];if(!i){rooms.a={p,m:e>1?"o.......o|..$......|.........|.........|.........|.........|o.......o":"o.......o|.........|.........|.........|.........|.........|o.......o"};return}
   if(i===boss){const L=[0,2,3].concat(has(0)?[1]:[],has(3)?[4]:[],has(3)&&has(4)&&e>4?[5]:[]).filter(q=>q!==sv.dernier);rooms.x={p,boss:e===1?0:pick(L),m:Array(7).fill(".........").join("|")};return}
   const r=(Math.random()<.5&&modele(s.ds,e))||hasard(s.ds,e);let c=i===cleZ?"Z":i===cleK?"K":Math.random()<.28?(Math.random()<.22&&sv.max<20?"H":"$"):null;if(c&&!coffreDans(r,s.ds)){if("ZK".includes(c))bon=false;c=null}
   const mo=/[sbkagin]/.test(r.g.join(""));rooms[nom(i)]={p,m:r.g.join("|"),k:r.k||(mo&&Math.random()<.5?"e":null),c}});
  if(bon)return{rooms,links:links.join(" ")}}
 return null}
function pose(pl){const Z={rooms:JSON.parse(JSON.stringify(pl.rooms)),links:pl.links};for(const k in Z.rooms){const r=Z.rooms[k];r.id=k;r.z=INF;r.doors={};r.g=r.m.split("|");for(const q of["k","c"])if(!r[q])delete r[q]}
 pl.links.split(" ").forEach(l=>{const[ab,ty]=l.split(":"),[a,q]=ab.split("-"),A=Z.rooms[a],B=Z.rooms[q],dx0=B.p[0]-A.p[0],dy=B.p[1]-A.p[1],d=dx0===1?"r":dx0===-1?"l":dy===1?"d":"u",id=INF+ab;A.doors[d]={to:q,ty:ty||"D",id};B.doors[OPP[d]]={to:a,ty:ty||"D",id}});DJ[INF]=Z;
 ZONES[INF]=Object.assign({},ZONES[sv.th],{th:sv.th});TU[INF]=null}
function etage(n){sv.etage=n;let q;do q=Math.random()*6|0;while(q===sv.th);sv.th=q;sv.port={};sv.cof={};sv.ok={};sv.vu={};sv.boss=[];sv.prix=null;sv.cle[INF]=0;sv.cz[INF]=0;morts={};sv.plan=plan(n)||plan(1);pose(sv.plan);const x=DJ[INF].rooms.x;sv.dernier=x.boss;
 if(n>record())try{localStorage.setItem(KEYR,n)}catch(e){}charS(INF,"a",null,[88,88]);P.esc=1;musique(ZONES[INF].mu);ban={t:n>1&&n===record()?"NOUVEAU RECORD":"DONJON INFINI",s:"ÉTAGE "+n,a:0};save()}
const descend=()=>{sfx("pad");trans={k:"f",a:0,go(){etage(sv.etage+1)}}};
const chargeInf=()=>{try{const o=JSON.parse(localStorage.getItem(KEY2)||"null");return o&&o.plan&&o.hp>0?o:null}catch(e){return null}};
function lanceInf(neu){const o=!neu&&chargeInf();sv=o||Object.assign(neuf(),{inf:1,intro:1,th:-1,sauv:0});morts={};scoreSalles=0;P=JP();mode="jeu";$("menu").hidden=true;$("part").hidden=true;document.documentElement.classList.add("joue");try{PNM.button()}catch(e){}suivi("play");
 if(o){pose(sv.plan);charS(INF,"a",null,[88,88]);musique(ZONES[INF].mu);ban={t:"DONJON INFINI",s:"ÉTAGE "+sv.etage,a:0}}
 else{etage(1);let vu=0;try{vu=localStorage.getItem("pnDonjonInfVu");localStorage.setItem("pnDonjonInfVu","1")}catch(e){}if(!vu)dit("DONJON INFINI ! Chaque étage est tiré au hasard. Bats le gardien pour descendre.",()=>dit("Ici, une seule vie : si ta lanterne s'éteint, tu repars de l'étage 1. Jusqu'où iras-tu ?"))}}
/* fin d'une partie infinie */
function finInf(){try{localStorage.removeItem(KEY2)}catch(e){}$("part").hidden=false}
async function defie(){const n=sv&&sv.etage||record(),u="https://pop-nebula.pages.dev/donjon?de=defi",tx="J'ai atteint l'étage "+n+" du Donjon Infini 🗝️ Tu fais mieux ?";try{if(navigator.share)await navigator.share({title:"Le Donjon Oublié",text:tx,url:u});else{await navigator.clipboard.writeText(tx+" "+u);$("part").textContent="COPIÉ !";setTimeout(()=>$("part").textContent="INVITER UN AMI",1500)}}catch(e){}}
