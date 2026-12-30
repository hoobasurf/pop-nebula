/* Sécurité du chat : chaque message passe par le serveur avant d'être montré. Messages privés : 18 ans et plus, enregistrés 30 jours. */
(function(){"use strict";
var S=window.__salon,$=function(i){return document.getElementById(i)},U="https://xhlbeaqntiejtvecmpxc.supabase.co/rest/v1/rpc/",K=S.cle,occupe=0,lit=0;
var sid="";try{sid=localStorage.getItem("nbSid")||"";if(!sid){sid=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now());localStorage.setItem("nbSid",sid)}}catch(e){sid="x"+Date.now()}
function rpc(f,b){var j=S.jeton();return fetch(U+f,{method:"POST",headers:{apikey:K,Authorization:"Bearer "+(j||K),"Content-Type":"application/json"},body:JSON.stringify(b||{})}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){return t?JSON.parse(t):null})}
function info(t){S.ligne("ℹ️",t,1)}
var c=document.createElement("style");c.textContent=`.sec{position:fixed;inset:0;z-index:9;background:rgba(15,8,35,.9);display:flex;align-items:center;justify-content:center;padding:16px;touch-action:auto}.sec>div{width:min(100%,400px);max-height:100%;overflow:auto;background:#2a1258;border:4px solid #fff;border-radius:22px;padding:18px;font:700 16px/1.4 system-ui;text-align:center}.sec h3{margin:0 0 8px;font:900 23px/1.15 system-ui;color:#ffd35a}.sec p{margin:0 0 12px}
.sec button,.sec a.b{display:block;box-sizing:border-box;width:100%;min-height:54px;margin-top:10px;border:4px solid #120726;border-radius:14px;background:linear-gradient(#ffe27a,#ffb11f);color:#120726;font:900 19px/1.2 system-ui;padding:12px 8px;text-decoration:none}.sec button.v{background:#4a2a8a;color:#fff}.sec input[type=date]{display:block;box-sizing:border-box;width:100%;min-height:54px;margin:6px 0 12px;border:4px solid #fff;border-radius:14px;background:#fff;color:#120726;font:800 19px system-ui;text-align:center}.sec label.k{display:flex;gap:12px;align-items:flex-start;text-align:left;font-size:15px;margin:10px 0}.sec label.k input{flex:none;width:28px;height:28px;margin:0}.sec .e{color:#ffb3b3;min-height:22px;margin:6px 0 0}
#psig{background:#7a1f3a!important}#secN{position:fixed;left:0;right:0;bottom:calc(58px + env(safe-area-inset-bottom));display:none}`;document.head.appendChild(c);
function carte(h){var o=document.createElement("div");o.className="sec";o.innerHTML="<div>"+h+"</div>";document.body.appendChild(o);o.querySelectorAll("[data-x]").forEach(function(b){b.onclick=function(){o.remove()}});return o}
var MOT={menace:"Les menaces sont interdites ici.",sexuel:"Les messages à caractère sexuel sont interdits ici.",approche:"On ne demande pas d’âge, d’adresse, de photo ou de rendez-vous ici. Et on n’en donne pas.",haine:"Les insultes racistes ou haineuses sont interdites ici.",arnaque:"On ne demande jamais un mot de passe ou un code de carte. Personne de PoP Nebula ne le fera.",contact:"Ne donne pas de numéro, d’adresse, de lien ou de compte sur un autre réseau.",mineur:"Ne dis pas ton âge ici, c’est pour te protéger."};
function alerte(cat,prive){
 if(cat==="detresse"){carte('<h3>Tu n’es pas seul·e</h3><p>Si tu vas mal ou si tu penses à te faire du mal, parles-en maintenant à quelqu’un de confiance, ou appelle :</p><a class="b" href="tel:3114">📞 3114 · prévention du suicide</a><a class="b" href="tel:119">📞 119 · enfants et ados en danger</a><a class="b" href="tel:112">📞 112 · urgence</a><p style="margin-top:12px;font-size:14px">En France, ces appels sont gratuits, jour et nuit.</p><button type="button" class="v" data-x>Fermer</button>');return}
 carte('<h3>Message bloqué</h3><p>'+(MOT[cat]||"Ce message n’est pas autorisé.")+'</p>'+(cat==="mineur"&&prive?"<p>Les messages privés sont réservés aux 18 ans et plus : ils sont maintenant fermés pour ton compte.</p>":(cat==="contact"||cat==="mineur")&&!prive?"":'<p style="font-size:14px">La personne qui gère PoP Nebula a été prévenue.</p>')+'<button type="button" data-x>J’ai compris</button>');if(cat==="mineur"&&prive)S.prive(null)}
