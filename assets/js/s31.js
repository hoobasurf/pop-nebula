/* Interrupteur entre les deux comptes de la personne qui gère PoP Nebula. Le serveur dit si le compte y a droit ; les clés restent sur ce téléphone. */
(function(){"use strict";
var U="https://xhlbeaqntiejtvecmpxc.supabase.co",C="sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3",K="nbDuoC",AUTH="sb-xhlbeaqntiejtvecmpxc-auth-token",adm=/admin/.test(location.pathname),fait=null,occ=0;
function lit(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}}
function ecrit(d){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
function dit(t){try{toast(t)}catch(e){}}
function E(t){var d=document.createElement("i");d.textContent=t||"";return d.innerHTML}
var c=document.createElement("style");c.textContent=`#nbDuoC{grid-column:1/-1;position:relative;display:grid;grid-template-columns:1fr 1fr;width:100%;height:58px;box-sizing:border-box;border:4px solid #120726;outline:3px solid #fff;border-radius:99px;background:#120726;padding:0;overflow:hidden;cursor:pointer;touch-action:pan-y;user-select:none;-webkit-user-select:none;margin:0}
#nbDuoC i{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:99px;background:linear-gradient(#ffe27a,#ffb11f);transition:transform .25s}#nbDuoC.d i{transform:translateX(100%)}#nbDuoC span{position:relative;display:flex;align-items:center;justify-content:center;gap:6px;color:#fff;font:400 19px/1 PopTitre,Impact,sans-serif;min-width:0;white-space:nowrap}#nbDuoC:not(.d) span:first-of-type,#nbDuoC.d span:last-of-type{color:#120726}#nbDuoC.w{opacity:.6}#nbDuoF{position:fixed;inset:0;z-index:100005;background:rgba(15,8,35,.9);display:flex;align-items:flex-start;justify-content:center;padding:calc(70px + env(safe-area-inset-top)) 16px 16px;overflow:hidden auto}#nbDuoF>div{width:min(100%,400px);background:#2a1258;border:4px solid #fff;border-radius:22px;padding:18px;text-align:center;color:#fff;font:700 16px/1.4 system-ui;box-sizing:border-box}#nbDuoF h3{margin:0 0 6px;font:400 28px/1.15 PopTitre,Impact,sans-serif;color:#ffd35a}#nbDuoF p{margin:0 0 12px}#nbDuoF input{display:block;box-sizing:border-box;width:100%;min-height:54px;margin:0 0 10px;padding:0 14px;border:4px solid #120726;border-radius:14px;background:#fff!important;color:#120726!important;font:800 17px system-ui}#nbDuoF b{display:block;min-height:22px;color:#ffb3b3}#nbDuoF button{display:block;width:100%;min-height:54px;margin-top:8px;border:4px solid #120726;border-radius:14px;background:linear-gradient(#5dff9b,#12c95a);color:#120726;font:400 22px PopTitre,Impact,sans-serif}#nbDuoF button.v{background:#4a2a8a;color:#fff;font-size:18px}
body>.w #nbDuoC,.w>#nbDuoC{margin:14px 0}`;document.head.appendChild(c);
function dessine(moi){var h=adm?document.querySelector(".w"):document.querySelector("#nbPlus .pl");if(!h||document.getElementById("nbDuoC"))return;
 var d=lit(),o=Object.keys(d).filter(function(k){return k!==moi})[0],a=d[moi],b=o?d[o]:null,jeu=adm?b:a,ges=adm?a:b;
 var z=document.createElement("div");z.id="nbDuoC";z.setAttribute("role","button");z.tabIndex=0;z.setAttribute("aria-label","Changer de compte");if(adm)z.className="d";
 z.innerHTML="<i></i><span>🎮 "+E(jeu?jeu.n:"Mon jeu")+"</span><span>🛠️ "+E(ges?ges.n:"Le Createur")+"</span>";
 if(adm)h.insertBefore(z,h.firstChild);else{var t=h.querySelector(".pt");h.insertBefore(z,t?t.nextSibling:h.firstChild)}
 var x0=null;z.addEventListener("pointerdown",function(e){x0=e.clientX});z.addEventListener("pointerup",function(e){if(x0===null)return;var dx=e.clientX-x0;x0=null;if(Math.abs(dx)>14&&(dx>0)===adm)return;change(moi,o,z)});z.onkeydown=function(e){if(e.key==="Enter"||e.key===" ")change(moi,o,z)}}
function ouvre(p){location.replace(p)}
function change(moi,o,z){if(occ)return;occ=1;z.classList.toggle("d");z.classList.add("w");
 var s=null;try{s=JSON.parse(localStorage.getItem(AUTH))}catch(e){}
 function rate(){occ=0;z.classList.toggle("d");z.classList.remove("w");dit("Pas de connexion. Réessaie.")}
 if(!s||!s.refresh_token)return rate();var d=lit(),b=o&&d[o];
 function garde(){if(d[moi])d[moi].rt=s.refresh_token;ecrit(d)}
 if(!b||!b.rt)return premier(garde,z)
 fetch(U+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:{apikey:C,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:b.rt})}).then(function(r){return r.json().then(function(q){return{ok:r.ok,st:r.status,q:q}})}).then(function(r){
  if(r.ok&&r.q.access_token&&r.q.user&&r.q.user.id===o){delete b.rt;garde();if(!r.q.expires_at)r.q.expires_at=Math.floor(Date.now()/1000)+(r.q.expires_in||3600);localStorage.setItem(AUTH,JSON.stringify(r.q));ouvre(b.p==="admin"?"admin.html":"index.html");return}
  if(r.st>=400&&r.st<500&&r.st!==429){delete b.rt;ecrit(d);premier(garde,z);return}rate()}).catch(rate)}
