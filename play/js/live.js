"use strict";
/* MODE LIVE : le chat Twitch joue avec le streamer. !race = son pseudo sur une voiture adverse, 1/2/3 = vote pour la prochaine folie, !boost = turbo.
   Lecture seule et anonyme du chat public : aucun compte, aucun mot de passe, rien n'est enregistré. */
const LIVE=(()=>{
const EN=document.documentElement.lang==="en",$=i=>document.getElementById(i),QS=new URLSearchParams(location.search),R=Math.random;
const X=EN?{b:"🔴 LIVE MODE (TWITCH)",h:"YOUR CHAT PLAYS TOO",p:"Your viewers drive the other cars and choose the next disaster. No login, nothing to install.",a:"Your Twitch channel",g:"CONNECT",d:"TRY WITH A FAKE CHAT",o:"BACK",off:"DISCONNECT",w:"Connecting…",r:n=>n+" message"+(n>1?"s":"")+" received",k:c=>"Connected to "+c+" ✔",n:"Channel not found. Check the spelling.",x:"Can’t reach Twitch. Trying again…",l:"<b>!race</b> your name on a car<br><b>1 2 3</b> vote for the next disaster<br><b>!boost</b> turbo for your car",s:"▶ PLAY",v:"NEXT DISASTER",t:"type 1, 2 or 3 in chat",j:"!race = your name on a car",y:"Chat chose:",q:n=>n+" waiting",dr:(u,b)=>u+" takes "+b+"’s car!",demo:"DEMO · FAKE CHAT",
 e:{tilt:"City tilts",flip:"Upside down",moon:"Moon gravity",rain:"Raining cars",keys:"Crazy controls",quake:"Road collapses",fog:"Fog",tron:"Neon night"}}:
{b:"🔴 MODE LIVE (TWITCH)",h:"TON CHAT JOUE AUSSI",p:"Tes viewers conduisent les autres voitures et choisissent la prochaine catastrophe. Sans connexion, rien à installer.",a:"Ta chaîne Twitch",g:"CONNECTER",d:"ESSAYER AVEC UN FAUX CHAT",o:"RETOUR",off:"DÉCONNECTER",w:"Connexion…",r:n=>n+" message"+(n>1?"s reçus":" reçu"),k:c=>"Connecté à "+c+" ✔",n:"Chaîne introuvable. Vérifie le nom.",x:"Twitch ne répond pas. Nouvel essai…",l:"<b>!race</b> ton pseudo sur une voiture<br><b>1 2 3</b> vote pour la prochaine folie<br><b>!boost</b> turbo pour ta voiture",s:"▶ JOUER",v:"PROCHAINE FOLIE",t:"écris 1, 2 ou 3 dans le chat",j:"!race = ton pseudo sur une voiture",y:"Le chat a choisi :",q:n=>n+" en attente",dr:(u,b)=>u+" prend la voiture de "+b+" !",demo:"DÉMO · FAUX CHAT",
 e:{tilt:"Ville penchée",flip:"Ville à l’envers",moon:"Gravité lunaire",rain:"Pluie de voitures",keys:"Commandes folles",quake:"La route s’écroule",fog:"Brouillard",tron:"Nuit néon"}};
const BG=EN?"!":" !";
const BASE=["Zigzag","Turbine","Mamba","Klaxon"],ALL=Object.keys(X.e),o={on:false,demo:false,chan:"",wait:[],drv:[null,null,null,null]};
let seen=0,bT=-99,ws=null,tries=0,tm=0,okT=0,votes=new Map(),opts=[],lockT=0,lastEv=null,lastT=1e9,cd=new Map(),demoT=0,res="";
const clean=s=>String(s||"").replace(/[^A-Za-z0-9_]/g,"").slice(0,16),key=s=>clean(s).toLowerCase();
const css=document.createElement("style");css.textContent=`
#lvC{position:fixed;inset:0;z-index:90;display:none;place-items:center;background:#0c0210e8;color:#fff;font:700 15px/1.35 system-ui;text-align:center;padding:12px;box-sizing:border-box;overflow:auto}
#lvC .c{width:min(420px,94vw);display:flex;flex-direction:column;gap:10px;background:#1b0d38;border:3px solid #a45bff;border-radius:18px;padding:18px;box-sizing:border-box}
#lvC h2{margin:0;font:900 italic 27px Impact,"Arial Black",system-ui;color:#ffd24d;text-shadow:2px 2px 0 #c01212}#lvC p{margin:0;color:#e9dcff}
#lvC input{font:800 18px system-ui;padding:12px;border-radius:12px;border:2px solid #a45bff;background:#0c0520;color:#fff;text-align:center;width:100%;box-sizing:border-box;user-select:text;-webkit-user-select:text}
#lvC button{font:900 16px system-ui;padding:12px;border-radius:12px;border:0;background:#a45bff;color:#fff;cursor:pointer}#lvC button.p{background:linear-gradient(#ffe04a,#ff7a1a);color:#2a0406;font-size:20px}#lvC button.g{background:none;border:2px solid #7c5bb0;color:#e9dcff;font-size:14px;padding:9px}
#lvC .l{background:#0c0520;border-radius:12px;padding:10px;line-height:1.7}#lvC .l b{color:#ffd24d}#lvC #lvS{min-height:20px;color:#7ff4ff}
#dlOv #lvB{background:#6a2bd9;border:2px solid #c79bff;color:#fff;min-width:0;padding:7px 14px;font:900 13px system-ui}
#lvP{position:fixed;right:calc(12px + env(safe-area-inset-right,0px));top:182px;z-index:18;display:none;pointer-events:none;width:180px;box-sizing:border-box;padding:7px 9px;border-radius:14px;background:#12082ae0;border:2px solid #a45bff;color:#fff;font:800 13px/1.25 system-ui}
.pc #lvP{width:262px;font-size:16px;top:46%}
#lvP h3{margin:0 0 5px;font:900 13px system-ui;color:#ffd24d;letter-spacing:.3px}.pc #lvP h3{font-size:16px}
#lvP .o{position:relative;display:flex;gap:7px;align-items:center;margin:3px 0;padding:4px 7px;border-radius:8px;background:#ffffff14;overflow:hidden}#lvP .o i{position:absolute;left:0;top:0;bottom:0;background:#a45bff99;transition:width .3s}#lvP .o *{position:relative}#lvP .o i{position:absolute}
#lvP .o u{text-decoration:none;color:#ffd24d;font-weight:900}#lvP .o span{flex:1;white-space:nowrap}#lvP .o.w{background:#ffd24d;color:#2a0406}#lvP .o.w u{color:#2a0406}
#lvP small{display:block;font:700 11px/1.3 system-ui;color:#d9c8ff}.pc #lvP small{font-size:13px}
html:not(.pc) #lvP{top:auto;left:0;right:0;bottom:env(safe-area-inset-bottom,0px);width:auto;height:17px;padding:0 6px;border:0;border-radius:0;background:#12082ab8;font:800 clamp(9.5px,2.65vw,12px)/17px system-ui;white-space:nowrap;overflow:hidden;gap:10px;justify-content:center}
html:not(.pc) #lvP small{display:none}html:not(.pc) #lvP h3{font:inherit;margin:0}html:not(.pc) #lvP h3.v{display:none}html:not(.pc) #lvP .o{background:none;padding:0;margin:0;gap:3px;border-radius:0;overflow:visible}html:not(.pc) #lvP .o i{display:none}html:not(.pc) #lvP .o span{flex:none}html:not(.pc) #lvP .o.top{color:#ffd24d}
@media(max-height:480px){#lvC .c{padding:12px;gap:7px;width:min(640px,94vw)}#lvC h2{font-size:20px}#lvC .l{line-height:1.35;padding:6px}#lvC button{padding:8px}}
@media(max-height:620px){.pc #lvP{width:220px;font-size:13px}}`;document.head.appendChild(css);
/* ---- chat ---- */
const st=t=>{const s=$("lvS");if(s)s.textContent=t};
function close(){clearTimeout(tm);clearTimeout(okT);if(ws){ws.onclose=ws.onmessage=ws.onerror=null;try{ws.close()}catch(e){}ws=null}}
function connect(c){close();o.demo=false;o.on=false;o.chan=c;st(X.w);let ok=false;
 try{ws=new WebSocket("wss://irc-ws.chat.twitch.tv:443")}catch(e){st(X.x);return}
 ws.onopen=()=>{ws.send("CAP REQ :twitch.tv/tags twitch.tv/commands");ws.send("NICK justinfan"+(10000+R()*80000|0));ws.send("JOIN #"+c);okT=setTimeout(()=>{if(!ok){close();o.on=false;st(X.n);card()}},8000)};
 ws.onmessage=e=>String(e.data).split("\r\n").forEach(l=>{if(!l)return;if(l.startsWith("PING")){ws.send("PONG :tmi.twitch.tv");return}
  if(/ ROOMSTATE #/.test(l)&&!ok){ok=true;tries=0;clearTimeout(okT);o.on=true;seen=0;try{localStorage.setItem("ur_live",c)}catch(q){}card();return}
  if(/ RECONNECT/.test(l)){ws.close();return}
  let m=l.match(/ CLEARCHAT #\S+ :(\S+)/);if(m){kick(m[1]);return}/* un viewer exclu par un modérateur perd sa voiture */
  m=l.match(/^(?:@(\S+) )?:([^!\s]+)!\S+ PRIVMSG #\S+ :(.*)$/);if(!m)return;const g=m[1]||"",d=(g.match(/(?:^|;)display-name=([^;]*)/)||[])[1],mod=/(?:^|;)mod=1/.test(g)||/broadcaster\//.test(g);
  seen++;if(!playing())st(X.k(o.chan)+" · "+X.r(seen));msg(key(d)===m[2]?clean(d):clean(m[2]),m[3],mod)});
 ws.onclose=()=>{clearTimeout(okT);ws=null;st(X.x);tm=setTimeout(()=>connect2(c),Math.min(30000,2000*Math.pow(2,tries++)))}}
const connect2=c=>{const was=o.on;connect(c);o.on=was};
function stop(){close();o.on=o.demo=false;o.wait=[];o.drv=[null,null,null,null];votes.clear();opts=[];names()}
/* ---- commandes ---- */
function msg(u,t,mod){if(!u)return;t=String(t).trim();const k=key(u);let m;
 if(/^[123](\s|$)/.test(t)){if(opts[t[0]-1]&&!lockT){votes.set(k,+t[0]-1);lead()}return}
 if(/^!(race|join|joue)\b/i.test(t)){if(o.drv.some(d=>d&&key(d)===k)||o.wait.some(d=>key(d)===k))return;if(o.wait.length<200)o.wait.push(u);seat();return}
 if(/^!boost\b/i.test(t)){const i=o.drv.findIndex(d=>d&&key(d)===k);if(i<0||!playing()||(cd.get(k)||0)>Date.now())return;cd.set(k,Date.now()+15000);const b=CH.bots[i];if(b){b.tb=CH.t+4;if(!CH.toast&&Math.abs(CH.t-bT)>8){bT=CH.t;CH.toastMsg(u+(EN?": TURBO!":" : TURBO !"),b.col)}}return}
 if(mod&&(m=t.match(/^!kick\s+@?(\w+)/i)))kick(m[1])}
function kick(u){const k=key(u);o.wait=o.wait.filter(d=>key(d)!==k);votes.delete(k);const i=o.drv.findIndex(d=>d&&key(d)===k);if(i>=0){o.drv[i]=null;names();seat()}}
const names=()=>{if(window.CH||typeof CH!=="undefined")CH.bots.forEach((b,i)=>{b.n=o.drv[i]||BASE[i]})};
function seat(){for(let i=0;i<4;i++)if(!o.drv[i]&&o.wait.length){o.drv[i]=o.wait.shift();if(playing()&&CH.t>3)CH.toastMsg(X.dr(o.drv[i],BASE[i]),CH.bots[i].col)}names()}
const playing=()=>PN.running&&!G.menu&&!G.over&&G.chaos&&!G.mode;
/* ---- votes : le choix en tête passe en premier dans la liste du jeu ---- */
const cnt=()=>opts.map((_,i)=>[...votes.values()].filter(v=>v===i).length);
function lead(){if(!opts.length)return;const c=cnt(),mx=Math.max(...c),e=opts[mx?c.indexOf(mx):0],l=CH.evs,i=l.indexOf(e);if(i>=0)l.splice(i,1);l.unshift(e)}
function fresh(){votes.clear();const l=CH.evs;ALL.slice().sort(()=>R()-.5).forEach(e=>{if(l.length<3&&!l.includes(e)&&e!==CH.ev)l.push(e)});opts=l.slice().sort(()=>R()-.5).slice(0,3);lead()}
/* ---- pendant la partie ---- */
const P=document.createElement("div");P.id="lvP";document.body.appendChild(P);let html="";
setInterval(()=>{const on=o.on&&playing();P.style.display=on?(document.documentElement.classList.contains("pc")?"block":"flex"):"none";if(!on){if(G.over)lastT=1e9;return}
 if(CH.t<lastT){/* nouvelle course : ceux qui attendent passent devant */
  if(o.wait.length){const n=Math.min(4,o.wait.length),old=o.drv.filter(Boolean);const keep=old.sort(()=>R()-.5).slice(0,4-n);o.drv=[...o.wait.splice(0,n),...keep];while(o.drv.length<4)o.drv.push(null)}names();lastEv=null;lockT=0;fresh()}
 lastT=CH.t;
 if(CH.ev&&!lastEv){const n=votes.size;res=n?X.y+" "+X.e[CH.ev].toUpperCase()+BG:"";lockT=CH.t+6}lastEv=CH.ev;
 if(lockT&&CH.t>lockT){lockT=0;fresh()}
 if(o.demo&&CH.t>demoT){demoT=CH.t+.5+R();const N=["Pixel_Nono","MamieTurbo","zed_404","Croquette","LunaKart","Biscotte","TontonNitro","ouaf_ouaf"],u=N[R()*8|0];if(R()<.25)msg(u,"!race");else if(R()<.15)msg(u,"!boost");else msg(u,String(1+(R()*3|0)))}
 const c=cnt(),s=c.reduce((a,b)=>a+b,0)||1;let h=o.demo?'<small class="d">'+X.demo+"</small>":"";
 if(lockT)h+="<h3>"+(res||X.e[CH.ev||opts[0]].toUpperCase()+BG)+"</h3>";
 else if(DUR_-CH.t>12)h+='<h3 class="v">'+X.v+"</h3>"+opts.map((e,i)=>'<div class="o'+(c[i]&&c[i]===Math.max(...c)?" top":"")+'"><i style="width:'+Math.round(c[i]/s*100)+'%"></i><u>'+(i+1)+"</u><span>"+X.e[e]+"</span><b>"+c[i]+"</b></div>").join("")+"<small>"+X.t+"</small>";
 h+='<small class="r">'+X.j+(o.wait.length?" · "+X.q(o.wait.length):"")+"</small>";if(h!==html)P.innerHTML=html=h},250);
const DUR_=180;
/* ---- réglage ---- */
const D=document.createElement("div");D.id="lvC";document.body.appendChild(D);["keydown","keyup","keypress"].forEach(k=>D.addEventListener(k,e=>e.stopPropagation()));
function card(){const saved=(()=>{try{return localStorage.getItem("ur_live")||""}catch(e){return""}})(),v=o.chan||clean(QS.get("live")).toLowerCase()||saved,old=$("lvS")?$("lvS").textContent:"";
 D.innerHTML='<div class="c"><h2>'+X.h+"</h2>"+(o.on?'<div id="lvS"></div><div class="l">'+X.l+'</div><button class="p" id="lvG">'+X.s+'</button><button class="g" id="lvO">'+X.off+"</button>":"<p>"+X.p+'</p><input id="lvI" maxlength="40" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" enterkeyhint="go"><div id="lvS"></div><button id="lvG">'+X.g+'</button><button class="g" id="lvD">'+X.d+'</button><button class="g" id="lvO">'+X.o+"</button>")+"</div>";
 D.style.display="grid";const shut=()=>{D.style.display="none"};
 if(o.on){st(o.demo?X.demo:X.k(o.chan));$("lvG").onclick=()=>{shut();const k=document.querySelector("#dlOv #dK");if(k)k.click()};$("lvO").onclick=()=>{stop();card()}}
 else{const i=$("lvI");i.placeholder=X.a;i.value=v;st(old===X.n?old:"");const go=()=>{const c=i.value.trim().replace(/^.*twitch\.tv\//i,"").replace(/[^A-Za-z0-9_]/g,"").slice(0,25).toLowerCase();if(!c){i.focus();return}i.blur();tries=0;connect(c)};
  $("lvG").onclick=go;i.onkeydown=e=>{if(e.key==="Enter")go()};$("lvD").onclick=()=>{close();o.demo=o.on=true;demoT=0;card()};$("lvO").onclick=()=>{close();shut()}}}
const hook=()=>{const k=document.querySelector("#dlOv #dK");if(!k||$("lvB")||k.closest(".tu"))return;const b=document.createElement("button");b.type="button";b.id="lvB";b.textContent=X.b;b.onclick=card;const q=$("tuQ");q?q.before(b):k.parentNode.appendChild(b)};
const direct=()=>{if(!QS.has("live")||o.seen||!$("lvB"))return;o.seen=1;card();if(clean(QS.get("live")))$("lvG").click()};/* lien /live : la fenêtre s'ouvre toute seule */
const m0=window.showMenu;window.showMenu=function(){m0.apply(this,arguments);hook();direct()};hook();direct();
o.msg=msg;o.kick=kick;o.card=card;o.stop=stop;o.opts=()=>opts;return o})();
