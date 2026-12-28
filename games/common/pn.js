/* anti-zoom iOS */(function(){["gesturestart","gesturechange","gestureend"].forEach(function(e){document.addEventListener(e,function(ev){ev.preventDefault()},{passive:false})});var lt=0;document.addEventListener("touchend",function(ev){var n=Date.now();if(n-lt<350)ev.preventDefault();lt=n},{passive:false});document.addEventListener("touchmove",function(ev){if(ev.touches&&ev.touches.length>1)ev.preventDefault()},{passive:false});var st=document.createElement("style");st.textContent="html,body,canvas,button{touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-text-size-adjust:100%}";document.head.appendChild(st)})();
/* PoP Nebula — mini moteur commun aux jeux de la console (canvas 720x460, protocole postMessage) */
(function(){
"use strict";
(function(){try{if(!window.PNM){var cs=document.currentScript,b=cs&&cs.src?cs.src.replace(/pn\.js.*$/,""):"../common/";var m=document.createElement("script");m.src=b+"music.js";document.head.appendChild(m)}}catch(e){}})();
const Q=location.search,PN=window.PN={W:720,H:460,keys:{up:0,down:0,left:0,right:0},score:0,running:false,legend:/[?&]legend=1/.test(Q),consoleMode:/[?&]console=1/.test(Q),t:0};
const $=id=>document.getElementById(id);
let cv,ctx,raf=0,last=0,cfg=null,pausedByParent=false;
PN.rand=(a,b)=>a+Math.random()*(b-a);
PN.hit=(a,b,r)=>{const dx=a.x-b.x,dy=a.y-b.y;return dx*dx+dy*dy<r*r};
PN.init=function(c){
 cfg=c;
 /* --- Couche « rythme » commune : niveaux, combo, paliers, record --- */
 const G={lv:1,st:0,lg:-9,last:0,ban:null,pt:[],slow:0,ms:{},nb:0,wf:1},bk="pnBest:"+c.title;
 const ou=c.onUpdate,od=c.onDraw,os=c.onStart;
 const ban=(t,col)=>{G.ban={t:t,col:col||"#ffd978",a:0};for(let i=0;i<26;i++)G.pt.push({x:PN.W/2+PN.rand(-60,60),y:PN.H*.38,vx:PN.rand(-220,220),vy:PN.rand(-260,-60),l:PN.rand(.7,1.3),a:0,c:["#ffd978","#ff8fb8","#8ff0ff","#b9ff8a","#fff"][i%5],r:PN.rand(3,6)})};
 c.onStart=function(){PN.lv=1;G.lv=1;G.wf=1;G.st=0;G.lg=-9;G.last=0;G.ban=null;G.pt=[];G.slow=0;G.ms={};G.nb=0;try{PN.best=+(localStorage.getItem(bk)||0)}catch(e){PN.best=0}os()};
 c.onUpdate=function(dt){
  const lv=c.lvScore?1+Math.floor(PN.score/c.lvScore):1+Math.floor(PN.t/25);
  if(lv>G.lv){G.lv=lv;PN.lv=lv;G.wf=0;try{if(window.PNM&&!PN.ownMusic&&PNM.timer)PNM.start(PN.musicFor(lv))}catch(e){}G.slow=.8;ban("NIVEAU "+lv,"#8ff0ff")}
  let k=1;if(G.slow>0){G.slow-=dt;k=.85}else k=Math.min(1.12,1+.01*(G.lv-1));
  ou(dt*k);
  const sc=PN.score;
  if(sc>G.last){if(PN.t-G.lg<2.2)G.st++;else G.st=1;G.lg=PN.t;
   if(G.st>=5&&G.st%5===0){PN.score+=1;ban("COMBO x"+G.st+" +1","#ff8fb8")}
   G.last=PN.score;
   [10,25,50,100,200].forEach(m=>{if(PN.score>=m&&!G.ms[m]){G.ms[m]=1;ban(m+" POINTS !")}});
   if(PN.best>0&&!G.nb&&PN.score>PN.best){G.nb=1;ban("NOUVEAU RECORD !","#b9ff8a")}
  }else if(sc<G.last)G.last=sc;
  if(PN.t-G.lg>2.2)G.st=0};
 c.onDraw=function(x,dt){
  od(x,dt);dt=dt||0;if(false){G.wf=Math.min(1,G.wf+dt/1.3);x.save();x.globalCompositeOperation="hue";x.globalAlpha=.3*G.wf;x.fillStyle="hsl("+(((G.lv-1)*47+25)%360)+",70%,52%)";x.fillRect(0,0,PN.W,PN.H);x.globalCompositeOperation="multiply";x.globalAlpha=.3*G.wf;x.fillStyle="hsl("+(((G.lv-1)*47+25)%360)+",65%,72%)";x.fillRect(0,0,PN.W,PN.H);x.restore()}x.save();x.textAlign="center";x.lineJoin="round";
  G.pt=G.pt.filter(p=>(p.a+=dt)<p.l);G.pt.forEach(p=>{p.vy+=520*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;x.globalAlpha=1-p.a/p.l;x.fillStyle=p.c;x.fillRect(p.x,p.y,p.r,p.r)});x.globalAlpha=1;
  if(G.ban){const b=G.ban;b.a+=dt;if(b.a>1.8)G.ban=null;else{const z=b.a<.15?.6+b.a/.15*.5:1.1-Math.min(.1,(b.a-.15)*.5);x.globalAlpha=b.a>1.4?(1.8-b.a)/.4:1;x.translate(PN.W/2,PN.H*.38);x.scale(z,z);x.font="900 46px 'Trebuchet MS',system-ui,sans-serif";x.lineWidth=9;x.strokeStyle="#2a1a50";x.strokeText(b.t,0,0);x.fillStyle=b.col;x.fillText(b.t,0,0)}}
  x.restore();x.save();x.lineJoin="round";
  if(PN.noLv){x.restore();return}
  if(G.st>=3){const w=Math.max(0,1-(PN.t-G.lg)/2.2);x.font="900 24px 'Trebuchet MS',system-ui,sans-serif";x.lineWidth=6;x.strokeStyle="#2a1a50";x.textAlign="left";const t="COMBO x"+G.st;x.strokeText(t,18,76);x.fillStyle="#ffd978";x.fillText(t,18,76);x.fillStyle="rgba(255,255,255,.25)";x.fillRect(18,84,90,5);x.fillStyle="#ffd978";x.fillRect(18,84,90*w,5)}
  x.font="800 15px 'Trebuchet MS',system-ui,sans-serif";x.textAlign="left";x.lineWidth=4;x.strokeStyle="#2a1a50";x.fillStyle="#fff";const lt="Niv. "+G.lv+(PN.best>0?"  ·  Record "+PN.best:"");x.strokeText(lt,18,PN.H-14);x.fillText(lt,18,PN.H-14);
  x.restore();
  };
const ic=document.createElement("link");ic.rel="icon";ic.href="data:,";document.head.appendChild(ic);document.title=c.title+" — PoP Nebula";
 if(PN.consoleMode)document.documentElement.classList.add("console-mode");
 document.body.innerHTML=`<main class="pn"><header><div class="brand">PoP NEBULA <span>ARCADE</span></div><h1>${c.title.toUpperCase()}</h1></header>
 <div class="wrap"><canvas id="cv" width="${PN.W}" height="${PN.H}"></canvas><div class="hud" id="hud"></div>
 <div class="ov" id="ov"><div class="dlg"><h2 id="ovT">${c.title}</h2><p id="ovP">${c.help}</p><button id="ovB">JOUER</button></div></div></div>
 <div class="ctl"><div><button data-d="up">▲</button><div><button data-d="left">◀</button><button data-d="down">▼</button><button data-d="right">▶</button></div></div><button id="actB">A</button></div></main>`;
 cv=$("cv");ctx=cv.getContext("2d");
 $("ovB").onclick=PN.start;
 document.querySelectorAll("[data-d]").forEach(b=>{const d=b.dataset.d;b.addEventListener("pointerdown",e=>{e.preventDefault();PN.keys[d]=1});["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,()=>PN.keys[d]=0))});
 $("actB").addEventListener("pointerdown",e=>{e.preventDefault();act()});if(cfg.onB){const b2=document.createElement("button");b2.id="actB2";b2.textContent="B";b2.style.marginLeft="10px";$("actB").after(b2);b2.addEventListener("pointerdown",e=>{e.preventDefault();if(PN.running)cfg.onB()})}
 const km={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right",z:"up",q:"left"};
 addEventListener("keydown",e=>{if(cfg.onBtn&&PN.running&&!e.repeat&&(e.key==="v"||e.key==="V")){cfg.onBtn("X");e.preventDefault();return}if(cfg.onBtn&&PN.running&&!e.repeat&&(e.key==="c"||e.key==="C")){cfg.onBtn("Y");e.preventDefault();return}if(km[e.key]){PN.keys[km[e.key]]=1;e.preventDefault()}else if(cfg.onB&&(e.key==="f"||e.key==="F"||e.key==="b"||e.key==="x"||e.key==="Shift")){if(PN.running)cfg.onB();e.preventDefault()}else if(e.key===" "||e.key==="Enter"){act();e.preventDefault()}});
 addEventListener("keyup",e=>{if(km[e.key])PN.keys[km[e.key]]=0});
 /* touches de gamer en plus : Ctrl/Maj/X/F/L = B, Alt/V/R = X, C/G = Y, K/Espace/Entree = A, pave numerique pour bouger */
 const NK={Numpad8:"up",Numpad2:"down",Numpad5:"down",Numpad4:"left",Numpad6:"right"};
 addEventListener("keydown",e=>{const k=e.code;if(NK[k]){PN.keys[NK[k]]=1;e.preventDefault();return}if(e.repeat)return;
  if(k==="ControlLeft"||k==="ControlRight"||k==="ShiftLeft"||k==="ShiftRight"||k==="KeyL"){if(PN.running){if(cfg.onBtn)cfg.onBtn("B");else if(cfg.onB)cfg.onB()}e.preventDefault()}
  else if(k==="AltLeft"||k==="AltRight"||k==="KeyR"){if(PN.running&&cfg.onBtn)cfg.onBtn("X");e.preventDefault()}
  else if(k==="KeyG"){if(PN.running&&cfg.onBtn)cfg.onBtn("Y");e.preventDefault()}
  else if(k==="KeyK"||k==="Numpad0"||k==="NumpadEnter"){act();e.preventDefault()}});
 addEventListener("keyup",e=>{if(NK[e.code])PN.keys[NK[e.code]]=0});
 addEventListener("message",e=>{if(e.source!==window.parent)return;const m=e.data;if(!m||typeof m!=="object")return;
  try{if(window.PNM&&PNM.ensure&&m.t!=="visible")PNM.ensure()}catch(e){}
  if(m.t==="dir")PN.keys[m.dir]=m.down?1:0;
  else if(m.t==="act"&&cfg.onBtn&&PN.running){cfg.onBtn(m.btn)}
  else if(m.t==="act"){const bt=(cfg.map&&cfg.map[m.btn])||m.btn;if(bt==="B"&&cfg.onB){if(PN.running)cfg.onB()}else act()}
  else if(m.t==="visible"){try{PNM.duck(!m.v)}catch(e){}if(!m.v){if(PN.running&&document.hidden){pausedByParent=true;PN.running=false;cancelAnimationFrame(raf)}PN.keys.up=PN.keys.down=PN.keys.left=PN.keys.right=0}
   else if(pausedByParent){pausedByParent=false;PN.running=true;last=performance.now();raf=requestAnimationFrame(loop)}}});
 cfg.onStart();draw(0);
};
function act(){if(PN.running){if(cfg.onAct)cfg.onAct()}else if(!$("ov").classList.contains("hide"))PN.start()}
PN.hud=t=>{$("hud").innerHTML=t};
let _s=0,_ls=0;Object.defineProperty(PN,"score",{get:()=>_s,set:v=>{if(v>_s&&PN.running&&!PN.ownSfx){const n=Date.now();if(n-_ls>90){_ls=n;try{PNM.sfx("coin")}catch(e){}}}_s=v},configurable:true});
const GM={"003-corsaires":["ocean","foret","aventure"],"004-turbo-circuit":["neon","aventure","chasse"],"005-atelier-robot":["aventure","neon","plaine"],"006-soucoupes":["mystere","neon","ciel"],"010-pyramide-perdue":["chasse","mystere","aventure"],"g06-orbite":["mystere","ciel","neon"],"g07-gemmes":["ciel","plaine","ocean"],"g08-tuyaux":["plaine","aventure","foret"],"g09-foret":["foret","mystere","plaine"],"g11-citadelle":["aventure","chasse","mystere"],"g12-neige":["ciel","mystere","foret"],"g13-express":["chasse","neon","aventure"],"g14-manoir":["mystere","chasse","foret"],"g15-tresor":["ocean","aventure","mystere"],"g16-neon":["neon","chasse","ciel"],"g17-cieux":["ciel","aventure","plaine"],"g18-duel":["chasse","aventure","neon"],"g19-verger":["plaine","foret","ciel"],"g20-lune":["mystere","ciel","foret"],"g21-nova":["plaine","foret","aventure"]};
const GL=(function(){const m=/games\/([^\/]+)\//.exec(location.pathname);return (m&&GM[m[1]])||["plaine","foret","aventure","mystere","ciel"]})();
const GTH=GL[0];PN.musicFor=function(lv){return GL[(Math.max(1,lv)-1)%GL.length]};
PN.start=function(){PN.score=0;PN.t=0;cfg.onStart();try{if(window.PNM){PNM.button();if(!PNM.timer)PNM.start(GTH)}}catch(e){}$("ov").classList.add("hide");PN.running=true;last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};
PN.over=function(msg){if(!PN.running)return;PN.running=false;try{PNM.stop();if(!PN.ownSfx)PNM.sfx("over")}catch(e){}cancelAnimationFrame(raf);
 $("ovT").textContent=msg||"Terminé";$("ovP").innerHTML="Score : <b>"+PN.score+"</b>"+(PN.score>=5?"<br>Bien joué !":"<br>Réessaie : 5 ou plus fait trouver un objet.");$("ovB").textContent="REJOUER";$("ov").classList.remove("hide");
 try{parent.postMessage({t:"over",score:PN.score,win:PN.score>=5},"*")}catch(e){}};
function loop(t){if(!PN.running)return;const dt=Math.min(.05,(t-last)/1000||.016);last=t;PN.t+=dt;cfg.onUpdate(dt);draw(dt);if(PN.running)raf=requestAnimationFrame(loop)}
function draw(dt){ctx.clearRect(0,0,PN.W,PN.H);cfg.onDraw(ctx,dt)}
PN.ctx=()=>ctx;
{const _ov=PN.over;PN.over=function(m){const was=PN.running;_ov(m);if(!was)return;try{const k="pnBest:"+(cfg&&cfg.title),b=+(localStorage.getItem(k)||0);let t;if(PN.score>b&&PN.score>0){localStorage.setItem(k,PN.score);t=b>0?"<br>🏆 Nouveau record !":"<br>🏆 Premier record !"}else t="<br>🏆 Record : "+b;$("ovP").innerHTML+=t}catch(e){}}}

/* securite: jamais fige si la console envoie "visible:false" par erreur */
setInterval(function(){if(pausedByParent&&!document.hidden){pausedByParent=false;PN.running=true;last=performance.now();raf=requestAnimationFrame(loop)}},700);
/* démarrage direct dans la console (plus besoin d'appuyer sur A) + erreurs visibles */
window.addEventListener("error",e=>{PN.err=(e&&e.message)||"erreur"});window.addEventListener("unhandledrejection",e=>{PN.err=String(e&&e.reason&&e.reason.message||e.reason||"erreur").slice(0,100)});
(function(){const _i=PN.init;PN.init=function(c){_i.apply(this,arguments);if(PN.consoleMode&&!PN.noAuto){setTimeout(function(){if(!PN.running)try{PN.start()}catch(e){PN.err=String(e.message||e)}},250);try{pnHelp(c&&c.help)}catch(e){}}}
function pnHelp(h){if(!h)return;const TIPS={"g27-licornia":"croix = bouger · A = voler / poser · B = mélanger","002-ocean-mysteria":"◀ ▶ ▲ ▼ nager · A = lampe","003-corsaires":"◀ ▶ tourner · A / B = canons","004-turbo-circuit":"◀ ▶ tourner · A turbo · B missile","005-atelier-robot":"Prends les cristaux, évite les rovers","006-soucoupes":"Croix piloter · A tirer","010-pyramide-perdue":"◀ ▶ avancer · A sauter","g06-gravite":"◀ ▶ marcher · A retourne le monde","g07-gemmes":"Croix bouger · A échanger","g09-foret":"Croix bouger · A foncer","g11-citadelle":"▲ ▼ couloir · A tirer","g12-neige":"◀ ▶ tourner · A sauter · B boule","g13-express":"A sauter · ▼ se baisser","g14-manoir":"Croix bouger · A parler","g15-tresor":"Croix bouger · A creuser","g16-neon":"Croix tourner · A turbo","g18-duel":"A poing · B pied · ▲ saut","g26-neon-city":"▲ gaz · ◀ ▶ tourner · B changer de véhicule · A nitro/saut/monter · Y descendre","g28-city-chaos":"◀ ▶ tourner · X véhicule · A nitro/monter · B pouvoir/bombe","g25-neon-drive":"▲ gaz · ◀ ▶ tourner · A nitro · B dérapage","g19-verger":"◀ ▶ · A sauter · B lancer","g20-quatuor":"◀ ▶ · A sauter · Y pouvoir","g21-nova":"◀ ▶ courir · A sauter","g21-nova3d":"◀ ▶ courir · A sauter","g24-rembobine":"◀ ▶ · A sauter · B rembobiner"};let fold="";try{fold=(location.pathname.match(/games\/([^\/]+)/)||[])[1]||""}catch(e){}const tip=TIPS[fold]||"";const w=document.querySelector(".wrap");if(!w)return;
 if(!document.getElementById("pnhCss")){const st=document.createElement("style");st.id="pnhCss";st.textContent="#pnhB{position:absolute;left:2.2%;bottom:3%;z-index:7;width:30px;height:30px;border-radius:15px;border:2px solid #ffd978;background:#2a1458d9;color:#ffd978;font:900 16px system-ui,sans-serif;display:grid;place-items:center;padding:0;cursor:pointer}#pnhT{position:absolute;left:4%;right:4%;bottom:11%;z-index:6;background:#12082acf;border:2px solid #ffd978;border-radius:14px;padding:9px 12px;color:#fff;font:600 clamp(11px,2.7vw,16px)/1.35 system-ui,sans-serif;text-align:center;pointer-events:none;opacity:0;transition:opacity .3s}#pnhT.tip{left:50%;right:auto;transform:translateX(-50%);bottom:4%;padding:5px 12px;border-radius:20px;white-space:nowrap;font-size:clamp(11px,2.5vw,15px);background:#12082a99;border-width:1px}#pnhT.on{opacity:1}#pnhT b{color:#ffd978}";document.head.appendChild(st)}
 const t=document.createElement("div");t.id="pnhT";t.innerHTML=tip||(h.length>140?h.split("<br>")[0]:h);if(tip)t.classList.add("tip");w.appendChild(t);
 const b=document.createElement("button");b.id="pnhB";b.type="button";b.textContent="?";b.setAttribute("aria-label","Aide");w.appendChild(b);
 let tm=0;const show=ms=>{t.classList.add("on");clearTimeout(tm);tm=setTimeout(()=>t.classList.remove("on"),ms)};
 b.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();if(t.classList.contains("on")){clearTimeout(tm);t.classList.remove("on")}else{t.innerHTML=tip&&h.length>140?tip:h;t.classList.toggle("tip",!!(tip&&h.length>140));show(6000)}});
 setTimeout(()=>show(tip?3500:5000),600);const _hd=()=>{if(t.classList.contains("tip")){clearTimeout(tm);t.classList.remove("on")}};["keydown","pointerdown"].forEach(ev=>window.addEventListener(ev,()=>setTimeout(_hd,1200),{once:true}))}})();
})();
