
(function(){var busy=false;
function share(url,txt){var d={title:"PoP Nebula",text:txt,url:url};if(navigator.share){navigator.share(d).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(txt+" "+url).then(function(){if(window.toast)toast("Lien copié !")})}else{prompt("Copie ce lien :",url)}}
setInterval(function(){var el=document.getElementById("nbInvite");if(!el||busy||!window.NB||!NB.sb||el.getAttribute("data-m")===(NB.online?"on":"off"))return;busy=true;
var base=location.origin+location.pathname;
if(!NB.online){el.setAttribute("data-m","off");el.innerHTML='<div class="panel" style="margin:8px 0;padding:10px 14px"><button class="btn small" type="button" id="nbShr">📤 Partager le jeu à un ami</button></div>';document.getElementById("nbShr").onclick=function(){share(base,"Viens jouer à PoP Nebula : ma console à cartouches !")};busy=false;return}
NB.sb.rpc("nebula_my_player_ref").then(function(r){busy=false;var d=r&&r.data;if(!d||!d.code)return;el.setAttribute("data-m","on");var lk=base+"?ref="+encodeURIComponent(d.code);
el.innerHTML='<div class="panel" style="margin:8px 0;padding:10px 14px;display:flex;gap:10px;align-items:center;justify-content:space-between"><span class="smalltxt" style="margin:0">👥 Invite un ami : <b>+200 ✦ chacun</b>'+(d.total?' · '+d.total+' invité'+(d.total>1?'s':''):'')+'</span><button class="btn small gold" type="button" id="nbShr">Inviter</button></div>';
document.getElementById("nbShr").onclick=function(){share(lk,"Rejoins-moi sur PoP Nebula : on gagne 200 ✦ chacun !")}}).catch(function(){busy=false})},1500)})();