function majeur(puis){var o=carte('<h3>Messages privés : 18 ans et plus</h3><p>Ta date de naissance :</p><input type="date" id="mjD" max="'+new Date().toISOString().slice(0,10)+'"><label class="k"><input type="checkbox" id="mjC"><span>Je certifie sur l’honneur avoir 18 ans ou plus. Je sais que mes messages privés sont enregistrés 30 jours et peuvent être lus en cas d’alerte ou de signalement.</span></label><div class="e" id="mjE"></div><button type="button" id="mjO">Valider</button><button type="button" class="v" data-x>Annuler</button><p style="margin:12px 0 0;font-size:13px">Ta date de naissance n’est pas gardée. On garde seulement ta réponse.</p>');
 $("mjO").onclick=function(){var d=$("mjD").value;if(!d){$("mjE").textContent="Choisis ta date de naissance.";return}
  rpc("nebula_majeur_declare",{p_naissance:d,p_ok:$("mjC").checked}).then(function(r){if(r&&r.ok){o.remove();puis()}else if(r&&r.code==="case")$("mjE").textContent="Coche la case pour continuer.";else if(r&&r.code==="date")$("mjE").textContent="Vérifie la date.";else if(r&&r.code==="connexion")$("mjE").textContent="Reconnecte-toi sur l’accueil.";else{o.remove();mineur()}}).catch(function(){$("mjE").textContent="Pas de connexion. Réessaie."})}}
function mineur(){carte('<h3>Réservé aux 18 ans et plus</h3><p>Tu peux parler avec tout le monde dans la pièce, saluer et ajouter des amis.</p><button type="button" data-x>D’accord</button>')}
/* bouton Message privé */
$("pdm").textContent="🔒 Message privé (18+)";
$("pdm").onclick=function(){var n=S.P[$("pcard").dataset.id];$("pcard").style.display="none";if(!n)return;
 if(!n.acc){info("Ce joueur n’a pas de compte : pas de message privé avec lui.");return}
 var ok=function(){S.prive(n.id);info("Messages privés enregistrés 30 jours, pour la sécurité.");$("ci").focus()};
 rpc("nebula_majeur_etat").then(function(e){if(!e||!e.connecte)info("Il faut un compte, connecté, pour les messages privés.");else if(e.majeur===true)ok();else if(e.majeur===false)mineur();else majeur(ok)}).catch(function(){info("Pas de connexion.")})};
/* signaler */
var sg=document.createElement("button");sg.type="button";sg.id="psig";sg.textContent="🚩 Signaler";$("pxc").parentNode.insertBefore(sg,$("pxc"));
sg.onclick=function(){var n=S.P[$("pcard").dataset.id];if(!n)return;$("pcard").style.display="none";var o=carte('<h3>Signaler ce joueur ?</h3><p>Ses derniers messages seront envoyés à la personne qui gère PoP Nebula. Il ne saura pas que c’est toi.</p><button type="button" id="sgO">🚩 Signaler</button><button type="button" class="v" data-x>Annuler</button>');
 $("sgO").onclick=function(){o.remove();rpc("nebula_chat_signale",{p_nom:n.nom||n.name,p_piece:S.piece()}).then(function(r){info(r&&r.ok?"Merci, c’est signalé.":"Impossible pour le moment.")}).catch(function(){info("Pas de connexion. Réessaie.")})}};
/* envoi */
window.__envoi=function(){var i=$("ci"),t=i.value.trim();if(!t||occupe)return;var a=S.cible(),j=a&&S.P[a];if(a&&!j){S.prive(null);info("Ce joueur n’est plus là.");return}
 occupe=1;rpc("nebula_chat_envoi",{p_piece:S.piece(),p_corps:t.slice(0,80),p_nom:S.me.name,p_sid:sid,p_a:j?(j.nom||j.name):null}).then(function(r){occupe=0;if(!r)return;
  if(r.ok){i.value="";var m=S.filtre(r.t);if(j){S.ligne("🔒 toi → "+j.name+" :",m,1);S.net().send("dm",{id:S.me.id,to:a})}else{S.bulle(S.P[S.me.id],m);S.net().send("chat",{id:S.me.id,t:m})}return}
  if(r.code==="alerte"){i.value="";alerte(r.cat,!!j)}
  else if(r.code==="muet")carte('<h3>Chat en pause</h3><p>Tu ne peux plus écrire pour le moment, à cause de messages interdits. Tu peux toujours jouer.</p><button type="button" data-x>D’accord</button>');
  else if(r.code==="vite")info("Doucement, un message à la fois.");
  else if(r.code==="refus")info("Ce joueur ne reçoit pas de messages privés.");
  else if(r.code==="declarer")majeur(function(){});else if(r.code==="mineur")mineur();else if(r.code==="connexion")info("Reconnecte-toi sur l’accueil.")
 }).catch(function(){occupe=0;info("Message pas envoyé : pas de connexion.")})};
/* réception d'un privé : l'autre téléphone reçoit juste un signal, le texte vient du serveur */
window.__mp=function(id){if(lit||!S.jeton())return;lit=1;rpc("nebula_mp_lire").then(function(l){lit=0;(l||[]).forEach(function(m){S.ligne("🔒 "+m.n+" → toi :",S.filtre(m.t),1)});if(l&&l.length)S.dernier(id)}).catch(function(){lit=0})};
setTimeout(function(){window.__mp()},6000);
info("Messages enregistrés 30 jours pour la sécurité.");
})();