/* une session reçue du serveur devient la session ouverte */
function pose(q){if(!q.expires_at)q.expires_at=Math.floor(Date.now()/1000)+(q.expires_in||3600);localStorage.setItem(AUTH,JSON.stringify(q))}
/* la toute première fois : une petite carte, sans quitter le compte ouvert */
function mail(p){p=String(p).trim();if(p.indexOf("@")>0)return p;return(p.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"")||"x")+"@pop-nebula.app"}
function premier(garde,z){occ=0;z.classList.toggle("d",adm);z.classList.remove("w");var o=document.createElement("form");o.id="nbDuoF";
 o.innerHTML='<div><h3>'+(adm?"Ton compte pour jouer":"Ton compte Le Createur")+'</h3><p>Une seule fois sur ce téléphone.<br>Après, tu glisses et c’est direct.</p><input id="dfM" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="'+(adm?"Pseudo":"Ton adresse e-mail")+'"><input id="dfP" name="password" type="password" autocomplete="current-password" placeholder="Mot de passe"><b id="dfE"></b><button type="submit">Valider</button><button type="button" class="v" id="dfX">Annuler</button></div>';
 document.body.appendChild(o);document.getElementById("dfX").onclick=function(){o.remove()};
 o.onsubmit=function(e){e.preventDefault();var er=document.getElementById("dfE"),m=document.getElementById("dfM").value,p=document.getElementById("dfP").value;if(!m||!p){er.textContent="Remplis les deux cases.";return}er.textContent="…";
  fetch(U+"/auth/v1/token?grant_type=password",{method:"POST",headers:{apikey:C,"Content-Type":"application/json"},body:JSON.stringify({email:mail(m),password:p})}).then(function(r){return r.json().then(function(q){return{ok:r.ok,st:r.status,q:q}})}).then(function(r){if(!r.ok||!r.q.access_token){er.textContent=r.st===429?"Trop d’essais. Attends une minute.":"E-mail ou mot de passe pas bon.";return}garde();pose(r.q);ouvre("index.html")}).catch(function(){er.textContent="Pas de connexion. Réessaie."})}}
/* plus de session ouverte mais le compte de jeu est gardé : on le rouvre tout seul */
if(!adm){(function(){var a=null;try{a=localStorage.getItem(AUTH)}catch(e){}if(a)return;var d=lit(),k=Object.keys(d).filter(function(x){return d[x].p==="jeu"&&d[x].rt})[0];if(!k)return;
 fetch(U+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:{apikey:C,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:d[k].rt})}).then(function(r){return r.json().then(function(q){return{ok:r.ok,st:r.status,q:q}})}).then(function(r){if(r.ok&&r.q.access_token){delete d[k].rt;ecrit(d);pose(r.q);location.reload()}else if(r.st>=400&&r.st<500&&r.st!==429){delete d[k].rt;ecrit(d)}}).catch(function(){})})()}
setInterval(function(){if(typeof NB==="undefined"||!NB.online||!NB.sb||!NB.user)return;var id=NB.user.id;if(fait===id)return;fait=id;
 NB.sb.rpc("nebula_alertes_nb").then(function(r){if(r.error){fait=null;return}var z=document.getElementById("nbDuoC");if(z)z.remove();if(r.data===null)return;
  NB.sb.from("profiles").select("username").eq("id",id).maybeSingle().then(function(q){var d=lit();d[id]=Object.assign(d[id]||{},{n:q.data&&q.data.username||"Moi",p:adm?"admin":"jeu"});ecrit(d);dessine(id)})})},900);
})();
