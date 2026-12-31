"use strict";
/* LES AIDES : la première fois, une phrase courte à côté du bon bouton. Et l'espace bien en vue (menu, fin de partie). */
(()=>{if(!window.VITE||PN.consoleMode)return;const EN=document.documentElement.lang==="en",T=(f,e)=>EN?e:f,PC=FS.pc,M=()=>window.MONDE||{},$=i=>document.getElementById(i),sfx=n=>{try{PNM.sfx(n)}catch(e){}};
let S={};try{S=JSON.parse(localStorage.getItem("ur_aide")||"{}")||{}}catch(e){}const garde=()=>{try{localStorage.setItem("ur_aide",JSON.stringify(S))}catch(e){}};
const st=document.createElement("style");st.textContent=`
#aiB{position:fixed;z-index:72;display:none;box-sizing:border-box;width:max-content;max-width:min(230px,58vw);background:#fff;color:#201000;border:3px solid #ff7a1a;border-radius:13px;padding:9px 13px;font:900 15px/1.25 system-ui;text-align:center;box-shadow:0 5px 18px #000a;pointer-events:auto;animation:aiN .35s cubic-bezier(.2,1.5,.4,1)}
#aiB:after{content:"";position:absolute;left:var(--f,50%);width:16px;height:16px;margin-left:-8px;background:#fff;border:solid #ff7a1a;border-width:0 3px 3px 0;transform:rotate(45deg);bottom:-11px}#aiB.bas:after{bottom:auto;top:-11px;transform:rotate(225deg)}#aiB.sans:after{display:none}
#aiB b{color:#c8261a}#aiB k{display:inline-block;min-width:24px;height:24px;border-radius:12px;box-sizing:border-box;padding:0 7px;font:900 14px/24px system-ui;color:#fff;background:#0a90c8}#aiB k.b{background:#d8182a}#aiB k.v{background:#c97a00}@keyframes aiN{from{transform:scale(.5);opacity:0}}
.pt #aiB{font-size:13px;padding:7px 10px;border-width:2px}
#ov .dlg #aiF{display:block;width:100%;margin:8px 0 0;border:0!important;border-radius:0!important;background:#ff2f7a!important;color:#fff!important;font:400 22px/1 PopTitre,Impact,sans-serif!important;padding:15px 12px!important;transform:skewX(-9deg);box-shadow:4px 4px 0 #000}
@media(prefers-reduced-motion:reduce){#aiB{animation:none!important}}`;document.head.appendChild(st);
const B=document.createElement("div");B.id="aiB";document.body.appendChild(B);
const TX=T("VA DANS L’ESPACE","GO TO SPACE");
/* ---- les phrases : quand (q), bouton (h), fini quand (d), durée maximum (x), nombre de fois (n) ---- */
const kA=PC?T("<k>ESPACE</k>","<k>SPACE</k>"):"<k>A</k>",kB=PC?"<k class='b'>F</k>":"<k class='b'>B</k>",kV=PC?"<k class='v'>C</k>":"<k class='v'>⟳</k>";
let v0=0,p0=null,dist=0,t1=0;const ville=()=>G.zen&&M().ici!=="espace"&&!M().vol,esp=()=>M().ici==="espace"&&!M().vol&&!M().crs,chaos=()=>!G.zen&&!G.mode&&G.chaos&&!M().crs&&!CH.ev;
const L=[
 ["roule",()=>ville(),"#jy",PC?T("<b>← →</b> pour tourner","<b>← →</b> to steer"):T("Bouge le <b>rond</b> pour conduire","Move the <b>stick</b> to steer"),()=>dist>45,8,1],
 ["voyage",()=>ville(),"#zV",T("Touche <b>VOYAGER</b> et pars dans <b>l’espace</b> !","Tap <b>TRAVEL</b> and fly to <b>space</b>!"),()=>M().vol||G.menu,14,3],
 ["vehic",()=>ville(),"#fV",kV+T(" Change : <b>hélico</b>, <b>avion</b>…"," Switch: <b>helicopter</b>, <b>plane</b>…"),()=>G.veh!==v0,8,1],
 ["tour",()=>esp()&&vis("#zT"),"#zT",T("Touche : <b>fais le tour</b>, +10 ✦","Tap to <b>fly around it</b>, +10 ✦"),()=>M().orb,10,2],
 ["vaiss",()=>esp()&&G.veh!==6,"#fV",kV+T(" Prends le <b>vaisseau</b>"," Take the <b>spaceship</b>"),()=>G.veh===6,15,2],
 ["planet",()=>esp()&&G.veh===6,"#zV",T("<b>VOYAGER</b> : choisis une <b>planète</b>","<b>TRAVEL</b>: pick a <b>planet</b>"),()=>M().auto||M().pres||G.menu,12,2],
 ["missile",()=>esp()&&G.veh===6,"#fB",kB+T(" <b>Missile</b> sur les astéroïdes !"," <b>Missile</b> the asteroids!"),()=>N.B>0,8,1],
 ["pouvoir",()=>chaos()&&CH.t>12&&CH.item,"#fB",kB+T(" Utilise ton <b>pouvoir</b> !"," Use your <b>power</b>!"),()=>!CH.item,6,1],
 ["nitro",()=>chaos()&&CH.t>13&&G.nitro>40,"#fA",kA+T(" <b>Nitro</b> !"," <b>Nitro</b>!"),()=>N.A>0,5,1],
 ["vehic2",()=>chaos()&&CH.t>30,"#fV",kV+T(" Change de <b>véhicule</b> !"," Switch <b>vehicle</b>!"),()=>G.veh!==v0||N.X>0,6,1],
 ["course",()=>M().crs&&PN.running,"#fB",kB+T(" <b>Missile</b> sur celui de devant !"," <b>Missile</b> the one ahead!"),()=>N.B>0,6,1]];
const N={A:0,B:0,X:0},b0=CH.btn;CH.btn=b=>{if(N[b]!=null)N[b]++;return b0(b)};
const vis=q=>{const e=document.querySelector(q);if(!e)return null;const r=e.getBoundingClientRect();return r.width>4&&getComputedStyle(e).display!=="none"?r:null};
let e=null,hl=null,pause=0;const eteint=()=>{if(hl){hl.classList.remove("ecH");hl=null}B.style.display="none";e=null;pause=performance.now()+1300};
const place=()=>{const r=e[2]&&vis(e[2]),W=innerWidth,H=innerHeight;if(!r){B.className="sans";B.style.left=Math.max(8,(W-B.offsetWidth)/2)+"px";B.style.top=H*.3+"px";return}
 const w=B.offsetWidth,h=B.offsetHeight,cx=r.left+r.width/2,haut=r.top+r.height/2<H/2,x=Math.max(8,Math.min(W-w-8,cx-w/2));B.className=haut?"bas":"";B.style.left=x+"px";B.style.top=(haut?r.bottom+16:r.top-h-16)+"px";B.style.setProperty("--f",Math.max(16,Math.min(w-16,cx-x))+"px")};
const montre=q=>{e=q;S[q[0]]=(S[q[0]]||0)+1;garde();t1=performance.now();v0=G.veh;N.A=N.B=N.X=0;B.innerHTML=q[3];B.style.display="block";B.style.animation="none";void B.offsetWidth;B.style.animation="";const b=document.querySelector(q[2]);if(b&&vis(q[2])){hl=b;b.classList.add("ecH")}place();sfx("beep")};
B.onclick=()=>{if(e){S[e[0]]=9;garde();eteint()}};
setInterval(()=>{if(M().ici==="espace"&&!S.vu){S.vu=1;garde()}
 if(PN.running&&car&&G.zen&&!G.menu){if(p0)dist+=Math.min(40,Math.hypot(car.x-p0[0],car.z-p0[1]));p0=[car.x,car.z]}else{p0=null;if(!PN.running)dist=0}
 const ok=PN.running&&car&&!G.over&&!VIT.att&&VIT.jeu&&performance.now()-VIT.jeu>1500&&!(window.ATT&&ATT.on)&&!document.body.classList.contains("ec");
 if(e){const D=performance.now()-t1;if(ok&&D>500&&e[4]()){S[e[0]]=9;garde();sfx("gem");eteint()}else if(!ok||G.menu||!e[1]()&&D>400||D>e[5]*1000)eteint();else place();return}
 if(!ok||G.menu||performance.now()<pause)return;const q=L.find(q=>(S[q[0]]||0)<q[6]&&!passe[q[0]]&&q[1]());if(q){passe[q[0]]=1;montre(q)}},200);
/* une aide ne revient pas deux fois dans la même partie */
let passe={};const r0=window.startRun;window.startRun=function(){passe={};dist=0;p0=null;return r0.apply(this,arguments)};
/* ---- fin de partie : l'espace, en un geste ---- */
setInterval(()=>{const d=document.querySelector("#ov:not(.hide) .dlg");if(!d||!G.over||G.mode||M().crs)return;let b=$("aiF");if(b)return;b=document.createElement("button");b.type="button";b.id="aiF";b.textContent=TX;b.onclick=PAGE.espace;const a=$("ovB")||d.querySelector("button");if(a)a.after(b);else d.appendChild(b)},300);
})();
