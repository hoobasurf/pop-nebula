"use strict";
/* ---------- À DEUX EN LIGNE (même ville, mêmes livraisons, meilleur score gagne) ---------- */
const QS=new URLSearchParams(location.search),LOCAL=QS.get("local"),GK="g26-neon-city";
const net={ch:null,bc:null,send(m){try{if(this.bc)this.bc.postMessage(m);else if(this.ch)this.ch.send({type:"broadcast",event:"m",payload:m})}catch(e){}},close(){try{if(this.bc)this.bc.close();if(this.ch)this.ch.unsubscribe()}catch(e){}this.bc=this.ch=null}};
function nbp(){try{if(window.parent&&window.parent!==window&&window.parent.NB&&window.parent.NB.sb)return window.parent.NB.sb}catch(e){}return null}
function loadSb(){return new Promise((res,rej)=>{if(window.supabase)return res();const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
async function getSb(){const p=nbp();if(p)return p;await loadSb();return window.supabase.createClient("https://xhlbeaqntiejtvecmpxc.supabase.co","sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3",{auth:{persistSession:false,autoRefreshToken:false}})}
function ovEl(){let e=document.getElementById("dlOv");if(!e){e=document.createElement("div");e.id="dlOv";e.style.cssText="position:fixed;inset:0;z-index:50;display:none;align-items:center;justify-content:center;background:rgba(12,6,34,.82);font-family:'Trebuchet MS',system-ui,sans-serif;text-align:center;color:#fff";const st=document.createElement("style");st.textContent="#dlOv .dlg2{max-width:90%;display:flex;flex-direction:column;gap:9px;align-items:center}#dlOv h1{margin:0;font:900 italic 26px Impact,system-ui;color:#7ff4ff;text-shadow:2px 2px 0 #ff3fd0}#dlOv p{margin:0;font-size:14px;opacity:.9}#dlOv button{font:900 15px system-ui;padding:9px 18px;border-radius:12px;border:2px solid #7ff4ff;background:#7ff4ff;color:#12082a;min-width:190px}#dlOv button.g{background:transparent;color:#7ff4ff}#dlOv input{font:900 20px system-ui;text-align:center;width:110px;padding:7px;border-radius:10px;border:2px solid #7ff4ff;background:#12082a;color:#fff}";document.head.appendChild(st);document.body.appendChild(e)}return e}
function menuHTML(h){const e=ovEl();e.innerHTML='<div class="dlg2">'+h+'</div>';e.style.display="flex";return e}
function hideMenu(){const e=document.getElementById("dlOv");if(e)e.style.display="none";G.menu=false}
function showMenu(){G.menu=true;const t=SN.state();const e=menuHTML('<div class="snM"><div class="snL">'+SN.card()+'</div><div class="snR"><h1>ULTIMATE RACE</h1>'+SN.bar()+(t.lock?'':'<button id="dK" class="k">JOUER SEUL</button><button id="dD" class="k2">JOUER À DEUX</button>')+'<button id="dH" class="g">MES MAISONS · '+MZ.bank()+' €</button><button id="dS" class="g">VILLE LIBRE</button></div></div>');SN.live(e);
 const $=q=>e.querySelector(q);if(!t.lock){$("#dK").onclick=()=>{SN.begin();G.mode=null;G.ai=false;hideMenu();CH.want=true;startRun()};$("#dD").onclick=()=>{SN.begin();duoMenu()}}
 $("#dH").onclick=()=>MZ.homes();$("#dS").onclick=()=>{G.mode=null;G.ai=false;hideMenu();startRun()}}
function duoMenu(){const back=()=>{net.close();duoMenu()},e=menuHTML('<h1>À DEUX</h1><p>Chacun sur son téléphone, même ville, même chaos.</p><button id="dC" class="k">CRÉER UNE SALLE</button><div><input id="dI" inputmode="numeric" maxlength="4" placeholder="Code"> <button id="dJ" style="min-width:120px">REJOINDRE</button></div><button class="g" id="dB">Retour</button>');
 const wait=(c,host,p)=>{const e2=menuHTML('<h1>'+(host?'Code : ':'Salle ')+c+'</h1><p id="dM">'+p+'</p><button class="g" id="dB">Annuler</button>');e2.querySelector("#dB").onclick=back;connect(c,host,t=>{const m=document.getElementById("dM");if(m)m.textContent=t})};
 e.querySelector("#dB").onclick=showMenu;e.querySelector("#dC").onclick=()=>wait(String(1000+Math.random()*9000|0),true,"Donne ce code à ton ami. En attente…");
 e.querySelector("#dJ").onclick=()=>{const c=document.getElementById("dI").value.trim();if(c.length===4)wait(c,false,"Connexion…")}}
function startRun(){G.menu=false;if(!PN.running){G.skip=true;PN.start();return}if(okInit)resetGame();else G.pending=true}
function startRunSoon(){G.menu=false;if(okInit)resetGame();else G.pending=true}
async function connect(code,host,say){
 let tj=0,seed=1+Math.random()*900|0;
 const go=sd=>{if(G.mode)return;G.ai=false;clearInterval(tj);G.mode=host?"host":"guest";G.seed=sd;G.lost=false;hideMenu();CH.want=true;startRun()};
 const onm=m=>{
  if(m.t==="join"&&host){net.send({t:"go",seed});go(seed)}else if(m.t==="go"&&!host)go(m.seed);
  else if(m.t==="p"){G.other={x:m.x,z:m.z,a:m.a,y:m.y,g:m.g,m:m.m,k:m.k};G.otherSc=m.s;G.otherT=performance.now();G.lost=false}
  else if(m.t==="d"){G.otherSc=m.s}else if(G.chaos)CH.net(m)};
 if(LOCAL){net.bc=new BroadcastChannel("ncity-"+code);net.bc.onmessage=e=>onm(e.data);if(!host)tj=setInterval(()=>net.send({t:"join"}),400);return}
 try{const sb=await getSb();net.ch=sb.channel("duo-"+GK+"-"+code,{config:{broadcast:{self:false}}});net.ch.on("broadcast",{event:"m"},p=>onm(p.payload||{})).subscribe(st=>{if(st==="SUBSCRIBED"&&!host){tj=setInterval(()=>net.send({t:"join"}),600)}else if(st==="CHANNEL_ERROR"||st==="TIMED_OUT")say("Connexion impossible.")})}catch(e){say("Connexion impossible.")}}
PN.init({title:"Ultimate Race",get lvScore(){return 1e9},help:"<b>Mode chaos</b> : ça roule tout seul, <b>◀ ▶</b> tourner, <b>▼</b> freiner, <b>A</b> nitro, <b>B</b> pouvoir.<br><b>▲</b> changer de véhicule en roulant (voitures, hélico, avion). En vol : <b>A</b> monter, <b>▼</b> descendre, <b>B</b> bombe (lâche quand le viseur est vert).<br>Attrape le coffre et garde-le !<br><b>Ville libre</b> :<br><b>▲</b> gaz · <b>▼</b> frein / marche arrière · <b>◀ ▶</b> tourner<br><b>B</b> : descendre du véhicule, ou monter dans un véhicule garé (voiture, taxi, trottinette).<br><b>A</b> : nitro, saut + tricks (trottinette) ou courir (à pied).<br>Ville libre : colis, clients en taxi, tricks, balade. Attention aux piétons !",
 onStart(){PN.noWorldTint=true;const skip=G.skip;G.skip=false;if(!skip){net.close();G.mode=null;G.ai=false;G.lost=false;G.seed=0;G.menu=true;G.pending=false}try{PNM.button();PN.ownMusic=true;PNM.init();try{PNM.start("rockcity")}catch(e){}if(PNM.ctx&&PNM.ctx.state!=="running")PNM.ctx.resume();engInit()}catch(e){}if(skip)startRunSoon();else if(CH.again){CH.again=false;CH.want=true;hideMenu();startRunSoon()}else showMenu()},
 onAct(){btn("A")},onB(){btn("B")},onBtn(b){btn(b)},
 onUpdate(dt){if(!okInit&&TEXOK&&G.pending){if(typeof C3!=="undefined")C3.free();okInit=initGL();if(okInit&&G.pending){G.pending=false;resetGame()}}if(!okInit||!car)return;dt=Math.min(dt,.05);update(dt);placeScene(dt);updSky(dt);engUpdate()},
 onDraw(c,dt){if(okInit&&ren&&car){try{ren.render(scene,cam)}catch(e){}if(G.chaos){PG.post();try{CH.hud(c)}catch(e){PN.err=String(e);c.restore()}}else hud(c)}else{c.fillStyle="#120a2e";c.fillRect(0,0,720,460);c.fillStyle="#fff";c.font="900 24px system-ui";c.textAlign="center";c.fillText("Chargement…",360,230)}}});
function btn(b){if(!car||G.over)return;if(G.chaos){CH.btn(b);return}
 if(b==="B"||b==="X"){
  if(G.veh===3&&G.ride&&G.ride.w<=0&&!G.lift){const t=G.ride,al=t.al,sg=Math.random()<.5?-1:1;if(al)car.z=t.L.r*CELL+sg*5.2;else car.x=t.L.r*CELL+sg*5.2;G.ride=null;G.vy=5;G.z+=.6;G.chute=true;say("Saut du métro ! Le parachute s'ouvre",2);try{PNM.sfx("jump")}catch(e){}return}
  if(G.veh>=5){const gh=groundH(car.x,car.z),al=G.alt||0;
   if(al>gh+6){G.veh=3;G.z=al;G.vy=-2;G.chute=true;G.fall=0;car.vx*=.35;car.vz*=.35;car.v*=.35;G.alt=0;G.altT=0;say("PARACHUTE ! ◀ ▶ pour diriger",2.6);try{PNM.sfx("jump")}catch(e){}return}
   if(gh>1&&al<=gh+1.2){G.veh=3;G.z=gh;G.vy=0;car.vx=car.vz=0;car.v=0;G.alt=0;G.altT=0;say("Sur le toit ! B : remonter en vol",2.4);return}}}
 if(G.veh>=5&&(b==="A"||b==="Y")){const up=b==="A";if(G.veh===6&&up&&car.v<44){say("Trop lent ! Accélère (▲)",1.4);return}G.altT=Math.max(0,Math.min(560,(G.altT||0)+(up?60:-60)));try{PNM.sfx("jump")}catch(e){}}
 else if((b==="A"||b==="Y")&&G.veh===2){if(G.z<=0){G.vy=15;G.z=.01;try{PNM.sfx("jump")}catch(e){}}}
 else if(b==="A"||b==="Y"){const ct=G.veh===3?12:30;if(G.nitro>=ct&&G.boostT<=0){G.nitro-=ct;G.boostT=G.veh===3?1.4:1.4;try{PNM.sfx("fire")}catch(e){}}}
 else if(b==="B"||b==="X"){cycleVeh()}}
if(/[?&]pop=1/.test(location.search)){const a=document.createElement("a");a.id="ret";a.href="../../index.html";a.textContent="‹ PoP";a.onclick=e=>{if(document.referrer.indexOf(location.origin)===0&&history.length>1){e.preventDefault();const u=a.href;history.back();setTimeout(()=>{location.href=u},1200)}};document.body.appendChild(a)}