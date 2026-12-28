
(function(){var el=document.getElementById("nbVortex"),cur=null,off=0,last=0,ov=null,busy=0;
function E(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function P(n){return String(n).padStart(3,"0")}
function img(g,t){return '<img class="'+(t==="plat"?"pl":"")+'" src="assets/carts/cart-'+P(g)+(t==="gold"?"-or":"")+'.svg" alt="">'}
function tl(a){var s=Math.max(0,Math.round((new Date(a.ends_at).getTime()-(Date.now()+off))/1000));var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+" h ":"")+(h||m?m+" min ":"")+(h?"":x+" s")}
function ts(u){var s=Math.max(0,Math.round((new Date(u.starts_at).getTime()-(Date.now()+off))/1000));var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h?h+" h "+String(m).padStart(2,"0")+" min":m+" min "+String(x).padStart(2,"0")+" s"}
function T(a){return a.tier==="plat"?"Platine Diamant":"Or"}
function draw(){if(!el)return;var d=cur;if(!d){el.innerHTML="";return}
 if(d.active){var a=d.active;el.innerHTML='<button class="vx" type="button" id="vxGo"><span class="vxc">🌀</span><span><b>VORTEX ! Cartouche '+T(a)+' en jeu</b><small>Tape le plus vite : le meilleur score la gagne · reste <span class="vxTl">'+tl(a)+'</span></small><small>Compte obligatoire pour gagner</small><small>'+(a.me.best?'Ton meilleur score : '+a.me.best+' · ':'')+'rejoue à volonté</small></span></button>';$("vxGo").onclick=open}
 else if(d.upcoming){var u=d.upcoming;el.innerHTML='<div class="vx" style="cursor:default"><span class="vxc">🌀</span><span><b>Un VORTEX arrive !</b><small>Cartouche '+T(u)+' à gagner · le plus rapide à taper la remporte</small><small>Début dans <b class="vxTs" style="display:inline;color:#fff">'+ts(u)+'</b></small></span></div>'}
 else if(d.done&&d.done.winner){el.innerHTML='<div class="vxd">🌀 '+(d.done.me_win?'<b>Tu as remporté le dernier Vortex !</b>':'Dernier Vortex : <b>'+E(d.done.winner)+'</b> a gagné ('+d.done.score+' taps)')+'</div>'}else el.innerHTML=""}
function $(i){return document.getElementById(i)}
async function load(){if(typeof NB==="undefined"||!NB.online||!NB.sb||!el)return;var now=Date.now();if(now-last<(cur&&cur.active?15000:cur&&cur.upcoming?20000:30000))return;last=now;
 try{var r=await NB.sb.rpc("nebula_vortex_current");if(r.error||!r.data)return;cur=r.data;cur.__t=Date.now();off=new Date(cur.now).getTime()-Date.now();draw()}catch(e){}}
function close(){if(ov){ov.remove();ov=null}last=0;load()}
function board(a){return '<div class="vxl"><b>🏆 Classement</b>'+((a.top&&a.top.length)?a.top.map(function(x,i){return '<div><span>'+(i+1)+'. '+E(x.pseudo)+'</span><b>'+x.score+'</b></div>'}).join(""):'<div><span>Personne encore… sois le premier !</span></div>')+'</div>'}
async function open(){if(!cur||!cur.active)return;var a=cur.active;if(ov)ov.remove();ov=document.createElement("div");ov.id="vxOv";document.body.appendChild(ov);menu()}
function menu(msg){var a=cur.active;if(!a){ov.innerHTML='<button class="vxx" type="button" id="vxX">✕</button><h2>Le Vortex est refermé</h2>';$("vxX").onclick=close;return}
 var wt=Math.max(0,(a.me.wait||0)-Math.round((Date.now()-(cur.__t||Date.now()))/1000)),left=wt>0?0:1;
 ov.innerHTML='<button class="vxx" type="button" id="vxX">✕</button><h2>🌀 VORTEX</h2><p class="vxs">Cartouche <b>'+T(a)+'</b> à gagner · reste <span class="vxTl">'+tl(a)+'</span></p><div class="vxcart">'+img(a.game_id,a.tier)+'</div>'+(msg?'<p class="vxs"><b>'+msg+'</b></p>':'')+'<p class="vxs">10 secondes pour taper un maximum de fois.<br>Ton meilleur score : <b>'+(a.me.best||0)+'</b><br>Rejoue autant que tu veux avant la fin du compte à rebours : le meilleur score gagne !</p><button class="vxb" type="button" id="vxP" '+(left>0?"":"disabled")+'>'+(left>0?"JOUER !":"Prochain essai dans "+wt+" s")+'</button>'+board(a);
 $("vxX").onclick=close;$("vxP").onclick=play;if(wt>0){var iv=setInterval(function(){if(!ov||!$("vxP")){clearInterval(iv);return}wt--;if(wt<=0){clearInterval(iv);a.me.wait=0;cur.__t=Date.now();menu()}else $("vxP").textContent="Prochain essai dans "+wt+" s"},1000)}}
async function play(){var a=cur.active,run;$("vxP").disabled=true;
 try{var r=await NB.sb.rpc("nebula_vortex_start",{p_id:a.id});if(r.error)throw r.error;run=r.data.run;a.me.tries++}catch(e){var m0=String(e.message||'');return menu(/connect/i.test(m0)?'Crée ton compte (Mon QG › Mon compte) pour jouer au Vortex':m0||'Erreur')}
 ov.innerHTML='<div class="vxbig" id="vxC" style="margin-top:30vh">3</div>';var n=3,iv=setInterval(function(){n--;if(n>0)$("vxC").textContent=n;else{clearInterval(iv);run10(run)}},1000)}
function run10(run){var taps=0,g=0,t0=performance.now(),END=10000;
 ov.innerHTML='<h2>TAPE ! TAPE ! TAPE !</h2><div class="vxn" id="vxN">0</div><div class="vxg"><i id="vxF"></i></div><p class="vxs" id="vxTm">10.0 s</p><button class="vxt" type="button" id="vxT">TAPE !</button>';
 var b=$("vxT"),f=$("vxF"),nn=$("vxN"),tm=$("vxTm"),stop=false,lt=t0;
 function hit(e){if(e&&e.preventDefault)e.preventDefault();if(stop)return;taps++;g=Math.min(100,g+5);nn.textContent=taps;try{if(navigator.vibrate)navigator.vibrate(8)}catch(x){}}
 b.addEventListener("pointerdown",hit);
 function tick(){var n=performance.now(),dt=(n-lt)/1000;lt=n;g=Math.max(0,g-dt*32);f.style.width=g+"%";var rem=Math.max(0,END-(n-t0));tm.textContent=(rem/1000).toFixed(1)+" s";
  if(rem<=0){stop=true;fin();return}requestAnimationFrame(tick)}
 requestAnimationFrame(tick);
 async function fin(){ov.innerHTML='<div class="vxbig" style="margin-top:26vh">'+taps+'</div><p class="vxs">Envoi du score…</p>';
  try{var r=await NB.sb.rpc("nebula_vortex_submit",{p_run:run,p_taps:taps});if(r.error)throw r.error;var d=r.data;cur.active.me.best=Math.max(cur.active.me.best||0,d.best);
   last=0;try{var c=await NB.sb.rpc("nebula_vortex_current");if(c.data){cur=c.data;cur.__t=Date.now();off=new Date(cur.now).getTime()-Date.now()}}catch(x){}
   if(!cur.active)return menu();menu('Score : '+d.score+' taps · tu es n°'+d.rank+' !')}catch(e){menu(e.message||"Erreur d’envoi")}}}
var dk="";var _d=draw;draw=function(){var k=JSON.stringify(cur&&[cur.active&&[cur.active.id,cur.active.me,cur.active.top],cur.upcoming,cur.done]);if(k===dk&&el.innerHTML)return;dk=k;_d()};setInterval(load,1500);setInterval(function(){if(cur&&cur.upcoming){document.querySelectorAll('.vxTs').forEach(function(n){n.textContent=ts(cur.upcoming)});if(new Date(cur.upcoming.starts_at).getTime()-(Date.now()+off)<=0)last=0}if(!cur||!cur.active)return;var t=tl(cur.active);document.querySelectorAll('.vxTl').forEach(function(n){n.textContent=t});if(cur.active&&new Date(cur.active.ends_at).getTime()-(Date.now()+off)<0){last=0}},1000);

/* Vortex dans la nouvelle accueil : le bandeau sous le logo affiche le compte à rebours */
setInterval(function(){try{var t=document.querySelector(".hr-tag");if(!t)return;if(!t.dataset.o)t.dataset.o=t.textContent;var d=cur,txt=t.dataset.o,act=false;
 if(d&&d.active&&new Date(d.active.ends_at).getTime()>Date.now()+off){txt="🌀 VORTEX ! reste "+tl(d.active).trim()+" · TAPE ICI";act=true}
 else if(d&&d.upcoming){txt="🌀 VORTEX dans "+ts(d.upcoming)}
 if(t.textContent!==txt)t.textContent=txt;t.style.cursor=act?"pointer":"";t.onclick=act?open:d&&d.upcoming?null:window.nbRuban||null;t.style.pointerEvents="auto"}catch(e){}},1000);
})();
