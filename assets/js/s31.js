/* Interrupteur entre les deux comptes de la personne qui gère PoP Nebula. Le serveur dit si le compte y a droit ; les clés restent sur ce téléphone. */
(function(){"use strict";
var U="https://xhlbeaqntiejtvecmpxc.supabase.co",C="sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3",K="nbDuoC",AUTH="sb-xhlbeaqntiejtvecmpxc-auth-token",adm=/admin/.test(location.pathname),fait=null,occ=0;
function lit(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}}
function ecrit(d){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}}
function dit(t){try{toast(t)}catch(e){}}
function E(t){var d=document.createElement("i");d.textContent=t||"";return d.innerHTML}
var c=document.createElement("style");c.textContent=`#nbDuoC{grid-column:1/-1;position:relative;display:grid;grid-template-columns:1fr 1fr;width:100%;height:58px;box-sizing:border-box;border:4px solid #120726;outline:3px solid #fff;border-radius:99px;background:#120726;padding:0;overflow:hidden;cursor:pointer;touch-action:pan-y;user-select:none;-webkit-user-select:none;margin:0}
#nbDuoC i{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:99px;background:linear-gradient(#ffe27a,#ffb11f);transition:transform .25s}#nbDuoC.d i{transform:translateX(100%)}#nbDuoC span{position:relative;display:flex;align-items:center;justify-content:center;gap:6px;color:#fff;font:400 19px/1 PopTitre,Impact,sans-serif;min-width:0;white-space:nowrap}#nbDuoC:not(.d) span:first-of-type,#nbDuoC.d span:last-of-type{color:#120726}#nbDuoC.w{opacity:.6}body>.w #nbDuoC,.w>#nbDuoC{margin:14px 0}`;document.head.appendChild(c);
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
 if(!b||!b.rt){garde();return premier()}
 fetch(U+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:{apikey:C,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:b.rt})}).then(function(r){return r.json().then(function(q){return{ok:r.ok,st:r.status,q:q}})}).then(function(r){
  if(r.ok&&r.q.access_token&&r.q.user&&r.q.user.id===o){delete b.rt;garde();if(!r.q.expires_at)r.q.expires_at=Math.floor(Date.now()/1000)+(r.q.expires_in||3600);localStorage.setItem(AUTH,JSON.stringify(r.q));ouvre(b.p==="admin"?"admin.html":"index.html");return}
  if(r.st>=400&&r.st<500&&r.st!==429){delete b.rt;garde();premier();return}rate()}).catch(rate)}
/* la toute première fois : il faut se connecter une fois à l'autre compte (on n'appelle pas signOut, qui couperait aussi le compte gardé) */
function premier(){try{localStorage.removeItem(AUTH);sessionStorage.setItem("nbDuoL","1")}catch(e){}ouvre("index.html")}
if(!adm){var v=0;try{v=sessionStorage.getItem("nbDuoL");sessionStorage.removeItem("nbDuoL")}catch(e){}if(v){var n=0,t=setInterval(function(){if(++n>80)return clearInterval(t);if(typeof NB==="undefined"||!NB.sbDone||!window.nbWantLogin)return;var g=document.getElementById("gtSw");if(!g){if(n%10===1)nbWantLogin();return}clearInterval(t);if(/déjà/i.test(g.textContent))g.click();setTimeout(function(){dit("Connecte-toi une seule fois à l’autre compte. Après, tu glisses.")},500)},200)}}
setInterval(function(){if(typeof NB==="undefined"||!NB.online||!NB.sb||!NB.user)return;var id=NB.user.id;if(fait===id)return;fait=id;
 NB.sb.rpc("nebula_alertes_nb").then(function(r){if(r.error){fait=null;return}var z=document.getElementById("nbDuoC");if(z)z.remove();if(r.data===null)return;
  NB.sb.from("profiles").select("username").eq("id",id).maybeSingle().then(function(q){var d=lit();d[id]=Object.assign(d[id]||{},{n:q.data&&q.data.username||"Moi",p:adm?"admin":"jeu"});ecrit(d);dessine(id)})})},900);
})();
