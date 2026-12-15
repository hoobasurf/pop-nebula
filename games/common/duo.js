/* PoP Nebula — mode « À deux en ligne » pour tous les jeux du moteur PN.
   Les deux joueurs jouent la même partie (même graine aléatoire) en même temps ; le meilleur score gagne.
   Diffusion Supabase Realtime (rien n'est stocké). */
(function(){"use strict";
if(!window.PN)return;
const rnd0=Math.random.bind(Math);let duo={on:false,ch:null,host:false,opp:0,oppDone:false,myDone:false,last:0,tick:0,fin:0,t0:0};
const GK=(location.pathname.match(/games\/([^/]+)/)||[0,"x"])[1];
function nbp(){try{if(window.parent&&window.parent.NB&&window.parent.NB.sb)return window.parent.NB}catch(e){}return window.NB&&window.NB.sb?window.NB:null}
function seeded(seed){let a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function send(m){if(duo.ch)try{duo.ch.send({type:"broadcast",event:"m",payload:m})}catch(e){}}
let hud,ui;
function setHud(t){if(!hud){hud=document.createElement("div");hud.style.cssText="position:fixed;top:6px;left:50%;transform:translateX(-50%);z-index:20;background:rgba(10,5,30,.75);color:#ffd978;font:bold 13px 'Courier New',monospace;padding:3px 10px;border-radius:10px;pointer-events:none";document.body.appendChild(hud)}hud.style.display=t?"block":"none";hud.textContent=t||""}
function cleanup(){clearInterval(duo.tick);clearTimeout(duo.fin);if(duo.ch){try{duo.ch.unsubscribe()}catch(e){}}Math.random=rnd0;duo={on:false,ch:null,host:false,opp:0,oppDone:false,myDone:false,last:0,tick:0,fin:0,t0:0};setHud("")}
function result(note){const my=PN.score,op=duo.opp,T=document.getElementById("ovT"),P=document.getElementById("ovP");
 if(T)T.textContent=my>op?"Victoire !":my<op?"Défaite…":"Égalité";if(P)P.innerHTML="Toi <b>"+my+"</b> – Ami <b>"+op+"</b>"+(note?"<br>"+note:"");cleanup();if(ui)ui.home()}
function settle(){if(duo.oppDone){result();return}
 const T=document.getElementById("ovT"),P=document.getElementById("ovP");if(T)T.textContent="Terminé !";if(P)P.innerHTML="Score : <b>"+PN.score+"</b><br>On attend la fin de la partie de ton ami…";
 duo.fin=setTimeout(()=>result("(ton ami n’a pas fini)"),90000)}
function onMsg(m,go){duo.last=performance.now();
 if(m.t==="join"&&duo.host){send({t:"go",seed:duo.seed});go(duo.seed)}else if(m.t==="go"&&!duo.host)go(m.seed);
 else if(m.t==="sc"){duo.opp=m.s;if(duo.on&&!duo.myDone)setHud("Toi "+PN.score+" · Ami "+duo.opp)}
 else if(m.t==="done"){duo.opp=m.s;duo.oppDone=true;if(duo.myDone){clearTimeout(duo.fin);result()}else setHud("Ami a fini : "+duo.opp)}}
function connect(code,isHost,msgFn){const n=nbp();duo.ch=n.sb.channel("duo-"+GK+"-"+code,{config:{broadcast:{self:false}}});duo.host=isHost;duo.seed=(Math.random()*2**31)|0;let started=false,tj=0;
 const go=seed=>{if(started)return;started=true;clearInterval(tj);Math.random=seeded(seed);duo.on=true;duo.last=performance.now();duo.myDone=false;duo.oppDone=false;duo.opp=0;
  PN.start();setHud("Toi 0 · Ami 0");duo.tick=setInterval(()=>{send({t:"sc",s:PN.score});if(duo.on&&!duo.myDone){const T=performance.now()-duo.last;if(T>12000&&!duo.oppDone){duo.oppDone=true;setHud("Ami parti")}}},400)};
 duo.ch.on("broadcast",{event:"m"},p=>onMsg(p.payload||{},go)).subscribe(st=>{if(st==="SUBSCRIBED"&&!isHost){tj=setInterval(()=>send({t:"join"}),600)}else if(st==="CHANNEL_ERROR"||st==="TIMED_OUT")msgFn("Connexion impossible.")})}
const oo=PN.over;PN.over=function(msg){if(!duo.on)return oo(msg);const was=PN.running;oo(msg);if(!was)return;duo.myDone=true;send({t:"done",s:PN.score});setHud("");settle()};
const oi=PN.init;PN.init=function(c){oi(c);if(window.NO_DUO)return;const dlg=document.querySelector("#ov .dlg");if(!dlg)return;const u=document.createElement("div");u.style.cssText="margin-top:10px";dlg.appendChild(u);
 const msg=t=>{const m=u.querySelector(".nm");if(m)m.textContent=t};
 function home(){if(!duo.on)cleanup();u.innerHTML='<button id="dOn" type="button" style="background:linear-gradient(#9fd8ff,#2a9df0);border-color:#2a9df0">À DEUX EN LIGNE</button>';u.querySelector("#dOn").onclick=menu}
 function menu(){if(!nbp()){u.innerHTML='<p class="nm" style="font-size:13px">Connecte-toi d’abord (Mon QG) pour jouer à deux.</p><button id="dB" type="button">Retour</button>';u.querySelector("#dB").onclick=home;return}
  u.innerHTML='<p class="nm" style="font-size:13px;margin:6px 0">Même partie pour les deux, le meilleur score gagne.<br>Un joueur crée la salle, l’autre entre le code.</p><button id="dC" type="button">CRÉER UNE SALLE</button> <input id="dI" inputmode="numeric" maxlength="4" placeholder="Code" style="width:70px;font-size:18px;text-align:center;padding:6px;border-radius:8px;border:2px solid #fff"> <button id="dJ" type="button">REJOINDRE</button><br><button id="dB" type="button" style="margin-top:6px;background:#555;color:#fff;border-color:#888">Retour</button>';
  u.querySelector("#dB").onclick=home;
  u.querySelector("#dC").onclick=()=>{const c=String(1000+Math.random()*9000|0);u.innerHTML='<p style="font-size:15px;margin:6px 0">Code de la salle : <b style="font-size:26px;letter-spacing:3px">'+c+'</b></p><p class="nm" style="font-size:13px">Donne-le à ton ami… en attente.</p><button id="dB" type="button" style="background:#555;color:#fff;border-color:#888">Annuler</button>';u.querySelector("#dB").onclick=home;connect(c,true,msg)};
  u.querySelector("#dJ").onclick=()=>{const c=u.querySelector("#dI").value.trim();if(c.length!==4)return;u.innerHTML='<p class="nm" style="font-size:14px">Connexion à la salle '+c+'…</p><button id="dB" type="button" style="background:#555;color:#fff;border-color:#888">Annuler</button>';u.querySelector("#dB").onclick=home;connect(c,false,msg)}}
 ui={home};home();
 const b=document.getElementById("ovB");if(b)b.addEventListener("click",()=>{if(!duo.on&&duo.ch){cleanup();home()}},true)};
})();
